/**
 * Storage plugs for builds without accounts (the Claude preview, or this device only).
 * Everyone has every role here, so there is no routing scope: the provider dashboard shows all
 * requests. The same status rules as the server are applied in the app.
 * Real routing, scope and first-acceptance are enforced by the PHP backend.
 */
import { facilityName, serviceLabel } from "../facilities";
import { OPEN_STATUSES, type AdmissionBackend, type AdmissionEvent, type AdmissionRequest, type AdmissionsOverview } from "../types";

/** Where the request documents live: Claude's shared storage, or this browser. */
export type DocStore = {
  all(): Promise<AdmissionRequest[]>;
  put(doc: AdmissionRequest): Promise<void>;
  removeAll(ids: string[]): Promise<void>;
  watch(onChange: () => void): () => void;
};

const MINE_KEY = "warrior-within-my-admissions";
const KEYS_KEY = "warrior-within-admission-keys";

function readJson<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "") as T;
  } catch {
    return fallback;
  }
}
function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

/** Events are stored with both names; the member sees the facility, providers see who did it. */
type StoredEvent = AdmissionEvent & { facility?: string | null };

function asMember(doc: AdmissionRequest): AdmissionRequest {
  return {
    ...doc,
    events: doc.events
      .filter((e) => e.type !== "passed")
      .map((e) => ({ ...e, by: e.type === "submitted" || e.type === "member_reply" ? "You" : ((e as StoredEvent).facility ?? "Warrior Within team") })),
  };
}

export function openDemoAdmissions(store: DocStore): AdmissionBackend {
  const now = () => Date.now();
  async function get(id: string) {
    const doc = (await store.all()).find((d) => d.id === id);
    if (!doc) throw new Error("That request no longer exists.");
    return doc;
  }
  const providerName = (doc: AdmissionRequest) => doc.facilityName ?? "Warrior Within network";
  return {
    async load(): Promise<AdmissionsOverview> {
      const docs = (await store.all()).sort((a, b) => b.createdAt - a.createdAt);
      const mine = readJson<string[]>(MINE_KEY, []);
      return {
        profile: { facilityId: null, facilityName: "Demo provider (all services)", categories: ["bhrf", "residential", "iop", "outpatient", "counseling"] },
        mine: docs.filter((d) => mine.includes(d.id)).map(asMember),
        inbox: docs,
      };
    },
    watch: (onChange) => store.watch(onChange),
    async create(input) {
      const keys = readJson<Record<string, string>>(KEYS_KEY, {});
      const docs = await store.all();
      const earlier = docs.find((d) => d.id === keys[input.clientKey]);
      if (earlier) return { ...asMember(earlier), duplicate: true };
      const mine = readJson<string[]>(MINE_KEY, []);
      const open = docs.find(
        (d) => mine.includes(d.id) && d.serviceType === input.serviceType && d.facilityId === input.facilityId && OPEN_STATUSES.includes(d.status),
      );
      if (open) throw new Error(`You already have an open request for this service${input.facilityId ? " with this provider" : ""}. You can follow it in My Admission Requests.`);
      const at = now();
      const doc: AdmissionRequest = {
        id: `adm-${at.toString(16)}${Math.random().toString(16).slice(2, 6)}`.slice(0, 20),
        serviceType: input.serviceType,
        serviceLabel: serviceLabel(input.serviceType),
        routing: input.facilityId ? "facility" : "network",
        facilityId: input.facilityId,
        facilityName: facilityName(input.facilityId),
        status: "submitted",
        applicantName: input.name,
        applicantDob: input.dob,
        preferredStart: input.preferredStart,
        reason: input.reason,
        createdAt: at,
        updatedAt: at,
        responderFacilityName: null,
        events: [{ id: `e${at}`, type: "submitted", by: "Member", message: "", at }],
      };
      await store.put(doc);
      writeJson(MINE_KEY, [doc.id, ...mine]);
      writeJson(KEYS_KEY, { ...keys, [input.clientKey]: doc.id });
      return asMember(doc);
    },
    async act(id, action, message) {
      const doc = await get(id);
      const at = now();
      const add = (type: AdmissionEvent["type"], text: string, by: string, facility: string | null): StoredEvent => ({ id: `e${at}`, type, by, message: text, at, facility });
      const isOpen = OPEN_STATUSES.includes(doc.status);
      let next: AdmissionRequest = doc;
      const provider = `Demo provider · ${providerName(doc)}`;
      if (action === "review") {
        if (doc.status !== "submitted") return doc;
        next = { ...doc, status: "under_review", events: [...doc.events, add("review_started", "", provider, providerName(doc))] };
      } else if (action === "reply") {
        if (doc.status !== "more_info") throw new Error("This request is not waiting for more information.");
        if (!message.trim()) throw new Error("Please write your reply.");
        next = { ...doc, status: "under_review", events: [...doc.events, add("member_reply", message, "Member", null)] };
        return asMember(await save(next));
      } else {
        if (!isOpen) throw new Error("Another provider has already responded to this request.");
        if (action !== "accept" && !message.trim()) throw new Error("Please write a message for the member.");
        const text = action === "accept" && !message.trim() ? "Referral accepted. We will contact you to schedule an intake appointment." : message;
        const status = action === "accept" ? "accepted" : action === "decline" ? "declined" : "more_info";
        const type = action === "more-info" ? "more_info" : status;
        next = {
          ...doc,
          status,
          responderFacilityName: action === "more-info" ? doc.responderFacilityName : providerName(doc),
          events: [...doc.events, add(type, text, provider, providerName(doc))],
        };
      }
      return save(next);
      async function save(updated: AdmissionRequest) {
        const done = { ...updated, updatedAt: at };
        await store.put(done);
        return done;
      }
    },
    async reset() {
      await store.removeAll((await store.all()).map((d) => d.id));
      writeJson(MINE_KEY, []);
      writeJson(KEYS_KEY, {});
    },
  };
}

/** This browser only (tabs of one browser stay in sync). */
export function deviceStore(): DocStore {
  const KEY = "warrior-within-demo-admissions";
  const listeners = new Set<() => void>();
  const read = () => readJson<AdmissionRequest[]>(KEY, []);
  return {
    all: async () => read(),
    async put(doc) {
      writeJson(KEY, [...read().filter((d) => d.id !== doc.id), doc]);
      listeners.forEach((fn) => fn());
    },
    async removeAll() {
      writeJson(KEY, []);
      listeners.forEach((fn) => fn());
    },
    watch(onChange) {
      listeners.add(onChange);
      const onStorage = (e: StorageEvent) => {
        if (e.key === KEY) onChange();
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(onChange);
        window.removeEventListener("storage", onStorage);
      };
    },
  };
}

type ClaudeCollection = {
  onSnapshot(next: (snap: { docs: { id: string; data(): Record<string, unknown> | undefined }[] }) => void, error?: (e: unknown) => void): () => void;
  get(): Promise<{ docs: { id: string; data(): Record<string, unknown> | undefined }[] }>;
  doc(id: string): { set(data: Record<string, unknown>): Promise<void>; delete(): Promise<void> };
};

/** Claude's shared storage (the Claude preview): live across devices. */
export function claudeStore(db: { collection(path: string): ClaudeCollection }): DocStore {
  const col = db.collection("admissions");
  let cache: AdmissionRequest[] = [];
  return {
    async all() {
      if (cache.length) return cache;
      const snap = await col.get();
      cache = snap.docs.map((d) => ({ ...(d.data() as AdmissionRequest), id: d.id }));
      return cache;
    },
    async put(doc) {
      cache = [...cache.filter((d) => d.id !== doc.id), doc];
      await col.doc(doc.id).set(doc as unknown as Record<string, unknown>);
    },
    async removeAll(ids) {
      cache = [];
      for (const id of ids) await col.doc(id).delete();
    },
    watch(onChange) {
      return col.onSnapshot(
        (snap) => {
          cache = snap.docs.map((d) => ({ ...(d.data() as AdmissionRequest), id: d.id }));
          onChange();
        },
        () => undefined,
      );
    },
  };
}

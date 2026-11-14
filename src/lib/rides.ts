/**
 * Shared NEMT ride requests for the patient ↔ transportation-provider demo.
 *
 * Where it is stored:
 * - In the Claude preview: Claude's shared storage (the page's `db` capability), so a
 *   patient on one device and a provider on another see the same rides, live.
 * - Anywhere else (local dev, or when shared storage can't be reached): this browser's
 *   localStorage, which still syncs between tabs of the same browser.
 * Later, a PHP/MySQL plug for Namecheap can implement the same `RideBackend` shape.
 *
 * All rides are fictional demo data. Nothing here contacts a real transportation service.
 */
import { create } from "zustand";
import type { RideRequest } from "@/lib/store";

export type RideStatus = "pending" | "accepted" | "declined";

export type SharedRide = Omit<RideRequest, "status"> & {
  id: string;
  status: RideStatus;
  createdAt: number;
  decidedAt?: number;
  company?: string;
  companyPhone?: string;
  driver?: string;
  vehicle?: string;
  pickupWindow?: string;
  declineReason?: string;
};

export type Mode = "connecting" | "shared" | "this-device";

/** Fictional NEMT companies (the same three shown on the NEMT Services screen) and drivers. */
export const DEMO_COMPANIES = [
  { name: "Sunrise Medical Transport", phone: "(602) 555-0123", driver: "Marcus T.", vehicle: "Wheelchair-accessible van #12 (white)" },
  { name: "Desert Pathways NEMT", phone: "(623) 555-0456", driver: "Lena R.", vehicle: "Wheelchair-accessible van #7 (silver)" },
  { name: "Red Road Riders Transport", phone: "(480) 555-0789", driver: "Daniel B.", vehicle: "Wheelchair-accessible van #3 (blue)" },
] as const;

type RideBackend = {
  subscribe(onRides: (rides: SharedRide[]) => void, onError: (message: string) => void): () => void;
  create(ride: SharedRide): Promise<void>;
  update(id: string, patch: Partial<SharedRide>): Promise<void>;
  removeAll(ids: string[]): Promise<void>;
};

const COLLECTION = "rides";

// ---------- Claude shared storage ----------

type DbDoc = { id: string; data(): Record<string, unknown> | undefined };
type ClaudeDb = {
  collection(path: string): {
    onSnapshot(next: (snap: { docs: DbDoc[] }) => void, error?: (e: { code: string; message: string }) => void): () => void;
    doc(id: string): {
      set(data: Record<string, unknown>): Promise<void>;
      update(data: Record<string, unknown>): Promise<void>;
      delete(): Promise<void>;
    };
  };
};

function claudeBackend(db: ClaudeDb): RideBackend {
  const rides = db.collection(COLLECTION);
  return {
    subscribe(onRides, onError) {
      return rides.onSnapshot(
        (snap) => onRides(snap.docs.map((doc) => ({ ...(doc.data() as SharedRide), id: doc.id }))),
        (error) => onError(error.code),
      );
    },
    create: (ride) => rides.doc(ride.id).set(ride as unknown as Record<string, unknown>),
    update: (id, patch) => rides.doc(id).update(patch as Record<string, unknown>),
    async removeAll(ids) {
      for (const id of ids) await rides.doc(id).delete(); // one write at a time
    },
  };
}

// ---------- This-browser fallback ----------

const LOCAL_KEY = "warrior-within-demo-rides";

function readLocal(): SharedRide[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) ?? "[]") as SharedRide[];
  } catch {
    return [];
  }
}

function localBackend(): RideBackend {
  const listeners = new Set<(rides: SharedRide[]) => void>();
  const write = (rides: SharedRide[]) => {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(rides));
    } catch {
      /* storage unavailable: keep in memory only */
    }
    listeners.forEach((fn) => fn(rides));
  };
  return {
    subscribe(onRides) {
      listeners.add(onRides);
      onRides(readLocal());
      const onStorage = (event: StorageEvent) => {
        if (event.key === LOCAL_KEY) onRides(readLocal());
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(onRides);
        window.removeEventListener("storage", onStorage);
      };
    },
    async create(ride) {
      write([...readLocal(), ride]);
    },
    async update(id, patch) {
      write(readLocal().map((ride) => (ride.id === id ? { ...ride, ...patch } : ride)));
    },
    async removeAll() {
      write([]);
    },
  };
}

// ---------- Which rides belong to this device (the patient's own) ----------

const MINE_KEY = "warrior-within-my-rides";
const SEEN_KEY = "warrior-within-seen-ride-updates";

function readList(key: string): string[] {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "[]") as string[];
  } catch {
    return [];
  }
}
function writeList(key: string, list: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    /* ignore */
  }
}

// ---------- State the screens read ----------

type RideState = {
  mode: Mode;
  rides: SharedRide[];
  problem: string | null;
  myRideIds: string[];
  seenUpdates: string[];
  selectedId: string | null;
};

export const useRides = create<RideState>(() => ({
  mode: "connecting",
  rides: [],
  problem: null,
  myRideIds: [],
  seenUpdates: [],
  selectedId: null,
}));

let backend: RideBackend | null = null;
let started = false;

/** Connect once per page load. Safe to call from any screen. */
export function startRides() {
  if (started || typeof window === "undefined") return;
  started = true;
  useRides.setState({ myRideIds: readList(MINE_KEY), seenUpdates: readList(SEEN_KEY) });

  const useLocal = (problem: string | null) => {
    backend = localBackend();
    useRides.setState({ mode: "this-device", problem });
    backend.subscribe(
      (rides) => useRides.setState({ rides: sortRides(rides) }),
      () => undefined,
    );
  };

  const claude = (window as unknown as { claude?: { use?: (name: string) => Promise<unknown> } }).claude;
  if (!claude?.use) {
    useLocal(null);
    return;
  }

  void claude
    .use("db")
    .then((db) => {
      if (!db) {
        useLocal("Shared demo data isn't available here, so rides are saved on this device only.");
        return;
      }
      backend = claudeBackend(db as ClaudeDb);
      // If the store hasn't answered in 10 s, say so (but keep listening).
      const slow = window.setTimeout(() => {
        if (useRides.getState().mode === "connecting") {
          useRides.setState({ problem: "Still connecting to shared demo data…" });
        }
      }, 10000);
      backend.subscribe(
        (rides) => {
          window.clearTimeout(slow);
          useRides.setState({ mode: "shared", rides: sortRides(rides), problem: null });
        },
        () => {
          window.clearTimeout(slow);
          useRides.setState({ problem: "Shared demo data stopped updating. Reopen the preview to reconnect." });
        },
      );
    })
    .catch(() => useLocal("Shared demo data isn't available here, so rides are saved on this device only."));
}

function sortRides(rides: SharedRide[]) {
  return [...rides].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
}

function friendly(error: unknown): string {
  const code = (error as { code?: string } | null)?.code;
  if (code === "invalid_argument") {
    return "You can view this demo but not change it. Ask the owner to share it with you as a Contributor.";
  }
  if (code === "resource_exhausted" || code === "unavailable") return "The demo is busy. Please try again in a moment.";
  return "That didn't save. Please try again.";
}

async function run(action: () => Promise<void>): Promise<string | null> {
  if (!backend) return "Still connecting to the demo. Please try again in a moment.";
  try {
    await action();
    return null;
  } catch (error) {
    return friendly(error);
  }
}

// ---------- Actions ----------

/** Patient submits a request. Returns the new ride id, or an error message. */
export async function submitRide(form: RideRequest): Promise<{ id?: string; error?: string }> {
  const id = `ride-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const { status: _ignored, ...details } = form;
  const ride: SharedRide = { ...details, id, status: "pending", createdAt: Date.now() };
  const error = await run(() => backend!.create(ride));
  if (error) return { error };
  const myRideIds = [id, ...useRides.getState().myRideIds];
  writeList(MINE_KEY, myRideIds);
  useRides.setState({ myRideIds });
  return { id };
}

/** Provider accepts, with fictional company and driver details. */
export function acceptRide(id: string, company: (typeof DEMO_COMPANIES)[number], driver: string, vehicle: string, pickupWindow: string) {
  return run(() =>
    backend!.update(id, {
      status: "accepted",
      decidedAt: Date.now(),
      company: company.name,
      companyPhone: company.phone,
      driver,
      vehicle,
      pickupWindow,
    }),
  );
}

export function declineRide(id: string, company: (typeof DEMO_COMPANIES)[number], reason: string) {
  return run(() =>
    backend!.update(id, {
      status: "declined",
      decidedAt: Date.now(),
      company: company.name,
      companyPhone: company.phone,
      declineReason: reason,
    }),
  );
}

/** Clear every demo ride (and this device's own notes) for a fresh demonstration. */
export async function resetDemo() {
  const ids = useRides.getState().rides.map((ride) => ride.id);
  const error = await run(() => backend!.removeAll(ids));
  if (!error) clearThisDevice();
  return error;
}

/** Forget this device's ride list and notifications (used by Reset Demo on each device). */
export function clearThisDevice() {
  writeList(MINE_KEY, []);
  writeList(SEEN_KEY, []);
  useRides.setState({ myRideIds: [], seenUpdates: [], selectedId: null });
}

export function selectRide(id: string | null) {
  useRides.setState({ selectedId: id });
}

/** The key for "the patient has seen this ride's decision". */
export function updateKey(ride: SharedRide) {
  return `${ride.id}:${ride.status}`;
}

export function markSeen(ride: SharedRide) {
  const key = updateKey(ride);
  const seen = useRides.getState().seenUpdates;
  if (seen.includes(key)) return;
  const next = [...seen, key];
  writeList(SEEN_KEY, next);
  useRides.setState({ seenUpdates: next });
}

export function rideWindow(time: string) {
  return `${time} (driver may arrive up to 15 minutes early)`;
}

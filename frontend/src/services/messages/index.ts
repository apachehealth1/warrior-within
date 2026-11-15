/**
 * Automatic member messages ("Warrior Within — Admission Update / Transportation Update"),
 * shown in the existing Messages inbox above the built-in sample conversations.
 *
 * - php-api: messages are created by the server inside a successful provider action and stored
 *   per member; the app only reads them and marks them read.
 * - claude-preview / this-device (no accounts): the app creates them right after a successful
 *   provider action, in one shared demo inbox.
 */
import { create } from "zustand";
import { apiGet, apiPost } from "@/services/api/client";
import { accountsEnabled, onUserChange, useAuthStore } from "@/services/auth";
import { appConfig } from "@/services/config";

export type MemberMessage = {
  id: number | string;
  category: "admission" | "transportation";
  title: string;
  body: string;
  statusLabel: string;
  linkType: "admission" | "ride";
  linkId: string;
  createdAt: number;
  read: boolean;
};

type State = { ready: boolean; items: MemberMessage[] };
export const useMessages = create<State>(() => ({ ready: false, items: [] }));

type Store = {
  list(): Promise<MemberMessage[]>;
  markRead(id: MemberMessage["id"]): Promise<void>;
  add?(message: MemberMessage & { dedupeKey: string }): Promise<void>;
  watch(onChange: () => void): () => void;
};

let store: Store | null = null;
let stop: (() => void) | null = null;
let started = false;

async function refresh() {
  if (!store) return;
  try {
    const items = await store.list();
    useMessages.setState({ ready: true, items: [...items].sort((a, b) => b.createdAt - a.createdAt) });
  } catch {
    useMessages.setState({ ready: true });
  }
}

function connect(next: Store | null) {
  stop?.();
  stop = null;
  store = next;
  useMessages.setState({ ready: false, items: [] });
  if (!next) return;
  stop = next.watch(() => void refresh());
  void refresh();
}

// ---------- PHP backend ----------
function phpStore(): Store {
  return {
    list: () => apiGet<MemberMessage[]>("messages"),
    markRead: async (id) => {
      await apiPost(`messages/${id}/read`);
    },
    watch(onChange) {
      const timer = window.setInterval(() => {
        if (!document.hidden) onChange();
      }, 5000);
      return () => window.clearInterval(timer);
    },
  };
}

// ---------- Open demo (no accounts) ----------
type Doc = MemberMessage & { dedupeKey: string };
const LOCAL_KEY = "warrior-within-demo-messages";
function readLocal(): Doc[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) ?? "[]") as Doc[];
  } catch {
    return [];
  }
}
function deviceStore(): Store {
  const listeners = new Set<() => void>();
  const write = (docs: Doc[]) => {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(docs));
    } catch {
      /* ignore */
    }
    listeners.forEach((fn) => fn());
  };
  return {
    list: async () => readLocal(),
    markRead: async (id) => write(readLocal().map((d) => (d.id === id ? { ...d, read: true } : d))),
    add: async (doc) => {
      if (!readLocal().some((d) => d.dedupeKey === doc.dedupeKey)) write([...readLocal(), doc]);
    },
    watch(onChange) {
      listeners.add(onChange);
      const onStorage = (e: StorageEvent) => {
        if (e.key === LOCAL_KEY) onChange();
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(onChange);
        window.removeEventListener("storage", onStorage);
      };
    },
  };
}
type Col = {
  onSnapshot(next: (snap: { docs: { id: string; data(): Record<string, unknown> | undefined }[] }) => void, error?: (e: unknown) => void): () => void;
  get(): Promise<{ docs: { id: string; data(): Record<string, unknown> | undefined }[] }>;
  doc(id: string): { set(data: Record<string, unknown>): Promise<void>; update(data: Record<string, unknown>): Promise<void> };
};
function claudeStore(db: { collection(path: string): Col }): Store {
  const col = db.collection("messages");
  const toDocs = (snap: { docs: { id: string; data(): Record<string, unknown> | undefined }[] }) =>
    snap.docs.map((d) => ({ ...(d.data() as Doc), id: d.id }));
  let cache: Doc[] = [];
  return {
    list: async () => (cache.length ? cache : (cache = toDocs(await col.get()))),
    markRead: async (id) => {
      cache = cache.map((d) => (d.id === id ? { ...d, read: true } : d));
      await col.doc(String(id)).update({ read: true });
    },
    add: async (doc) => {
      // The dedupe key is the document id, so the same event can only ever be stored once.
      const id = doc.dedupeKey.replace(/[^A-Za-z0-9_.:@+~-]/g, "-");
      if (cache.some((d) => d.id === id)) return;
      cache = [...cache, { ...doc, id }];
      await col.doc(id).set({ ...doc, id } as unknown as Record<string, unknown>);
    },
    watch: (onChange) =>
      col.onSnapshot(
        (snap) => {
          cache = toDocs(snap);
          onChange();
        },
        () => undefined,
      ),
  };
}

/** Connect once per page load. */
export function startMessages() {
  if (started || typeof window === "undefined") return;
  started = true;
  if (accountsEnabled) {
    const fromUser = () => {
      const user = useAuthStore.getState().user;
      connect(user && !user.mustChangePassword ? phpStore() : null);
    };
    onUserChange(fromUser);
    fromUser();
    return;
  }
  const claude = (window as unknown as { claude?: { use?: (name: string) => Promise<unknown> } }).claude;
  if (appConfig.dataSource !== "claude-preview" || !claude?.use) {
    connect(deviceStore());
    return;
  }
  void claude
    .use("db")
    .then((db) => connect(db ? claudeStore(db as { collection(path: string): Col }) : deviceStore()))
    .catch(() => connect(deviceStore()));
}

export async function markMessageRead(id: MemberMessage["id"]) {
  const item = useMessages.getState().items.find((m) => m.id === id);
  if (!store || !item || item.read) return;
  useMessages.setState({ items: useMessages.getState().items.map((m) => (m.id === id ? { ...m, read: true } : m)) });
  try {
    await store.markRead(id);
  } catch {
    /* it will show as unread again on the next refresh */
  }
}

/**
 * Open demo only: add a message after a successful provider action (the server does this itself
 * with accounts). The same event can't be added twice.
 */
export async function addDemoMessage(message: Omit<MemberMessage, "id" | "read" | "createdAt">, dedupeKey: string) {
  if (accountsEnabled) return;
  startMessages();
  for (let i = 0; i < 40 && !store; i++) await new Promise((r) => setTimeout(r, 50));
  if (!store?.add) return;
  await store.add({ ...message, id: dedupeKey, read: false, createdAt: Date.now(), dedupeKey });
  await refresh();
}

export const ADMISSION_TITLE = "Warrior Within — Admission Update";
export const RIDE_TITLE = "Warrior Within — Transportation Update";

/** Short date and time, e.g. "Nov 15, 3:42 PM". */
export function messageTime(ms: number) {
  return new Date(ms).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

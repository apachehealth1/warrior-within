/** Storage plug: Claude's shared storage (the page's `db` capability). Used by the Claude preview. */
import type { RideBackend, SharedRide } from "../types";

const COLLECTION = "rides";

export type DbDoc = { id: string; data(): Record<string, unknown> | undefined };
export type ClaudeDb = {
  collection(path: string): {
    onSnapshot(next: (snap: { docs: DbDoc[] }) => void, error?: (e: { code: string; message: string }) => void): () => void;
    doc(id: string): {
      set(data: Record<string, unknown>): Promise<void>;
      update(data: Record<string, unknown>): Promise<void>;
      delete(): Promise<void>;
    };
  };
};

export function claudeBackend(db: ClaudeDb): RideBackend {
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

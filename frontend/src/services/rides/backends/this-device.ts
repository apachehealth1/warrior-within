/** Storage plug: this browser only (localStorage). Tabs of the same browser stay in sync. */
import type { RideBackend, SharedRide } from "../types";

const LOCAL_KEY = "warrior-within-demo-rides";

function readLocal(): SharedRide[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) ?? "[]") as SharedRide[];
  } catch {
    return [];
  }
}

export function localBackend(): RideBackend {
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

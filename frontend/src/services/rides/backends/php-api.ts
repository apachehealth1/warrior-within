/**
 * Storage plug: the PHP + MySQL backend (Namecheap now, Azure App Service later).
 * Checks for updates every few seconds (shared hosting has no live push), and right after any change.
 * Members get their own rides; providers and admins get everyone's — the server decides, not the app.
 */
import { apiGet, apiPost } from "@/services/api/client";
import type { RideBackend, SharedRide } from "../types";

const POLL_MS = 3000;

export function phpBackend(): RideBackend {
  let refresh: () => void = () => undefined;
  return {
    subscribe(onRides, onError) {
      let stopped = false;
      let timer = 0;
      const tick = async () => {
        window.clearTimeout(timer);
        try {
          const rides = await apiGet<SharedRide[]>("rides");
          if (!stopped) onRides(rides);
        } catch (error) {
          if (!stopped) onError((error as Error).message);
        }
        if (!stopped) timer = window.setTimeout(tick, document.hidden ? POLL_MS * 4 : POLL_MS);
      };
      refresh = () => void tick();
      void tick();
      return () => {
        stopped = true;
        window.clearTimeout(timer);
      };
    },
    async create(ride) {
      await apiPost("rides", ride);
      refresh();
    },
    async update(id, patch) {
      if (patch.status === "accepted") {
        await apiPost(`rides/${id}/accept`, {
          company: patch.company,
          driver: patch.driver,
          vehicle: patch.vehicle,
          pickupWindow: patch.pickupWindow,
        });
      } else if (patch.status === "declined") {
        await apiPost(`rides/${id}/decline`, { company: patch.company, declineReason: patch.declineReason ?? "" });
      }
      refresh();
    },
    async removeAll() {
      await apiPost("rides/reset");
      refresh();
    },
  };
}

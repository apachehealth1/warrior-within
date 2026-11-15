/**
 * Shared NEMT ride requests for the patient ↔ transportation-provider demo.
 *
 * Screens use only what this file exports (useRides, submitRide, acceptRide, …). Where the
 * rides are stored is a swappable "plug" in ./backends, chosen by src/services/config.ts:
 * - claude-preview: Claude's shared storage, live across devices (falls back to this-device)
 * - this-device:    this browser's localStorage (tabs of one browser stay in sync)
 * - php-api:        the PHP + MySQL backend (Namecheap now, Azure later); needs a signed-in account
 *
 * All rides are fictional demo data. Nothing here contacts a real transportation service.
 */
import { create } from "zustand";
import type { RideRequest } from "@/lib/store";
import { appConfig } from "@/services/config";
import { claudeBackend, type ClaudeDb } from "./backends/claude-preview";
import { phpBackend } from "./backends/php-api";
import { localBackend } from "./backends/this-device";
import { accountsEnabled, onUserChange, useAuthStore } from "@/services/auth";
import { addDemoMessage, RIDE_TITLE } from "@/services/messages";
import type { Mode, RideBackend, SharedRide } from "./types";

export type { Mode, RideStatus, SharedRide } from "./types";

/** Fictional NEMT companies (the same three shown on the NEMT Services screen) and drivers. */
export const DEMO_COMPANIES = [
  { name: "Sunrise Medical Transport", phone: "(602) 555-0123", driver: "Marcus T.", vehicle: "Wheelchair-accessible van #12 (white)" },
  { name: "Desert Pathways NEMT", phone: "(623) 555-0456", driver: "Lena R.", vehicle: "Wheelchair-accessible van #7 (silver)" },
  { name: "Red Road Riders Transport", phone: "(480) 555-0789", driver: "Daniel B.", vehicle: "Wheelchair-accessible van #3 (blue)" },
] as const;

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
let stopCurrent: (() => void) | null = null;

/** With accounts: connect while someone is signed in, and reconnect when the account changes. */
function startPhp() {
  const connect = (signedIn: boolean) => {
    stopCurrent?.();
    stopCurrent = null;
    backend = null;
    useRides.setState({ rides: [], selectedId: null, mode: "connecting", problem: null });
    if (!signedIn) return;
    const php = phpBackend();
    backend = php;
    stopCurrent = php.subscribe(
      (rides) => useRides.setState({ mode: "shared", rides: sortRides(rides), problem: null }),
      (message) => useRides.setState({ problem: message }),
    );
  };
  onUserChange((user) => connect(Boolean(user && !user.mustChangePassword)));
  const user = useAuthStore.getState().user;
  connect(Boolean(user && !user.mustChangePassword));
}

/** Connect once per page load. Safe to call from any screen. */
export function startRides() {
  if (started || typeof window === "undefined") return;
  started = true;
  useRides.setState({ myRideIds: readList(MINE_KEY), seenUpdates: readList(SEEN_KEY) });

  if (accountsEnabled) {
    startPhp();
    return;
  }

  const switchToThisDevice = (problem: string | null) => {
    backend = localBackend();
    useRides.setState({ mode: "this-device", problem });
    backend.subscribe(
      (rides) => useRides.setState({ rides: sortRides(rides) }),
      () => undefined,
    );
  };

  if (appConfig.dataSource !== "claude-preview") {
    switchToThisDevice(null);
    return;
  }

  const claude = (window as unknown as { claude?: { use?: (name: string) => Promise<unknown> } }).claude;
  if (!claude?.use) {
    switchToThisDevice(null);
    return;
  }

  void claude
    .use("db")
    .then((db) => {
      if (!db) {
        switchToThisDevice("Shared demo data isn't available here, so rides are saved on this device only.");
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
    .catch(() => switchToThisDevice("Shared demo data isn't available here, so rides are saved on this device only."));
}

function sortRides(rides: SharedRide[]) {
  return [...rides].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
}

function friendly(error: unknown): string {
  const code = (error as { code?: string } | null)?.code;
  // Messages from the PHP backend are already written for people.
  if (accountsEnabled && error instanceof Error && error.message) return error.message;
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

/** Open demo only (the server does this itself with accounts): the member's inbox message. Same wording as MessageService.php. */
function demoRideMessage(ride: SharedRide | undefined, patch: Partial<SharedRide>) {
  if (accountsEnabled || !ride) return;
  const r = { ...ride, ...patch };
  const when = `${r.date} at ${r.time}`;
  const body =
    r.status === "accepted"
      ? `Your transportation request has been accepted by ${r.company}. Your ride is confirmed for ${when}.\n\nStatus: Confirmed\nDriver: ${r.driver || "to be assigned"}\n${r.vehicle ? `Vehicle: ${r.vehicle}\n` : ""}${r.pickupWindow ? `Pickup: ${r.pickupWindow}\n` : ""}From: ${r.pickup}\nTo: ${r.dropoff}\n${r.companyPhone ? `Company phone: ${r.companyPhone}\n` : ""}\nOpen My Ride Status for details.`
      : `${r.company ?? "The transportation provider"} could not take your ride on ${when}.\n\nStatus: Declined${r.declineReason ? `\nReason: ${r.declineReason}` : ""}\n\nNext steps: request another ride, or try a different time. Open My Ride Status for details.`;
  void addDemoMessage(
    { category: "transportation", title: RIDE_TITLE, body, statusLabel: r.status === "accepted" ? "Confirmed" : "Declined", linkType: "ride", linkId: r.id },
    `ride:${r.id}:${r.status}`,
  );
}

/** Provider accepts, with fictional company and driver details. */
export async function acceptRide(id: string, company: (typeof DEMO_COMPANIES)[number], driver: string, vehicle: string, pickupWindow: string) {
  const ride = useRides.getState().rides.find((r) => r.id === id);
  const patch = { status: "accepted" as const, company: company.name, companyPhone: company.phone, driver, vehicle, pickupWindow };
  const error = await acceptRideOnly(id, company, driver, vehicle, pickupWindow);
  if (!error) demoRideMessage(ride, patch);
  return error;
}

function acceptRideOnly(id: string, company: (typeof DEMO_COMPANIES)[number], driver: string, vehicle: string, pickupWindow: string) {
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

export async function declineRide(id: string, company: (typeof DEMO_COMPANIES)[number], reason: string) {
  const ride = useRides.getState().rides.find((r) => r.id === id);
  const error = await declineRideOnly(id, company, reason);
  if (!error) demoRideMessage(ride, { status: "declined", company: company.name, companyPhone: company.phone, declineReason: reason });
  return error;
}

function declineRideOnly(id: string, company: (typeof DEMO_COMPANIES)[number], reason: string) {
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

/** Is this the viewer's own ride? (Account-based with the PHP backend; device-based otherwise.) */
export function isMine(ride: SharedRide, myRideIds: string[]) {
  return ride.mine ?? myRideIds.includes(ride.id);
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

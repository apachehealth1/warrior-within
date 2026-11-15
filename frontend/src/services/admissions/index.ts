/**
 * Centralized admission requests. Screens use only what this file exports.
 * Storage plug (src/services/config.ts):
 * - php-api:        PHP + MySQL; server-enforced routing, scope and first-acceptance (Namecheap)
 * - claude-preview: Claude shared storage (open demo: no accounts, so no routing)
 * - this-device:    this browser only
 * All requests are fictional. Accepting a referral is not an admission.
 */
import { create } from "zustand";
import { accountsEnabled, onUserChange, useAuthStore } from "@/services/auth";
import { appConfig } from "@/services/config";
import { phpAdmissions } from "./backends/php-api";
import { claudeStore, deviceStore, openDemoAdmissions } from "./backends/open-demo";
import { addDemoMessage, ADMISSION_TITLE } from "@/services/messages";
import type { AdmissionBackend, AdmissionEvent, AdmissionRequest, NewAdmission, ProviderAction, ProviderProfile } from "./types";

export * from "./types";
export * from "./facilities";

type State = {
  /** The request a message asked to open (highlighted on My Admission Requests). */
  focusId: string | null;
  ready: boolean;
  profile: ProviderProfile | null;
  mine: AdmissionRequest[];
  inbox: AdmissionRequest[];
  problem: string | null;
  seen: string[];
  /** Set right after a successful submit, for the confirmation message. */
  justSubmittedId: string | null;
};

const SEEN_KEY = "warrior-within-seen-admission-updates";
function readSeen(): string[] {
  try {
    return JSON.parse(localStorage.getItem(SEEN_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export const useAdmissions = create<State>(() => ({
  focusId: null,
  ready: false,
  profile: null,
  mine: [],
  inbox: [],
  problem: null,
  seen: [],
  justSubmittedId: null,
}));

let backend: AdmissionBackend | null = null;
let stopWatch: (() => void) | null = null;
let started = false;

export async function refreshAdmissions() {
  if (!backend) return;
  try {
    const data = await backend.load();
    useAdmissions.setState({ ...data, ready: true, problem: null });
  } catch (error) {
    useAdmissions.setState({ ready: true, problem: (error as Error).message });
  }
}

function connect(next: AdmissionBackend | null) {
  stopWatch?.();
  stopWatch = null;
  backend = next;
  useAdmissions.setState({ ready: false, profile: null, mine: [], inbox: [], problem: null });
  if (!next) return;
  stopWatch = next.watch(() => void refreshAdmissions());
  void refreshAdmissions();
}

/** Connect once per page load (safe to call from any screen). */
export function startAdmissions() {
  if (started || typeof window === "undefined") return;
  started = true;
  useAdmissions.setState({ seen: readSeen() });
  if (accountsEnabled) {
    const fromUser = () => {
      const user = useAuthStore.getState().user;
      connect(user && !user.mustChangePassword ? phpAdmissions() : null);
    };
    onUserChange(fromUser);
    fromUser();
    return;
  }
  if (appConfig.dataSource !== "claude-preview") {
    connect(openDemoAdmissions(deviceStore()));
    return;
  }
  const claude = (window as unknown as { claude?: { use?: (name: string) => Promise<unknown> } }).claude;
  if (!claude?.use) {
    connect(openDemoAdmissions(deviceStore()));
    return;
  }
  void claude
    .use("db")
    .then((db) => connect(openDemoAdmissions(db ? claudeStore(db as Parameters<typeof claudeStore>[0]) : deviceStore())))
    .catch(() => connect(openDemoAdmissions(deviceStore())));
}

async function run<T>(action: () => Promise<T>): Promise<{ data?: T; error?: string }> {
  if (!backend) return { error: "Still connecting. Please try again in a moment." };
  try {
    const data = await action();
    await refreshAdmissions();
    return { data };
  } catch (error) {
    return { error: (error as Error).message || "That didn't save. Please try again." };
  }
}

export function newClientKey() {
  return `k-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

export async function submitAdmission(input: NewAdmission) {
  const result = await run(() => backend!.create(input));
  if (result.data) {
    useAdmissions.setState({ justSubmittedId: result.data.id });
    // The member's own submission is not a "notification" to them.
    markSeen(result.data.events.map((e) => eventKey(result.data!.id, e)));
  }
  return result;
}

export async function providerAct(id: string, action: ProviderAction, message = "") {
  const result = await run(() => backend!.act(id, action, message));
  // With accounts the server writes the member's inbox message itself, inside the same step.
  if (!accountsEnabled && result.data) {
    const event = result.data.events[result.data.events.length - 1];
    const text = event ? admissionMessage(result.data, event) : null;
    if (text) void addDemoMessage({ category: "admission", title: ADMISSION_TITLE, body: text.body, statusLabel: text.status, linkType: "admission", linkId: result.data.id }, `admission:${result.data.id}:event:${event!.id}`);
  }
  return result;
}

/** Same wording as backend/app/Services/MessageService.php. */
export function admissionMessage(req: AdmissionRequest, event: AdmissionEvent): { status: string; body: string } | null {
  const short = req.serviceLabel.split(" (")[0];
  const who = (event.by.includes(" · ") ? event.by.split(" · ").pop() : event.by) || "The Warrior Within team";
  const quote = event.message.trim() ? `\n\nResponse from ${who}: “${event.message.trim()}”` : "";
  switch (event.type) {
    case "review_started":
      return { status: "Under Review", body: `${who} has started reviewing your ${short} admission request.\n\nStatus: Under Review. You'll get another message when they respond.` };
    case "more_info":
      return { status: "More Information Requested", body: `${who} needs more information about your ${short} admission request.${quote}\n\nStatus: More Information Requested.\nNext step: open your admission request and send your reply.` };
    case "accepted":
      return {
        status: "Referral Accepted",
        body: `Your ${short} admission referral has been accepted for review and follow-up by ${who}.${quote}\n\nStatus: Referral Accepted. This is not an admission or a guaranteed place.\nNext step: ${who} will contact you to schedule an intake appointment. Admission depends on that intake and on availability.\n\nOpen your admission request to see the provider's response and next steps.`,
      };
    case "declined":
      return { status: "Declined", body: `${who} is not able to accept your ${short} admission request.${quote}\n\nStatus: Declined.\nNext steps: you can request another provider, or choose “Help me find a provider” so the request goes to every provider offering this service.` };
    default:
      return null;
  }
}
export const replyToProvider = (id: string, message: string) => run(() => backend!.act(id, "reply", message));
export const resetAdmissions = () => run(() => backend!.reset());
export const clearJustSubmitted = () => useAdmissions.setState({ justSubmittedId: null });
export const focusAdmission = (id: string | null) => useAdmissions.setState({ focusId: id });

// ---------- member notifications ----------

export function eventKey(requestId: string, event: AdmissionEvent) {
  return `${requestId}:${event.id}`;
}

export function markSeen(keys: string[]) {
  const seen = useAdmissions.getState().seen;
  const next = [...new Set([...seen, ...keys])].slice(-500);
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  useAdmissions.setState({ seen: next });
}

const NOTIFY: Partial<Record<AdmissionEvent["type"], string>> = {
  review_started: "Admission Request Under Review",
  more_info: "Provider Requested More Information",
  accepted: "Provider Accepted Your Referral",
  declined: "Admission Request Declined",
};

export type AdmissionNotice = { key: string; requestId: string; title: string; text: string; keys: string[] };

/** Marks every update on one request as seen (used when its newest update is dismissed or its message is opened). */
export function markRequestSeen(requestId: string) {
  const req = useAdmissions.getState().mine.find((r) => r.id === requestId);
  if (req) markSeen(req.events.map((e) => eventKey(req.id, e)));
}

/** The newest provider update on the member's own requests that they haven't seen yet. */
export function unseenNotice(mine: AdmissionRequest[], seen: string[]): AdmissionNotice | null {
  let best: { req: AdmissionRequest; event: AdmissionEvent } | null = null;
  for (const req of mine) {
    // Only a request's latest update can notify; older ones are out of date.
    const latest = [...req.events].reverse().find((e) => NOTIFY[e.type]);
    if (!latest || seen.includes(eventKey(req.id, latest))) continue;
    if (!best || latest.at > best.event.at) best = { req, event: latest };
  }
  if (!best) return null;
  const { req, event } = best;
  const who = event.by;
  const text =
    event.type === "accepted"
      ? `${who} accepted your ${req.serviceLabel} referral. Next: an intake appointment. This is not yet an admission.`
      : event.type === "more_info"
        ? `${who} has a question about your ${req.serviceLabel} request. Tap to reply.`
        : event.type === "declined"
          ? `${who} couldn't take your ${req.serviceLabel} request. Tap for next steps.`
          : `${who} is reviewing your ${req.serviceLabel} request.`;
  return { key: eventKey(req.id, event), requestId: req.id, title: NOTIFY[event.type]!, text, keys: req.events.map((e) => eventKey(req.id, e)) };
}

/** Plain-language status and next steps for the member. */
export function memberStatus(req: AdmissionRequest): { label: string; next: string } {
  const where = req.responderFacilityName ?? req.facilityName ?? "the provider";
  switch (req.status) {
    case "submitted":
      return {
        label: "Submitted",
        next: req.routing === "network" ? `Sent to providers who offer ${req.serviceLabel}. You'll be notified when one responds.` : `Sent to ${req.facilityName}. You'll be notified when they respond.`,
      };
    case "under_review":
      return { label: "Under Review", next: "A provider is reviewing your request." };
    case "more_info":
      return { label: "More Information Requested", next: "Please answer the provider's question below." };
    case "accepted":
      return {
        label: "Referral Accepted",
        next: `${where} accepted your referral. Next step: they will contact you to schedule an intake appointment. Admission depends on that intake and on availability. Accepting the referral is not a guarantee of admission or placement.`,
      };
    case "declined":
      return { label: "Declined", next: "You can request another provider, or choose \"Help me find a provider\" so the request goes to every provider offering this service." };
  }
}

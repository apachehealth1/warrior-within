/**
 * Centralized admission requests (fictional):
 * - MyAdmissionsScreen: the member's requests, status, provider responses, replies
 * - AdmissionBanner: the member's in-app notification
 * - AdmissionDashboard: the provider's "Admission Requests" (incoming list, details, history, actions)
 * Built from the app's existing header, card, button and field styles.
 */
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Head } from "@/components/more-screens";
import { Screen } from "@/components/shell";
import type { AdminUser } from "@/services/admin";
import {
  FACILITIES,
  SERVICES,
  clearJustSubmitted,
  eventKey,
  focusAdmission,
  markSeen,
  memberStatus,
  providerAct,
  replyToProvider,
  serviceLabel,
  startAdmissions,
  unseenNotice,
  useAdmissions,
  type AdmissionEvent,
  type AdmissionRequest,
  type AdmissionStatus,
  type ProviderAction,
} from "@/services/admissions";
import { isMine, updateKey, useRides } from "@/services/rides";

const STATUS_LABEL: Record<AdmissionStatus, string> = {
  submitted: "Submitted",
  under_review: "Under Review",
  more_info: "More Info Needed",
  accepted: "Referral Accepted",
  declined: "Declined",
};

const EVENT_LABEL: Record<AdmissionEvent["type"], string> = {
  submitted: "Request submitted",
  review_started: "Review started",
  more_info: "More information requested",
  member_reply: "Member replied",
  accepted: "Referral accepted",
  declined: "Declined",
  passed: "Passed (network request stays open for other providers)",
};

export function StatusPill({ status }: { status: AdmissionStatus }) {
  const style =
    status === "accepted" ? "bg-good text-white" : status === "declined" ? "bg-[#c44747] text-white" : status === "more_info" ? "bg-[#c8962e] text-white" : "bg-line text-ink";
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap ${style}`}>{STATUS_LABEL[status]}</span>;
}

function when(ms: number) {
  return new Date(ms).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}

export function History({ events }: { events: AdmissionEvent[] }) {
  return (
    <ol className="mt-2 flex flex-col gap-2 border-l-2 border-line pl-3">
      {events.map((event) => (
        <li key={String(event.id)}>
          <p className="font-semibold">{EVENT_LABEL[event.type]}</p>
          <p className="text-xs text-muted">
            {event.by} · {when(event.at)}
          </p>
          {event.message ? <p className="mt-1 whitespace-pre-wrap">“{event.message}”</p> : null}
        </li>
      ))}
    </ol>
  );
}

function ModeNote() {
  const problem = useAdmissions((s) => s.problem);
  return problem ? <p className="mt-2 text-center text-xs font-semibold text-[#c44747]">{problem}</p> : null;
}

// ---------------- Member: My Admission Requests ----------------

function MemberRequest({ req, focused = false }: { req: AdmissionRequest; focused?: boolean }) {
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(focused);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (focused) ref.current?.scrollIntoView({ block: "start" });
  }, [focused]);
  const status = memberStatus(req);
  const lastProvider = [...req.events].reverse().find((e) => ["more_info", "accepted", "declined"].includes(e.type));
  return (
    <article ref={ref} className={`card px-4 py-4 text-sm text-ink ${focused ? "ring-2 ring-teal" : ""}`} data-admission={req.id} data-focused={focused ? "true" : undefined}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-display text-lg leading-tight font-semibold">{req.serviceLabel}</p>
          <p className="text-xs text-muted">
            {req.facilityName ?? "Help me find a provider (sent to all who offer this service)"} · {when(req.createdAt)}
          </p>
        </div>
        <StatusPill status={req.status} />
      </div>
      <p className={`mt-3 ${req.status === "accepted" ? "panel px-3 py-3" : ""}`}>{status.next}</p>
      {lastProvider?.message ? (
        <p className="mt-2 rounded-2xl border border-line px-3 py-2">
          <span className="font-bold">{lastProvider.by}:</span> “{lastProvider.message}”
        </p>
      ) : null}
      {req.status === "more_info" ? (
        <form
          className="mt-3 flex flex-col gap-2"
          onSubmit={async (event) => {
            event.preventDefault();
            setBusy(true);
            setProblem(null);
            const result = await replyToProvider(req.id, reply);
            setBusy(false);
            if (result.error) setProblem(result.error);
            else setReply("");
          }}
        >
          <label className="font-bold" htmlFor={`reply-${req.id}`}>
            Your reply (fictional information only)
          </label>
          <textarea id={`reply-${req.id}`} className="field min-h-20" value={reply} maxLength={1000} onChange={(event) => setReply(event.target.value)} />
          <button className="btn slim" type="submit" disabled={busy || !reply.trim()}>
            {busy ? "Sending…" : "Send Reply"}
          </button>
          {problem ? <p className="font-semibold text-[#c44747]">{problem}</p> : null}
        </form>
      ) : null}
      <button className="mt-3 text-sm font-semibold text-teal underline" type="button" onClick={() => setShowHistory((v) => !v)}>
        {showHistory ? "Hide history" : "Show history"}
      </button>
      {showHistory ? <History events={req.events} /> : null}
    </article>
  );
}

export function MyAdmissionsScreen() {
  const mine = useAdmissions((s) => s.mine);
  const ready = useAdmissions((s) => s.ready);
  const justSubmittedId = useAdmissions((s) => s.justSubmittedId);
  const focusId = useAdmissions((s) => s.focusId);
  const justSubmitted = mine.find((r) => r.id === justSubmittedId);

  useEffect(() => {
    startAdmissions();
    return () => {
      clearJustSubmitted();
      focusAdmission(null);
    };
  }, []);

  // Opening this screen counts as seeing the updates already there. An update that arrives
  // while the member is watching still pops up as a notification (same as rides).
  const checked = useRef(false);
  useEffect(() => {
    if (checked.current || !ready) return;
    checked.current = true;
    markSeen(mine.flatMap((r) => r.events.map((e) => eventKey(r.id, e))));
  }, [ready, mine]);

  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-4">
        <Head title="My Admission Requests" sub="Treatment and recovery referrals" />
        <ModeNote />
        {justSubmitted ? (
          <div className="panel mt-4 px-4 py-3 text-sm" role="status">
            <p className="font-display text-lg font-semibold">Admission Request Submitted</p>
            <p>
              Your {justSubmitted.serviceLabel} request was sent{justSubmitted.facilityName ? ` to ${justSubmitted.facilityName}` : " to every provider who offers this service"}. You'll get a notification here when a provider responds.
            </p>
          </div>
        ) : null}
        {!ready ? (
          <p className="card mt-4 px-4 py-4 text-center text-sm text-ink">Loading your requests…</p>
        ) : mine.length === 0 ? (
          <div className="card mt-4 px-4 py-4 text-center text-sm text-ink">
            <p className="font-bold">You haven't sent any admission requests yet.</p>
            <p className="mt-1">Choose a program under Treatment Options or Recovery Housing to start one.</p>
          </div>
        ) : (
          <div className="mt-4 flex flex-col gap-3">
            {mine.map((req) => (
              <MemberRequest key={req.id} req={req} focused={req.id === focusId} />
            ))}
          </div>
        )}
        <p className="mt-3 text-center text-xs text-muted">A referral being accepted means the provider will contact you about an intake appointment. It is not an admission or a guaranteed place.</p>
        <Link to="/tools/$page" params={{ page: "treatment" }} className="btn mt-3 w-full">
          Treatment Options
        </Link>
      </div>
    </Screen>
  );
}

// ---------------- Member: notification banner ----------------

export function AdmissionBanner() {
  const mine = useAdmissions((s) => s.mine);
  const seen = useAdmissions((s) => s.seen);
  const rides = useRides((s) => s.rides);
  const rideSeen = useRides((s) => s.seenUpdates);
  const myRideIds = useRides((s) => s.myRideIds);
  const navigate = useNavigate();

  useEffect(() => {
    startAdmissions();
  }, []);

  const notice = unseenNotice(mine, seen);
  // One banner at a time: a ride update (already on screen) goes first.
  const rideBannerShowing = rides.some((r) => r.status !== "pending" && isMine(r, myRideIds) && !rideSeen.includes(updateKey(r)));
  if (!notice || rideBannerShowing) return null;
  return (
    <div className="ride-banner" role="status" aria-live="polite" data-admission-banner>
      <button
        type="button"
        className="ride-banner-body"
        onClick={() => {
          markSeen([notice.key]);
          void navigate({ to: "/tools/$page", params: { page: "admission-status" } });
        }}
      >
        <span className="font-display text-base font-semibold">{notice.title}</span>
        <span className="block text-sm">{notice.text}</span>
      </button>
      <button type="button" className="ride-banner-close" aria-label="Dismiss" onClick={() => markSeen([notice.key])}>
        ×
      </button>
    </div>
  );
}

// ---------------- Provider: Admission Requests dashboard ----------------

function ProviderDetail({ req, onBack }: { req: AdmissionRequest; onBack: () => void }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const open = ["submitted", "under_review", "more_info"].includes(req.status) && !req.passedByMe;
  const network = req.routing === "network";

  const act = async (action: ProviderAction, success: string) => {
    setBusy(true);
    setProblem(null);
    setDone(null);
    const result = await providerAct(req.id, action, message);
    setBusy(false);
    if (result.error) return setProblem(result.error);
    setMessage("");
    setDone(success);
  };

  return (
    <div data-detail={req.id}>
      <button className="btn ghost slim mt-3 w-full" type="button" onClick={onBack}>
        ‹ All Admission Requests
      </button>
      <article className="card mt-3 px-3 py-3 text-sm text-ink">
        <div className="flex items-start justify-between gap-2">
          <p className="font-display text-lg leading-tight font-semibold">{req.serviceLabel}</p>
          <StatusPill status={req.status} />
        </div>
        <p className="text-xs text-muted">
          {network ? "Network request: sent to every provider offering this service" : `Sent to ${req.facilityName}`} · Submitted {when(req.createdAt)}
        </p>
        <p className="mt-3 font-bold">Applicant (fictional)</p>
        <p>Name: {req.applicantName}</p>
        <p>Date of Birth: {req.applicantDob || "—"}</p>
        <p>Preferred Start: {req.preferredStart || "—"}</p>
        <p className="mt-2 font-bold">What They Are Looking For</p>
        <p className="whitespace-pre-wrap">{req.reason}</p>
        {req.responderFacilityName && !open ? <p className="mt-2 font-semibold">Answered by: {req.responderFacilityName}</p> : null}
        <p className="mt-3 font-bold">History</p>
        <History events={req.events} />
      </article>
      {req.passedByMe ? <p className="mt-3 text-center text-sm font-semibold text-ink">You passed on this request. It stays open for other providers.</p> : null}
      {open ? (
        <article className="card mt-3 flex flex-col gap-2 px-3 py-3 text-sm text-ink">
          {req.status === "submitted" ? (
            <button className="btn ghost slim w-full" type="button" disabled={busy} onClick={() => void act("review", "Marked Under Review. The member has been notified.")}>
              Mark Under Review
            </button>
          ) : null}
          <label className="font-bold" htmlFor="provider-response">
            Response or Explanation
          </label>
          <textarea
            id="provider-response"
            className="field min-h-24"
            maxLength={1000}
            value={message}
            placeholder="Required to decline or to ask for more information. Fictional details only."
            onChange={(event) => setMessage(event.target.value)}
          />
          <p className="text-xs text-muted">Accepting is a referral acceptance: you will contact the member about an intake appointment. It is not an admission.</p>
          <div className="grid grid-cols-3 gap-2">
            <button className="btn ghost slim" type="button" disabled={busy} onClick={() => void act("more-info", "Question sent to the member.")}>
              Request More Info
            </button>
            <button className="btn alert slim" type="button" disabled={busy} onClick={() => void act("decline", network ? "You passed. Other providers can still respond." : "Request declined.")}>
              {network ? "Decline (Pass)" : "Decline"}
            </button>
            <button className="btn slim" type="button" disabled={busy} onClick={() => void act("accept", "Referral accepted. The member has been notified.")}>
              Accept Referral
            </button>
          </div>
        </article>
      ) : null}
      {problem ? <p className="mt-3 text-center text-sm font-semibold text-[#c44747]" role="alert">{problem}</p> : null}
      {done ? <p className="mt-3 text-center text-sm font-semibold text-good">{done}</p> : null}
    </div>
  );
}

export function AdmissionDashboard() {
  const inbox = useAdmissions((s) => s.inbox);
  const profile = useAdmissions((s) => s.profile);
  const ready = useAdmissions((s) => s.ready);
  const [filter, setFilter] = useState<"open" | "all">("open");
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    startAdmissions();
  }, []);

  const list = useMemo(
    () => inbox.filter((r) => filter === "all" || (["submitted", "under_review", "more_info"].includes(r.status) && !r.passedByMe)),
    [inbox, filter],
  );
  const current = inbox.find((r) => r.id === selected);

  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-4">
        <Head title="Admission Requests" sub="Referrals routed to you (fictional)" />
        <ModeNote />
        <p className="card mt-3 px-3 py-2 text-xs text-ink">
          {profile?.facilityName || profile?.categories.length ? (
            <>
              Receiving for: <span className="font-bold">{profile?.facilityName ?? "no facility"}</span>
              {profile && profile.categories.length ? ` · Services: ${profile.categories.map((c) => serviceLabel(c).split(" (")[0]).join(", ")}` : ""}
            </>
          ) : (
            "No facility or services are assigned to your account yet, so no requests are routed to you. Ask the demo administrator."
          )}
        </p>
        {current ? (
          <ProviderDetail req={current} onBack={() => setSelected(null)} />
        ) : (
          <>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button className={`btn slim ${filter === "open" ? "" : "ghost"}`} type="button" onClick={() => setFilter("open")}>
                Needs Response ({inbox.filter((r) => ["submitted", "under_review", "more_info"].includes(r.status) && !r.passedByMe).length})
              </button>
              <button className={`btn slim ${filter === "all" ? "" : "ghost"}`} type="button" onClick={() => setFilter("all")}>
                All ({inbox.length})
              </button>
            </div>
            {!ready ? <p className="card mt-3 px-4 py-4 text-center text-sm text-ink">Loading requests…</p> : null}
            {ready && list.length === 0 ? (
              <p className="card mt-3 px-4 py-4 text-center text-sm text-ink">{filter === "open" ? "No requests need a response right now." : "No admission requests yet."}</p>
            ) : null}
            <ul className="mt-3 flex flex-col gap-2">
              {list.map((req) => (
                <li key={req.id}>
                  <button type="button" className="card block w-full px-3 py-3 text-left text-sm text-ink" data-request={req.id} onClick={() => setSelected(req.id)}>
                    <span className="flex items-start justify-between gap-2">
                      <span className="font-bold">{req.applicantName}</span>
                      <StatusPill status={req.status} />
                    </span>
                    <span className="block">{req.serviceLabel}</span>
                    <span className="block text-xs text-muted">
                      {req.routing === "network" ? "Network request" : `To ${req.facilityName}`} · {when(req.createdAt)}
                      {req.passedByMe ? " · You passed" : ""}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Screen>
  );
}

// ---------------- Administrator: routing settings and oversight ----------------


/** Facility + service categories for one provider or admin account. */
export function ProviderRouting({ user, busy, onSave }: { user: AdminUser; busy: boolean; onSave: (facilityId: string | null, categories: string[]) => void }) {
  const [facilityId, setFacilityId] = useState(user.providerProfile?.facilityId ?? "");
  const [categories, setCategories] = useState<string[]>(user.providerProfile?.categories ?? []);
  const changed = facilityId !== (user.providerProfile?.facilityId ?? "") || categories.join() !== (user.providerProfile?.categories ?? []).join();
  return (
    <div className="mt-2 rounded-2xl border border-line px-3 py-2" data-routing={user.email}>
      <p className="font-bold">Admission routing</p>
      <label className="mt-1 block">
        Facility
        <select
          className="field mt-1"
          value={facilityId}
          onChange={(event) => {
            const id = event.target.value;
            setFacilityId(id);
            const facility = FACILITIES.find((f) => f.id === id);
            if (facility && categories.length === 0) setCategories(facility.categories);
          }}
        >
          <option value="">No facility</option>
          {FACILITIES.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>
      </label>
      <fieldset className="mt-2">
        <legend className="text-xs text-muted">Receives “help me find a provider” requests for:</legend>
        {SERVICES.map((service) => (
          <label key={service.id} className="mt-1 flex items-center gap-2">
            <input
              type="checkbox"
              checked={categories.includes(service.id)}
              onChange={(event) => setCategories((c) => (event.target.checked ? [...c, service.id] : c.filter((x) => x !== service.id)))}
            />
            {service.label}
          </label>
        ))}
      </fieldset>
      <button className="btn slim mt-2 w-full" type="button" disabled={busy || !changed} onClick={() => onSave(facilityId || null, categories)}>
        Save Routing
      </button>
    </div>
  );
}

export function AdminAdmissions({ requests }: { requests: AdmissionRequest[] }) {
  const [waitingOnly, setWaitingOnly] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const shown = waitingOnly ? requests.filter((r) => r.waitingForResponse) : requests;
  const waiting = requests.filter((r) => r.waitingForResponse).length;
  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        <button className={`btn slim ${waitingOnly ? "ghost" : ""}`} type="button" onClick={() => setWaitingOnly(false)}>
          All ({requests.length})
        </button>
        <button className={`btn slim ${waitingOnly ? "" : "ghost"}`} type="button" onClick={() => setWaitingOnly(true)}>
          No Response Yet ({waiting})
        </button>
      </div>
      {shown.length === 0 ? <p>{waitingOnly ? "Every request has had a provider response." : "No admission requests yet."}</p> : null}
      <ul className="flex flex-col gap-2">
        {shown.map((r) => (
          <li key={r.id} className="rounded-2xl border border-line px-3 py-3" data-admin-admission={r.id}>
            <p className="flex items-start justify-between gap-2">
              <span className="font-bold">{r.applicantName}</span>
              <StatusPill status={r.status} />
            </p>
            <p>{r.serviceLabel}</p>
            <p className="text-xs text-muted">
              {r.routing === "network" ? "Network request" : `To ${r.facilityName}`} · {when(r.createdAt)}
            </p>
            <p className="mt-1 text-xs">
              <span className="font-bold">Received by:</span> {r.recipients && r.recipients.length ? r.recipients.join("; ") : "nobody yet (no provider is set up for this)"}
            </p>
            {r.responderFacilityName ? (
              <p className="text-xs">
                <span className="font-bold">Answered by:</span> {r.responderFacilityName}
              </p>
            ) : null}
            {r.waitingForResponse ? (
              <p className="text-xs font-semibold text-[#c44747]">No provider response yet · waiting {formatWait(r.waitingSinceMinutes ?? 0)}</p>
            ) : null}
            <button className="mt-1 text-xs font-semibold text-teal underline" type="button" onClick={() => setOpen(open === r.id ? null : r.id)}>
              {open === r.id ? "Hide history" : "Show history"}
            </button>
            {open === r.id ? <History events={r.events} /> : null}
          </li>
        ))}
      </ul>
    </>
  );
}

function formatWait(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  if (minutes < 60 * 48) return `${Math.floor(minutes / 60)} h`;
  return `${Math.floor(minutes / 1440)} days`;
}

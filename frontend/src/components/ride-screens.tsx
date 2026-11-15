/**
 * NEMT ride workflow screens (fictional demo data only):
 * - RideStatusScreen: the patient's "My Ride Status"
 * - TransportationScreen: the transportation provider's "Ride alerts for your drivers" (PDF page 35)
 * - RideBanner: the patient's in-app notification when a ride is accepted or declined
 */
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Screen } from "@/components/shell";
import { Head } from "@/components/more-screens";
import { hasRole, useAuth } from "@/services/auth";
import {
  isMine,
  markSeen,
  resetDemo,
  selectRide,
  startRides,
  updateKey,
  useRides,
  type SharedRide,
} from "@/services/rides";

function ModeNote() {
  const mode = useRides((s) => s.mode);
  const problem = useRides((s) => s.problem);
  const text =
    problem ??
    (mode === "shared"
      ? "Demo mode · fictional data · shared live between devices"
      : mode === "this-device"
        ? "Demo mode · fictional data · saved on this device"
        : "Connecting to demo data…");
  return <p className="mt-2 text-center text-xs font-semibold text-muted">{text}</p>;
}

function StatusPill({ status }: { status: SharedRide["status"] }) {
  const style =
    status === "accepted" ? "bg-good text-white" : status === "declined" ? "bg-[#c44747] text-white" : "bg-line text-ink";
  const label = status === "accepted" ? "Accepted" : status === "declined" ? "Declined" : "Pending";
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${style}`}>{label}</span>;
}

function TripLines({ ride }: { ride: SharedRide }) {
  return (
    <>
      <p>Pickup: {ride.pickup}</p>
      <p>Drop-off: {ride.dropoff}</p>
      <p>Date: {ride.date}</p>
      <p>Time: {ride.time}</p>
    </>
  );
}

// ---------------- Patient: My Ride Status ----------------

export function RideStatusScreen() {
  const rides = useRides((s) => s.rides);
  const mine = useRides((s) => s.myRideIds);
  const mode = useRides((s) => s.mode);
  const myRides = rides.filter((ride) => isMine(ride, mine));

  useEffect(() => {
    startRides();
  }, []);

  // Opening this screen counts as seeing decisions that were already made.
  // A decision that arrives while the patient is watching still pops up as a notification.
  const checked = useRef(false);
  useEffect(() => {
    if (checked.current || mode === "connecting") return;
    checked.current = true;
    myRides.filter((ride) => ride.status !== "pending").forEach(markSeen);
  }, [mode, myRides]);

  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-4">
        <Head title="My Ride Status" sub="Non-Emergency Medical Transportation" />
        <ModeNote />
        {mode === "connecting" ? (
          <p className="card mt-4 px-4 py-4 text-center text-sm text-ink">Checking for your ride requests…</p>
        ) : myRides.length === 0 ? (
          <div className="card mt-4 px-4 py-4 text-center text-sm text-ink">
            <p className="font-bold">You have no ride requests yet.</p>
            <p className="mt-1">When you request a ride, you can check its status here.</p>
          </div>
        ) : (
          <div className="mt-4 flex flex-col gap-3">
            {myRides.map((ride) => (
              <article key={ride.id} className="card px-4 py-4 text-sm text-ink" data-ride={ride.id}>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-xl font-semibold">Ride on {ride.date}</p>
                  <StatusPill status={ride.status} />
                </div>
                {ride.status === "pending" ? (
                  <p className="mt-2 font-semibold text-teal">Your request is pending. Waiting for a transportation provider to respond.</p>
                ) : null}
                {ride.status === "accepted" ? (
                  <div className="panel mt-3 px-3 py-3">
                    <p className="font-display text-lg font-semibold">Ride Confirmed</p>
                    <p>Company: {ride.company}</p>
                    <p>Driver: {ride.driver}</p>
                    <p>Vehicle: {ride.vehicle}</p>
                    <p>Pickup: {ride.pickupWindow ?? ride.time}</p>
                    <p>Company phone: {ride.companyPhone}</p>
                    <p className="mt-1">Please be ready at your pickup location.</p>
                  </div>
                ) : null}
                {ride.status === "declined" ? (
                  <div className="mt-3 rounded-2xl border border-[#c44747] px-3 py-3">
                    <p className="font-bold text-[#c44747]">{ride.company ?? "The provider"} couldn't take this ride.</p>
                    {ride.declineReason ? <p className="mt-1">Reason: {ride.declineReason}</p> : null}
                    <p className="mt-1">Please request another time or choose another provider.</p>
                  </div>
                ) : null}
                <div className="mt-3">
                  <TripLines ride={ride} />
                </div>
              </article>
            ))}
          </div>
        )}
        <Link to="/tools/$page" params={{ page: "ride" }} className="btn mt-4 w-full">
          Request Another Ride
        </Link>
        <Link to="/tools/$page" params={{ page: "nemt" }} className="btn ghost mt-2 w-full">
          Back to NEMT Services
        </Link>
      </div>
    </Screen>
  );
}

// ---------------- Patient: in-app notification ----------------

export function RideBanner() {
  const rides = useRides((s) => s.rides);
  const mine = useRides((s) => s.myRideIds);
  const seen = useRides((s) => s.seenUpdates);
  const navigate = useNavigate();

  useEffect(() => {
    startRides();
  }, []);

  const ride = rides.find((item) => isMine(item, mine) && item.status !== "pending" && !seen.includes(updateKey(item)));
  if (!ride) return null;
  const accepted = ride.status === "accepted";

  return (
    <div className="ride-banner" role="status" aria-live="polite">
      <button
        type="button"
        className="ride-banner-body"
        onClick={() => {
          markSeen(ride);
          void navigate({ to: "/tools/$page", params: { page: "ride-status" } });
        }}
      >
        <span className="font-display text-base font-semibold">{accepted ? "Ride Confirmed" : "Ride Request Declined"}</span>
        <span className="block text-sm">
          {accepted
            ? `${ride.company}: ${ride.driver} will pick you up ${ride.date} at ${ride.time}.`
            : `${ride.company ?? "The provider"} couldn't take your ${ride.date} ride. Tap to see options.`}
        </span>
      </button>
      <button type="button" className="ride-banner-close" aria-label="Dismiss" onClick={() => markSeen(ride)}>
        ×
      </button>
    </div>
  );
}

// ---------------- Provider: Transportation (PDF page 35) ----------------

export function TransportationScreen() {
  const rides = useRides((s) => s.rides);
  const selectedId = useRides((s) => s.selectedId);
  const mode = useRides((s) => s.mode);
  const navigate = useNavigate();
  const [confirmReset, setConfirmReset] = useState(false);
  // Reset Demo clears everyone's rides, so it's for administrators (everyone in the open preview demo).
  const canReset = hasRole(useAuth(), "admin");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    startRides();
  }, []);

  // A brand-new request coming in becomes the one on screen (it's a ride alert).
  const known = useRef<Set<string> | null>(null);
  useEffect(() => {
    if (mode === "connecting") return;
    const ids = new Set(rides.map((item) => item.id));
    if (known.current) {
      const arrived = rides.find((item) => !known.current!.has(item.id) && item.status === "pending");
      if (arrived) selectRide(arrived.id);
    } else {
      // Opening the screen: if a request is waiting, show the newest one first.
      const waiting = rides.find((item) => item.status === "pending");
      const current = rides.find((item) => item.id === useRides.getState().selectedId);
      if (waiting && current?.status !== "pending") selectRide(waiting.id);
    }
    known.current = ids;
  }, [mode, rides]);

  const ride = rides.find((item) => item.id === selectedId) ?? rides.find((item) => item.status === "pending") ?? rides[0];
  const showRequest = (id: string) => {
    selectRide(id);
    void navigate({ to: "/tools/$page", params: { page: "ride-review" } });
  };

  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-4">
        <Head title="Transportation" sub="Ride alerts for your drivers" />
        <ModeNote />

        {ride ? (
          <>
            <p className="card mt-4 px-4 py-3 text-sm text-ink">
              {ride.status === "accepted"
                ? "This ride is accepted. The member has been told to be ready."
                : ride.status === "declined"
                  ? "This ride is declined. The member has been asked to request another time."
                  : "This ride is waiting for your answer."}
            </p>
            <article className="card mt-3 px-4 py-4 text-sm leading-relaxed text-ink">
              <p className="font-bold">Rider</p>
              <p>{ride.name}</p>
              <p>Date of birth: {ride.dob}</p>
              <p>AHCCCS ID: {ride.ahcccsId}</p>
              <p className="mt-2 font-bold">Trip</p>
              <TripLines ride={ride} />
              <p>Reason: {ride.reason}</p>
              <p className="mt-2 font-bold">Needs</p>
              <p>Medical appointment: {ride.medical}</p>
              <p>Wheelchair: {ride.wheelchair}</p>
              <p>Notes: {ride.instructions}</p>
              {ride.status === "accepted" ? (
                <>
                  <p className="mt-2 font-bold">Assigned</p>
                  <p>
                    {ride.driver} · {ride.company}
                  </p>
                  <p>{ride.vehicle}</p>
                </>
              ) : null}
              <p className="mt-2">About 8.5 miles · 20 minutes · $35.00, AHCCCS reimbursable</p>
            </article>
            <button className="btn mt-3 w-full" type="button" onClick={() => showRequest(ride.id)}>
              Show the request again
            </button>
          </>
        ) : (
          <div className="card mt-4 px-4 py-4 text-center text-sm text-ink">
            <p className="font-bold">No ride requests yet.</p>
            <p className="mt-1">New requests from members appear here automatically.</p>
          </div>
        )}

        {rides.length > 0 ? (
          <article className="card mt-4 px-3 py-3 text-sm text-ink">
            <p className="px-1 font-bold">Incoming Requests ({rides.length})</p>
            <ul className="mt-2 flex flex-col gap-2">
              {rides.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    data-ride={item.id}
                    className={`w-full rounded-2xl border px-3 py-2 text-left ${item.id === ride?.id ? "border-teal bg-white" : "border-line"}`}
                    onClick={() => selectRide(item.id)}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-bold">{item.name}</span>
                      <StatusPill status={item.status} />
                    </span>
                    <span className="block text-xs text-muted">
                      {item.date} at {item.time} · to {item.dropoff.split(",")[0]}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </article>
        ) : null}

        {canReset ? <div className="mt-4">
          {confirmReset ? (
            <div className="card px-4 py-3 text-center text-sm text-ink">
              <p className="font-bold">Clear all demo ride requests?</p>
              <p className="mt-1">This removes every demo ride {mode === "shared" ? "on all devices" : "on this device"}.</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  className="btn alert slim"
                  type="button"
                  onClick={async () => {
                    const error = await resetDemo();
                    setConfirmReset(false);
                    setMessage(error ?? "Demo reset. Ready for a fresh demonstration.");
                  }}
                >
                  Yes, reset
                </button>
                <button className="btn ghost slim" type="button" onClick={() => setConfirmReset(false)}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button className="btn ghost slim w-full" type="button" onClick={() => { setMessage(null); setConfirmReset(true); }}>
              Reset Demo
            </button>
          )}
          {message ? <p className="mt-2 text-center text-sm font-semibold text-ink">{message}</p> : null}
        </div> : null}
      </div>
    </Screen>
  );
}


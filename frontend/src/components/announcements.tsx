import { useNavigate, useRouterState } from "@tanstack/react-router";
import { BriefcaseBusiness, Clock, Feather, HandHeart, MailOpen, MapPin, Megaphone, Phone, Wrench } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Back, Screen } from "@/components/shell";
import { ANNOUNCEMENTS, findAnnouncement, popupKey } from "@/lib/announcements";
import { useApp } from "@/lib/store";

/**
 * Ads marked unread during this visit. Their pop-up waits until the app is opened again (or someone
 * signs in), so "Mark as Unread" sets up the next demo without the pop-up jumping straight back up.
 */
const waitForNextVisit = new Set<string>();

/** Screens where a pop-up would get in the way. */
const NO_POPUP = /^\/(sign-in|register|setup|change-password|messages\/ad-)/;

export function SponsoredTag() {
  return (
    <span className="rounded-full bg-line px-2 py-0.5 text-[10px] font-bold tracking-wide text-teal uppercase">Sponsored</span>
  );
}

/** One-time pop-up for each sponsored message this person hasn't seen yet. */
export function AnnouncementPopup() {
  const read = useApp((s) => s.read);
  const markRead = useApp((s) => s.markRead);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const viewRef = useRef<HTMLButtonElement>(null);

  // A short pause after the app opens, so the pop-up doesn't flash during loading.
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  const ad = ANNOUNCEMENTS.find((item) => !read[popupKey(item.id)] && !read[item.id] && !waitForNextVisit.has(item.id));
  const show = ready && ad && !NO_POPUP.test(path);
  useEffect(() => {
    if (show) viewRef.current?.focus();
  }, [show]);
  if (!show || !ad) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(22,48,68,0.45)] p-6" role="dialog" aria-modal="true" aria-labelledby="ad-popup-title" data-ad-popup>
      <div className="card w-full max-w-sm px-5 py-5 text-center text-ink">
        <div className="flex items-center justify-center gap-2">
          <Megaphone size={18} className="text-teal" />
          <SponsoredTag />
        </div>
        <p id="ad-popup-title" className="mt-2 font-display text-2xl leading-tight font-semibold">
          New message from {ad.sponsor}
        </p>
        <p className="mt-1 text-xs font-semibold text-muted">{ad.location}</p>
        <p className="mt-2 text-sm">{ad.headline}</p>
        <button
          ref={viewRef}
          className="btn mt-4 w-full"
          type="button"
          onClick={() => {
            markRead(popupKey(ad.id));
            void navigate({ to: "/messages/$id", params: { id: ad.id } });
          }}
        >
          View Message
        </button>
        <button className="mt-3 w-full text-center text-sm font-semibold text-ink" type="button" onClick={() => markRead(popupKey(ad.id))}>
          Not Now
        </button>
      </div>
    </div>
  );
}

const HIGHLIGHT_ICONS = [Feather, HandHeart, Wrench, BriefcaseBusiness];

/** The full sponsored message, opened from the inbox or the pop-up. */
export function AdMessage({ id }: { id: string }) {
  const ad = findAnnouncement(id);
  const markRead = useApp((s) => s.markRead);
  const markUnread = useApp((s) => s.markUnread);
  const admission = useApp((s) => s.admission);
  const setAdmission = useApp((s) => s.setAdmission);
  const navigate = useNavigate();

  useEffect(() => {
    if (!ad) return;
    markRead(ad.id);
    markRead(popupKey(ad.id));
  }, [ad, markRead]);

  if (!ad) {
    return (
      <Screen>
        <div className="px-5 pt-6">
          <Back to="/messages" label="Messages" />
          <p className="mt-6 text-ink">That message is not here.</p>
        </div>
      </Screen>
    );
  }
  return (
    <Screen>
      <div className="px-4 pt-5 pb-8">
        <Back to="/messages" label="Messages" />
        <div className="mt-3 flex items-center gap-2">
          <SponsoredTag />
          <span className="text-xs text-muted">Advertisement</span>
        </div>
        <h1 className="mt-1 font-display text-3xl font-semibold text-ink">{ad.sponsor}</h1>
        <p className="text-sm text-muted">{ad.location}</p>

        <div className="card mt-4 px-4 py-4 text-sm leading-relaxed text-ink" data-ad-body>
          <p className="font-display text-xl leading-snug font-semibold">{ad.headline}</p>
          <p className="mt-2">{ad.intro}</p>
          <ul className="mt-3 flex flex-col gap-3">
            {ad.highlights.map((item, index) => {
              const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length];
              return (
                <li key={item.title} className="flex gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-line text-teal">
                    <Icon size={17} />
                  </span>
                  <span>
                    <span className="block font-bold">{item.title}</span>
                    {item.text}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3">{ad.closing}</p>
          <div className="mt-3 border-t border-line pt-3">
            <p className="flex items-center gap-1.5"><MapPin size={15} className="shrink-0 text-teal" />{ad.address}</p>
            <p className="mt-1 flex items-center gap-1.5"><Clock size={15} className="shrink-0 text-teal" />{ad.hours}</p>
            <p className="mt-1 flex items-center gap-1.5"><Phone size={15} className="shrink-0 text-teal" /><span className="font-semibold">{ad.phone}</span></p>
          </div>
        </div>

        <button
          className="btn mt-4 w-full"
          type="button"
          onClick={() => {
            // Opens the same intake form as the other clinics, with this clinic selected.
            setAdmission({
              ...admission,
              house: ad.sponsor,
              serviceType: ad.serviceType,
              facilityId: ad.facilityId,
              suggested: { facilityId: ad.facilityId, reason: ad.requestText },
              status: "idle",
            });
            void navigate({ to: "/tools/$page", params: { page: "admission" } });
          }}
        >
          {ad.cta}
        </button>
        <button
          className="mx-auto mt-3 flex items-center gap-1.5 text-sm font-semibold text-ink"
          type="button"
          onClick={() => {
            markUnread(ad.id);
            markUnread(popupKey(ad.id));
            waitForNextVisit.add(ad.id);
            void navigate({ to: "/messages" });
          }}
        >
          <MailOpen size={16} className="text-teal" /> Mark as Unread
        </button>
        <p className="mt-3 text-center text-xs text-muted">
          Sponsored message. Fictional demonstration advertiser, address and 555 phone number.
        </p>
      </div>
    </Screen>
  );
}

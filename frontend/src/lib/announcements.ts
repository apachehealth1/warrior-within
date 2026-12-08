/**
 * Sponsored messages (advertisements) shown to every user: a one-time pop-up, then a message at
 * the top of the Messages inbox.
 * FICTIONAL demonstration content: invented address and 555 phone number.
 * To add another advertiser, add an entry below with a new id starting with "ad-".
 */

export type Announcement = {
  /** Must start with "ad-" (used in the message address /messages/ad-…). */
  id: string;
  sponsor: string;
  location: string;
  /** Short line shown in the pop-up and the inbox. */
  headline: string;
  time: string;
  intro: string;
  highlights: { title: string; text: string }[];
  closing: string;
  address: string;
  phone: string;
  hours: string;
  cta: string;
  /** The advertiser as a provider in the admissions system (services/admissions/facilities.ts). */
  facilityId: string;
  serviceType: "bhrf" | "residential" | "iop" | "outpatient" | "counseling";
  /** Pre-written text for the intake form; the member can change it. */
  requestText: string;
};

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ad-high-spirits",
    sponsor: "High Spirits Clinic",
    location: "Tempe, AZ",
    headline: "Now open in Tempe: traditional healing, equine therapy & job training",
    time: "New",
    intro:
      "High Spirits Clinic has opened its doors in Tempe! We bring together traditional healing and modern recovery care, so you can heal in body, mind and spirit, and build a future you're proud of.",
    highlights: [
      {
        title: "Traditional Healing",
        text: "Talking circles, smudging, sweat lodge ceremonies and guidance from respected cultural healers, offered alongside counseling.",
      },
      {
        title: "Equine-Assisted Therapy",
        text: "Work with our horses and certified equine therapists to build trust, calm and confidence. No riding experience needed.",
      },
      {
        title: "Workforce Skills Training",
        text: "Hands-on classes in construction basics, food handling, customer service and computer skills, with certificates you can show employers.",
      },
      {
        title: "Job Placement Help",
        text: "Résumé help, interview practice and introductions to recovery-friendly employers across the Valley.",
      },
    ],
    closing: "Most services are covered by AHCCCS. Walk-ins welcome; families are encouraged to join.",
    address: "2250 E. Spirit Horse Way, Tempe, AZ",
    phone: "(480) 555-0177",
    hours: "Mon–Sat, 8:00 AM–6:00 PM",
    cta: "Request More Information",
    facilityId: "high-spirits",
    serviceType: "outpatient",
    requestText:
      "I saw your message in Warrior Within and would like more information about High Spirits Clinic, especially traditional healing, equine-assisted therapy, and workforce skills training with job placement help.",
  },
];

export function findAnnouncement(id: string): Announcement | undefined {
  return ANNOUNCEMENTS.find((ad) => ad.id === id);
}

/**
 * Ads marked unread during this visit. Their pop-up waits until the next visit: the app being opened
 * again, or the next sign-in (signing out clears this list).
 */
export const waitForNextVisit = new Set<string>();

/** Key in the device's read list that records "this pop-up was shown and closed". */
export const popupKey = (id: string) => `popup:${id}`;

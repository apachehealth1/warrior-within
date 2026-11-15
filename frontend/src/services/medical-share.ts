/**
 * Sharing the member's medical information summary.
 *
 * DEMONSTRATION: this module only SIMULATES sending. It makes no network request, sends no
 * email, uploads nothing, and stores nothing (not even the recipient's address). Medical
 * information stays on the member's device.
 *
 * Later, for real patient information, replace `medicalShareService` with a secure,
 * authenticated sharing service (consent, identity verification, encryption, audit trail).
 * The Share Medical Information screen only talks to this interface, so it won't need changes.
 */
import type { Allergy, Contact, Med } from "@/lib/store";

export type MedicalShareService = {
  /** "simulated" now; a real service would report "sent". */
  send(input: { to: string; subject: string; body: string }): Promise<{ mode: "simulated" | "sent" }>;
};

/** Demo implementation: waits briefly, then reports a simulated send. Nothing leaves the device. */
export const medicalShareService: MedicalShareService = {
  async send() {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { mode: "simulated" };
  },
};

export const MEDICAL_SHARE_SUBJECT = "Medical Information Summary — Warrior Within";

/** A practical email-format check (something@domain.tld, no spaces). */
export function isValidEmail(value: string) {
  const email = value.trim();
  return email.length <= 254 && /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/.test(email);
}

export type MedicalSummaryInput = {
  fullName: string;
  medications: Med[];
  allergies: Allergy[];
  conditions: string[];
  contacts: Contact[];
  ahcccsId: string;
  bloodType: string;
  notes: string;
};

const NOT_PROVIDED = "Not provided";
const clean = (value: string | undefined) => (value ?? "").trim();

/**
 * Builds the message body from exactly the fields on My Medical Information (plus the member's
 * name). Nothing is added that isn't there; empty items show "Not provided".
 */
export function buildMedicalSummary(d: MedicalSummaryInput): string {
  const list = (items: string[]) => (items.length ? items.map((item) => `• ${item}`) : [NOT_PROVIDED]);
  const medications = d.medications
    .filter((m) => clean(m.name))
    .map((m) => (clean(m.instructions) ? `${clean(m.name)} — ${clean(m.instructions)}` : clean(m.name)));
  const allergies = d.allergies
    .filter((a) => clean(a.name))
    .map((a) => (clean(a.reaction) ? `${clean(a.name)} — ${clean(a.reaction)}` : clean(a.name)));
  const conditions = d.conditions.map(clean).filter(Boolean);
  const contacts = d.contacts
    .filter((c) => clean(c.name) || clean(c.phone))
    .map((c) => `${clean(c.role) || "Contact"}: ${clean(c.name) || NOT_PROVIDED}${clean(c.phone) ? `, ${clean(c.phone)}` : ""}`);

  return [
    "MEDICAL INFORMATION SUMMARY",
    `Member: ${clean(d.fullName) || NOT_PROVIDED}`,
    "For emergency use. Share with medical staff.",
    "",
    "CURRENT MEDICATIONS",
    ...list(medications),
    "",
    "ALLERGIES",
    ...list(allergies),
    "",
    "MEDICAL CONDITIONS",
    ...list(conditions),
    "",
    "EMERGENCY CONTACTS",
    ...list(contacts),
    "",
    "IMPORTANT INFO",
    `AHCCCS ID: ${clean(d.ahcccsId) || NOT_PROVIDED}`,
    `Blood Type: ${clean(d.bloodType) || NOT_PROVIDED}`,
    `Notes: ${clean(d.notes) || NOT_PROVIDED}`,
    "",
    "—",
    "Prepared in Warrior Within from the member's My Medical Information screen.",
  ].join("\n");
}

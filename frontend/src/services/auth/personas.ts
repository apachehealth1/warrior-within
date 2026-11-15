/**
 * Fictional personas that demo testers choose at sign-up. Every name, date, ID and phone number
 * here is invented (555 numbers; IDs are not real AHCCCS numbers).
 *
 * Only the persona's id is stored on the server. These details are loaded into the device-only
 * store (src/lib/store.ts) on the tester's own device, where any edits also stay.
 * Keep the ids in sync with backend/app/Services/Personas.php.
 */
import type { Allergy, Profile } from "@/lib/store";
import { DEFAULT_PROFILE } from "@/lib/store";

export type Persona = {
  id: "joe" | "rosa" | "tyler";
  label: string;
  summary: string;
  profile: Profile;
  allergies: Allergy[];
  ahcccsId: string;
  bloodType: string;
};

export const PERSONAS: Persona[] = [
  {
    id: "joe",
    label: 'Joseph "Joe" Running Deer',
    summary: "29 · Phoenix · 2 months in treatment",
    profile: DEFAULT_PROFILE,
    allergies: [
      { id: "a1", name: "Penicillin", reaction: "Severe reaction" },
      { id: "a2", name: "Latex", reaction: "" },
    ],
    ahcccsId: "AZ12345678",
    bloodType: "O+",
  },
  {
    id: "rosa",
    label: "Rosa Delgado",
    summary: "36 · Mesa · 5 months in recovery",
    profile: {
      fullName: "Rosa Delgado",
      dob: "March 3, 1990",
      tribal: "None listed",
      inTreatment: "Yes (5 months, outpatient)",
      insuranceProvider: "AHCCCS (Complete Care)",
      insuranceId: "AHCCCS# 0000000002 (demo)",
      clientId: "WR-DEMO-0002",
      emergencyName: "Elena Delgado (Sister)",
      emergencyRelation: "Sister",
      emergencyPhone: "(480) 555-0144",
      sponsorName: "Linda M.",
      sponsorPhone: "(480) 555-0177",
      counselor: "Jordan M. Eaglefeather, LMFT",
      homeGroup: "Sunrise Group",
    },
    allergies: [{ id: "a1", name: "Sulfa drugs", reaction: "Rash" }],
    ahcccsId: "AZ00000002",
    bloodType: "A+",
  },
  {
    id: "tyler",
    label: "Tyler Brooks",
    summary: "27 · Tempe · 3 weeks in treatment",
    profile: {
      fullName: "Tyler Brooks",
      dob: "November 22, 1998",
      tribal: "None listed",
      inTreatment: "Yes (3 weeks, IOP)",
      insuranceProvider: "AHCCCS (Complete Care)",
      insuranceId: "AHCCCS# 0000000003 (demo)",
      clientId: "WR-DEMO-0003",
      emergencyName: "Karen Brooks (Mother)",
      emergencyRelation: "Mother",
      emergencyPhone: "(602) 555-0162",
      sponsorName: "Mike D.",
      sponsorPhone: "(602) 555-0181",
      counselor: "Michael Begay, LPC",
      homeGroup: "Noon Relief",
    },
    allergies: [{ id: "a1", name: "None known", reaction: "" }],
    ahcccsId: "AZ00000003",
    bloodType: "B+",
  },
];

export function personaById(id: string | undefined): Persona {
  return PERSONAS.find((persona) => persona.id === id) ?? PERSONAS[0];
}

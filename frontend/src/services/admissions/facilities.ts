/**
 * Fictional facilities and counselors shown in the app, and the admission service types each handles.
 * Keep in sync with backend/app/Services/Facilities.php.
 */
export type ServiceType = "bhrf" | "residential" | "iop" | "outpatient" | "counseling";

export const SERVICES: { id: ServiceType; label: string }[] = [
  { id: "bhrf", label: "BHRF (Behavioral Health Residential Facility)" },
  { id: "residential", label: "Residential / Inpatient Treatment" },
  { id: "iop", label: "Intensive Outpatient Program (IOP)" },
  { id: "outpatient", label: "Outpatient Clinic / MAT" },
  { id: "counseling", label: "Individual & Group Counseling" },
];

export const FACILITIES: { id: string; name: string; categories: ServiceType[] }[] = [
  { id: "desert-bloom", name: "Desert Bloom Recovery Home", categories: ["bhrf", "residential"] },
  { id: "sunrise-haven", name: "Sunrise Haven BHRF", categories: ["bhrf", "residential"] },
  { id: "valley-resilience", name: "Valley Resilience House", categories: ["bhrf", "residential"] },
  { id: "phoenix-pathways", name: "Phoenix Pathways Recovery", categories: ["bhrf", "residential"] },
  { id: "valley-vista", name: "Valley Vista Recovery Center", categories: ["outpatient"] },
  { id: "desert-oasis", name: "Desert Oasis Wellness Clinic", categories: ["outpatient"] },
  { id: "sunlight-mat", name: "Sunlight Recovery MAT Program", categories: ["outpatient"] },
  { id: "phoenix-rising", name: "Phoenix Rising Behavioral Health", categories: ["iop"] },
  { id: "horizon", name: "Horizon Mental Wellness Center", categories: ["iop"] },
  { id: "new-dawn", name: "New Dawn Recovery Clinic", categories: ["iop"] },
  { id: "jordan", name: "Jordan M. Eaglefeather, LMFT", categories: ["counseling"] },
  { id: "sarah-nez", name: "Sarah Nez, LCSW", categories: ["counseling"] },
  { id: "michael-begay", name: "Michael Begay, LPC", categories: ["counseling"] },
  { id: "elena-rivera", name: "Elena Rivera, LCSW", categories: ["counseling"] },
  // Sponsored advertiser (lib/announcements.ts)
  { id: "high-spirits", name: "High Spirits Clinic", categories: ["outpatient", "counseling"] },
];

export function serviceLabel(id: string) {
  return SERVICES.find((s) => s.id === id)?.label ?? id;
}

export function facilityName(id: string | null | undefined) {
  return FACILITIES.find((f) => f.id === id)?.name ?? null;
}

/** Finds a facility from the text shown on a screen, e.g. "Clinic Name: Valley Vista Recovery Center". */
export function facilityIdFromText(text: string): string | null {
  const name = text.replace(/^(Clinic Name|Counselor|Home|Facility):\s*/i, "").trim();
  return FACILITIES.find((f) => f.name === name)?.id ?? null;
}

export function facilitiesFor(service: ServiceType) {
  return FACILITIES.filter((f) => f.categories.includes(service));
}

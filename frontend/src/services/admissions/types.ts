import type { ServiceType } from "./facilities";

export type AdmissionStatus = "submitted" | "under_review" | "more_info" | "accepted" | "declined";
export type EventType = "submitted" | "review_started" | "more_info" | "member_reply" | "accepted" | "declined" | "passed";

export type AdmissionEvent = { id: number | string; type: EventType; by: string; message: string; at: number };

export type AdmissionRequest = {
  id: string;
  serviceType: ServiceType;
  serviceLabel: string;
  routing: "facility" | "network";
  facilityId: string | null;
  facilityName: string | null;
  status: AdmissionStatus;
  applicantName: string;
  applicantDob: string;
  preferredStart: string;
  reason: string;
  createdAt: number;
  updatedAt: number;
  responderFacilityName: string | null;
  events: AdmissionEvent[];
  passedByMe?: boolean;
  duplicate?: boolean;
  /** Administrator overview only */
  recipients?: string[];
  waitingForResponse?: boolean;
  waitingSinceMinutes?: number;
};

export type ProviderProfile = { facilityId: string | null; facilityName: string | null; categories: ServiceType[] };

export type AdmissionsOverview = { profile: ProviderProfile | null; mine: AdmissionRequest[]; inbox: AdmissionRequest[] };

export type NewAdmission = {
  clientKey: string;
  serviceType: ServiceType;
  facilityId: string | null;
  name: string;
  dob: string;
  preferredStart: string;
  reason: string;
};

export type ProviderAction = "review" | "accept" | "decline" | "more-info";

/** A storage plug. */
export type AdmissionBackend = {
  load(): Promise<AdmissionsOverview>;
  /** Live updates (Claude storage) or periodic checks (PHP). Returns a stop function. */
  watch(onChange: () => void): () => void;
  create(input: NewAdmission): Promise<AdmissionRequest>;
  act(id: string, action: ProviderAction | "reply", message: string): Promise<AdmissionRequest>;
  reset(): Promise<void>;
};

export const OPEN_STATUSES: AdmissionStatus[] = ["submitted", "under_review", "more_info"];

/**
 * Storage plug: the PHP + MySQL backend. The server decides who sees what (routing scope),
 * enforces first-acceptance, and records history. Checks for updates every few seconds.
 */
import { apiGet, apiPost } from "@/services/api/client";
import type { AdmissionBackend, AdmissionRequest, AdmissionsOverview } from "../types";

const POLL_MS = 4000;

export function phpAdmissions(): AdmissionBackend {
  return {
    load: () => apiGet<AdmissionsOverview>("admissions"),
    watch(onChange) {
      const timer = window.setInterval(() => {
        if (!document.hidden) onChange();
      }, POLL_MS);
      return () => window.clearInterval(timer);
    },
    create: (input) => apiPost<AdmissionRequest>("admissions", input),
    act: (id, action, message) => apiPost<AdmissionRequest>(`admissions/${id}/${action}`, { message }),
    reset: async () => {
      await apiPost("admin/admissions/reset");
    },
  };
}

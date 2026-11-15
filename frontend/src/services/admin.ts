/** Administrator tools (invitations, accounts, roles, password resets, export). Admin accounts only. */
import { apiDownload, apiGet, apiPost } from "@/services/api/client";
import type { Role } from "@/services/auth";
import type { AdmissionRequest, ProviderProfile } from "@/services/admissions";

export type AdminUser = {
  id: number;
  email: string;
  displayName: string;
  role: Role;
  personaId: string;
  status: "active" | "disabled";
  mustChangePassword: boolean;
  createdAt: string;
  lastLoginAt: string | null;
  providerProfile: ProviderProfile | null;
};

export type Invite = {
  id: number;
  role: "patient" | "provider";
  note: string;
  createdAt: string;
  expiresAt: string;
  status: "open" | "used" | "revoked" | "expired";
  usedBy: string | null;
};

export type NewInvite = { id: number; code: string; link: string; role: string; expiresAt: string };

export const listUsers = () => apiGet<AdminUser[]>("admin/users");
export const listInvites = () => apiGet<Invite[]>("admin/invites");
export const createInvite = (role: "patient" | "provider", note: string, daysValid: number) =>
  apiPost<NewInvite>("admin/invites", { role, note, daysValid });
export const revokeInvite = (id: number) => apiPost<{ revoked: boolean }>(`admin/invites/${id}/revoke`);
export const setRole = (id: number, role: Role) => apiPost(`admin/users/${id}/role`, { role });
export const setStatus = (id: number, status: "active" | "disabled") => apiPost(`admin/users/${id}/status`, { status });
export const resetPassword = (id: number) => apiPost<{ temporaryPassword: string; expiresAt: string }>(`admin/users/${id}/reset-password`);

export const setProviderProfile = (id: number, facilityId: string | null, categories: string[]) =>
  apiPost(`admin/users/${id}/provider-profile`, { facilityId, categories });
export const listAdmissions = () => apiGet<AdmissionRequest[]>("admin/admissions");
export const resetAdmissionRequests = () => apiPost("admin/admissions/reset");

/** Saves the export file to the admin's computer. */
export async function downloadExport() {
  const { blob, filename } = await apiDownload("admin/export");
  const href = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(href), 2000);
}

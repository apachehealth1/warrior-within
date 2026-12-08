/**
 * Who is using the app, and what they may see. Screens ask this module; they never talk to a
 * login system directly, so the sign-in method can change (PHP accounts on Namecheap now,
 * possibly Microsoft sign-in on Azure later) by replacing only this module and the backend's Auth layer.
 *
 * Two modes (src/services/config.ts):
 * - php-api: real invite-only accounts from the PHP backend
 * - anything else (Claude preview, this-device): an "open demo" user with every role,
 *   matching how the app has always behaved.
 */
import { create } from "zustand";
import { waitForNextVisit } from "@/lib/announcements";
import { apiGet, apiPost, onApiError, setCsrfToken } from "@/services/api/client";
import { appConfig } from "@/services/config";
import { switchDeviceSlot } from "@/services/device-data";

export type Role = "patient" | "provider" | "admin";

export type CurrentUser = {
  id: number;
  email: string;
  displayName: string;
  role: Role;
  roles: Role[];
  personaId: string;
  mustChangePassword: boolean;
};

export type AuthState = {
  status: "open-demo" | "loading" | "signed-in" | "signed-out" | "unavailable";
  user: CurrentUser | null;
  setupNeeded: boolean;
  version: string;
  problem: string | null;
};

type ServerUser = Omit<CurrentUser, "roles">;

export const accountsEnabled = appConfig.dataSource === "php-api";

const ROLES: Record<Role, Role[]> = {
  patient: ["patient"],
  provider: ["patient", "provider"],
  admin: ["patient", "provider", "admin"],
};

const OPEN_DEMO_USER: CurrentUser = {
  id: 0,
  email: "",
  displayName: "Warrior",
  role: "admin",
  roles: ROLES.admin,
  personaId: "joe",
  mustChangePassword: false,
};

export const useAuthStore = create<AuthState>(() =>
  accountsEnabled
    ? { status: "loading", user: null, setupNeeded: false, version: "", problem: null }
    : { status: "open-demo", user: OPEN_DEMO_USER, setupNeeded: false, version: "", problem: null },
);

export function useAuth(): AuthState {
  return useAuthStore();
}

export function hasRole(state: AuthState, role: Role): boolean {
  return Boolean(state.user?.roles.includes(role));
}

const listeners = new Set<(user: CurrentUser | null) => void>();
/** Lets other services (rides) restart when someone signs in or out. */
export function onUserChange(listener: (user: CurrentUser | null) => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

async function setUser(server: ServerUser | null) {
  const previous = useAuthStore.getState().user;
  const user = server ? { ...server, roles: ROLES[server.role] ?? ROLES.patient } : null;
  await switchDeviceSlot(user?.id ?? null, user?.personaId ?? "joe");
  useAuthStore.setState({ user, status: user ? "signed-in" : "signed-out", problem: null });
  if (previous?.id !== user?.id || previous?.role !== user?.role || previous?.mustChangePassword !== user?.mustChangePassword) {
    listeners.forEach((fn) => fn(user));
  }
}

let started = false;
/** Ask the server who is signed in (once per page load). */
export async function startAuth() {
  if (!accountsEnabled || started) return;
  started = true;
  onApiError((error) => {
    const state = useAuthStore.getState();
    if (error.code === "signed_out" && state.user) void setUser(null);
    if (error.code === "must_change_password" && state.user && !state.user.mustChangePassword) {
      useAuthStore.setState({ user: { ...state.user, mustChangePassword: true } });
    }
  });
  try {
    const data = await apiGet<{ csrfToken: string; user: ServerUser | null; setupNeeded: boolean; version: string }>("session");
    setCsrfToken(data.csrfToken);
    useAuthStore.setState({ setupNeeded: data.setupNeeded, version: data.version });
    await setUser(data.user);
  } catch (error) {
    useAuthStore.setState({ status: "unavailable", problem: (error as Error).message });
  }
}

type SignedIn = { user: ServerUser; csrfToken: string };

export async function signIn(email: string, password: string) {
  const data = await apiPost<SignedIn>("auth/login", { email, password });
  await setUser(data.user);
}

export async function register(input: { inviteCode: string; email: string; displayName: string; password: string; personaId: string; acceptDemoTerms: boolean }) {
  const data = await apiPost<SignedIn>("auth/register", input);
  await setUser(data.user);
}

export async function completeSetup(input: { setupCode: string; email: string; displayName: string; password: string }) {
  const data = await apiPost<SignedIn>("setup", input);
  useAuthStore.setState({ setupNeeded: false });
  await setUser(data.user);
}

export async function signOut() {
  await apiPost<{ csrfToken: string }>("auth/logout");
  // The next sign-in is a new visit: ads marked unread for a demo pop up again.
  waitForNextVisit.clear();
  await setUser(null);
}

export async function changePassword(currentPassword: string, newPassword: string) {
  const user = await apiPost<ServerUser>("auth/change-password", { currentPassword, newPassword });
  await setUser(user);
}

export async function updateProfile(displayName: string, personaId: string) {
  const user = await apiPost<ServerUser>("profile", { displayName, personaId });
  await setUser(user);
}

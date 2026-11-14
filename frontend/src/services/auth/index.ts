/**
 * Who is using the app, and what they may see. Screens ask this module; they never talk to
 * a login system directly, so the sign-in method can change (PHP accounts on Namecheap now,
 * possibly Microsoft sign-in on Azure later) without touching the screens.
 *
 * Right now there is no sign-in yet: this "open demo" user has every role, which matches how
 * the app has always behaved (anyone can open the provider console via the star).
 * The next phase replaces `useAuth` with real invite-only accounts from the PHP backend.
 */
export type Role = "patient" | "provider" | "admin";

export type CurrentUser = {
  displayName: string;
  roles: Role[];
};

export type AuthState = {
  status: "open-demo" | "signed-in" | "signed-out" | "loading";
  user: CurrentUser | null;
};

const OPEN_DEMO: AuthState = {
  status: "open-demo",
  user: { displayName: "Warrior", roles: ["patient", "provider", "admin"] },
};

export function useAuth(): AuthState {
  return OPEN_DEMO;
}

export function hasRole(state: AuthState, role: Role): boolean {
  return Boolean(state.user?.roles.includes(role));
}

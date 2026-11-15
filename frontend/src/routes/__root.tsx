import { createRootRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { LoadingScreen, UnavailableScreen } from "@/components/account-screens";
import { accountsEnabled, startAuth, useAuth, type AuthState } from "@/services/auth";

// The page wrapper (title, fonts, icon) lives in index.html; each screen draws its own frame.
export const Route = createRootRoute({ component: () => (accountsEnabled ? <AuthGate /> : <Outlet />) });

const PUBLIC = ["/sign-in", "/register", "/setup"];

/** Where a person must go before they can see `path` (null = they may stay). */
function redirectFor(auth: AuthState, path: string): string | null {
  if (auth.status !== "signed-in" && auth.status !== "signed-out") return null;
  if (!auth.user) {
    if (auth.setupNeeded) return path === "/setup" ? null : "/setup";
    if (path === "/setup") return "/sign-in";
    return PUBLIC.includes(path) ? null : "/sign-in";
  }
  if (auth.user.mustChangePassword) return path === "/change-password" ? null : "/change-password";
  return PUBLIC.includes(path) ? "/" : null;
}

/** With accounts (Namecheap): only signed-in people see the app. */
function AuthGate() {
  const auth = useAuth();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const target = redirectFor(auth, path);

  useEffect(() => {
    void startAuth();
  }, []);

  useEffect(() => {
    if (target) void navigate({ to: target, replace: true });
  }, [target, navigate]);

  if (auth.status === "loading") return <LoadingScreen />;
  if (auth.status === "unavailable") return <UnavailableScreen problem={auth.problem} />;
  if (target) return null;
  return <Outlet />;
}

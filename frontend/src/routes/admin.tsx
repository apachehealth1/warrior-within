import { createFileRoute } from "@tanstack/react-router";
import { AccessDenied, AdminScreen } from "@/components/account-screens";
import { hasRole, useAuth } from "@/services/auth";

export const Route = createFileRoute("/admin")({ component: Admin });

function Admin() {
  const auth = useAuth();
  return hasRole(auth, "admin") ? <AdminScreen /> : <AccessDenied what="Administrator Tools" />;
}

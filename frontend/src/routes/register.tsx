import { createFileRoute } from "@tanstack/react-router";
import { RegisterScreen } from "@/components/account-screens";

export const Route = createFileRoute("/register")({
  validateSearch: (search: Record<string, unknown>) => ({ code: typeof search.code === "string" ? search.code : "" }),
  component: Register,
});

function Register() {
  const { code } = Route.useSearch();
  return <RegisterScreen initialCode={code} />;
}

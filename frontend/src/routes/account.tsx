import { createFileRoute } from "@tanstack/react-router";
import { AccountScreen } from "@/components/account-screens";

export const Route = createFileRoute("/account")({ component: AccountScreen });

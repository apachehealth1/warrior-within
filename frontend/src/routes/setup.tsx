import { createFileRoute } from "@tanstack/react-router";
import { SetupScreen } from "@/components/account-screens";

export const Route = createFileRoute("/setup")({ component: SetupScreen });

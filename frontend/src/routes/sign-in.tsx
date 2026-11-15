import { createFileRoute } from "@tanstack/react-router";
import { SignInScreen } from "@/components/account-screens";

export const Route = createFileRoute("/sign-in")({ component: SignInScreen });

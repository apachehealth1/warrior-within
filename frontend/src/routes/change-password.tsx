import { createFileRoute } from "@tanstack/react-router";
import { ChangePasswordScreen } from "@/components/account-screens";

export const Route = createFileRoute("/change-password")({ component: ChangePasswordScreen });

import { createFileRoute } from "@tanstack/react-router";
import { SnapScreen } from "@/components/designed-screens";

export const Route = createFileRoute("/snap")({ component: SnapScreen });

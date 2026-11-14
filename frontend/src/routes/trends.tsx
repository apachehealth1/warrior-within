import { createFileRoute } from "@tanstack/react-router";
import { TrendsScreen } from "@/components/designed-screens";

export const Route = createFileRoute("/trends")({ component: TrendsScreen });

import { createFileRoute } from "@tanstack/react-router";
import { CrisisLines } from "@/components/designed-screens";

export const Route = createFileRoute("/crisis-lines")({ component: CrisisLines });

import { createFileRoute } from "@tanstack/react-router";
import { ActivityDetailScreen } from "@/components/activity-screens";

export const Route = createFileRoute("/activities/$slug")({ component: ActivityPage });

function ActivityPage() {
  const { slug } = Route.useParams();
  return <ActivityDetailScreen slug={slug} />;
}

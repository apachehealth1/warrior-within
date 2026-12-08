import { createFileRoute } from "@tanstack/react-router";
import { LegalDetailScreen } from "@/components/legal-screens";

export const Route = createFileRoute("/legal/$slug")({ component: LegalPage });

function LegalPage() {
  const { slug } = Route.useParams();
  return <LegalDetailScreen slug={slug} />;
}

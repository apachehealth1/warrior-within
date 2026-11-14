import { createFileRoute } from "@tanstack/react-router";
import {
  ActivitiesScreen,
  CopingScreen,
  FinancialScreen,
  GoalsScreen,
  HelpHere,
  HousingScreen,
  JournalScreen,
  MoodScreen,
  PeerScreen,
  TransportScreen,
} from "@/components/designed-screens";
import { ICONS } from "@/components/icons";
import { LegalScreen, TreatmentScreen } from "@/components/more-screens";
import { Back, Screen } from "@/components/shell";
import { HOME_TILES } from "@/lib/content";

export const Route = createFileRoute("/services/$slug")({ component: Service });

function Service() {
  const { slug } = Route.useParams();
  if (slug === "crisis") return <HelpHere />;
  if (slug === "mood") return <MoodScreen />;
  if (slug === "journal") return <JournalScreen />;
  if (slug === "coping") return <CopingScreen />;
  if (slug === "goals") return <GoalsScreen />;
  if (slug === "activities") return <ActivitiesScreen />;
  if (slug === "housing") return <HousingScreen />;
  if (slug === "financial") return <FinancialScreen />;
  if (slug === "peers") return <PeerScreen />;
  if (slug === "transportation") return <TransportScreen />;
  if (slug === "treatment") return <TreatmentScreen />;
  if (slug === "legal") return <LegalScreen />;

  const tile = HOME_TILES.find((item) => item.slug === slug);
  if (!tile) {
    return (
      <Screen>
        <div className="px-5 pt-6">
          <Back to="/" />
          <p className="mt-6">That section is not in the app yet.</p>
        </div>
      </Screen>
    );
  }
  const Icon = ICONS[tile.icon];
  return (
    <Screen>
      <div className="px-4 pt-5 pb-8">
        <Back to="/" label="Home" />
        <div className="mt-4 flex items-center gap-3">
          <span className="icon-badge h-12 w-12">
            <Icon size={22} />
          </span>
          <h1 className="font-display text-3xl leading-tight font-semibold text-ink">{tile.label}</h1>
        </div>
        <p className="mt-4 text-sm text-ink">This section is still being laid out.</p>
      </div>
    </Screen>
  );
}

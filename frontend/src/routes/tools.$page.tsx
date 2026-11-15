import { createFileRoute } from "@tanstack/react-router";
import {
  AdmissionForm,
  CaseScreen,
  CommunityRecoveryScreen,
  CounselingScreen,
  IopScreen,
  JordanScreen,
  LegalScreen,
  MatScreen,
  MeetingsScreen,
  NemtScreen,
  OutreachScreen,
  PeerDash,
  ProviderAccountScreen,
  ProviderDash,
  ProviderPracticeScreen,
  ProviderScreen,
  PshScreen,
  RateScreen,
  RecoveryHousingScreen,
  ReviewsScreen,
  RideForm,
  RideReview,
  ShelterScreen,
  SoapScreen,
  SoberLivingScreen,
  TanfScreen,
  TransitionalScreen,
  TreatmentScreen,
  VirtualScreen,
} from "@/components/more-screens";
import { Screen } from "@/components/shell";
import { AccessDenied } from "@/components/account-screens";
import { AdmissionDashboard, MyAdmissionsScreen } from "@/components/admission-screens";
import { hasRole, useAuth } from "@/services/auth";
import { RideStatusScreen, TransportationScreen } from "@/components/ride-screens";

const PAGES = {
  nemt: NemtScreen,
  ride: RideForm,
  "ride-review": RideReview,
  "ride-status": RideStatusScreen,
  transportation: TransportationScreen,
  tanf: TanfScreen,
  psh: PshScreen,
  shelters: ShelterScreen,
  "sober-living": SoberLivingScreen,
  transitional: TransitionalScreen,
  treatment: TreatmentScreen,
  mat: MatScreen,
  iop: IopScreen,
  counseling: CounselingScreen,
  jordan: JordanScreen,
  meetings: MeetingsScreen,
  "community-recovery": CommunityRecoveryScreen,
  virtual: VirtualScreen,
  "recovery-housing": RecoveryHousingScreen,
  reviews: ReviewsScreen,
  admission: AdmissionForm,
  "admission-review": AdmissionDashboard,
  "admission-status": MyAdmissionsScreen,
  rate: RateScreen,
  legal: LegalScreen,
  provider: ProviderScreen,
  "provider-dash": ProviderDash,
  "provider-account": ProviderAccountScreen,
  "provider-practice": ProviderPracticeScreen,
  outreach: OutreachScreen,
  case: CaseScreen,
  soap: SoapScreen,
  "peer-dash": PeerDash,
} as const;

/** Screens only provider and administrator accounts may open. */
const PROVIDER_PAGES = new Set([
  "provider", "provider-dash", "provider-account", "provider-practice", "outreach", "case", "soap",
  "peer-dash", "ride-review", "admission-review", "transportation",
]);

export const Route = createFileRoute("/tools/$page")({ component: ToolPage });

function ToolPage() {
  const { page } = Route.useParams();
  const auth = useAuth();
  if (PROVIDER_PAGES.has(page) && !hasRole(auth, "provider")) return <AccessDenied what="The provider console" />;
  const View = PAGES[page as keyof typeof PAGES];
  if (!View) {
    return (
      <Screen>
        <p className="px-5 pt-8 text-ink">That page is not in the app yet.</p>
      </Screen>
    );
  }
  return <View />;
}

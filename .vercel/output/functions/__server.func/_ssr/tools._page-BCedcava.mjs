import { w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Screen } from "./shell-DBxt67Qd.mjs";
import { n as Route } from "./router-CtfTG1kt.mjs";
import { A as VirtualScreen, C as RideReview, D as TanfScreen, E as SoberLivingScreen, O as TransitionalScreen, S as RideForm, T as SoapScreen, _ as ProviderScreen, a as CounselingScreen, b as RecoveryHousingScreen, c as LegalScreen, d as NemtScreen, f as OutreachScreen, g as ProviderPracticeScreen, h as ProviderDash, i as CommunityRecoveryScreen, k as TreatmentScreen, l as MatScreen, m as ProviderAccountScreen, n as AdmissionReview, o as IopScreen, p as PeerDash, r as CaseScreen, s as JordanScreen, t as AdmissionForm, u as MeetingsScreen, v as PshScreen, w as ShelterScreen, x as ReviewsScreen, y as RateScreen } from "./more-screens-BCRC9-Lu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tools._page-BCedcava.js
var import_jsx_runtime = require_jsx_runtime();
var PAGES = {
	nemt: NemtScreen,
	ride: RideForm,
	"ride-review": RideReview,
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
	"admission-review": AdmissionReview,
	rate: RateScreen,
	legal: LegalScreen,
	provider: ProviderScreen,
	"provider-dash": ProviderDash,
	"provider-account": ProviderAccountScreen,
	"provider-practice": ProviderPracticeScreen,
	outreach: OutreachScreen,
	case: CaseScreen,
	soap: SoapScreen,
	"peer-dash": PeerDash
};
function ToolPage() {
	const { page } = Route.useParams();
	const View = PAGES[page];
	if (!View) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-5 pt-8 text-ink",
		children: "That page is not in the app yet."
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(View, {});
}
//#endregion
export { ToolPage as component };

import { w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Screen, t as Back } from "./shell-DBxt67Qd.mjs";
import { a as GoalsScreen, c as JournalScreen, f as TransportScreen, i as FinancialScreen, l as MoodScreen, n as CopingScreen, o as HelpHere, s as HousingScreen, t as ActivitiesScreen, u as PeerScreen } from "./designed-screens-BFvmwO_z.mjs";
import { t as HOME_TILES } from "./content-OOijXC_j.mjs";
import { r as Route$1 } from "./router-CtfTG1kt.mjs";
import { t as ICONS } from "./icons-HmqR3lye.mjs";
import { c as LegalScreen, k as TreatmentScreen } from "./more-screens-BCRC9-Lu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/services._slug-BMi7G0j-.js
var import_jsx_runtime = require_jsx_runtime();
function Service() {
	const { slug } = Route$1.useParams();
	if (slug === "crisis") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HelpHere, {});
	if (slug === "mood") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoodScreen, {});
	if (slug === "journal") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JournalScreen, {});
	if (slug === "coping") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopingScreen, {});
	if (slug === "goals") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoalsScreen, {});
	if (slug === "activities") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivitiesScreen, {});
	if (slug === "housing") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HousingScreen, {});
	if (slug === "financial") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinancialScreen, {});
	if (slug === "peers") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeerScreen, {});
	if (slug === "transportation") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransportScreen, {});
	if (slug === "treatment") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreatmentScreen, {});
	if (slug === "legal") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LegalScreen, {});
	const tile = HOME_TILES.find((item) => item.slug === slug);
	if (!tile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-5 pt-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, { to: "/" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6",
			children: "That section is not in the app yet."
		})]
	}) });
	const Icon = ICONS[tile.icon];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-5 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
				to: "/",
				label: "Home"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "icon-badge h-12 w-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 22 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl leading-tight font-semibold text-ink",
					children: tile.label
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-ink",
				children: "This section is still being laid out."
			})
		]
	}) });
}
//#endregion
export { Service as component };

import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Screen } from "./shell-DBxt67Qd.mjs";
import { i as Wordmark, t as Mark } from "./brand-BtDZnsG0.mjs";
import { t as HOME_TILES } from "./content-OOijXC_j.mjs";
import { t as ICONS } from "./icons-HmqR3lye.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CjnyTdMe.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center px-4 pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "h-16 w-16" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-6 text-center font-display text-3xl font-semibold text-ink",
					children: "Welcome Back, Warrior"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xs text-center font-display text-3xl leading-tight font-semibold text-ink",
					children: "“You’re still here. That means the fight isn’t over.”"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid w-full grid-cols-2 gap-3 pb-2",
					children: HOME_TILES.map((tile) => {
						const Icon = ICONS[tile.icon];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/services/$slug",
							params: { slug: tile.slug },
							className: "tile",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "icon-badge",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 18 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm leading-tight font-semibold",
								children: tile.label
							})]
						}, tile.slug);
					})
				})
			]
		})
	});
}
//#endregion
export { Home as component };

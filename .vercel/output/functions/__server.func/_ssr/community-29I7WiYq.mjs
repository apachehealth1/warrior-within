import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Screen } from "./shell-DBxt67Qd.mjs";
import { n as useApp } from "./store-CmKHDM2c.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/community-29I7WiYq.js
var import_jsx_runtime = require_jsx_runtime();
function Community() {
	const homeGroup = useApp((s) => s.profile.homeGroup);
	const open = useApp((s) => s.reminders.filter((item) => !item.done).length);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-center font-display text-4xl font-semibold text-ink",
					children: "Community"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-center text-sm text-muted",
					children: "People and plans that keep the next step small."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/reminders",
					className: "card mt-5 block px-4 py-4 text-ink no-underline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl font-semibold",
						children: "Reminders & Appointments"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm",
						children: open === 0 ? "You are caught up for today." : `${open} still open today and tomorrow.`
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-4 py-4 text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-semibold",
							children: "Your circle"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm",
							children: ["Home group: ", homeGroup]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: "Peer support group tomorrow at 6:00 PM, virtual."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/services/$slug",
							params: { slug: "peers" },
							className: "btn mt-4 w-full",
							children: "Peer Support"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-4 py-4 text-sm text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-semibold",
						children: "How this works"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 leading-relaxed",
						children: "Warrior Within does not replace your provider. It helps you find the door: housing, food, treatment, a ride, or someone who will sit with you while you call."
					})]
				})
			]
		})
	});
}
//#endregion
export { Community as component };

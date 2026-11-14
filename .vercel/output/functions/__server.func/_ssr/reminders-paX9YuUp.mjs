import { w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as Check } from "../_libs/lucide-react.mjs";
import { n as Screen, t as Back } from "./shell-DBxt67Qd.mjs";
import { n as useApp } from "./store-CmKHDM2c.mjs";
import { t as Mark } from "./brand-BtDZnsG0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reminders-paX9YuUp.js
var import_jsx_runtime = require_jsx_runtime();
var GROUPS = [
	"Medications",
	"Appointments",
	"Benefits & Resources",
	"Other Items"
];
function Reminders() {
	const reminders = useApp((s) => s.reminders);
	const toggle = useApp((s) => s.toggleReminder);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-5 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
				to: "/community",
				label: "Community"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-col items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "h-14 w-14" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm font-semibold text-ink",
					children: "Warrior Within"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "panel mx-auto mt-3 px-4 py-2 text-center font-display text-xl font-semibold",
				children: "Reminders & Appointments"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 text-center font-display text-3xl font-semibold text-ink",
				children: "You’re doing great, Warrior"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 font-display text-2xl font-semibold text-card",
				children: "Today’s Reminders"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex flex-col gap-3",
				children: GROUPS.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xl font-semibold",
						children: group
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-1",
						children: reminders.filter((item) => item.group === group).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "flex w-full items-start gap-2 py-1 text-left text-sm",
							type: "button",
							onClick: () => toggle(item.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-good text-card",
								children: item.done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 }) : null
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: item.done ? "opacity-80" : "",
								children: item.text
							})]
						}) }, item.id))
					})]
				}, group))
			})
		]
	}) });
}
//#endregion
export { Reminders as component };

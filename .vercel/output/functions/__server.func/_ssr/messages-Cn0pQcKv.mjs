import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Screen } from "./shell-DBxt67Qd.mjs";
import { n as useApp } from "./store-CmKHDM2c.mjs";
import { r as Phoenix } from "./brand-BtDZnsG0.mjs";
import { n as THREADS } from "./content-OOijXC_j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/messages-Cn0pQcKv.js
var import_jsx_runtime = require_jsx_runtime();
function Messages() {
	const read = useApp((s) => s.read);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phoenix, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-center font-display text-4xl font-semibold text-ink",
					children: "Messages"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 flex flex-col gap-3",
					children: THREADS.map((thread) => {
						const unread = thread.unread && !read[thread.id];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/messages/$id",
							params: { id: thread.id },
							className: "card flex items-start gap-3 px-4 py-3 text-ink no-underline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2 font-bold",
									children: [thread.name, unread ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-teal" }) : null]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 block text-sm text-muted",
									children: thread.preview
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex items-center gap-1 text-xs text-muted",
								children: thread.time
							})]
						}) }, thread.id);
					})
				})
			]
		})
	});
}
//#endregion
export { Messages as component };

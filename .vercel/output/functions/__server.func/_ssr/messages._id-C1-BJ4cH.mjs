import { i as __toESM } from "../_runtime.mjs";
import { X as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Screen, t as Back } from "./shell-DBxt67Qd.mjs";
import { n as useApp } from "./store-CmKHDM2c.mjs";
import { n as THREADS } from "./content-OOijXC_j.mjs";
import { i as Route$3 } from "./router-CtfTG1kt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/messages._id-C1-BJ4cH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Thread() {
	const { id } = Route$3.useParams();
	const thread = THREADS.find((item) => item.id === id);
	const replies = useApp((s) => s.replies[id] ?? []);
	const sendReply = useApp((s) => s.sendReply);
	const markRead = useApp((s) => s.markRead);
	const [text, setText] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		markRead(id);
	}, [id, markRead]);
	if (!thread) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-5 pt-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
			to: "/messages",
			label: "Messages"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-ink",
			children: "That conversation is not here."
		})]
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-full flex-col px-4 pt-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
				to: "/messages",
				label: "Messages"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-3xl font-semibold text-ink",
				children: thread.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: thread.from
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "card mt-4 px-4 py-3 text-sm leading-relaxed text-ink",
				children: thread.body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex flex-col gap-2",
				children: replies.map((reply) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "panel ml-8 px-4 py-3 text-sm",
					children: reply.text
				}, reply.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-auto flex gap-2 pt-6",
				onSubmit: (event) => {
					event.preventDefault();
					const next = text.trim();
					if (!next) return;
					sendReply(id, next);
					setText("");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "field",
					value: text,
					onChange: (event) => setText(event.target.value),
					placeholder: "Write a reply",
					"aria-label": "Reply"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn px-4",
					type: "submit",
					children: "Send"
				})]
			})
		]
	}) });
}
//#endregion
export { Thread as component };

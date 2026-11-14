import { i as __toESM } from "../_runtime.mjs";
import { X as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as Mic } from "../_libs/lucide-react.mjs";
import { n as Screen } from "./shell-DBxt67Qd.mjs";
import { n as useApp } from "./store-CmKHDM2c.mjs";
import { i as Wordmark, t as Mark } from "./brand-BtDZnsG0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/consent-CBQG9IZM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Consent() {
	const consent = useApp((s) => s.consent);
	const signConsent = useApp((s) => s.signConsent);
	const [agreed, setAgreed] = (0, import_react.useState)(Boolean(consent.method));
	const [signing, setSigning] = (0, import_react.useState)(false);
	const [strokes, setStrokes] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-5 pt-5 pb-10 text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/services/$slug",
				params: { slug: "treatment" },
				className: "inline-flex items-center gap-1 text-sm font-semibold text-teal",
				children: "Back"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-col items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 text-center font-display text-4xl leading-tight font-semibold",
				children: "Informed Consent & Agreement"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm leading-relaxed",
				children: "By using Warrior Within, you agree to receive the following services:"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-2 list-disc pl-5 text-sm leading-relaxed",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Targeted Outreach (H0023)" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Peer Support Services" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Case Management" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Counseling & Therapy (including telehealth)" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed",
				children: "We will respect your privacy and only share information when you give permission or in a crisis. You can stop services at any time."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 flex items-start gap-2 text-sm font-semibold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: agreed,
					onChange: (event) => setAgreed(event.target.checked),
					className: "mt-1 h-5 w-5"
				}), "I understand and agree to these services"]
			}),
			consent.method ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "card mt-4 px-4 py-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-bold",
						children: "Consent on file"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						consent.method === "digital" ? "Signed digitally" : "Verbal consent recorded",
						" on ",
						consent.at,
						"."
					] }),
					consent.signature ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: consent.signature,
						alt: "Saved signature",
						className: "mt-2 h-16 w-full object-contain"
					}) : null
				]
			}) : null,
			signing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Signature, {
				ready: strokes,
				onDraw: () => setStrokes(true),
				onClear: () => setStrokes(false),
				onSave: (image) => {
					signConsent("digital", image);
					setSigning(false);
				}
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "btn flex-col py-4",
					type: "button",
					disabled: !agreed,
					onClick: () => setSigning(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-3xl italic",
						children: "Sign"
					}), "Sign Digitally"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "btn flex-col py-4",
					type: "button",
					disabled: !agreed,
					onClick: () => signConsent("verbal"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, {}), "Verbal Consent"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-center text-xs",
				children: "This consent is required to access full services and bill AHCCCS"
			})
		]
	}) });
}
function Signature({ onSave, onDraw, onClear, ready }) {
	const ref = (0, import_react.useRef)(null);
	const drawing = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const rect = canvas.getBoundingClientRect();
		canvas.width = rect.width * 2;
		canvas.height = rect.height * 2;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.scale(2, 2);
		ctx.lineWidth = 2.2;
		ctx.lineCap = "round";
		ctx.strokeStyle = "#163044";
	}, []);
	function point(event) {
		const rect = ref.current.getBoundingClientRect();
		return {
			x: event.clientX - rect.left,
			y: event.clientY - rect.top
		};
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "card mt-4 p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold",
				children: "Sign with your finger or mouse"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref,
				className: "mt-2 h-28 w-full rounded-xl bg-white",
				onPointerDown: (event) => {
					const ctx = ref.current?.getContext("2d");
					if (!ctx) return;
					drawing.current = true;
					const p = point(event);
					ctx.beginPath();
					ctx.moveTo(p.x, p.y);
					event.currentTarget.setPointerCapture(event.pointerId);
				},
				onPointerMove: (event) => {
					if (!drawing.current) return;
					const ctx = ref.current?.getContext("2d");
					if (!ctx) return;
					const p = point(event);
					ctx.lineTo(p.x, p.y);
					ctx.stroke();
					onDraw();
				},
				onPointerUp: () => {
					drawing.current = false;
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn ghost",
					type: "button",
					onClick: () => {
						const canvas = ref.current;
						const ctx = canvas?.getContext("2d");
						if (!canvas || !ctx) return;
						ctx.clearRect(0, 0, canvas.width, canvas.height);
						onClear();
					},
					children: "Clear"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn",
					type: "button",
					disabled: !ready,
					onClick: () => onSave(ref.current?.toDataURL("image/png") ?? ""),
					children: "Save signature"
				})]
			})
		]
	});
}
//#endregion
export { Consent as component };

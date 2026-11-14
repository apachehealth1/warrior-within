import { i as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Screen, t as Back } from "./shell-DBxt67Qd.mjs";
import { n as useApp } from "./store-CmKHDM2c.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile.edit-C1jslWOO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FIELDS = [
	{
		key: "fullName",
		label: "Full name"
	},
	{
		key: "dob",
		label: "Date of birth"
	},
	{
		key: "tribal",
		label: "Tribal affiliation"
	},
	{
		key: "inTreatment",
		label: "Currently in treatment"
	},
	{
		key: "insuranceProvider",
		label: "Insurance provider"
	},
	{
		key: "insuranceId",
		label: "Insurance ID"
	},
	{
		key: "clientId",
		label: "Client ID"
	},
	{
		key: "emergencyName",
		label: "Emergency contact name"
	},
	{
		key: "emergencyRelation",
		label: "Relationship"
	},
	{
		key: "emergencyPhone",
		label: "Emergency phone"
	},
	{
		key: "sponsorName",
		label: "Sponsor name"
	},
	{
		key: "sponsorPhone",
		label: "Sponsor phone"
	},
	{
		key: "counselor",
		label: "Primary counselor"
	},
	{
		key: "homeGroup",
		label: "Meeting home group"
	}
];
function EditProfile() {
	const saved = useApp((s) => s.profile);
	const setProfile = useApp((s) => s.setProfile);
	const navigate = useNavigate();
	const [draft, setDraft] = (0, import_react.useState)(saved);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "px-4 pt-5",
		onSubmit: (event) => {
			event.preventDefault();
			setProfile(draft);
			navigate({ to: "/profile" });
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
				to: "/profile",
				label: "Profile"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-3xl font-semibold text-ink",
				children: "Edit Profile"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-col gap-3",
				children: FIELDS.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-sm font-semibold text-ink",
					children: [field.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "field mt-1 font-normal",
						value: draft[field.key],
						onChange: (event) => setDraft({
							...draft,
							[field.key]: event.target.value
						})
					})]
				}, field.key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn mt-5 w-full",
				type: "submit",
				children: "Save Profile"
			})
		]
	}) });
}
//#endregion
export { EditProfile as component };

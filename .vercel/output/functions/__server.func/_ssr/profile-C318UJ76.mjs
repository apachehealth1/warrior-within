import { i as __toESM } from "../_runtime.mjs";
import { X as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Screen } from "./shell-DBxt67Qd.mjs";
import { n as useApp } from "./store-CmKHDM2c.mjs";
import { n as Peaks } from "./brand-BtDZnsG0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-C318UJ76.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SECTIONS = [
	{
		title: "Personal Information",
		fields: [
			{
				key: "fullName",
				label: "Full Name",
				placeholder: "Your full name"
			},
			{
				key: "dob",
				label: "Date of Birth",
				placeholder: "Month day, year"
			},
			{
				key: "tribal",
				label: "Tribal Affiliation",
				placeholder: "Tribe or community"
			},
			{
				key: "inTreatment",
				label: "Currently in Treatment",
				placeholder: "Yes or no, and for how long"
			}
		]
	},
	{
		title: "Insurance & Identification",
		fields: [
			{
				key: "insuranceProvider",
				label: "Insurance Provider",
				placeholder: "AHCCCS, private, or none"
			},
			{
				key: "insuranceId",
				label: "Insurance ID",
				placeholder: "ID number"
			},
			{
				key: "clientId",
				label: "Client ID #",
				placeholder: "Client number, if you have one"
			}
		]
	},
	{
		title: "Emergency Contact",
		fields: [
			{
				key: "emergencyName",
				label: "Name",
				placeholder: "Who should we call?"
			},
			{
				key: "emergencyRelation",
				label: "Relationship",
				placeholder: "Parent, partner, friend"
			},
			{
				key: "emergencyPhone",
				label: "Phone Number",
				placeholder: "Phone number"
			}
		]
	},
	{
		title: "Recovery Support Network",
		fields: [
			{
				key: "sponsorName",
				label: "Sponsor Name",
				placeholder: "Sponsor name"
			},
			{
				key: "sponsorPhone",
				label: "Sponsor Phone",
				placeholder: "Sponsor phone"
			},
			{
				key: "counselor",
				label: "Primary Counselor",
				placeholder: "Counselor name"
			},
			{
				key: "homeGroup",
				label: "Meeting Home Group",
				placeholder: "Home group"
			}
		]
	}
];
function ProfilePage() {
	const profile = useApp((s) => s.profile);
	const setProfile = useApp((s) => s.setProfile);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)(profile);
	function openEditor() {
		setDraft(profile);
		setEditing(true);
	}
	function save(event) {
		event.preventDefault();
		setProfile(draft);
		setEditing(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center text-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Peaks, { className: "h-10 w-16 text-card" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-3xl leading-none font-semibold",
						children: "Warrior"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-3xl leading-none font-semibold",
						children: "Within"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "card mt-4 px-5 py-5 text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-center font-display text-4xl font-semibold",
					children: "My Profile"
				}), editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: save,
					children: [
						SECTIONS.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "mt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-semibold",
								children: section.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 flex flex-col gap-2",
								children: section.fields.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-sm font-bold",
									children: [field.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1 font-normal",
										value: draft[field.key],
										placeholder: field.placeholder,
										onChange: (event) => setDraft({
											...draft,
											[field.key]: event.target.value
										})
									})]
								}, field.key))
							})]
						}, section.title)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn mt-5 w-full",
							type: "submit",
							children: "Save Profile"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn ghost mt-3 w-full",
							type: "button",
							onClick: () => setEditing(false),
							children: "Cancel"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					SECTIONS.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-semibold",
							children: section.title
						}), section.fields.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm leading-snug",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold",
								children: [field.label, ": "]
							}), profile[field.key] || "Not set yet"]
						}, field.key))]
					}, section.title)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/medical",
						className: "btn mt-5 w-full flex-col gap-0 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "My Medical Information" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-sans font-normal",
							children: "For emergencies • Share with medical staff"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn ghost mt-3 w-full",
						type: "button",
						onClick: openEditor,
						children: "Edit Profile"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/tools/$page",
						params: { page: "provider" },
						className: "btn ghost mt-3 w-full",
						children: "Provider tools"
					})
				] })]
			})]
		})
	});
}
//#endregion
export { ProfilePage as component };

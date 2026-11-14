import { i as __toESM } from "../_runtime.mjs";
import { X as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as Share2 } from "../_libs/lucide-react.mjs";
import { n as Screen, t as Back } from "./shell-DBxt67Qd.mjs";
import { n as useApp, t as uid } from "./store-CmKHDM2c.mjs";
import { t as Mark } from "./brand-BtDZnsG0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/medical-t4oJQh1D.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Medical() {
	const data = useApp();
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [notice, setNotice] = (0, import_react.useState)("");
	async function share() {
		const text = [
			`Medical information for ${data.profile.fullName}`,
			"For emergency use. Share with medical staff.",
			"",
			"Medications:",
			...data.medications.map((item) => `- ${item.name} — ${item.instructions}`),
			"",
			"Allergies:",
			...data.allergies.map((item) => `- ${item.name}${item.reaction ? ` — ${item.reaction}` : ""}`),
			"",
			"Conditions:",
			...data.conditions.map((item) => `- ${item}`),
			"",
			"Emergency contacts:",
			...data.contacts.map((item) => `- ${item.role}: ${item.name} ${item.phone}`),
			"",
			`AHCCCS ID: ${data.ahcccsId}`,
			`Blood type: ${data.bloodType}`,
			`Notes: ${data.notes}`
		].join("\n");
		try {
			if (navigator.share) {
				await navigator.share({
					title: "My Medical Information",
					text
				});
				setNotice("Shared.");
				return;
			}
		} catch {}
		try {
			await navigator.clipboard.writeText(text);
			setNotice("Copied. You can paste it into a message.");
		} catch {
			setNotice("Could not copy from this browser. Select the text and copy it.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-5 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
				to: "/profile",
				label: "Profile"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-col items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "h-14 w-14" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm font-semibold text-ink",
					children: "Warrior Within"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-center font-display text-4xl leading-none font-semibold text-ink",
				children: "My Medical Information"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-sm font-semibold text-ink",
				children: "For Emergency Use • Share with Medical Staff"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "text-sm font-bold text-teal",
					type: "button",
					onClick: () => setEditing((value) => !value),
					children: editing ? "Done editing" : "Edit information"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel px-3 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-semibold",
							children: "Current Medications"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-1 text-sm",
							children: data.medications.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "mt-1",
								children: [
									item.name,
									" — ",
									item.instructions,
									editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "ml-2 underline",
										type: "button",
										onClick: () => data.setMedications(data.medications.filter((row) => row.id !== item.id)),
										children: "Remove"
									}) : null
								]
							}, item.id))
						}),
						editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddRow, {
							label: "Add medication",
							onAdd: (name, extra) => data.setMedications([...data.medications, {
								id: uid(),
								name,
								instructions: extra || "As directed"
							}])
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel px-3 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-semibold",
							children: "Allergies"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-1 text-sm",
							children: data.allergies.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "mt-1",
								children: [
									item.name,
									item.reaction ? ` — ${item.reaction}` : "",
									editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "ml-2 underline",
										type: "button",
										onClick: () => data.setAllergies(data.allergies.filter((row) => row.id !== item.id)),
										children: "Remove"
									}) : null
								]
							}, item.id))
						}),
						editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddRow, {
							label: "Add allergy",
							onAdd: (name, extra) => data.setAllergies([...data.allergies, {
								id: uid(),
								name,
								reaction: extra
							}])
						}) : null
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel mt-3 px-3 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-semibold",
						children: "Medical Conditions"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-1 grid grid-cols-2 gap-x-3 text-sm",
						children: data.conditions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [item, editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "ml-2 underline",
							type: "button",
							onClick: () => data.setConditions(data.conditions.filter((row) => row !== item)),
							children: "Remove"
						}) : null] }, item))
					}),
					editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddRow, {
						label: "Add condition",
						single: true,
						onAdd: (name) => data.setConditions([...data.conditions, name])
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel px-3 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-semibold",
						children: "Emergency Contacts"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-1 text-sm",
						children: data.contacts.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "mt-2",
							children: [
								item.role,
								": ",
								item.name,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								item.phone,
								editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "mt-1 block underline",
									type: "button",
									onClick: () => data.setContacts(data.contacts.filter((row) => row.id !== item.id)),
									children: "Remove"
								}) : null
							]
						}, item.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel px-3 py-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-semibold",
						children: "Important Info"
					}), editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex flex-col gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "field",
								value: data.ahcccsId,
								onChange: (event) => data.setImportant({ ahcccsId: event.target.value }),
								"aria-label": "AHCCCS ID"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "field",
								value: data.bloodType,
								onChange: (event) => data.setImportant({ bloodType: event.target.value }),
								"aria-label": "Blood type"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: "field",
								value: data.notes,
								onChange: (event) => data.setImportant({ notes: event.target.value }),
								"aria-label": "Notes"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1",
							children: ["AHCCCS ID: ", data.ahcccsId]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Blood Type: ", data.bloodType] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Notes: ", data.notes] })
					] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "btn mx-auto mt-5 flex",
				type: "button",
				onClick: () => void share(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { size: 18 }), "Share Info"]
			}),
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-center text-sm font-semibold text-ink",
				children: notice
			}) : null
		]
	}) });
}
function AddRow({ label, onAdd, single = false }) {
	const [name, setName] = (0, import_react.useState)("");
	const [extra, setExtra] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-2 flex flex-col gap-1",
		onSubmit: (event) => {
			event.preventDefault();
			if (!name.trim()) return;
			onAdd(name.trim(), extra.trim());
			setName("");
			setExtra("");
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "field",
				value: name,
				onChange: (event) => setName(event.target.value),
				placeholder: label,
				"aria-label": label
			}),
			single ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "field",
				value: extra,
				onChange: (event) => setExtra(event.target.value),
				placeholder: "Detail",
				"aria-label": `${label} detail`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "text-left text-sm font-bold underline",
				type: "submit",
				children: label
			})
		]
	});
}
//#endregion
export { Medical as component };

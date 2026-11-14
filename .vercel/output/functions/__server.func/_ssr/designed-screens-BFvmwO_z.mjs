import { i as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Bike, C as DollarSign, D as Bus, E as Car, O as Building2, S as Headphones, a as TramFront, b as House, c as ShoppingBag, f as Plus, l as Share2, m as Phone, r as Truck, t as Users, u as Search, v as Menu, y as Leaf } from "../_libs/lucide-react.mjs";
import { n as Screen } from "./shell-DBxt67Qd.mjs";
import { n as useApp } from "./store-CmKHDM2c.mjs";
import { t as Mark } from "./brand-BtDZnsG0.mjs";
import { t as openPhoneLink } from "./call-Dfeow70T.mjs";
import { c as ResponsiveContainer, i as XAxis, l as Tooltip, n as LineChart, o as Line, r as YAxis, s as CartesianGrid } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/designed-screens-BFvmwO_z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SAMPLE = [
	{
		day: "Mon",
		mood: 8,
		anxiety: 6
	},
	{
		day: "Tue",
		mood: 6,
		anxiety: 5
	},
	{
		day: "Wed",
		mood: 5,
		anxiety: 3
	},
	{
		day: "Thu",
		mood: 9,
		anxiety: 5
	},
	{
		day: "Fri",
		mood: 7,
		anxiety: 4
	},
	{
		day: "Sat",
		mood: 4,
		anxiety: 2
	},
	{
		day: "Sun",
		mood: 6,
		anxiety: 2
	}
];
function PhoneLink({ href, className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		className,
		onClick: (event) => {
			event.preventDefault();
			openPhoneLink(href);
		},
		children
	});
}
function HelpHere() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-8 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-center font-display text-4xl font-semibold text-teal",
				children: "Help is Here"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-3 max-w-xs text-center text-sm leading-relaxed text-ink",
				children: "You are not alone. Help is available 24/7. Reach out anytime — someone is ready to listen and support you."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid grid-cols-2 gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/crisis-lines",
						className: "card px-3 py-3 text-ink no-underline",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
								size: 18,
								className: "text-teal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-bold leading-tight",
								children: "Suicide & Crisis Lifeline"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "Call or text 988 (24/7)"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PhoneLink, {
						href: "tel:+18006311314",
						className: "card px-3 py-3 text-ink no-underline",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
								size: 18,
								className: "text-teal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-bold leading-tight",
								children: "Local Crisis Line"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "Maricopa County Crisis Line: 800-631-1314"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/services/$slug",
						params: { slug: "treatment" },
						className: "card px-3 py-3 text-ink no-underline",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								size: 18,
								className: "text-teal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-bold leading-tight",
								children: "Substance Use Help"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "SAMHSA National Helpline: 1-800-662-HELP (4357)"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PhoneLink, {
						href: "tel:911",
						className: "card px-3 py-3 text-ink no-underline",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
								size: 18,
								className: "text-teal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-bold leading-tight",
								children: "Medical Emergency"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "Call 911 or go to nearest ER"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/services/$slug",
						params: { slug: "treatment" },
						className: "card px-3 py-3 text-ink no-underline",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, {
								size: 18,
								className: "text-teal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-bold leading-tight",
								children: "Counseling & Therapy"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "Find immediate options"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/tools/$page",
						params: { page: "shelters" },
						className: "card px-3 py-3 text-ink no-underline",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, {
								size: 18,
								className: "text-teal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-bold leading-tight",
								children: "Emergency Shelter & Housing"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "Safe places to stay tonight"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PhoneLink, {
				className: "btn mt-5 w-full",
				href: "tel:988",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 18 }), "Call 988 Now"]
			})
		]
	}) });
}
function CrisisLines() {
	const [note, setNote] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "h-12 w-12" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-display text-2xl leading-none font-semibold text-ink",
						children: [
							"Warrior",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Within"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-center font-display text-3xl font-semibold text-ink",
					children: "Help & Crisis Support"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-center text-sm text-ink",
					children: "If you or someone you know is in crisis, help is available 24/7. You are not alone. Please select an option below for immediate assistance."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrisisRow, {
					title: "Suicide Prevention",
					detail: "National Suicide Prevention Lifeline",
					extra: "Call or Text 988",
					action: "Call 988",
					href: "tel:988"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrisisRow, {
					title: "Crisis Hotline",
					detail: "Immediate help for any crisis",
					extra: "Call 1-800-273-8255",
					action: "Call Now",
					href: "tel:18002738255"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrisisRow, {
					title: "Teen Crisis Support",
					detail: "Text \"HOME\" to 741741",
					extra: "Crisis Text Line for Teens",
					action: "Text Now",
					href: "sms:741741"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrisisRow, {
					title: "Emergency Services",
					detail: "Call 911 for life-threatening emergencies",
					extra: "Police, Fire, or Ambulance",
					action: "Call 911",
					href: "tel:911"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-display text-2xl text-ink",
					children: "Other Options"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "mt-1 block text-left text-sm font-semibold text-teal underline",
					type: "button",
					onClick: () => setNote("Stay with them if you can, and call or text 988. You can tell the counselor you are calling for someone else."),
					children: "Report a Crisis or Concern for Someone Else"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "mt-2 block text-left text-sm font-semibold text-teal underline",
					type: "button",
					onClick: () => setNote("You can call 988 for a friend or family member. You do not have to put them on the phone."),
					children: "Find Help for a Friend or Family Member"
				}),
				note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: note
				}) : null
			]
		})
	});
}
function CrisisRow({ title, detail, extra, action, href }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "card mt-3 flex items-center gap-2 px-3 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-bold text-ink",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-ink",
					children: detail
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-teal",
					children: extra
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneLink, {
			className: "btn alert slim shrink-0 px-3",
			href,
			children: action
		})]
	});
}
function GoalsScreen() {
	const goals = useApp((s) => s.goals);
	const addGoal = useApp((s) => s.addGoal);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [text, setText] = (0, import_react.useState)("");
	const [term, setTerm] = (0, import_react.useState)("short");
	const [list, setList] = (0, import_react.useState)(null);
	const featured = goals.slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-5 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "h-9 w-9" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-display text-lg leading-tight font-semibold",
						children: [
							"Warrior",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Within"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "icon-badge",
					type: "button",
					"aria-label": "Share goals",
					onClick: () => void navigator.clipboard?.writeText(goals.map((goal) => goal.text).join("\n")),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { size: 16 })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 font-display text-4xl leading-none font-semibold text-ink",
				children: "My Recovery Goals"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-ink",
				children: "Set powerful goals. Track your progress. Build the life you deserve — one day at a time."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-bold text-ink",
					children: [
						"Sobriety Streak",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-normal",
							children: "Day 18 Clean"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "btn slim",
					type: "button",
					onClick: () => setOpen(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 16 }), " Add New Goal"]
				})]
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "card mt-3 flex flex-col gap-2 p-3",
				onSubmit: (event) => {
					event.preventDefault();
					if (!text.trim()) return;
					addGoal(text.trim(), term);
					setText("");
					setOpen(false);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "field",
						value: text,
						onChange: (event) => setText(event.target.value),
						placeholder: "Name the goal",
						"aria-label": "Goal"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "field",
						value: term,
						onChange: (event) => setTerm(event.target.value),
						"aria-label": "Goal length",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "short",
								children: "Short-term"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "medium",
								children: "Medium-term"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "long",
								children: "Long-term"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn slim",
						type: "submit",
						children: "Save goal"
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-3 gap-2",
				children: featured.map((goal, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card px-2 py-2 text-xs text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold text-teal",
							children: index + 1
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 leading-tight font-semibold",
							children: goal.text
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 h-1.5 rounded-full bg-line",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 rounded-full bg-teal",
								style: { width: `${goal.progress}%` }
							})
						}),
						goal.smart ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-good",
							children: "SMART Goal"
						}) : null
					]
				}, goal.id))
			}),
			[
				"short",
				"medium",
				"long"
			].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "card mt-3 flex w-full items-center justify-between px-4 py-3 text-left font-semibold text-ink",
				type: "button",
				onClick: () => setList(list === key ? null : key),
				children: [key === "short" ? "Short-term Goals" : key === "medium" ? "Medium-term Goals" : "Long-term Goals", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: list === key ? "–" : ">" })]
			}, key)),
			list ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 text-sm text-ink",
				children: goals.filter((goal) => goal.term === list).map((goal) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "card mt-2 px-3 py-2",
					children: goal.text
				}, goal.id))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-center font-display text-lg text-ink",
				children: "“Every small step is a victory. Keep going.”"
			})
		]
	}) });
}
function FinancialScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-5 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-xl font-semibold",
					children: "Warrior Within"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					"aria-label": "Home",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 text-center font-display text-4xl text-ink",
				children: "Financial Help"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-center text-sm text-ink",
				children: "Help is available — you don’t have to struggle alone. There are real resources in Arizona for food, housing, utilities, and cash assistance."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { size: 18 }),
				title: "Nutrition Assistance (SNAP / Food Stamps)",
				body: "Monthly benefits on an EBT card for groceries."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "card mt-3 px-3 py-3 text-ink",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, {
							size: 18,
							className: "text-teal"
						}), " Cash Assistance (TANF)"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm",
						children: "Temporary cash help for families with children."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/tools/$page",
						params: { page: "tanf" },
						className: "text-sm font-semibold text-teal",
						children: "Open TANF"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "card mt-3 px-3 py-3 text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-bold",
					children: "WIC (Women, Infants, and Children)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "Food and nutrition support for pregnant women and young children."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "card mt-3 px-3 py-3 text-ink",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-bold",
						children: "Emergency Rental & Utility Assistance"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm",
						children: "Help to prevent eviction and utility shutoffs."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "text-sm font-semibold text-teal",
						href: "https://211arizona.org/",
						target: "_blank",
						rel: "noreferrer",
						children: "Apply Here"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Low Income Home Energy Assistance (LIHEAP)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Help paying heating and cooling." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "font-semibold text-teal",
							href: "https://des.az.gov/",
							target: "_blank",
							rel: "noreferrer",
							children: "Apply Here"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Bureau of Indian Affairs (BIA)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "General assistance for community members." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "font-semibold text-teal",
							href: "https://www.bia.gov/",
							target: "_blank",
							rel: "noreferrer",
							children: "Apply Here"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneLink, {
					className: "btn ghost",
					href: "tel:211",
					children: "Call 2-1-1 Arizona"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/snap",
					className: "btn",
					children: "Apply Online"
				})]
			})
		]
	}) });
}
function Info({ icon, title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/snap",
		className: "card mt-3 block px-3 py-3 text-ink no-underline",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "flex items-center gap-2 font-bold",
			children: [
				icon,
				" ",
				title
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm",
			children: body
		})]
	});
}
function SnapScreen() {
	const [picked, setPicked] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-center font-display text-3xl leading-tight font-semibold text-ink",
					children: "SNAP / Food Stamp Benefits"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-ink",
					children: "The Supplemental Nutrition Assistance Program (SNAP), formerly known as food stamps, is a federal program that provides monthly benefits to help people buy food. Eligibility depends on income, household size, and other rules. Apply at the official DES site or a local office."
				}),
				[
					{
						name: "Arizona DES - SNAP Application",
						location: "Statewide — Online",
						time: "30 Days (7 days for expedited)",
						link: "https://des.az.gov/na",
						focus: ""
					},
					{
						name: "Phoenix SNAP Outreach Center",
						location: "Phoenix, AZ",
						time: "",
						link: "",
						focus: "In-Person Application Help & Eligibility Screening",
						distance: "3.1 miles away"
					},
					{
						name: "Maricopa County Food Assistance Office",
						location: "Mesa, AZ",
						time: "",
						link: "",
						focus: "Document Submission & Case Management",
						distance: "11.2 miles away"
					}
				].map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold",
							children: "Program Name: "
						}), program.name] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold",
							children: "Location: "
						}), program.location] }),
						program.distance ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold",
							children: "Distance: "
						}), program.distance] }) : null,
						program.time ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold",
							children: "Processing Time: "
						}), program.time] }) : null,
						program.link ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold",
							children: "Link: "
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "text-teal underline",
							href: program.link,
							target: "_blank",
							rel: "noreferrer",
							children: program.link
						})] }) : null,
						program.focus ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold",
							children: "Focus: "
						}), program.focus] }) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn slim mt-2",
							type: "button",
							onClick: () => setPicked(program.name),
							children: picked === program.name ? "Selected" : "Select"
						})
					]
				}, program.name))
			]
		})
	});
}
function TransportScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-8 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-center font-display text-4xl font-semibold text-ink",
				children: "Transportation"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-center text-sm text-ink",
				children: "Don’t let lack of transportation keep you from taking care of yourself. There are many free and very low-cost options in Arizona to help you get to treatment, appointments, meetings, and daily needs."
			}),
			[
				{
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Car, { size: 18 }),
					label: "Non-Emergency Medical Transportation (NEMT)",
					to: "/tools/$page",
					id: "nemt"
				},
				{
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TramFront, { size: 18 }),
					label: "Valley Metro Reduced Fare Bus & Light Rail",
					to: "/valley-metro"
				},
				{
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { size: 18 }),
					label: "Dial-a-Ride (Paratransit)",
					to: "/valley-metro"
				},
				{
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { size: 18 }),
					label: "Bike Share Programs (Lyft Bike / Lime Access)",
					to: "/valley-metro"
				},
				{
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 18 }),
					label: "2-1-1 Arizona Ride Assistance",
					to: "/valley-metro"
				},
				{
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 18 }),
					label: "Tribal & Urban Indian Transportation Services",
					to: "/valley-metro"
				}
			].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: row.to,
				params: row.to === "/tools/$page" ? { page: row.id ?? "nemt" } : void 0,
				className: "card mt-3 flex items-center gap-3 px-3 py-3 font-semibold text-ink no-underline",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-teal",
					children: row.icon
				}), row.label]
			}, row.label)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneLink, {
					className: "btn ghost",
					href: "tel:211",
					children: "Call 2-1-1 Arizona"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/valley-metro",
					className: "btn",
					children: "Find Rides Near Me"
				})]
			})
		]
	}) });
}
function ValleyMetroScreen() {
	const [started, setStarted] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-center gap-2 text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bus, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-display text-2xl leading-tight font-semibold",
						children: [
							"Valley Metro",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"& Light Rail"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-3xl font-semibold text-ink",
					children: "Reduced Fare & Application"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-ink",
					children: "Valley Metro offers reduced fares for seniors, students, and people with disabilities. Save up to 50% on fares. Apply for your reduced fare card below."
				}),
				[
					[
						"Student Reduced Fare",
						"For K-12 and College Students. Valid ID required.",
						"Apply with Student ID"
					],
					[
						"Senior Reduced Fare",
						"For adults 65 and older.",
						"Apply as Senior"
					],
					[
						"Disability Reduced Fare",
						"For individuals with a qualifying disability.",
						"Apply for Disability Pass"
					],
					[
						"Veteran Reduced Fare",
						"Honoring our Veterans with reduced rates.",
						"Apply as Veteran"
					]
				].map(([title, detail, action]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 flex items-center gap-2 px-3 py-3 text-sm text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold",
								children: title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: detail }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-teal",
								children: "50% off Fares"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "btn alert slim shrink-0 px-2 text-center",
						href: "https://www.valleymetro.org/fares/reduced-fare",
						target: "_blank",
						rel: "noreferrer",
						onClick: () => setStarted(title),
						children: action
					})]
				}, title)),
				started ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm font-semibold text-ink",
					children: [
						"Opening the Valley Metro reduced-fare page for ",
						started,
						"."
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-display text-2xl text-ink",
					children: "Other Options"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "mt-1 block text-sm font-semibold text-teal underline",
					href: "https://www.valleymetro.org/fares/reduced-fare",
					target: "_blank",
					rel: "noreferrer",
					children: "Check Application Status"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "mt-2 block text-sm font-semibold text-teal underline",
					href: "https://www.valleymetro.org/",
					target: "_blank",
					rel: "noreferrer",
					children: "Find a Reduced Fare Location"
				})
			]
		})
	});
}
function MoodScreen() {
	const addCheckIn = useApp((s) => s.addCheckIn);
	const navigate = useNavigate();
	const [mood, setMood] = (0, import_react.useState)(7);
	const [anxiety, setAnxiety] = (0, import_react.useState)(4);
	const [energy, setEnergy] = (0, import_react.useState)(6);
	const [sleep, setSleep] = (0, import_react.useState)(7);
	const [word, setWord] = (0, import_react.useState)("");
	const facility = 0;
	function submit() {
		addCheckIn({
			mood,
			anxiety,
			energy,
			sleep,
			word,
			facility
		});
		navigate({ to: "/trends" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-8 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-center font-display text-4xl text-ink",
				children: "Mood Check"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-center text-sm text-ink",
				children: "Take a quick moment to check in with yourself. Tracking your mood helps you spot patterns and feel more in control."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "card mt-4 px-4 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Overall Mood",
						low: "Very Low",
						high: "Excellent",
						value: mood,
						onChange: setMood
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Anxiety / Stress Level",
						low: "Calm",
						high: "Extremely Anxious",
						value: anxiety,
						onChange: setAnxiety
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Energy Level",
						low: "Drained",
						high: "High Energy",
						value: energy,
						onChange: setEnergy
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Sleep Quality",
						low: "Terrible",
						high: "Excellent",
						value: sleep,
						onChange: setSleep
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 block text-sm font-bold text-ink",
						children: ["One Word Check-In", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "field mt-1 font-normal",
							value: word,
							onChange: (event) => setWord(event.target.value),
							placeholder: "One word for today"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/tools/$page",
						params: { page: "rate" },
						className: "btn mt-3 w-full",
						children: "Rate Treatment Facility / Counselor"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn slim",
							type: "button",
							onClick: submit,
							children: "Submit Check-In"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/trends",
							className: "btn slim",
							children: "View My Trends"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/crisis-lines",
						className: "mt-3 block text-center text-sm font-semibold text-teal",
						children: "Need someone now? Open Help & Crisis Support"
					})
				]
			})
		]
	}) });
}
function Slider({ label, low, high, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "mt-3 block text-sm font-bold text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: value })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "range",
				min: 1,
				max: 10,
				value,
				onChange: (event) => onChange(Number(event.target.value))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex justify-between text-xs font-normal text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: low }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: high })]
			})
		]
	});
}
function TrendsScreen() {
	const checkIns = useApp((s) => s.checkIns);
	const journal = useApp((s) => s.journal);
	const mine = checkIns.slice(-7).map((item) => ({
		day: item.day,
		mood: item.mood,
		anxiety: item.anxiety
	}));
	const data = mine.length > 0 ? mine : SAMPLE;
	const sample = mine.length === 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-center font-display text-3xl text-ink",
					children: "Mood Trends & Journal Insights"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-sm text-muted",
					children: "A 7-day overview of your mood and journal entries."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-bold",
							children: ["Overall Mood Trend ", sample ? "(sample week)" : "(your check-ins)"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 h-48",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
									data,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { stroke: "#d3e6e3" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
											dataKey: "day",
											tick: { fontSize: 11 }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
											domain: [1, 10],
											tick: { fontSize: 11 }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
											type: "monotone",
											dataKey: "mood",
											name: "Mood Score",
											stroke: "#1c6a6e",
											strokeWidth: 2,
											dot: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
											type: "monotone",
											dataKey: "anxiety",
											name: "Anxiety Level",
											stroke: "#7eb8c4",
											strokeWidth: 2,
											dot: true
										})
									]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-bold",
							children: "Key Insights from Your Journal"
						}),
						journal.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm",
							children: "Submit a journal entry and a mood check-in to see your own notes here. The chart above is a sample until then."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-1 list-disc pl-4 text-sm",
							children: journal.slice(0, 3).map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								entry.at,
								": ",
								entry.text
							] }, entry.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm",
							children: "If a pattern worries you, open Help. Someone can stay on the line with you."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/services/$slug",
								params: { slug: "journal" },
								className: "btn slim",
								children: "View Detailed Journal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "btn plum slim",
								children: "Back to Home"
							})]
						})
					]
				})
			]
		})
	});
}
function JournalScreen() {
	const entries = useApp((s) => s.journal);
	const add = useApp((s) => s.addJournal);
	const [text, setText] = (0, import_react.useState)("");
	const [past, setPast] = (0, import_react.useState)(false);
	const today = (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
		month: "long",
		day: "numeric",
		year: "numeric"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-5 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-2xl text-ink",
					children: "Warrior Within"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/trends",
					className: "icon-badge",
					"aria-label": "View trends",
					children: "Go"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "mt-4 text-center font-display text-4xl leading-tight text-ink",
				children: [
					"Daily Journal",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					today
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-ink",
				children: "Take a moment to reflect on your day."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-2 list-disc pl-5 text-sm text-ink",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "How would you rate your day overall?" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "What were your main feelings or emotions today?" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "What did you eat or drink today?" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Wins, challenges, or things you’re grateful for?" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "card mt-3 px-3 py-3 text-sm text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-bold",
					children: "Pro Tip: "
				}), "Tracking meals and hydration helps reveal mood patterns. You can also type a short note if speaking is easier later."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				className: "field mt-3 min-h-28",
				value: text,
				onChange: (event) => setText(event.target.value),
				placeholder: "Write about your day here... What felt important today?",
				"aria-label": "Journal entry"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn slim",
					type: "button",
					onClick: () => {
						if (!text.trim()) return;
						add(text.trim());
						setText("");
						setPast(true);
					},
					children: "Submit Entry"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn plum slim",
					type: "button",
					onClick: () => setPast((value) => !value),
					children: "View Past Entries"
				})]
			}),
			past ? entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-ink",
				children: "No entries yet."
			}) : entries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "card mt-3 px-3 py-3 text-sm text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: entry.at
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1",
					children: entry.text
				})]
			}, entry.id)) : null
		]
	}) });
}
var BREATH = [
	{
		id: "in",
		label: "Breathe in",
		next: "hold1"
	},
	{
		id: "hold1",
		label: "Hold",
		next: "out"
	},
	{
		id: "out",
		label: "Breathe out",
		next: "hold2"
	},
	{
		id: "hold2",
		label: "Hold",
		next: "done"
	}
];
function BoxGuide() {
	const [phase, setPhase] = (0, import_react.useState)("in");
	const [count, setCount] = (0, import_react.useState)(4);
	(0, import_react.useEffect)(() => {
		if (phase === "done") return;
		setCount(4);
		let left = 4;
		const timer = window.setInterval(() => {
			left -= 1;
			if (left <= 0) {
				window.clearInterval(timer);
				const step = BREATH.find((item) => item.id === phase);
				setPhase(step?.next === "done" ? "done" : step?.next ?? "done");
			} else setCount(left);
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [phase]);
	if (phase === "done") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-3 py-4 text-center text-sm leading-relaxed text-ink",
		children: "Everything is going to work out as the Creator intended it to."
	});
	const label = BREATH.find((item) => item.id === phase)?.label;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-3 py-4 text-center text-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-2xl",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 font-display text-5xl text-teal",
			children: count
		})]
	});
}
function CopingScreen() {
	const favorites = useApp((s) => s.favorites);
	const toggle = useApp((s) => s.toggleFavorite);
	const [breath, setBreath] = (0, import_react.useState)(false);
	const [counting, setCounting] = (0, import_react.useState)(false);
	const [run, setRun] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-6 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-center font-display text-4xl text-ink",
				children: "Coping Tools"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-center text-sm text-ink",
				children: "Quick tools to help you through tough moments. Use these anytime you need support."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-3 gap-2",
				children: [
					[
						"1",
						"Box Breathing",
						"Guided breathing exercise (4 seconds in, hold, out, hold)"
					],
					[
						"2",
						"5-4-3-2-1 Grounding",
						"Bring yourself back to the present moment"
					],
					[
						"3",
						"Urge Surfing",
						"Ride out cravings without acting out"
					],
					[
						"4",
						"Progressive Relaxation",
						"Release tension from your body"
					],
					[
						"5",
						"Positive Affirmations",
						"Strength-building"
					],
					[
						"6",
						"Quick Mindfulness",
						"1-minute mindful awareness exercise"
					],
					[
						"7",
						"Mindfulness",
						"Strength-building statements"
					],
					[
						"8",
						"Distraction Techniques",
						"Healthy ways to shift focus"
					],
					[
						"9",
						"Reach Out",
						"Call a sponsor, friend, or peer support"
					]
				].map(([n, title, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "card px-2 py-2 text-left text-xs text-ink",
					type: "button",
					onClick: () => {
						if (title === "Box Breathing") {
							setCounting(false);
							setRun((value) => value + 1);
							setBreath(true);
							return;
						}
						toggle(title);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-teal",
							children: n
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-bold leading-tight",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted",
							children: body
						}),
						favorites.includes(title) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-good",
							children: "Saved"
						}) : null
					]
				}, title))
			}),
			breath ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "card mt-3 overflow-hidden text-ink",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						className: "w-full bg-black",
						src: "/media/box-breathing.mp4",
						controls: true,
						playsInline: true,
						autoPlay: true,
						onEnded: () => setCounting(true)
					}, run),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-3 pt-3 text-center text-sm",
						children: "Hello Warrior. I'm here to guide you through box breathing."
					}),
					counting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoxGuide, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-3 py-3 text-center text-sm text-muted",
						children: "The count starts when she finishes."
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn slim",
					type: "button",
					onClick: () => {
						setCounting(false);
						setRun((value) => value + 1);
						setBreath(true);
					},
					children: "Start Breathing Exercise"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "btn ghost slim",
					children: "Save Favorite Tools"
				})]
			})
		]
	}) });
}
function ActivitiesScreen() {
	const extra = useApp((s) => s.activities);
	const add = useApp((s) => s.addActivity);
	const [mine, setMine] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("");
	const [near, setNear] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-6 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-center font-display text-4xl leading-tight text-ink",
				children: "Sober Activities"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-center text-sm text-ink",
				children: "Healthy, fun, and free (or low-cost) ways to stay busy, connect with others, and enjoy life sober."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-3 gap-2",
				children: [
					["Morning Hike or Walk in Nature", "Free"],
					["12-Step or Recovery Meetings", "Free"],
					["Sober Game Night or Board Games", "Low-Cost"],
					["Volunteer Work or Community Service", "Free"],
					["Gym / Exercise Classes", "Low-Cost"],
					["Creative Arts (Painting, Music)", "Low-Cost"],
					["Creative Arts (Painting, Music, Writing)", "Low-Cost"],
					["Sober Coffee Meetups or Support Groups", "Free"],
					["Outdoor Sports (Basketball, Pickleball, etc.)", "Low-Cost"]
				].map(([title, cost]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card px-2 py-2 text-center text-xs text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, {
							className: "mx-auto text-teal",
							size: 16
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-bold leading-tight",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-teal",
							children: cost
						})
					]
				}, title))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn mt-4 w-full",
				type: "button",
				onClick: () => setNear(true),
				children: "Find Activities Near Me →"
			}),
			near ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-center text-sm text-ink",
				children: "Red Road Warriors home group, a sober coffee meetup, and a park walk are the closest starting points in this demo."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "mt-3 w-full text-center text-sm font-semibold text-ink",
				type: "button",
				onClick: () => setMine(true),
				children: "Add My Own Activity"
			}),
			mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-2 flex gap-2",
				onSubmit: (event) => {
					event.preventDefault();
					if (!name.trim()) return;
					add(name.trim());
					setName("");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "field",
					value: name,
					onChange: (event) => setName(event.target.value),
					"aria-label": "Activity"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn slim",
					type: "submit",
					children: "Add"
				})]
			}) : null,
			extra.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "card mt-2 px-3 py-2 text-sm text-ink",
				children: item
			}, item))
		]
	}) });
}
function HousingScreen() {
	const [near, setNear] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-8 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-center font-display text-4xl text-ink",
				children: "Housing"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-center text-sm text-ink",
				children: "There are many housing options available to you. You don’t have to be on the street."
			}),
			[
				[
					"1",
					"Emergency Shelter",
					"Temporary safe place to stay while you get back on your feet.",
					"shelters"
				],
				[
					"2",
					"Sober Living",
					"Shared sober homes where you pay weekly. Many allow you to start with little or no money.",
					"sober-living"
				],
				[
					"3",
					"Recovery Housing",
					"Supervised group homes with therapy, structure, and peer support.",
					"recovery-housing"
				],
				[
					"4",
					"Permanent Supportive Housing",
					"Long-term housing with built-in services for those who qualify.",
					"psh"
				],
				[
					"5",
					"Transitional Housing",
					"Temporary housing that helps you build skills for independent living.",
					"transitional"
				]
			].map(([n, title, body, page]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/tools/$page",
				params: { page },
				className: "card mt-3 flex gap-3 px-3 py-3 text-sm text-ink no-underline",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "icon-badge h-8 w-8 text-sm",
					children: n
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-bold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: body })] })]
			}, n)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn ghost slim",
					type: "button",
					onClick: () => setNear(true),
					children: "Find Housing Near Me"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/crisis-lines",
					className: "btn slim",
					children: "Get Help Now"
				})]
			}),
			near ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-ink",
				children: "Your housing navigator has new shelter bed options. Open Messages to ask what to bring."
			}) : null
		]
	}) });
}
function PeerScreen() {
	const posts = useApp((s) => s.peerPosts);
	const add = useApp((s) => s.addPeerPost);
	const [query, setQuery] = (0, import_react.useState)("");
	const [text, setText] = (0, import_react.useState)("");
	const [writing, setWriting] = (0, import_react.useState)(false);
	const shown = posts.filter((post) => post.text.toLowerCase().includes(query.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-5 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold",
						children: "Warrior Within"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-center font-display text-4xl text-ink",
				children: "Peer Support"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "card mt-3 flex items-center gap-2 px-3 py-2 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "w-full bg-transparent text-ink outline-none",
					value: query,
					onChange: (event) => setQuery(event.target.value),
					placeholder: "Anonymous User Feed",
					"aria-label": "Search posts"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 16 })]
			}),
			shown.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "mt-4 text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-bold",
					children: ["Anonymous User · ", post.ago]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed",
					children: post.text
				})]
			}, post.id)),
			writing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4",
				onSubmit: (event) => {
					event.preventDefault();
					if (!text.trim()) return;
					add(text.trim());
					setText("");
					setWriting(false);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "field min-h-24",
					value: text,
					onChange: (event) => setText(event.target.value),
					placeholder: "Share without using your name",
					"aria-label": "Post"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn mt-2 w-full",
					type: "submit",
					children: "Post"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn mt-5 w-full",
				type: "button",
				onClick: () => setWriting(true),
				children: "Share Your Thoughts"
			})
		]
	}) });
}
//#endregion
export { GoalsScreen as a, JournalScreen as c, SnapScreen as d, TransportScreen as f, FinancialScreen as i, MoodScreen as l, ValleyMetroScreen as m, CopingScreen as n, HelpHere as o, TrendsScreen as p, CrisisLines as r, HousingScreen as s, ActivitiesScreen as t, PeerScreen as u };

import { i as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { p as Play } from "../_libs/lucide-react.mjs";
import { n as Screen } from "./shell-DBxt67Qd.mjs";
import { n as useApp } from "./store-CmKHDM2c.mjs";
import { t as Mark } from "./brand-BtDZnsG0.mjs";
import { t as openPhoneLink } from "./call-Dfeow70T.mjs";
import { a as Area, c as ResponsiveContainer, t as AreaChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/more-screens-BCRC9-Lu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function place(title, reviews) {
	return {
		title,
		rating: reviews.reduce((sum, review) => sum + review.stars, 0) / reviews.length,
		reviews
	};
}
var REVIEWS = {
	"sunrise-transport": place("Sunrise Medical Transport", [
		{
			name: "Dana P.",
			stars: 5,
			text: "They waited while I finished my appointment and still got me home before the pharmacy closed.",
			ago: "2 weeks ago"
		},
		{
			name: "Luis M.",
			stars: 4,
			text: "The van was clean and the driver called when he was ten minutes out. One ride started a little late.",
			ago: "1 month ago"
		},
		{
			name: "Alicia R.",
			stars: 5,
			text: "Wheelchair tie-downs were done right. I felt safe the whole way to dialysis.",
			ago: "3 weeks ago"
		}
	]),
	"desert-pathways": place("Desert Pathways NEMT", [
		{
			name: "Chris T.",
			stars: 4,
			text: "Got me to group on time. The return ride sat in traffic, but they texted me.",
			ago: "5 days ago"
		},
		{
			name: "Marisol G.",
			stars: 5,
			text: "The driver was quiet and kind. I did not have to explain my appointment in the waiting room.",
			ago: "2 months ago"
		},
		{
			name: "Ben K.",
			stars: 4,
			text: "Easy to book. They confirmed my AHCCCS number before we left.",
			ago: "3 weeks ago"
		}
	]),
	"red-road-riders": place("Red Road Riders Transport", [
		{
			name: "Keisha W.",
			stars: 5,
			text: "Best ride I have had. They knew the clinic entrance and did not rush me.",
			ago: "1 week ago"
		},
		{
			name: "Omar S.",
			stars: 5,
			text: "On time both ways. The driver helped with my bag and did not make a big deal of it.",
			ago: "4 days ago"
		},
		{
			name: "Pat N.",
			stars: 4,
			text: "Friendly and careful. The only miss was a wrong building the first time.",
			ago: "6 weeks ago"
		}
	]),
	"valley-vista": place("Valley Vista Recovery Center", [
		{
			name: "Andrea L.",
			stars: 5,
			text: "The nurse explained my medication in plain words. I left knowing what to do if I felt sick.",
			ago: "2 weeks ago"
		},
		{
			name: "James H.",
			stars: 5,
			text: "Same counselor every week. That steadiness is why I stayed.",
			ago: "1 month ago"
		},
		{
			name: "Rita C.",
			stars: 4,
			text: "The lobby wait ran long, but the visit itself was respectful and useful.",
			ago: "3 weeks ago"
		}
	]),
	"desert-oasis": place("Desert Oasis Wellness Clinic", [
		{
			name: "Noah B.",
			stars: 4,
			text: "Buprenorphine visit was straightforward. They called my pharmacy the same day.",
			ago: "8 days ago"
		},
		{
			name: "Elena V.",
			stars: 5,
			text: "I could say I was scared and nobody talked down to me.",
			ago: "2 months ago"
		},
		{
			name: "Greg A.",
			stars: 4,
			text: "Good care. Parking is tight and the front desk can be short when they are busy.",
			ago: "5 weeks ago"
		}
	]),
	"sunlight-mat": place("Sunlight Recovery MAT Program", [
		{
			name: "Priya S.",
			stars: 5,
			text: "They treat alcohol and opioids in the same building, so I did not have to tell my story twice.",
			ago: "1 week ago"
		},
		{
			name: "Marcus D.",
			stars: 5,
			text: "Dosing was on time and the group after was actually helpful.",
			ago: "4 weeks ago"
		},
		{
			name: "Helen J.",
			stars: 4,
			text: "Solid program. I wish evening hours were longer.",
			ago: "2 months ago"
		}
	]),
	"phoenix-rising": place("Phoenix Rising Behavioral Health", [
		{
			name: "Tara M.",
			stars: 5,
			text: "IOP three evenings a week fit around my job. The trauma group was the reason I stayed.",
			ago: "2 weeks ago"
		},
		{
			name: "Devin L.",
			stars: 4,
			text: "The work was real. A couple of groups felt rushed when the room was full.",
			ago: "1 month ago"
		},
		{
			name: "Sandra Q.",
			stars: 5,
			text: "They checked on me the day I missed group instead of just marking me absent.",
			ago: "6 days ago"
		}
	]),
	"horizon-wellness": place("Horizon Mental Wellness Center", [
		{
			name: "Ian F.",
			stars: 4,
			text: "Anxiety group gave me tools I still use. The building is calm.",
			ago: "3 weeks ago"
		},
		{
			name: "Lila P.",
			stars: 4,
			text: "My therapist listened. Scheduling a makeup session took two phone calls.",
			ago: "1 month ago"
		},
		{
			name: "Cole R.",
			stars: 5,
			text: "I came for depression and they also helped me line up a primary doctor.",
			ago: "2 months ago"
		}
	]),
	"new-dawn-iop": place("New Dawn Recovery Clinic", [
		{
			name: "Yolanda C.",
			stars: 5,
			text: "Dual diagnosis group did not split my substance use from my mood. That mattered.",
			ago: "9 days ago"
		},
		{
			name: "Pete W.",
			stars: 4,
			text: "Good counselors. The paperwork at intake was a lot.",
			ago: "5 weeks ago"
		},
		{
			name: "Nina H.",
			stars: 5,
			text: "I finished the program and they helped me step down to weekly counseling.",
			ago: "1 month ago"
		}
	]),
	"horizon-psh": place("Horizon Permanent Housing", [
		{
			name: "Ray S.",
			stars: 5,
			text: "I have a key and a case manager who actually shows up. First stable place in years.",
			ago: "2 months ago"
		},
		{
			name: "June A.",
			stars: 4,
			text: "The apartment is plain and clean. Maintenance came the next day for the sink.",
			ago: "3 weeks ago"
		},
		{
			name: "Malik T.",
			stars: 4,
			text: "Rules are fair. Quiet hours are enforced, which I wanted.",
			ago: "1 month ago"
		}
	]),
	"az-housing-alliance": place("Arizona Housing Alliance (PSH)", [
		{
			name: "Carmen D.",
			stars: 4,
			text: "They helped with the application and a bus pass while I waited for a unit.",
			ago: "6 weeks ago"
		},
		{
			name: "Owen K.",
			stars: 4,
			text: "Family unit was the right size. The job training class was optional, which I liked.",
			ago: "2 months ago"
		},
		{
			name: "Becky N.",
			stars: 5,
			text: "Staff remembered my kids' names. That told me we were not just a file.",
			ago: "3 weeks ago"
		}
	]),
	"valley-pathways": place("Valley Pathways Program", [
		{
			name: "Harold E.",
			stars: 5,
			text: "Senior housing with a nurse check once a week. I am not on the street anymore.",
			ago: "1 month ago"
		},
		{
			name: "Asha P.",
			stars: 4,
			text: "The wait was long, then move-in was organized and kind.",
			ago: "2 months ago"
		},
		{
			name: "Victor L.",
			stars: 5,
			text: "Disability support is real here. They fixed the ramp without me begging.",
			ago: "2 weeks ago"
		}
	]),
	"phoenix-rescue": place("Phoenix Rescue Mission", [
		{
			name: "Derek J.",
			stars: 4,
			text: "A bed the same night and a hot meal. It is crowded, and it was safe.",
			ago: "4 days ago"
		},
		{
			name: "Kim B.",
			stars: 4,
			text: "Intake staff stayed calm when I showed up scared. I got a shower and a locker.",
			ago: "1 week ago"
		},
		{
			name: "Sam R.",
			stars: 5,
			text: "They pointed me to a recovery program instead of just sending me back out.",
			ago: "3 weeks ago"
		}
	]),
	cass: place("Central Arizona Shelter Services (CASS)", [
		{
			name: "Lena G.",
			stars: 4,
			text: "They took my family together. The kids had a quiet corner to sleep.",
			ago: "2 weeks ago"
		},
		{
			name: "Tony H.",
			stars: 3,
			text: "I got in, but the line was long and nobody explained the next step until morning.",
			ago: "1 month ago"
		},
		{
			name: "Imani W.",
			stars: 5,
			text: "Domestic violence advocate met me that night. I did not have to figure it out alone.",
			ago: "6 days ago"
		}
	]),
	"east-valley-mens": place("East Valley Men's Center", [
		{
			name: "Paul C.",
			stars: 5,
			text: "Work program in the morning, meeting at night. Structure is what I needed.",
			ago: "2 weeks ago"
		},
		{
			name: "Jesse F.",
			stars: 4,
			text: "Clean bunks and straight rules. Lights out is early, which grew on me.",
			ago: "1 month ago"
		},
		{
			name: "Andre M.",
			stars: 5,
			text: "Staff checked that I had a plan before I left, not just a bus ticket.",
			ago: "3 weeks ago"
		}
	]),
	"serenity-haven": place("Serenity Haven Sober Living", [
		{
			name: "Melissa K.",
			stars: 5,
			text: "House meetings are honest. I paid weekly and nobody shamed me when I was short one week.",
			ago: "2 weeks ago"
		},
		{
			name: "Rob T.",
			stars: 4,
			text: "Chores are real and the house stays clean. Curfew is firm.",
			ago: "1 month ago"
		},
		{
			name: "Danielle S.",
			stars: 5,
			text: "Women's house. I felt safe enough to sleep through the night.",
			ago: "5 days ago"
		}
	]),
	"new-dawn-residence": place("New Dawn Recovery Residence", [
		{
			name: "Caleb Y.",
			stars: 4,
			text: "Faith is part of the house, and they did not force it on me.",
			ago: "3 weeks ago"
		},
		{
			name: "Gina P.",
			stars: 4,
			text: "Helped me get a work schedule before I moved out.",
			ago: "2 months ago"
		},
		{
			name: "Seth L.",
			stars: 4,
			text: "Good people. The kitchen gets crowded at dinner.",
			ago: "1 week ago"
		}
	]),
	"promise-to-pay": place("Promise to Pay Sober Living", [
		{
			name: "Alexis R.",
			stars: 5,
			text: "Sliding scale kept me housed while I waited for my first paycheck.",
			ago: "4 days ago"
		},
		{
			name: "Martin E.",
			stars: 5,
			text: "They wrote the payment plan down so I knew exactly what I owed.",
			ago: "2 weeks ago"
		},
		{
			name: "Hope J.",
			stars: 4,
			text: "Meetings are required and worth it. A roommate conflict got handled the same day.",
			ago: "1 month ago"
		}
	]),
	"phoenix-transition": place("Phoenix Transition Center", [
		{
			name: "Nadia F.",
			stars: 4,
			text: "Case manager helped me build a resume and practice an interview.",
			ago: "3 weeks ago"
		},
		{
			name: "Eli C.",
			stars: 4,
			text: "A room for a few months while I got my ID and benefits sorted.",
			ago: "2 months ago"
		},
		{
			name: "Rosa M.",
			stars: 5,
			text: "Life skills class was practical: bus routes, a budget, and how to keep a job.",
			ago: "1 week ago"
		}
	]),
	"az-bridge": place("Arizona Bridge to Independence", [
		{
			name: "Faith O.",
			stars: 5,
			text: "They worked with my whole family, not just me.",
			ago: "2 weeks ago"
		},
		{
			name: "Kyle D.",
			stars: 4,
			text: "Budgeting class stopped me from blowing the first paycheck.",
			ago: "1 month ago"
		},
		{
			name: "Amber S.",
			stars: 5,
			text: "Job placement was a real interview, not a flyer on a board.",
			ago: "6 weeks ago"
		}
	]),
	"tempe-hope": place("Tempe Hope House Program", [
		{
			name: "Jaylen P.",
			stars: 5,
			text: "They helped me get back into classes and a counselor at the same time.",
			ago: "1 week ago"
		},
		{
			name: "Sierra N.",
			stars: 4,
			text: "Youth house with clear rules. Staff were around at night.",
			ago: "3 weeks ago"
		},
		{
			name: "Micah B.",
			stars: 5,
			text: "I aged out of foster care into this program. First time I had a plan.",
			ago: "2 months ago"
		}
	]),
	"desert-bloom": place("Desert Bloom Recovery Home", [
		{
			name: "Angela T.",
			stars: 5,
			text: "Group every day and a real meal. The courtyard is where I calm down.",
			ago: "2 weeks ago"
		},
		{
			name: "Hector V.",
			stars: 5,
			text: "Medication was on time and the staff explained changes before they happened.",
			ago: "1 month ago"
		},
		{
			name: "Paula K.",
			stars: 4,
			text: "Busy house, and still organized. I knew the schedule by day three.",
			ago: "4 days ago"
		}
	]),
	"sunrise-haven": place("Sunrise Haven BHRF", [
		{
			name: "Wendy A.",
			stars: 4,
			text: "Life skills class and a ride to my appointment. That combination kept me here.",
			ago: "3 weeks ago"
		},
		{
			name: "Carl M.",
			stars: 5,
			text: "Staff treated day 1 the same as day 40. No favorites.",
			ago: "2 weeks ago"
		},
		{
			name: "Ivy L.",
			stars: 4,
			text: "Structured without being harsh. I would send a friend here.",
			ago: "1 month ago"
		}
	]),
	"valley-resilience": place("Valley Resilience House", [
		{
			name: "Nora J.",
			stars: 5,
			text: "Small house. I was not lost in a crowd, and therapy was intense in a good way.",
			ago: "1 week ago"
		},
		{
			name: "Felix R.",
			stars: 5,
			text: "Meals were consistent and the clinician knew my chart.",
			ago: "2 weeks ago"
		},
		{
			name: "Diane S.",
			stars: 5,
			text: "One open bed and they still took time on my admission instead of rushing me in.",
			ago: "3 weeks ago"
		}
	]),
	"phoenix-pathways": place("Phoenix Pathways Recovery", [
		{
			name: "Grant H.",
			stars: 4,
			text: "Vocational class was concrete. I left with a list of employers.",
			ago: "1 month ago"
		},
		{
			name: "Tasha B.",
			stars: 4,
			text: "Fitness hour helped my sleep. The house is big, so it can feel loud.",
			ago: "2 weeks ago"
		},
		{
			name: "Omar C.",
			stars: 5,
			text: "Aftercare planning started before discharge, not the morning I left.",
			ago: "6 weeks ago"
		}
	])
};
function stars(value) {
	const full = Math.round(value);
	return `${"★".repeat(full)}${"☆".repeat(5 - full)}`;
}
function ratingLabel(placeId) {
	const item = REVIEWS[placeId];
	if (!item) return "";
	return `${item.rating.toFixed(1)} ${stars(item.rating)}`;
}
function Head({ title, sub }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "text-center text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "h-10 w-10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-xl font-semibold",
					children: "Warrior Within"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-3xl leading-tight font-semibold",
				children: title
			}),
			sub ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm",
				children: sub
			}) : null
		]
	});
}
function Programs({ title, intro, items, admit = false, plain = false, reviews = false }) {
	const admission = useApp((s) => s.admission);
	const setAdmission = useApp((s) => s.setAdmission);
	const openReviews = useApp((s) => s.openReviews);
	const [picked, setPicked] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6 pb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, { title }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-ink",
					children: intro
				}),
				items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [item.lines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [line, index === 0 && item.review ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block font-semibold text-teal",
						children: ratingLabel(item.review)
					}) : null] }, line)), plain ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex flex-wrap gap-2",
						children: [admit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/tools/$page",
							params: { page: item.page ?? "admission" },
							className: "btn slim",
							onClick: () => {
								if (!item.page) setAdmission({
									...admission,
									house: item.lines[0] ?? item.name
								});
							},
							children: "Select"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn slim",
							type: "button",
							onClick: () => setPicked(item.name),
							children: picked === item.name ? "Selected" : "Select"
						}), reviews && item.review ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/tools/$page",
							params: { page: "reviews" },
							className: "btn ghost slim",
							onClick: () => openReviews(item.review ?? ""),
							children: "Read Reviews"
						}) : null]
					})]
				}, item.name))
			]
		})
	});
}
function NemtScreen() {
	const openReviews = useApp((s) => s.openReviews);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
					title: "NEMT Services",
					sub: "Phoenix, AZ"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-center text-sm text-ink",
					children: "NEMT stands for Non-Emergency Medical Transportation. These rides are for AHCCCS members who need transport to and from medical appointments, treatments, or other covered healthcare services."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [
						{
							id: "sunrise-transport",
							lines: [
								"Sunrise Medical Transport",
								"Service Area: Phoenix Metro, Tempe, Scottsdale",
								"Phone: (602) 555-0123",
								"Availability: 24/7 | Wheelchair Accessible: Yes"
							]
						},
						{
							id: "desert-pathways",
							lines: [
								"Desert Pathways NEMT",
								"Service Area: Phoenix, Glendale, Peoria",
								"Phone: (623) 555-0456",
								"Availability: 6 AM – 8 PM | Wheelchair Accessible: Yes"
							]
						},
						{
							id: "red-road-riders",
							lines: [
								"Red Road Riders Transport",
								"Service Area: Phoenix, Mesa, Chandler",
								"Phone: (480) 555-0789",
								"Availability: 7 AM – 7 PM | Wheelchair Accessible: Yes"
							]
						}
					].map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 border-t border-line pt-3 first:mt-0 first:border-0 first:pt-0",
						children: [provider.lines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: index === 0 ? "font-bold" : "",
							children: [line, index === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block font-semibold text-teal",
								children: ratingLabel(provider.id)
							}) : null]
						}, line)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/tools/$page",
							params: { page: "reviews" },
							className: "btn ghost slim mt-2",
							onClick: () => openReviews(provider.id),
							children: "Read Reviews"
						})]
					}, provider.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/tools/$page",
					params: { page: "ride" },
					className: "btn mt-4 w-full",
					children: "Request Ride from NEMT Network"
				})
			]
		})
	});
}
var SAMPLE_RIDE = {
	name: "John Doe",
	dob: "01/15/1980",
	ahcccsId: "1234567890",
	pickup: "1234 N. 24th St, Phoenix, AZ",
	dropoff: "Banner University Medical Center, 1111 E. McDowell Rd, Phoenix, AZ",
	date: "11/20/2024",
	time: "9:00 AM",
	reason: "Routine follow-up appointment with my cardiologist for a stress test and consultation.",
	medical: "Yes",
	wheelchair: "Yes",
	instructions: "Please bring a wheelchair to the front door. I will have my portable oxygen tank with me.",
	status: "pending"
};
function RideForm() {
	const profile = useApp((s) => s.profile);
	const setRide = useApp((s) => s.setRide);
	const navigate = useNavigate();
	const [form, setForm] = (0, import_react.useState)({
		...SAMPLE_RIDE,
		name: profile.fullName,
		dob: profile.dob,
		ahcccsId: profile.insuranceId,
		status: "pending"
	});
	const set = (key, value) => setForm((current) => ({
		...current,
		[key]: value
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6 pb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, { title: "Request a Ride" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn mt-3 w-full",
					type: "button",
					onClick: () => setForm({
						...SAMPLE_RIDE,
						name: "",
						dob: "",
						ahcccsId: "",
						pickup: "",
						dropoff: "",
						reason: "",
						instructions: "",
						status: "pending"
					}),
					children: "Request for Someone Else"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn ghost mt-2 w-full",
					type: "button",
					onClick: () => setForm((current) => ({
						...current,
						name: profile.fullName,
						dob: profile.dob,
						ahcccsId: profile.insuranceId
					})),
					children: "Use my profile"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "card mt-3 flex flex-col gap-2 p-3 text-sm text-ink",
					onSubmit: (event) => {
						event.preventDefault();
						setRide({
							...form,
							status: "pending"
						});
						navigate({
							to: "/tools/$page",
							params: { page: "ride-review" }
						});
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Full Name",
							value: form.name,
							onChange: (value) => set("name", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "AHCCCS Insurance ID",
							value: form.ahcccsId,
							onChange: (value) => set("ahcccsId", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Pick Up Location",
							value: form.pickup,
							onChange: (value) => set("pickup", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Drop Off Location",
							value: form.dropoff,
							onChange: (value) => set("dropoff", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Date of Service",
							value: form.date,
							onChange: (value) => set("date", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "font-bold",
							children: ["Preferred Pickup Time", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								className: "field mt-1 font-normal",
								value: form.time,
								onChange: (event) => set("time", event.target.value),
								children: [
									"7:00 AM",
									"9:00 AM",
									"11:00 AM",
									"1:00 PM",
									"3:00 PM"
								].map((time) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: time }, time))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "font-bold",
							children: ["Reason for the Ride", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: "field mt-1 min-h-16 font-normal",
								value: form.reason,
								onChange: (event) => set("reason", event.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							label: "Is this for a Medical or Treatment Appointment?",
							value: form.medical,
							onChange: (value) => set("medical", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							label: "Do you require a Wheelchair Accessible Vehicle?",
							value: form.wheelchair,
							onChange: (value) => set("wheelchair", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "font-bold",
							children: ["Any Special Instructions?", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: "field mt-1 min-h-16 font-normal",
								value: form.instructions,
								onChange: (event) => set("instructions", event.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn mt-2",
							type: "submit",
							children: "SUBMIT RIDE REQUEST"
						})
					]
				})
			]
		})
	});
}
function Field({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "font-bold",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "field mt-1 font-normal",
			value,
			onChange: (event) => onChange(event.target.value)
		})]
	});
}
function Choice({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
		className: "font-bold",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-1 flex gap-4",
		children: ["Yes", "No"].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "flex items-center gap-1 font-normal",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "radio",
				checked: value === option,
				onChange: () => onChange(option)
			}), option]
		}, option))
	})] });
}
function RideReview() {
	const ride = useApp((s) => s.ride);
	const setRide = useApp((s) => s.setRide);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, { title: "New Ride Request" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "RIDER INFORMATION"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Full Name: ", ride.name] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Date of Birth: ", ride.dob] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["AHCCCS Insurance ID: ", ride.ahcccsId] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-bold",
							children: "TRIP DETAILS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Pick Up Location: ", ride.pickup] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Drop Off Location: ", ride.dropoff] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Date of Service: ", ride.date] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Preferred Pickup Time: ", ride.time] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Reason for Ride: ", ride.reason] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-bold",
							children: "SERVICE REQUIREMENTS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Appointment Type: ", ride.medical === "Yes" ? "Medical/Treatment Appointment" : "Other"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Wheelchair Accessible Vehicle Required: ", ride.wheelchair.toUpperCase()] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Special Instructions: ", ride.instructions] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-bold",
							children: "REQUEST SUMMARY"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Est. Distance: 8.5 miles" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Est. Duration: 20 minutes" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Fare Amount: $35.00 (AHCCCS Reimbursable)" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn slim",
						type: "button",
						onClick: () => setRide({
							...ride,
							status: "accepted"
						}),
						children: "ACCEPT REQUEST"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn alert slim",
						type: "button",
						onClick: () => setRide({
							...ride,
							status: "declined"
						}),
						children: "DECLINE REQUEST"
					})]
				}),
				ride.status === "declined" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-center text-sm font-semibold text-ink",
					children: "Ride declined. The member will be asked to request another time."
				}) : null,
				ride.status === "accepted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "card mt-4 px-4 py-5 text-center text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl font-semibold text-teal",
							children: "Ride Accepted!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm",
							children: "Warrior Within will pick you up at your location at the time you listed. Please be ready to go."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn slim mt-3",
							type: "button",
							onClick: () => setRide({
								...ride,
								status: "pending"
							}),
							children: "OK"
						})
					]
				}) : null
			]
		})
	});
}
function TanfScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Programs, {
		title: "TANF / Cash Assistance Benefits",
		intro: "The Temporary Assistance for Needy Families (TANF) program provides short-term cash help for low-income families with children. Eligibility depends on income, household size, and work rules. Apply through Arizona DES.",
		items: [
			{
				name: "des",
				lines: [
					"Program Name: Arizona DES - TANF Application",
					"Location: Statewide – Online",
					"Processing Time: 30 Days (7 days for expedited)",
					"Link: des.az.gov"
				]
			},
			{
				name: "phx",
				lines: [
					"Program Name: Phoenix TANF Outreach Center",
					"Location: Phoenix, AZ",
					"Distance: 3.1 miles away",
					"Focus: In-Person Application Help & Eligibility Screening"
				]
			},
			{
				name: "mesa",
				lines: [
					"Program Name: Maricopa County Cash Assistance Office",
					"Location: Mesa, AZ",
					"Distance: 11.2 miles away",
					"Focus: Document Submission & Case Management"
				]
			}
		]
	});
}
function PshScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Programs, {
		reviews: true,
		title: "Permanent Supportive Housing",
		intro: "Permanent Supportive Housing provides long-term, affordable housing with voluntary services. It is meant for people who have been homeless, including people with disabilities, and there is no set end date.",
		items: [
			{
				name: "a",
				review: "horizon-psh",
				lines: [
					"Program Name: Horizon Permanent Housing",
					"Location: Phoenix, AZ",
					"Distance: 2.4 miles away",
					"Focus: Long-term Housing, Case Management, Mental Health Support"
				]
			},
			{
				name: "b",
				review: "az-housing-alliance",
				lines: [
					"Program Name: Arizona Housing Alliance (PSH)",
					"Location: Scottsdale, AZ",
					"Distance: 8.1 miles away",
					"Focus: Family Housing, Job Training, Recovery Support"
				]
			},
			{
				name: "c",
				review: "valley-pathways",
				lines: [
					"Program Name: Valley Pathways Program",
					"Location: Tempe, AZ",
					"Distance: 15.3 miles away",
					"Focus: Chronic Homelessness, Disability Support, Senior Housing"
				]
			}
		]
	});
}
function ShelterScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Programs, {
		reviews: true,
		title: "Emergency Shelters",
		intro: "Emergency shelters provide a temporary safe place, meals, and a connection to other help. They are open 24/7 and are often the first step out of homelessness or an unsafe situation.",
		items: [
			{
				name: "a",
				review: "phoenix-rescue",
				lines: [
					"Program Name: Phoenix Rescue Mission",
					"Location: Phoenix, AZ",
					"Distance: 1.2 miles away",
					"Focus: 24/7 Intake, Men & Women, Meals Provided"
				]
			},
			{
				name: "b",
				review: "cass",
				lines: [
					"Program Name: Central Arizona Shelter Services (CASS)",
					"Location: Phoenix, AZ",
					"Distance: 3.5 miles away",
					"Focus: Family-Focused, Domestic Violence Support"
				]
			},
			{
				name: "c",
				review: "east-valley-mens",
				lines: [
					"Program Name: East Valley Men's Center",
					"Location: Mesa, AZ",
					"Distance: 12.1 miles away",
					"Focus: Men Only, Work & Recovery Programs"
				]
			}
		]
	});
}
function SoberLivingScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Programs, {
		reviews: true,
		title: "Sober Living Homes",
		intro: "Sober living homes are shared, structured houses for people in recovery. Residents follow house rules, attend meetings, and pay weekly when they can. It is a step between treatment and living on your own.",
		items: [
			{
				name: "a",
				review: "serenity-haven",
				lines: [
					"Program Name: Serenity Haven Sober Living",
					"Location: Phoenix, AZ",
					"Distance: 2.5 miles away",
					"Focus: 12-Step Based, Gender-Specific"
				]
			},
			{
				name: "b",
				review: "new-dawn-residence",
				lines: [
					"Program Name: New Dawn Recovery Residence",
					"Location: Mesa, AZ",
					"Distance: 8.1 miles away",
					"Focus: Faith-Based, Work-Ready Program"
				]
			},
			{
				name: "c",
				review: "promise-to-pay",
				lines: [
					"Program Name: Promise to Pay Sober Living",
					"Location: Glendale, AZ",
					"Distance: 5.4 miles away",
					"Focus: Sliding Scale Fees, Flexible Payment Plans"
				]
			}
		]
	});
}
function TransitionalScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Programs, {
		reviews: true,
		title: "Transitional Housing",
		intro: "Transitional housing is a temporary, safer place to stabilize, usually for up to 24 months, with case management, life skills, and help finding work.",
		items: [
			{
				name: "a",
				review: "phoenix-transition",
				lines: [
					"Program Name: Phoenix Transition Center",
					"Location: Phoenix, AZ",
					"Distance: 1.8 miles away",
					"Focus: Temporary Shelter, Life Skills, Employment Assistance"
				]
			},
			{
				name: "b",
				review: "az-bridge",
				lines: [
					"Program Name: Arizona Bridge to Independence",
					"Location: Scottsdale, AZ",
					"Distance: 7.5 miles away",
					"Focus: Family Stabilization, Budgeting, Job Placement"
				]
			},
			{
				name: "c",
				review: "tempe-hope",
				lines: [
					"Program Name: Tempe Hope House Program",
					"Location: Tempe, AZ",
					"Distance: 14.2 miles away",
					"Focus: Youth Transition, Education Support, Mental Health"
				]
			}
		]
	});
}
function TreatmentScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, { title: "Treatment Options" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-center text-sm text-ink",
					children: "There are many paths to recovery. Find the level of care that fits your needs right now."
				}),
				[
					{
						title: "Outpatient Clinic / MAT",
						detail: "Medication and counseling while you live at home.",
						page: "mat"
					},
					{
						title: "Intensive Outpatient Program (IOP)",
						detail: "More structure than weekly therapy. You still live at home.",
						page: "iop"
					},
					{
						title: "Residential / Inpatient Treatment",
						detail: "24-hour care in a treatment setting.",
						page: "recovery-housing"
					},
					{
						title: "Individual & Group Counseling",
						detail: "Meet with a counselor, or with a group.",
						page: "counseling"
					},
					{
						title: "AA / NA & 12-Step Meetings",
						detail: "Support groups of people in recovery.",
						page: "meetings"
					},
					{
						title: "Virtual Care",
						detail: "Online therapy and support.",
						page: "virtual"
					},
					{
						title: "Community-Based Recovery",
						detail: "Support that meets you in your own community.",
						page: "community-recovery"
					}
				].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/tools/$page",
					params: { page: row.page },
					className: "card mt-3 block px-3 py-3 text-ink no-underline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-bold",
						children: row.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm",
						children: row.detail
					})]
				}, row.title)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "btn mt-4 w-full",
					href: "tel:211",
					onClick: (event) => {
						event.preventDefault();
						openPhoneLink("tel:211");
					},
					children: "Find Treatment Near Me"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "mt-2 block text-center text-sm font-semibold text-ink",
					href: "tel:211",
					onClick: (event) => {
						event.preventDefault();
						openPhoneLink("tel:211");
					},
					children: "Call 2-1-1 for Help"
				})
			]
		})
	});
}
function MatScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Programs, {
		admit: true,
		reviews: true,
		title: "Outpatient / MAT",
		intro: "Medication-Assisted Treatment combines FDA-approved medication with counseling. It is for people who want to keep working or going to school while they manage withdrawal and cravings.",
		items: [
			{
				name: "a",
				review: "valley-vista",
				lines: [
					"Clinic Name: Valley Vista Recovery Center",
					"Location: Phoenix, AZ",
					"Distance: 3.2 miles away",
					"Specialties: Opioid Use Disorder, Alcohol Addiction"
				]
			},
			{
				name: "b",
				review: "desert-oasis",
				lines: [
					"Clinic Name: Desert Oasis Wellness Clinic",
					"Location: Scottsdale, AZ",
					"Distance: 6.4 miles away",
					"Specialties: Buprenorphine Treatment, Naltrexone Therapy"
				]
			},
			{
				name: "c",
				review: "sunlight-mat",
				lines: [
					"Clinic Name: Sunlight Recovery MAT Program",
					"Location: Mesa, AZ",
					"Distance: 9.1 miles away",
					"Specialties: Comprehensive Substance Use, Dual Diagnosis"
				]
			}
		]
	});
}
function IopScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Programs, {
		admit: true,
		reviews: true,
		title: "Intensive Outpatient Clinics",
		intro: "Intensive Outpatient Programs offer several hours of treatment a week. You get more support than a weekly visit, and you do not stay overnight.",
		items: [
			{
				name: "a",
				review: "phoenix-rising",
				lines: [
					"Clinic Name: Phoenix Rising Behavioral Health",
					"Location: Phoenix, AZ",
					"Distance: 2.5 miles away",
					"Specialties: Substance Abuse, Trauma Recovery"
				]
			},
			{
				name: "b",
				review: "horizon-wellness",
				lines: [
					"Clinic Name: Horizon Mental Wellness Center",
					"Location: Scottsdale, AZ",
					"Distance: 5.1 miles away",
					"Specialties: Depression, Anxiety Disorders"
				]
			},
			{
				name: "c",
				review: "new-dawn-iop",
				lines: [
					"Clinic Name: New Dawn Recovery Clinic",
					"Location: Mesa, AZ",
					"Distance: 8.3 miles away",
					"Specialties: Addiction, Dual Diagnosis"
				]
			}
		]
	});
}
function CounselingScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Programs, {
		admit: true,
		title: "Individual & Group Counseling",
		intro: "Meet one-to-one with a counselor, or join a small group. You live at home and come in for scheduled sessions.",
		items: [
			{
				name: "jordan",
				page: "jordan",
				lines: [
					"Counselor: Jordan M. Eaglefeather, LMFT",
					"Location: Mesa, AZ",
					"Distance: 4.0 miles away",
					"Specialties: Family and group counseling, trauma, youth"
				]
			},
			{
				name: "a",
				lines: [
					"Counselor: Sarah Nez, LCSW",
					"Location: Phoenix, AZ",
					"Distance: 2.1 miles away",
					"Specialties: Individual therapy, substance use, trauma"
				]
			},
			{
				name: "b",
				lines: [
					"Counselor: Michael Begay, LPC",
					"Location: Mesa, AZ",
					"Distance: 6.8 miles away",
					"Specialties: Group counseling, relapse prevention"
				]
			},
			{
				name: "c",
				lines: [
					"Counselor: Elena Rivera, LCSW",
					"Location: Scottsdale, AZ",
					"Distance: 8.4 miles away",
					"Specialties: Anxiety, family sessions, dual diagnosis"
				]
			}
		]
	});
}
function JordanScreen() {
	const admission = useApp((s) => s.admission);
	const setAdmission = useApp((s) => s.setAdmission);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-2 pb-6 text-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "mx-auto h-16 w-16" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl font-semibold",
							children: "Warrior Within"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 font-display text-3xl leading-tight font-semibold",
							children: "Jordan M. Eaglefeather, LMFT"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xl",
							children: "Family & Group Counseling"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-4 px-4 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/media/jordan.png",
							alt: "",
							className: "h-16 w-16 rounded-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-bold leading-tight",
							children: ["Jordan M. Eaglefeather, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-1 inline-block rounded-full bg-teal px-2 py-0.5 text-xs font-semibold text-white",
								children: "LMFT"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Family & Group Counseling"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed",
						children: "Jordan is a Licensed Marriage and Family Therapist specializing in culturally sensitive, strength-based therapy for families and youth. She blends evidence-based practices with deep respect for traditional healing and community values to help clients heal from trauma, strengthen family bonds, build resilience, and develop healthy coping skills. Whether in individual sessions or supportive groups, Jordan creates a safe, empowering space where people feel seen and equipped to thrive."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-4 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-semibold",
						children: "Video Introduction"
					}), playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						className: "mt-3 w-full rounded-2xl bg-black",
						src: "/media/jordan-intro.mp4",
						poster: "/media/jordan-poster.jpg",
						controls: true,
						autoPlay: true,
						playsInline: true
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "relative mt-3 block w-full overflow-hidden rounded-2xl",
						onClick: () => setPlaying(true),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/media/jordan-poster.jpg",
								alt: "",
								className: "h-40 w-full object-cover"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 bg-black/25" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute inset-0 grid place-items-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-14 w-14 place-items-center rounded-full bg-teal text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
										size: 26,
										fill: "currentColor"
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute bottom-3 left-3 text-sm font-semibold text-white",
								children: "Watch Jordan's Story"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/tools/$page",
					params: { page: "admission" },
					className: "btn mt-4 w-full rounded-full",
					onClick: () => setAdmission({
						...admission,
						house: "Jordan M. Eaglefeather, LMFT"
					}),
					children: "Book a Session with Jordan"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "mt-3 w-full text-center text-sm font-semibold",
					type: "button",
					onClick: () => openPhoneLink("tel:211"),
					children: "Call 2-1-1 for Help"
				})
			]
		})
	});
}
function MeetingsScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Programs, {
		plain: true,
		title: "AA / NA Meetings",
		intro: "These are sample meetings near Mesa and Phoenix. Times and rooms change, so call the location before you go. Closed meetings are for people who want to stop drinking or using. Open meetings welcome anyone.",
		items: [
			{
				name: "a",
				lines: [
					"Meeting: Sunrise Group (AA)",
					"Address: 2140 E Broadway Rd, Phoenix, AZ",
					"When: Tuesday and Thursday, 7:00 PM",
					"Type: Open discussion"
				]
			},
			{
				name: "b",
				lines: [
					"Meeting: Noon Relief (AA)",
					"Address: 1550 N Stapley Dr, Mesa, AZ",
					"When: Every day, 12:00 PM",
					"Type: Open meeting, wheelchair accessible"
				]
			},
			{
				name: "c",
				lines: [
					"Meeting: Desert Hope (NA)",
					"Address: 860 E Brown Rd, Mesa, AZ",
					"When: Monday, Wednesday, Friday, 6:30 PM",
					"Type: Closed step study"
				]
			},
			{
				name: "d",
				lines: [
					"Meeting: Saturday Women (AA)",
					"Address: 3300 N Central Ave, Phoenix, AZ",
					"When: Saturday, 10:00 AM",
					"Type: Women only"
				]
			},
			{
				name: "e",
				lines: [
					"Meeting: Primary Purpose (AA)",
					"Address: 1450 S Dobson Rd, Mesa, AZ",
					"When: Sunday, 5:00 PM",
					"Type: Open speaker meeting"
				]
			}
		]
	});
}
function CommunityRecoveryScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Programs, {
		plain: true,
		title: "Community Recovery",
		intro: "These programs sit in the community, not inside a hospital. Names and addresses here are samples. The services are the kinds of help these programs actually provide.",
		items: [
			{
				name: "a",
				lines: [
					"Valley Recovery Community Center",
					"Address: 420 W Main St, Mesa, AZ",
					"Peer-run center. Recovery coaching, all-recovery meetings, help applying for benefits, and a safe place to spend the day."
				]
			},
			{
				name: "b",
				lines: [
					"East Valley Peer Support",
					"Address: 900 N Country Club Dr, Mesa, AZ",
					"Certified peer specialists help you write a recovery plan, go with you to appointments, and check in between visits."
				]
			},
			{
				name: "c",
				lines: [
					"Open Table Recovery Cafe",
					"Address: 75 E 1st Ave, Mesa, AZ",
					"Free meals and an alcohol-free gathering place. Coping-skills groups, job-search help, and sober social time."
				]
			},
			{
				name: "d",
				lines: [
					"Family Recovery Circle",
					"Address: 2100 W Southern Ave, Mesa, AZ",
					"Education for family members. How to set limits, how to talk about treatment, and how to take care of themselves."
				]
			},
			{
				name: "e",
				lines: [
					"Night Outreach Team",
					"Address: 500 S Mesa Dr, Mesa, AZ",
					"Street outreach with naloxone, hygiene supplies, and a direct handoff to detox, medication treatment, or shelter when someone asks."
				]
			}
		]
	});
}
function VirtualScreen() {
	const [panel, setPanel] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, { title: "Virtual Care" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-center text-sm text-ink",
					children: "Connect with your therapist from anywhere. Sessions available 24/7."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-4 px-4 py-4 text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Next Session"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Today at 3:00 PM" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Dr. Elena Rivera, LCSW" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-2 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn",
							type: "button",
							onClick: () => setPanel("The video room opens in the full app. Dr. Rivera is scheduled for 3:00 PM today."),
							children: "Join Session Now"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn ghost",
							type: "button",
							onClick: () => setPanel("Upcoming: today 3:00 PM with Dr. Elena Rivera, LCSW."),
							children: "My Upcoming Sessions"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn ghost",
							type: "button",
							onClick: () => setPanel("Request received. A coordinator will offer the next open time."),
							children: "Schedule New Session"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn ghost",
							type: "button",
							onClick: () => setPanel("Last visit: weekly session with Sarah Nez, LCSW. Notes stay with your care team."),
							children: "Therapy History"
						})
					]
				}),
				panel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: panel
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-xs text-muted",
					children: "Confidential · HIPAA Compliant · Licensed Professionals"
				})
			]
		})
	});
}
var HOMES = [
	{
		name: "Desert Bloom Recovery Home",
		review: "desert-bloom",
		meta: "Capacity: 10 beds | Availability: 3 beds | Distance: 4.2 miles",
		points: [
			"Daily group therapy",
			"Medication management",
			"3 meals daily",
			"Outdoor courtyard"
		]
	},
	{
		name: "Sunrise Haven BHRF",
		review: "sunrise-haven",
		meta: "Capacity: 8 beds | Availability: 2 beds | Distance: 7.8 miles",
		points: [
			"Structured daily schedule",
			"Life skills classes",
			"Transportation support"
		]
	},
	{
		name: "Valley Resilience House",
		review: "valley-resilience",
		meta: "Capacity: 5 beds | Availability: 1 bed | Distance: 2.9 miles",
		points: [
			"Intensive therapy",
			"Full meal support",
			"Small intimate setting"
		]
	},
	{
		name: "Phoenix Pathways Recovery",
		review: "phoenix-pathways",
		meta: "Capacity: 10 beds | Availability: 4 beds | Distance: 11 miles",
		points: [
			"Vocational training",
			"Fitness therapy",
			"Aftercare planning"
		]
	}
];
function RecoveryHousingScreen() {
	const admission = useApp((s) => s.admission);
	const setAdmission = useApp((s) => s.setAdmission);
	const openReviews = useApp((s) => s.openReviews);
	const [open, setOpen] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6 pb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, { title: "Recovery Housing" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: "Behavioral Health Residential Facilities (BHRFs) provide 24/7 supervised group homes. Daily group therapy, employment readiness, meals, and hygiene support are part of the house. A typical stay is 90 days and can be extended or shortened based on progress."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-center font-display text-2xl text-ink",
					children: "Available Homes Near Phoenix, AZ"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid grid-cols-2 gap-2",
					children: HOMES.map((home, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "card px-2 py-2 text-xs text-ink",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-teal",
								children: index + 1
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold",
								children: home.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-teal",
								children: ratingLabel(home.review)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: home.meta }),
							open === home.name ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-1 list-disc pl-3",
								children: home.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: point }, point))
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "btn ghost slim mt-2 w-full",
								type: "button",
								onClick: () => setOpen(open === home.name ? "" : home.name),
								children: "View Details"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 flex flex-col gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/tools/$page",
									params: { page: "admission" },
									className: "btn slim w-full",
									onClick: () => setAdmission({
										...admission,
										house: home.name
									}),
									children: "Apply Now"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/tools/$page",
									params: { page: "reviews" },
									className: "btn ghost slim w-full",
									onClick: () => openReviews(home.review),
									children: "Read Reviews"
								})]
							})
						]
					}, home.name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/tools/$page",
					params: { page: "admission" },
					className: "btn ghost mt-3 w-full",
					children: "Find Housing Near Me"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/crisis-lines",
					className: "btn mt-2 w-full",
					children: "Get Help Now"
				})
			]
		})
	});
}
function ReviewsScreen() {
	const place = REVIEWS[useApp((s) => s.reviewId)];
	if (!place) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-5 pt-8 text-ink",
			children: "Choose a provider, then open Read Reviews."
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6 pb-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
				title: place.title,
				sub: `${place.rating.toFixed(1)} out of 5  ${stars(place.rating)}`
			}), place.reviews.map((review) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "card mt-3 px-3 py-3 text-sm text-ink",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-bold",
						children: review.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-teal",
						children: [
							stars(review.stars),
							" ",
							review.stars,
							".0"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1",
						children: review.text
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted",
						children: review.ago
					})
				]
			}, review.name + review.ago))]
		})
	});
}
var SAMPLE_REASON = "I am a 29-year-old Navajo man recently discharged from a 28-day inpatient treatment program in Phoenix. I am seeking recovery housing to maintain my sobriety and avoid returning to an unstable living situation. I require structured support to manage my recovery from alcohol and methamphetamine use. My primary goals are to secure stable employment in construction, reconnect with my family on the reservation, and begin vocational training. I am motivated, have a sponsor, and I am committed to attending daily AA/NA meetings and group therapy.";
function AdmissionForm() {
	const profile = useApp((s) => s.profile);
	const admission = useApp((s) => s.admission);
	const setAdmission = useApp((s) => s.setAdmission);
	const navigate = useNavigate();
	const [form, setForm] = (0, import_react.useState)({
		...admission,
		name: profile.fullName,
		dob: profile.dob,
		insurance: profile.insuranceProvider,
		ethnicity: "Native American",
		tribal: profile.tribal,
		reason: SAMPLE_REASON
	});
	const set = (key, value) => setForm((current) => ({
		...current,
		[key]: value
	}));
	function save(status) {
		setAdmission({
			...form,
			status
		});
		if (status === "pending") navigate({
			to: "/tools/$page",
			params: { page: "admission-review" }
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6 pb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, { title: "New Admission Request Form" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn mt-3 w-full",
					type: "button",
					onClick: () => setForm((current) => ({
						...current,
						name: "",
						dob: "",
						insurance: "",
						tribal: ""
					})),
					children: "Request for Someone Else"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-center text-sm text-ink",
					children: ["Selected House: ", form.house]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "card mt-3 flex flex-col gap-2 p-3 text-sm text-ink",
					onSubmit: (event) => {
						event.preventDefault();
						save("pending");
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Full Name",
							value: form.name,
							onChange: (value) => set("name", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Date of Birth",
							value: form.dob,
							onChange: (value) => set("dob", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Insurance Provider",
							value: form.insurance,
							onChange: (value) => set("insurance", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "font-bold",
							children: ["Ethnicity", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: "field mt-1 font-normal",
								value: form.ethnicity,
								onChange: (event) => set("ethnicity", event.target.value),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Native American" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Hispanic or Latino" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "White" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Black or African American" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Asian" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Another identity" })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "font-bold",
							children: ["Tribal Affiliation", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "field mt-1 font-normal",
								value: form.tribal,
								onChange: (event) => set("tribal", event.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "font-bold",
							children: ["Reason for Request & Goals", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: "field mt-1 min-h-32 font-normal",
								value: form.reason,
								onChange: (event) => set("reason", event.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "btn ghost slim",
								type: "button",
								onClick: () => save("draft"),
								children: "Save as Draft"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "btn slim",
								type: "submit",
								children: "Submit to BHRF"
							})]
						}),
						form.status === "draft" || admission.status === "draft" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center font-semibold",
							children: "Draft saved on this device."
						}) : null
					]
				})
			]
		})
	});
}
function AdmissionReview() {
	const admission = useApp((s) => s.admission);
	const setAdmission = useApp((s) => s.setAdmission);
	const note = admission.status === "accepted" ? "Application accepted. The house will contact the member with a move-in time." : admission.status === "denied" ? "Application denied. The member can apply to another house." : admission.status === "more" ? "More information requested. The member will see this on their request." : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, { title: "New Admission Request" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Client Information"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Name: ", admission.name] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Date of Birth: ", admission.dob] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Insurance: ", admission.insurance] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Ethnicity: ", admission.ethnicity] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Tribal Affiliation: ", admission.tribal] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-bold",
							children: "Reason for Request & Goals"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: admission.reason }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 font-semibold",
							children: ["House: ", admission.house]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn ghost slim",
							type: "button",
							onClick: () => setAdmission({
								...admission,
								status: "more"
							}),
							children: "Request More Info"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn alert slim",
							type: "button",
							onClick: () => setAdmission({
								...admission,
								status: "denied"
							}),
							children: "Deny"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn slim",
							type: "button",
							onClick: () => setAdmission({
								...admission,
								status: "accepted"
							}),
							children: "Review Application"
						})
					]
				}),
				note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-center text-sm font-semibold text-ink",
					children: note
				}) : null
			]
		})
	});
}
function RateScreen() {
	const [facility, setFacility] = (0, import_react.useState)("Phoenix Recovery Residence");
	const [overall, setOverall] = (0, import_react.useState)(4);
	const [rows, setRows] = (0, import_react.useState)({
		quality: 5,
		staff: 5,
		clean: 4,
		food: 3,
		safety: 4
	});
	const [comments, setComments] = (0, import_react.useState)("");
	const [done, setDone] = (0, import_react.useState)(false);
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, { title: "Rate Your Treatment Experience" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "card mt-4 flex flex-col gap-3 p-4 text-sm text-ink",
			onSubmit: (event) => {
				event.preventDefault();
				setDone(true);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "font-bold",
					children: ["Facility Name", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "field mt-1 font-normal",
						value: facility,
						onChange: (event) => setFacility(event.target.value),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Phoenix Recovery Residence" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Desert Bloom Recovery Home" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Sunrise Haven BHRF" })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-bold",
					children: "Overall Star Rating"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stars, {
					value: overall,
					onChange: setOverall
				})] }),
				[
					["quality", "Overall Quality"],
					["staff", "Staff Support"],
					["clean", "Cleanliness"],
					["food", "Food & Meals"],
					["safety", "Safety & Structure"]
				].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stars, {
						value: rows[key],
						onChange: (value) => setRows((current) => ({
							...current,
							[key]: value
						}))
					})]
				}, key)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "font-bold",
					children: ["Additional Comments / Suggestions", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: "field mt-1 min-h-20 font-normal",
						value: comments,
						onChange: (event) => setComments(event.target.value),
						placeholder: "Enter your comments here..."
					})]
				}),
				done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-semibold",
					children: [
						"Thank you. Your feedback about ",
						facility,
						" was saved on this device."
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn slim",
						type: "submit",
						children: "Submit Feedback"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn ghost slim",
						type: "button",
						onClick: () => void navigate({
							to: "/services/$slug",
							params: { slug: "mood" }
						}),
						children: "Cancel"
					})]
				})
			]
		})]
	}) });
}
function Stars({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex gap-1 text-lg text-teal",
		children: [
			1,
			2,
			3,
			4,
			5
		].map((star) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: star <= value ? "" : "opacity-30",
			onClick: () => onChange(star),
			"aria-label": `${star} stars`,
			children: "★"
		}, star))
	});
}
function LegalScreen() {
	const items = [
		["Free Legal Consultations", "A short meeting to understand your case before you make a decision."],
		["Low-Income Legal Aid", "Help that does not require you to pay a private attorney."],
		["Court Advocacy Support", "Someone who can stand with you and explain the next court date."],
		["Record Expungement Help", "Ask whether an old record can be set aside."],
		["Civil Legal Services", "Housing, benefits, and other non-criminal problems."],
		["Know Your Rights Resources", "What you can ask for, and what you do not have to agree to."]
	];
	const [open, setOpen] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, { title: "Free Legal Assistance & Advocacy (Low Income)" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-center text-sm leading-relaxed text-ink",
					children: "The Public Defender’s Office is often overwhelmed with cases and may push people to plead guilty to save time. But YOU are worth fighting for. YOUR freedom is important. Do not accept bad deals. Be sure to consult a free legal advisor."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid grid-cols-2 gap-2",
					children: items.map(([title, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "card px-2 py-3 text-left text-sm font-semibold text-ink",
						type: "button",
						onClick: () => setOpen(title),
						children: [title, open === title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-xs font-normal",
							children: body
						}) : null]
					}, title))
				})
			]
		})
	});
}
var PROVIDER_LINKS = [
	{
		page: "provider-dash",
		title: "Provider Dashboard",
		detail: "Cases, messages, and who needs you today."
	},
	{
		page: "outreach",
		title: "Outreach Details",
		detail: "Mood trends, a quick message, and an intervention."
	},
	{
		page: "case",
		title: "Case Management",
		detail: "Appointments, therapy, peer support, and risk."
	},
	{
		page: "soap",
		title: "SOAP Note & Billing",
		detail: "The note and the billing line for a visit."
	},
	{
		page: "peer-dash",
		title: "Peer Support",
		detail: "Assigned people, messages, and shift status."
	},
	{
		page: "ride-review",
		title: "Ride Requests",
		detail: "Accept or decline a ride request."
	},
	{
		page: "admission-review",
		title: "Admission Requests",
		detail: "Review a housing application."
	}
];
function ProviderScreen() {
	const account = useApp((s) => s.providerAccount);
	const practice = useApp((s) => s.practice);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6 pb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
					title: "Provider Console",
					sub: `${account.name}, ${account.credentials}`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-center text-sm text-ink",
					children: practice.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/tools/$page",
						params: { page: "provider-account" },
						className: "btn",
						children: "Account"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/tools/$page",
						params: { page: "provider-practice" },
						className: "btn ghost",
						children: "Practice"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-col gap-2",
					children: PROVIDER_LINKS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/tools/$page",
						params: { page: item.page },
						className: "card block px-4 py-3 text-ink no-underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: item.detail
						})]
					}, item.page))
				})
			]
		})
	});
}
function ProviderAccountScreen() {
	const saved = useApp((s) => s.providerAccount);
	const setProviderAccount = useApp((s) => s.setProviderAccount);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)(saved);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6 pb-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
				title: "Account",
				sub: "This is you. Edit it any time."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "card mt-4 flex flex-col gap-3 px-4 py-4 text-sm text-ink",
				onSubmit: (event) => {
					event.preventDefault();
					setProviderAccount(draft);
					setEditing(false);
				},
				children: [[
					{
						key: "name",
						label: "Name"
					},
					{
						key: "credentials",
						label: "Credentials"
					},
					{
						key: "email",
						label: "Email"
					},
					{
						key: "phone",
						label: "Phone"
					},
					{
						key: "license",
						label: "License number"
					}
				].map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "font-bold",
					children: [field.label, editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "field mt-1 font-normal",
						value: draft[field.key],
						onChange: (event) => setDraft({
							...draft,
							[field.key]: event.target.value
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-normal",
						children: saved[field.key]
					})]
				}, field.key)), editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn mt-2",
					type: "submit",
					children: "Save Account"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn mt-2",
					type: "button",
					onClick: () => {
						setDraft(saved);
						setEditing(true);
					},
					children: "Edit Account"
				})]
			})]
		})
	});
}
function ProviderPracticeScreen() {
	const saved = useApp((s) => s.practice);
	const setPractice = useApp((s) => s.setPractice);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)(saved);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6 pb-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
				title: "Practice",
				sub: "What members see about where you work."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "card mt-4 flex flex-col gap-3 px-4 py-4 text-sm text-ink",
				onSubmit: (event) => {
					event.preventDefault();
					setPractice(draft);
					setEditing(false);
				},
				children: [[
					{
						key: "name",
						label: "Practice name"
					},
					{
						key: "address",
						label: "Address"
					},
					{
						key: "phone",
						label: "Phone"
					},
					{
						key: "npi",
						label: "NPI"
					},
					{
						key: "hours",
						label: "Hours"
					},
					{
						key: "services",
						label: "Services",
						long: true
					}
				].map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "font-bold",
					children: [field.label, editing ? field.long ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: "field mt-1 min-h-24 font-normal",
						value: draft[field.key],
						onChange: (event) => setDraft({
							...draft,
							[field.key]: event.target.value
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "field mt-1 font-normal",
						value: draft[field.key],
						onChange: (event) => setDraft({
							...draft,
							[field.key]: event.target.value
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-normal",
						children: saved[field.key]
					})]
				}, field.key)), editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn mt-2",
					type: "submit",
					children: "Save Practice"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn mt-2",
					type: "button",
					onClick: () => {
						setDraft(saved);
						setEditing(true);
					},
					children: "Edit Practice"
				})]
			})]
		})
	});
}
function ProviderDash() {
	const watchClient = useApp((s) => s.watchClient);
	const [user, setUser] = (0, import_react.useState)("Jane Smith");
	const [message, setMessage] = (0, import_react.useState)("");
	const [sent, setSent] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
					title: "Provider Dashboard",
					sub: "Manage Cases & Support Users"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-bold",
						children: "Case Management"
					}), [
						[
							"John Doe",
							"Day 18 Clean",
							"good"
						],
						[
							"Jane Smith",
							"Day 5 Clean",
							"alert"
						],
						[
							"Alex Johnson",
							"Day 30 Clean",
							"good"
						]
					].map(([name, streak, tone]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "h-2 w-2 rounded-full",
								style: { background: tone === "alert" ? "#c44747" : "#1c6a6e" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-semibold",
									children: [
										name,
										" – ",
										streak
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 h-1.5 rounded-full bg-line",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-1.5 rounded-full bg-teal",
										style: { width: name === "Jane Smith" ? "30%" : "70%" }
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/tools/$page",
								params: { page: "case" },
								className: "btn slim",
								onClick: () => watchClient(name),
								children: "View Case"
							})
						]
					}, name))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/tools/$page",
						params: { page: "outreach" },
						className: "btn",
						children: "Outreach"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/tools/$page",
						params: { page: "peer-dash" },
						className: "btn",
						children: "Peer Support"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Contact Users"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 grid grid-cols-2 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "field",
									value: message,
									onChange: (event) => setMessage(event.target.value),
									placeholder: "Custom Message",
									"aria-label": "Custom message"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: "field",
									value: user,
									onChange: (event) => setUser(event.target.value),
									"aria-label": "Select user",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Jane Smith" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "John Doe" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Alex Johnson" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "btn slim",
									type: "button",
									onClick: () => message.trim() && setSent(`Sent to ${user}.`),
									children: "Send Message"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: "field",
									"aria-label": "Canned messages",
									onChange: (event) => setMessage(event.target.value),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Canned Messages"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Checking in. How are you today?" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Your appointment is still on the calendar." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Proud of the step you took today." })
									]
								})
							]
						}),
						sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-semibold",
							children: sent
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-sm text-ink",
					children: "Empowering providers to support recovery journeys."
				})
			]
		})
	});
}
var TREND = [
	{
		day: "1",
		mood: 4
	},
	{
		day: "2",
		mood: 5
	},
	{
		day: "3",
		mood: 5
	},
	{
		day: "4",
		mood: 7
	},
	{
		day: "5",
		mood: 6
	},
	{
		day: "6",
		mood: 8
	},
	{
		day: "7",
		mood: 8
	}
];
function OutreachScreen() {
	const [note, setNote] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("Therapist Referral");
	const [text, setText] = (0, import_react.useState)("Hey Jane, you’re doing great! Keep up the positive momentum.");
	const [sent, setSent] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
				title: "Outreach Details",
				sub: "User ID: H0023 – Jane Smith"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "card mt-3 px-3 py-3 text-sm text-ink",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-bold",
						children: "User Mood Trends"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-28",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaChart, {
								data: TREND,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
									dataKey: "mood",
									stroke: "#1c6a6e",
									fill: "#b7ddd8"
								})
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "card px-2 py-2",
						children: "Current Mood: 8/10 – Positive and Stable"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-bold",
						children: "Quick Message"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: "field mt-1 min-h-16",
						value: text,
						onChange: (event) => setText(event.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn slim mt-2 w-full",
						type: "button",
						onClick: () => setSent("Message sent to Jane."),
						children: "Send Message"
					}),
					sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2",
						children: sent
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-bold",
						children: "Create Intervention"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "field",
							value: kind,
							onChange: (event) => setKind(event.target.value),
							"aria-label": "Intervention type"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "field",
							value: kind,
							onChange: (event) => setKind(event.target.value),
							"aria-label": "Intervention list",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Therapist Referral" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Peer Support" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Housing Follow-up" })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: "field mt-2 min-h-16",
						value: note,
						onChange: (event) => setNote(event.target.value),
						placeholder: "Notes for Intervention"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn mt-2 w-full",
						type: "button",
						onClick: () => setSent(`${kind} submitted.`),
						children: "Submit Intervention"
					})
				]
			})]
		})
	});
}
function CaseScreen() {
	const name = useApp((s) => s.clientIdWatch);
	const [risks, setRisks] = (0, import_react.useState)({
		housing: false,
		support: true,
		meds: false
	});
	const [instructions, setInstructions] = (0, import_react.useState)("");
	const [when, setWhen] = (0, import_react.useState)("Counseling");
	const [sent, setSent] = (0, import_react.useState)("");
	const jane = name === "Jane Smith";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6 pb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
					title: "Case Management",
					sub: `User ID: ${jane ? "H0023" : "H0045"} – ${name}`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Medical Appointment History"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: jane ? "Last Appointment: Oct 24, 2023 – General Physician. Diagnosis: Stable, no acute issues. Follow-up in 3 months." : `${name} is current on the last primary-care visit. No acute issues in this demo chart.` }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "btn slim mt-2 inline-flex",
							children: "Status: Attended"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Therapy History"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Current Provider: Dr. Sarah Jenkins (Licensed Clinical Psychologist)" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Last Session: Nov 2, 2023 – Weekly sessions ongoing. Focus: CBT and anxiety management." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Peer Support History"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Assigned Buddy: Alex (Peer Mentor)" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Last Interaction: Nov 1, 2023 – Daily check-ins positive." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Risk & Protective Factors"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mt-1 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: risks.housing,
								onChange: () => setRisks((s) => ({
									...s,
									housing: !s.housing
								}))
							}), " Housing Insecurity"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: risks.support,
								onChange: () => setRisks((s) => ({
									...s,
									support: !s.support
								}))
							}), " Strong Social Support"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: risks.meds,
								onChange: () => setRisks((s) => ({
									...s,
									meds: !s.meds
								}))
							}), " Medication Adherence"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "field mt-2",
							value: instructions,
							onChange: (event) => setInstructions(event.target.value),
							placeholder: "Type instructions or appointment details here..."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "field mt-2",
							value: when,
							onChange: (event) => setWhen(event.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Counseling" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Peer support call" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Housing appointment" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn mt-2 w-full",
							type: "button",
							onClick: () => setSent(`${when} scheduled${instructions ? `: ${instructions}` : ""}.`),
							children: "Send Message & Schedule Call"
						}),
						sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-semibold",
							children: sent
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/tools/$page",
							params: { page: "soap" },
							className: "btn ghost mt-2 w-full",
							children: "Open SOAP Note"
						})
					]
				})
			]
		})
	});
}
function SoapScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
					title: "SOAP Note & Billing",
					sub: "User ID: H0023 – Jane Smith"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Subjective & Objective"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1",
							children: "S: Patient reports ongoing anxiety but notes improved coping mechanisms since last session. Rates mood 6/10."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2",
							children: "O: Patient is alert and oriented x3. Maintained good eye contact."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Vital signs stable." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Assessment & Plan"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A: Moderate anxiety disorder, improving. (ICD-10: F41.1)" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "P: Continue weekly CBT. Follow-up in 3 months with primary care." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-bold",
							children: "Billing Information"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Date of Service: Nov 15, 2023" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Procedure Code: T2016 – Case Management" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Duration: 45 minutes" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "btn slim mt-2 inline-flex",
							children: "Status: Billable – Pending Review"
						})
					]
				})
			]
		})
	});
}
function PeerDash() {
	const [on, setOn] = (0, import_react.useState)(true);
	const [note, setNote] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		nav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, { title: "Peer Support Dashboard" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "card mt-3 flex items-center justify-between px-3 py-2 text-sm text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Shift: 9 AM – 5 PM | Status: ", on ? "Available" : "Away"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": on,
						className: on ? "h-6 w-11 rounded-full bg-teal" : "h-6 w-11 rounded-full bg-line",
						onClick: () => setOn((value) => !value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Assigned Users"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							name: "User: Alex J. (H0045)",
							state: "Online",
							action: "Message",
							onClick: () => setNote("Opening a message to Alex J.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							name: "User: Sam R. (H0089)",
							state: "Offline",
							action: "Review Data",
							href: "soap"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							name: "User: Taylor M. (H0023)",
							state: "Online",
							action: "Message",
							onClick: () => setNote("Opening a message to Taylor M.")
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card mt-3 px-3 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "Recent Messages"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 flex justify-between gap-2",
							children: ["Alex J.: I practiced my coping mechanism today! ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "font-semibold text-teal",
								type: "button",
								onClick: () => setNote("Reply saved for Alex J."),
								children: "Reply"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 flex justify-between gap-2",
							children: ["Taylor M.: Are we still on for our peer support call? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "font-semibold text-teal",
								type: "button",
								onClick: () => setNote("Reply saved for Taylor M."),
								children: "Reply"
							})]
						})
					]
				}),
				note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm font-semibold text-ink",
					children: note
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/tools/$page",
					params: { page: "soap" },
					className: "btn mt-4 ml-auto grid h-12 w-12 place-items-center rounded-full p-0 text-2xl",
					"aria-label": "New note",
					children: "+"
				})
			]
		})
	});
}
function Row({ name, state, action, onClick, href }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 flex items-center justify-between gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-semibold",
			children: name
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs",
			children: state
		})] }), href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/tools/$page",
			params: { page: href },
			className: "btn slim",
			children: action
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "btn slim",
			type: "button",
			onClick,
			children: action
		})]
	});
}
//#endregion
export { VirtualScreen as A, RideReview as C, TanfScreen as D, SoberLivingScreen as E, TransitionalScreen as O, RideForm as S, SoapScreen as T, ProviderScreen as _, CounselingScreen as a, RecoveryHousingScreen as b, LegalScreen as c, NemtScreen as d, OutreachScreen as f, ProviderPracticeScreen as g, ProviderDash as h, CommunityRecoveryScreen as i, TreatmentScreen as k, MatScreen as l, ProviderAccountScreen as m, AdmissionReview as n, IopScreen as o, PeerDash as p, CaseScreen as r, JordanScreen as s, AdmissionForm as t, MeetingsScreen as u, PshScreen as v, ShelterScreen as w, ReviewsScreen as x, RateScreen as y };

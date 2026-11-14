import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-CmKHDM2c.js
function uid() {
	return Math.random().toString(36).slice(2, 10);
}
var profile = {
	fullName: "Joseph \"Joe\" Running Deer",
	dob: "August 15, 1995",
	tribal: "Navajo Nation (Diné)",
	inTreatment: "Yes (2 months)",
	insuranceProvider: "AHCCCS (American Indian Health Program)",
	insuranceId: "AHCCCS# 8829456710",
	clientId: "WR-2023-4481",
	emergencyName: "Mary Running Deer (Mother)",
	emergencyRelation: "Mother",
	emergencyPhone: "(928) 555-0199",
	sponsorName: "Thomas Begay",
	sponsorPhone: "(928) 555-7788",
	counselor: "Sarah Nez, LCSW",
	homeGroup: "Red Road Warriors"
};
var useApp = create()(persist((set) => ({
	profile,
	medications: [
		{
			id: "m1",
			name: "Naltrexone 50mg",
			instructions: "Once daily"
		},
		{
			id: "m2",
			name: "Metformin 500mg",
			instructions: "Twice daily with meals"
		},
		{
			id: "m3",
			name: "Buspirone 10mg",
			instructions: "As needed for anxiety"
		}
	],
	allergies: [{
		id: "a1",
		name: "Penicillin",
		reaction: "Severe reaction"
	}, {
		id: "a2",
		name: "Latex",
		reaction: ""
	}],
	conditions: [
		"Opioid Use Disorder (in recovery)",
		"Generalized Anxiety Disorder",
		"Type 2 Diabetes",
		"Schizophrenia (managed)"
	],
	contacts: [{
		id: "c1",
		role: "Outreach Worker",
		name: "Maria Lopez",
		phone: "(602) 555-0198"
	}, {
		id: "c2",
		role: "Peer Specialist",
		name: "Jamal R.",
		phone: "(480) 555-0123"
	}],
	ahcccsId: "AZ12345678",
	bloodType: "O+",
	notes: "History of homelessness. Please use trauma-informed care",
	reminders: [
		{
			id: "r1",
			group: "Medications",
			text: "Naltrexone - 8:00 AM (Take with breakfast)",
			done: true
		},
		{
			id: "r2",
			group: "Medications",
			text: "Metformin - 8:00 AM (Take with breakfast)",
			done: true
		},
		{
			id: "r3",
			group: "Medications",
			text: "Buspirone - 2:00 PM (For anxiety)",
			done: true
		},
		{
			id: "r4",
			group: "Appointments",
			text: "Virtual Counseling Session with Sarah (Peer Therapist) - Today at 3:00 PM",
			done: false
		},
		{
			id: "r5",
			group: "Benefits & Resources",
			text: "Call DES for Food Stamps (SNAP) - Today by 5:00 PM",
			done: false
		},
		{
			id: "r6",
			group: "Other Items",
			text: "Housing Application Follow-up - Tomorrow 10:00 AM",
			done: false
		},
		{
			id: "r7",
			group: "Other Items",
			text: "Peer Support Group - Tomorrow 6:00 PM (Virtual)",
			done: false
		}
	],
	goals: [
		{
			id: "g1",
			text: "Attend 5 Recovery Meetings this week",
			term: "short",
			progress: 60,
			done: false
		},
		{
			id: "g2",
			text: "Journal daily for 30 days",
			term: "short",
			progress: 35,
			done: false
		},
		{
			id: "g3",
			text: "Practice coping tools when cravings hit",
			term: "short",
			progress: 100,
			done: true,
			smart: true
		},
		{
			id: "g4",
			text: "Finish the housing application",
			term: "medium",
			progress: 20,
			done: false
		},
		{
			id: "g5",
			text: "Keep counseling every week for 90 days",
			term: "medium",
			progress: 40,
			done: false
		},
		{
			id: "g6",
			text: "One year in recovery",
			term: "long",
			progress: 10,
			done: false
		},
		{
			id: "g7",
			text: "Steady work or school",
			term: "long",
			progress: 0,
			done: false
		}
	],
	journal: [],
	mood: "",
	checkIns: [],
	peerPosts: [{
		id: "p1",
		text: "how do yall stop worrying so much you cant do anything",
		ago: "47m ago"
	}, {
		id: "p2",
		text: "One breath at a time. When my mind starts spiraling I tell myself \"This worry is just a thought, not a fact.\" Then I do something small like walk, journal, or call my sponsor. It gets easier with practice. You're not alone.",
		ago: "32m ago"
	}],
	favorites: [],
	activities: [],
	ride: {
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
	},
	admission: {
		house: "Phoenix Recovery Residence",
		name: "Joseph \"Joe\" Running Deer",
		dob: "August 15, 1995",
		insurance: "AHCCCS (American Indian Health Program)",
		ethnicity: "Native American",
		tribal: "Navajo Nation (Diné)",
		reason: "Joseph is a 29-year-old Navajo man recently discharged from a 28-day inpatient treatment program in Phoenix. He is seeking recovery housing to maintain his sobriety and avoid returning to an unstable living situation. He requires structured support to manage his recovery from alcohol and methamphetamine use. His primary goals are to secure stable employment in construction, reconnect with his family on the reservation, and begin vocational training. He is motivated, has a sponsor, and is committed to attending daily AA/NA meetings and group therapy.",
		status: "pending"
	},
	clientIdWatch: "Jane Smith",
	providerAccount: {
		name: "Elena Rivera",
		credentials: "LCSW",
		email: "elena.rivera@warriorwith.in",
		phone: "(480) 555-0142",
		license: "LCSW-18420"
	},
	practice: {
		name: "Warrior Within Counseling",
		address: "215 N Apache Trail, Suite 4, Apache Junction, AZ 85120",
		phone: "(480) 555-0190",
		npi: "1649823301",
		hours: "Monday–Friday, 8:00 AM – 6:00 PM",
		services: "Individual counseling, family and group counseling, peer support, case management, and outreach."
	},
	reviewId: "",
	replies: {},
	read: {},
	consent: {
		method: null,
		at: "",
		signature: ""
	},
	setProfile: (next) => set({ profile: next }),
	setMedications: (medications) => set({ medications }),
	setAllergies: (allergies) => set({ allergies }),
	setConditions: (conditions) => set({ conditions }),
	setContacts: (contacts) => set({ contacts }),
	setImportant: (patch) => set(patch),
	toggleReminder: (id) => set((s) => ({ reminders: s.reminders.map((r) => r.id === id ? {
		...r,
		done: !r.done
	} : r) })),
	toggleGoal: (id) => set((s) => ({ goals: s.goals.map((g) => g.id === id ? {
		...g,
		done: !g.done
	} : g) })),
	addJournal: (text) => set((s) => ({ journal: [{
		id: uid(),
		text,
		at: (/* @__PURE__ */ new Date()).toLocaleString()
	}, ...s.journal] })),
	addCheckIn: (entry) => set((s) => ({ checkIns: [...s.checkIns, {
		...entry,
		id: uid(),
		day: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { weekday: "short" })
	}] })),
	addGoal: (text, term) => set((s) => ({ goals: [...s.goals, {
		id: uid(),
		text,
		term,
		progress: 0,
		done: false
	}] })),
	addPeerPost: (text) => set((s) => ({ peerPosts: [{
		id: uid(),
		text,
		ago: "Just now"
	}, ...s.peerPosts] })),
	toggleFavorite: (name) => set((s) => ({ favorites: s.favorites.includes(name) ? s.favorites.filter((item) => item !== name) : [...s.favorites, name] })),
	addActivity: (name) => set((s) => ({ activities: [...s.activities, name] })),
	setRide: (ride) => set({ ride }),
	setAdmission: (admission) => set({ admission }),
	watchClient: (clientIdWatch) => set({ clientIdWatch }),
	setProviderAccount: (providerAccount) => set({ providerAccount }),
	setPractice: (practice) => set({ practice }),
	openReviews: (reviewId) => set({ reviewId }),
	setMood: (mood) => set({ mood }),
	sendReply: (threadId, text) => set((s) => ({ replies: {
		...s.replies,
		[threadId]: [...s.replies[threadId] ?? [], {
			id: uid(),
			mine: true,
			text
		}]
	} })),
	markRead: (threadId) => set((s) => ({ read: {
		...s.read,
		[threadId]: true
	} })),
	signConsent: (method, signature = "") => set({ consent: {
		method,
		signature,
		at: (/* @__PURE__ */ new Date()).toLocaleString()
	} })
}), { name: "warrior-within" }));
//#endregion
export { useApp as n, uid as t };

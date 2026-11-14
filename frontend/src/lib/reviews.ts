export type Review = { name: string; stars: number; text: string; ago: string };

export type ReviewPlace = { title: string; rating: number; reviews: Review[] };

function place(title: string, reviews: Review[]): ReviewPlace {
  const rating = reviews.reduce((sum, review) => sum + review.stars, 0) / reviews.length;
  return { title, rating, reviews };
}

export const REVIEWS: Record<string, ReviewPlace> = {
  "sunrise-transport": place("Sunrise Medical Transport", [
    { name: "Dana P.", stars: 5, text: "They waited while I finished my appointment and still got me home before the pharmacy closed.", ago: "2 weeks ago" },
    { name: "Luis M.", stars: 4, text: "The van was clean and the driver called when he was ten minutes out. One ride started a little late.", ago: "1 month ago" },
    { name: "Alicia R.", stars: 5, text: "Wheelchair tie-downs were done right. I felt safe the whole way to dialysis.", ago: "3 weeks ago" },
  ]),
  "desert-pathways": place("Desert Pathways NEMT", [
    { name: "Chris T.", stars: 4, text: "Got me to group on time. The return ride sat in traffic, but they texted me.", ago: "5 days ago" },
    { name: "Marisol G.", stars: 5, text: "The driver was quiet and kind. I did not have to explain my appointment in the waiting room.", ago: "2 months ago" },
    { name: "Ben K.", stars: 4, text: "Easy to book. They confirmed my AHCCCS number before we left.", ago: "3 weeks ago" },
  ]),
  "red-road-riders": place("Red Road Riders Transport", [
    { name: "Keisha W.", stars: 5, text: "Best ride I have had. They knew the clinic entrance and did not rush me.", ago: "1 week ago" },
    { name: "Omar S.", stars: 5, text: "On time both ways. The driver helped with my bag and did not make a big deal of it.", ago: "4 days ago" },
    { name: "Pat N.", stars: 4, text: "Friendly and careful. The only miss was a wrong building the first time.", ago: "6 weeks ago" },
  ]),
  "valley-vista": place("Valley Vista Recovery Center", [
    { name: "Andrea L.", stars: 5, text: "The nurse explained my medication in plain words. I left knowing what to do if I felt sick.", ago: "2 weeks ago" },
    { name: "James H.", stars: 5, text: "Same counselor every week. That steadiness is why I stayed.", ago: "1 month ago" },
    { name: "Rita C.", stars: 4, text: "The lobby wait ran long, but the visit itself was respectful and useful.", ago: "3 weeks ago" },
  ]),
  "desert-oasis": place("Desert Oasis Wellness Clinic", [
    { name: "Noah B.", stars: 4, text: "Buprenorphine visit was straightforward. They called my pharmacy the same day.", ago: "8 days ago" },
    { name: "Elena V.", stars: 5, text: "I could say I was scared and nobody talked down to me.", ago: "2 months ago" },
    { name: "Greg A.", stars: 4, text: "Good care. Parking is tight and the front desk can be short when they are busy.", ago: "5 weeks ago" },
  ]),
  "sunlight-mat": place("Sunlight Recovery MAT Program", [
    { name: "Priya S.", stars: 5, text: "They treat alcohol and opioids in the same building, so I did not have to tell my story twice.", ago: "1 week ago" },
    { name: "Marcus D.", stars: 5, text: "Dosing was on time and the group after was actually helpful.", ago: "4 weeks ago" },
    { name: "Helen J.", stars: 4, text: "Solid program. I wish evening hours were longer.", ago: "2 months ago" },
  ]),
  "phoenix-rising": place("Phoenix Rising Behavioral Health", [
    { name: "Tara M.", stars: 5, text: "IOP three evenings a week fit around my job. The trauma group was the reason I stayed.", ago: "2 weeks ago" },
    { name: "Devin L.", stars: 4, text: "The work was real. A couple of groups felt rushed when the room was full.", ago: "1 month ago" },
    { name: "Sandra Q.", stars: 5, text: "They checked on me the day I missed group instead of just marking me absent.", ago: "6 days ago" },
  ]),
  "horizon-wellness": place("Horizon Mental Wellness Center", [
    { name: "Ian F.", stars: 4, text: "Anxiety group gave me tools I still use. The building is calm.", ago: "3 weeks ago" },
    { name: "Lila P.", stars: 4, text: "My therapist listened. Scheduling a makeup session took two phone calls.", ago: "1 month ago" },
    { name: "Cole R.", stars: 5, text: "I came for depression and they also helped me line up a primary doctor.", ago: "2 months ago" },
  ]),
  "new-dawn-iop": place("New Dawn Recovery Clinic", [
    { name: "Yolanda C.", stars: 5, text: "Dual diagnosis group did not split my substance use from my mood. That mattered.", ago: "9 days ago" },
    { name: "Pete W.", stars: 4, text: "Good counselors. The paperwork at intake was a lot.", ago: "5 weeks ago" },
    { name: "Nina H.", stars: 5, text: "I finished the program and they helped me step down to weekly counseling.", ago: "1 month ago" },
  ]),
  "horizon-psh": place("Horizon Permanent Housing", [
    { name: "Ray S.", stars: 5, text: "I have a key and a case manager who actually shows up. First stable place in years.", ago: "2 months ago" },
    { name: "June A.", stars: 4, text: "The apartment is plain and clean. Maintenance came the next day for the sink.", ago: "3 weeks ago" },
    { name: "Malik T.", stars: 4, text: "Rules are fair. Quiet hours are enforced, which I wanted.", ago: "1 month ago" },
  ]),
  "az-housing-alliance": place("Arizona Housing Alliance (PSH)", [
    { name: "Carmen D.", stars: 4, text: "They helped with the application and a bus pass while I waited for a unit.", ago: "6 weeks ago" },
    { name: "Owen K.", stars: 4, text: "Family unit was the right size. The job training class was optional, which I liked.", ago: "2 months ago" },
    { name: "Becky N.", stars: 5, text: "Staff remembered my kids' names. That told me we were not just a file.", ago: "3 weeks ago" },
  ]),
  "valley-pathways": place("Valley Pathways Program", [
    { name: "Harold E.", stars: 5, text: "Senior housing with a nurse check once a week. I am not on the street anymore.", ago: "1 month ago" },
    { name: "Asha P.", stars: 4, text: "The wait was long, then move-in was organized and kind.", ago: "2 months ago" },
    { name: "Victor L.", stars: 5, text: "Disability support is real here. They fixed the ramp without me begging.", ago: "2 weeks ago" },
  ]),
  "phoenix-rescue": place("Phoenix Rescue Mission", [
    { name: "Derek J.", stars: 4, text: "A bed the same night and a hot meal. It is crowded, and it was safe.", ago: "4 days ago" },
    { name: "Kim B.", stars: 4, text: "Intake staff stayed calm when I showed up scared. I got a shower and a locker.", ago: "1 week ago" },
    { name: "Sam R.", stars: 5, text: "They pointed me to a recovery program instead of just sending me back out.", ago: "3 weeks ago" },
  ]),
  cass: place("Central Arizona Shelter Services (CASS)", [
    { name: "Lena G.", stars: 4, text: "They took my family together. The kids had a quiet corner to sleep.", ago: "2 weeks ago" },
    { name: "Tony H.", stars: 3, text: "I got in, but the line was long and nobody explained the next step until morning.", ago: "1 month ago" },
    { name: "Imani W.", stars: 5, text: "Domestic violence advocate met me that night. I did not have to figure it out alone.", ago: "6 days ago" },
  ]),
  "east-valley-mens": place("East Valley Men's Center", [
    { name: "Paul C.", stars: 5, text: "Work program in the morning, meeting at night. Structure is what I needed.", ago: "2 weeks ago" },
    { name: "Jesse F.", stars: 4, text: "Clean bunks and straight rules. Lights out is early, which grew on me.", ago: "1 month ago" },
    { name: "Andre M.", stars: 5, text: "Staff checked that I had a plan before I left, not just a bus ticket.", ago: "3 weeks ago" },
  ]),
  "serenity-haven": place("Serenity Haven Sober Living", [
    { name: "Melissa K.", stars: 5, text: "House meetings are honest. I paid weekly and nobody shamed me when I was short one week.", ago: "2 weeks ago" },
    { name: "Rob T.", stars: 4, text: "Chores are real and the house stays clean. Curfew is firm.", ago: "1 month ago" },
    { name: "Danielle S.", stars: 5, text: "Women's house. I felt safe enough to sleep through the night.", ago: "5 days ago" },
  ]),
  "new-dawn-residence": place("New Dawn Recovery Residence", [
    { name: "Caleb Y.", stars: 4, text: "Faith is part of the house, and they did not force it on me.", ago: "3 weeks ago" },
    { name: "Gina P.", stars: 4, text: "Helped me get a work schedule before I moved out.", ago: "2 months ago" },
    { name: "Seth L.", stars: 4, text: "Good people. The kitchen gets crowded at dinner.", ago: "1 week ago" },
  ]),
  "promise-to-pay": place("Promise to Pay Sober Living", [
    { name: "Alexis R.", stars: 5, text: "Sliding scale kept me housed while I waited for my first paycheck.", ago: "4 days ago" },
    { name: "Martin E.", stars: 5, text: "They wrote the payment plan down so I knew exactly what I owed.", ago: "2 weeks ago" },
    { name: "Hope J.", stars: 4, text: "Meetings are required and worth it. A roommate conflict got handled the same day.", ago: "1 month ago" },
  ]),
  "phoenix-transition": place("Phoenix Transition Center", [
    { name: "Nadia F.", stars: 4, text: "Case manager helped me build a resume and practice an interview.", ago: "3 weeks ago" },
    { name: "Eli C.", stars: 4, text: "A room for a few months while I got my ID and benefits sorted.", ago: "2 months ago" },
    { name: "Rosa M.", stars: 5, text: "Life skills class was practical: bus routes, a budget, and how to keep a job.", ago: "1 week ago" },
  ]),
  "az-bridge": place("Arizona Bridge to Independence", [
    { name: "Faith O.", stars: 5, text: "They worked with my whole family, not just me.", ago: "2 weeks ago" },
    { name: "Kyle D.", stars: 4, text: "Budgeting class stopped me from blowing the first paycheck.", ago: "1 month ago" },
    { name: "Amber S.", stars: 5, text: "Job placement was a real interview, not a flyer on a board.", ago: "6 weeks ago" },
  ]),
  "tempe-hope": place("Tempe Hope House Program", [
    { name: "Jaylen P.", stars: 5, text: "They helped me get back into classes and a counselor at the same time.", ago: "1 week ago" },
    { name: "Sierra N.", stars: 4, text: "Youth house with clear rules. Staff were around at night.", ago: "3 weeks ago" },
    { name: "Micah B.", stars: 5, text: "I aged out of foster care into this program. First time I had a plan.", ago: "2 months ago" },
  ]),
  "desert-bloom": place("Desert Bloom Recovery Home", [
    { name: "Angela T.", stars: 5, text: "Group every day and a real meal. The courtyard is where I calm down.", ago: "2 weeks ago" },
    { name: "Hector V.", stars: 5, text: "Medication was on time and the staff explained changes before they happened.", ago: "1 month ago" },
    { name: "Paula K.", stars: 4, text: "Busy house, and still organized. I knew the schedule by day three.", ago: "4 days ago" },
  ]),
  "sunrise-haven": place("Sunrise Haven BHRF", [
    { name: "Wendy A.", stars: 4, text: "Life skills class and a ride to my appointment. That combination kept me here.", ago: "3 weeks ago" },
    { name: "Carl M.", stars: 5, text: "Staff treated day 1 the same as day 40. No favorites.", ago: "2 weeks ago" },
    { name: "Ivy L.", stars: 4, text: "Structured without being harsh. I would send a friend here.", ago: "1 month ago" },
  ]),
  "valley-resilience": place("Valley Resilience House", [
    { name: "Nora J.", stars: 5, text: "Small house. I was not lost in a crowd, and therapy was intense in a good way.", ago: "1 week ago" },
    { name: "Felix R.", stars: 5, text: "Meals were consistent and the clinician knew my chart.", ago: "2 weeks ago" },
    { name: "Diane S.", stars: 5, text: "One open bed and they still took time on my admission instead of rushing me in.", ago: "3 weeks ago" },
  ]),
  "phoenix-pathways": place("Phoenix Pathways Recovery", [
    { name: "Grant H.", stars: 4, text: "Vocational class was concrete. I left with a list of employers.", ago: "1 month ago" },
    { name: "Tasha B.", stars: 4, text: "Fitness hour helped my sleep. The house is big, so it can feel loud.", ago: "2 weeks ago" },
    { name: "Omar C.", stars: 5, text: "Aftercare planning started before discharge, not the morning I left.", ago: "6 weeks ago" },
  ]),
};

export function stars(value: number) {
  const full = Math.round(value);
  return `${"★".repeat(full)}${"☆".repeat(5 - full)}`;
}

export function ratingLabel(placeId: string) {
  const item = REVIEWS[placeId];
  if (!item) return "";
  return `${item.rating.toFixed(1)} ${stars(item.rating)}`;
}

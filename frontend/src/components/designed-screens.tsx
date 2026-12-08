import { Link, useNavigate } from "@tanstack/react-router";
import { openPhoneLink } from "@/lib/call";
import {
  Bike,
  Building2,
  Bus,
  Car,
  DollarSign,
  Headphones,
  Home,
  Leaf,
  Menu,
  Phone,
  Plus,
  Search,
  Share2,
  ShoppingBag,
  Train,
  Truck,
  Users,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Mark } from "@/components/brand";
import { Screen } from "@/components/shell";
import { useApp, type Goal } from "@/lib/store";

const SAMPLE = [
  { day: "Mon", mood: 8, anxiety: 6 },
  { day: "Tue", mood: 6, anxiety: 5 },
  { day: "Wed", mood: 5, anxiety: 3 },
  { day: "Thu", mood: 9, anxiety: 5 },
  { day: "Fri", mood: 7, anxiety: 4 },
  { day: "Sat", mood: 4, anxiety: 2 },
  { day: "Sun", mood: 6, anxiety: 2 },
];

function PhoneLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        openPhoneLink(href);
      }}
    >
      {children}
    </a>
  );
}

export function HelpHere() {
  return (
    <Screen>
      <div className="px-4 pt-8 pb-8">
        <h1 className="text-center font-display text-4xl font-semibold text-teal">Help is Here</h1>
        <p className="mx-auto mt-3 max-w-xs text-center text-sm leading-relaxed text-ink">
          You are not alone. Help is available 24/7. Reach out anytime — someone is ready to listen and support you.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Link to="/crisis-lines" className="card px-3 py-3 text-ink no-underline">
            <Phone size={18} className="text-teal" />
            <p className="mt-2 font-bold leading-tight">Suicide & Crisis Lifeline</p>
            <p className="text-sm text-muted">Call or text 988 (24/7)</p>
          </Link>
          <PhoneLink href="tel:+18006311314" className="card px-3 py-3 text-ink no-underline">
            <Phone size={18} className="text-teal" />
            <p className="mt-2 font-bold leading-tight">Local Crisis Line</p>
            <p className="text-sm text-muted">Maricopa County Crisis Line: 800-631-1314</p>
          </PhoneLink>
          <Link to="/services/$slug" params={{ slug: "treatment" }} className="card px-3 py-3 text-ink no-underline">
            <Plus size={18} className="text-teal" />
            <p className="mt-2 font-bold leading-tight">Substance Use Help</p>
            <p className="text-sm text-muted">SAMHSA National Helpline: 1-800-662-HELP (4357)</p>
          </Link>
          <PhoneLink href="tel:911" className="card px-3 py-3 text-ink no-underline">
            <Building2 size={18} className="text-teal" />
            <p className="mt-2 font-bold leading-tight">Medical Emergency</p>
            <p className="text-sm text-muted">Call 911 or go to nearest ER</p>
          </PhoneLink>
          <Link to="/services/$slug" params={{ slug: "treatment" }} className="card px-3 py-3 text-ink no-underline">
            <Headphones size={18} className="text-teal" />
            <p className="mt-2 font-bold leading-tight">Counseling & Therapy</p>
            <p className="text-sm text-muted">Find immediate options</p>
          </Link>
          <Link to="/tools/$page" params={{ page: "shelters" }} className="card px-3 py-3 text-ink no-underline">
            <Home size={18} className="text-teal" />
            <p className="mt-2 font-bold leading-tight">Emergency Shelter & Housing</p>
            <p className="text-sm text-muted">Safe places to stay tonight</p>
          </Link>
        </div>
        <PhoneLink className="btn mt-5 w-full" href="tel:988">
          <Phone size={18} />
          Call 988 Now
        </PhoneLink>
      </div>
    </Screen>
  );
}

export function CrisisLines() {
  const [note, setNote] = useState("");
  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <div className="flex items-center justify-center gap-2">
          <Mark className="h-12 w-12" />
          <div className="font-display text-2xl leading-none font-semibold text-ink">
            Warrior
            <br />
            Within
          </div>
        </div>
        <h1 className="mt-3 text-center font-display text-3xl font-semibold text-ink">Help & Crisis Support</h1>
        <p className="mt-2 text-center text-sm text-ink">
          If you or someone you know is in crisis, help is available 24/7. You are not alone. Please select an option below for immediate assistance.
        </p>
        <CrisisRow title="Suicide Prevention" detail="National Suicide Prevention Lifeline" extra="Call or Text 988" action="Call 988" href="tel:988" />
        <CrisisRow title="Crisis Hotline" detail="Immediate help for any crisis" extra="Call 1-800-273-8255" action="Call Now" href="tel:18002738255" />
        <CrisisRow title="Teen Crisis Support" detail={'Text "HOME" to 741741'} extra="Crisis Text Line for Teens" action="Text Now" href="sms:741741" />
        <CrisisRow title="Emergency Services" detail="Call 911 for life-threatening emergencies" extra="Police, Fire, or Ambulance" action="Call 911" href="tel:911" />
        <h2 className="mt-4 font-display text-2xl text-ink">Other Options</h2>
        <button className="mt-1 block text-left text-sm font-semibold text-teal underline" type="button" onClick={() => setNote("Stay with them if you can, and call or text 988. You can tell the counselor you are calling for someone else.")}>
          Report a Crisis or Concern for Someone Else
        </button>
        <button className="mt-2 block text-left text-sm font-semibold text-teal underline" type="button" onClick={() => setNote("You can call 988 for a friend or family member. You do not have to put them on the phone.")}>
          Find Help for a Friend or Family Member
        </button>
        {note ? <p className="card mt-3 px-3 py-3 text-sm text-ink">{note}</p> : null}
      </div>
    </Screen>
  );
}

function CrisisRow({ title, detail, extra, action, href }: { title: string; detail: string; extra: string; action: string; href: string }) {
  return (
    <div className="card mt-3 flex items-center gap-2 px-3 py-3">
      <div className="min-w-0 flex-1">
        <p className="font-bold text-ink">{title}</p>
        <p className="text-sm text-ink">{detail}</p>
        <p className="text-sm font-semibold text-teal">{extra}</p>
      </div>
      <PhoneLink className="btn alert slim shrink-0 px-3" href={href}>
        {action}
      </PhoneLink>
    </div>
  );
}

export function GoalsScreen() {
  const goals = useApp((s) => s.goals);
  const addGoal = useApp((s) => s.addGoal);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [term, setTerm] = useState<Goal["term"]>("short");
  const [list, setList] = useState<Goal["term"] | null>(null);
  const featured = goals.slice(0, 3);

  return (
    <Screen>
      <div className="px-4 pt-5 pb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-ink">
            <Mark className="h-9 w-9" />
            <span className="font-display text-lg leading-tight font-semibold">
              Warrior
              <br />
              Within
            </span>
          </div>
          <button className="icon-badge" type="button" aria-label="Share goals" onClick={() => void navigator.clipboard?.writeText(goals.map((goal) => goal.text).join("\n"))}>
            <Share2 size={16} />
          </button>
        </div>
        <h1 className="mt-4 font-display text-4xl leading-none font-semibold text-ink">My Recovery Goals</h1>
        <p className="mt-3 text-sm text-ink">Set powerful goals. Track your progress. Build the life you deserve — one day at a time.</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="font-bold text-ink">
            Sobriety Streak
            <br />
            <span className="font-normal">Day 18 Clean</span>
          </p>
          <button className="btn slim" type="button" onClick={() => setOpen(true)}>
            <Plus size={16} /> Add New Goal
          </button>
        </div>
        {open ? (
          <form
            className="card mt-3 flex flex-col gap-2 p-3"
            onSubmit={(event) => {
              event.preventDefault();
              if (!text.trim()) return;
              addGoal(text.trim(), term);
              setText("");
              setOpen(false);
            }}
          >
            <input className="field" value={text} onChange={(event) => setText(event.target.value)} placeholder="Name the goal" aria-label="Goal" />
            <select className="field" value={term} onChange={(event) => setTerm(event.target.value as Goal["term"])} aria-label="Goal length">
              <option value="short">Short-term</option>
              <option value="medium">Medium-term</option>
              <option value="long">Long-term</option>
            </select>
            <button className="btn slim" type="submit">
              Save goal
            </button>
          </form>
        ) : null}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {featured.map((goal, index) => (
            <article key={goal.id} className="card px-2 py-2 text-xs text-ink">
              <p className="font-bold text-teal">{index + 1}</p>
              <p className="mt-1 leading-tight font-semibold">{goal.text}</p>
              <div className="mt-2 h-1.5 rounded-full bg-line">
                <div className="h-1.5 rounded-full bg-teal" style={{ width: `${goal.progress}%` }} />
              </div>
              {goal.smart ? <p className="mt-1 text-good">SMART Goal</p> : null}
            </article>
          ))}
        </div>
        {(["short", "medium", "long"] as const).map((key) => (
          <button key={key} className="card mt-3 flex w-full items-center justify-between px-4 py-3 text-left font-semibold text-ink" type="button" onClick={() => setList(list === key ? null : key)}>
            {key === "short" ? "Short-term Goals" : key === "medium" ? "Medium-term Goals" : "Long-term Goals"}
            <span>{list === key ? "–" : ">"}</span>
          </button>
        ))}
        {list ? (
          <ul className="mt-2 text-sm text-ink">
            {goals
              .filter((goal) => goal.term === list)
              .map((goal) => (
                <li key={goal.id} className="card mt-2 px-3 py-2">
                  {goal.text}
                </li>
              ))}
          </ul>
        ) : null}
        <p className="mt-6 text-center font-display text-lg text-ink">“Every small step is a victory. Keep going.”</p>
      </div>
    </Screen>
  );
}

export function FinancialScreen() {
  return (
    <Screen>
      <div className="px-4 pt-5 pb-8">
        <div className="flex items-center justify-between text-ink">
          <span className="font-display text-xl font-semibold">Warrior Within</span>
          <Link to="/" aria-label="Home">
            <Menu />
          </Link>
        </div>
        <h1 className="mt-4 text-center font-display text-4xl text-ink">Financial Help</h1>
        <p className="mt-2 text-center text-sm text-ink">Help is available — you don’t have to struggle alone. There are real resources in Arizona for food, housing, utilities, and cash assistance.</p>
        <Info icon={<ShoppingBag size={18} />} title="Nutrition Assistance (SNAP / Food Stamps)" body="Monthly benefits on an EBT card for groceries." />
        <article className="card mt-3 px-3 py-3 text-ink">
          <p className="flex items-center gap-2 font-bold"><DollarSign size={18} className="text-teal" /> Cash Assistance (TANF)</p>
          <p className="text-sm">Temporary cash help for families with children.</p>
          <Link to="/tools/$page" params={{ page: "tanf" }} className="text-sm font-semibold text-teal">Open TANF</Link>
        </article>
        <article className="card mt-3 px-3 py-3 text-ink">
          <p className="font-bold">WIC (Women, Infants, and Children)</p>
          <p className="text-sm">Food and nutrition support for pregnant women and young children.</p>
        </article>
        <article className="card mt-3 px-3 py-3 text-ink">
          <p className="font-bold">Emergency Rental & Utility Assistance</p>
          <p className="text-sm">Help to prevent eviction and utility shutoffs.</p>
          <a className="text-sm font-semibold text-teal" href="https://211arizona.org/" target="_blank" rel="noreferrer">Apply Here</a>
        </article>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <article className="card px-3 py-3 text-sm text-ink">
            <p className="font-bold">Low Income Home Energy Assistance (LIHEAP)</p>
            <p>Help paying heating and cooling.</p>
            <a className="font-semibold text-teal" href="https://des.az.gov/" target="_blank" rel="noreferrer">Apply Here</a>
          </article>
          <article className="card px-3 py-3 text-sm text-ink">
            <p className="font-bold">Bureau of Indian Affairs (BIA)</p>
            <p>General assistance for community members.</p>
            <a className="font-semibold text-teal" href="https://www.bia.gov/" target="_blank" rel="noreferrer">Apply Here</a>
          </article>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <PhoneLink className="btn ghost" href="tel:211">Call 2-1-1 Arizona</PhoneLink>
          <Link to="/snap" className="btn">Apply Online</Link>
        </div>
      </div>
    </Screen>
  );
}

function Info({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <Link to="/snap" className="card mt-3 block px-3 py-3 text-ink no-underline">
      <p className="flex items-center gap-2 font-bold">{icon} {title}</p>
      <p className="text-sm">{body}</p>
    </Link>
  );
}

export function SnapScreen() {
  const [picked, setPicked] = useState("");
  const programs = [
    { name: "Arizona DES - SNAP Application", location: "Statewide — Online", time: "30 Days (7 days for expedited)", link: "https://des.az.gov/na", focus: "" },
    { name: "Phoenix SNAP Outreach Center", location: "Phoenix, AZ", time: "", link: "", focus: "In-Person Application Help & Eligibility Screening", distance: "3.1 miles away" },
    { name: "Maricopa County Food Assistance Office", location: "Mesa, AZ", time: "", link: "", focus: "Document Submission & Case Management", distance: "11.2 miles away" },
  ];
  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <div className="flex justify-center"><Mark /></div>
        <h1 className="mt-2 text-center font-display text-3xl leading-tight font-semibold text-ink">SNAP / Food Stamp Benefits</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink">
          The Supplemental Nutrition Assistance Program (SNAP), formerly known as food stamps, is a federal program that provides monthly benefits to help people buy food. Eligibility depends on income, household size, and other rules. Apply at the official DES site or a local office.
        </p>
        {programs.map((program) => (
          <article key={program.name} className="card mt-3 px-3 py-3 text-sm text-ink">
            <p><span className="font-bold">Program Name: </span>{program.name}</p>
            <p><span className="font-bold">Location: </span>{program.location}</p>
            {program.distance ? <p><span className="font-bold">Distance: </span>{program.distance}</p> : null}
            {program.time ? <p><span className="font-bold">Processing Time: </span>{program.time}</p> : null}
            {program.link ? <p><span className="font-bold">Link: </span><a className="text-teal underline" href={program.link} target="_blank" rel="noreferrer">{program.link}</a></p> : null}
            {program.focus ? <p><span className="font-bold">Focus: </span>{program.focus}</p> : null}
            <button className="btn slim mt-2" type="button" onClick={() => setPicked(program.name)}>
              {picked === program.name ? "Selected" : "Select"}
            </button>
          </article>
        ))}
      </div>
    </Screen>
  );
}

export function TransportScreen() {
  const rows: { icon: ReactNode; label: string; to: "/valley-metro" | "/tools/$page"; id?: string }[] = [
    { icon: <Car size={18} />, label: "Non-Emergency Medical Transportation (NEMT)", to: "/tools/$page", id: "nemt" },
    { icon: <Train size={18} />, label: "Valley Metro Reduced Fare Bus & Light Rail", to: "/valley-metro" },
    { icon: <Truck size={18} />, label: "Dial-a-Ride (Paratransit)", to: "/valley-metro" },
    { icon: <Bike size={18} />, label: "Bike Share Programs (Lyft Bike / Lime Access)", to: "/valley-metro" },
    { icon: <Phone size={18} />, label: "2-1-1 Arizona Ride Assistance", to: "/valley-metro" },
    { icon: <Users size={18} />, label: "Tribal & Urban Indian Transportation Services", to: "/valley-metro" },
  ];
  return (
    <Screen>
      <div className="px-4 pt-8 pb-8">
        <h1 className="text-center font-display text-4xl font-semibold text-ink">Transportation</h1>
        <p className="mt-3 text-center text-sm text-ink">Don’t let lack of transportation keep you from taking care of yourself. There are many free and very low-cost options in Arizona to help you get to treatment, appointments, meetings, and daily needs.</p>
        {rows.map((row) => (
          <Link key={row.label} to={row.to} params={row.to === "/tools/$page" ? { page: row.id ?? "nemt" } : undefined} className="card mt-3 flex items-center gap-3 px-3 py-3 font-semibold text-ink no-underline">
            <span className="text-teal">{row.icon}</span>
            {row.label}
          </Link>
        ))}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <PhoneLink className="btn ghost" href="tel:211">Call 2-1-1 Arizona</PhoneLink>
          <Link to="/valley-metro" className="btn">Find Rides Near Me</Link>
        </div>
      </div>
    </Screen>
  );
}

export function ValleyMetroScreen() {
  const [started, setStarted] = useState("");
  const fares = [
    ["Student Reduced Fare", "For K-12 and College Students. Valid ID required.", "Apply with Student ID"],
    ["Senior Reduced Fare", "For adults 65 and older.", "Apply as Senior"],
    ["Disability Reduced Fare", "For individuals with a qualifying disability.", "Apply for Disability Pass"],
    ["Veteran Reduced Fare", "Honoring our Veterans with reduced rates.", "Apply as Veteran"],
  ];
  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <div className="flex items-center justify-center gap-2 text-ink">
          <Bus />
          <div className="font-display text-2xl leading-tight font-semibold">Valley Metro<br />& Light Rail</div>
        </div>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Reduced Fare & Application</h1>
        <p className="mt-2 text-sm text-ink">Valley Metro offers reduced fares for seniors, students, and people with disabilities. Save up to 50% on fares. Apply for your reduced fare card below.</p>
        {fares.map(([title, detail, action]) => (
          <article key={title} className="card mt-3 flex items-center gap-2 px-3 py-3 text-sm text-ink">
            <div className="min-w-0 flex-1">
              <p className="font-bold">{title}</p>
              <p>{detail}</p>
              <p className="font-semibold text-teal">50% off Fares</p>
            </div>
            <a className="btn alert slim shrink-0 px-2 text-center" href="https://www.valleymetro.org/fares/reduced-fare" target="_blank" rel="noreferrer" onClick={() => setStarted(title)}>
              {action}
            </a>
          </article>
        ))}
        {started ? <p className="mt-3 text-sm font-semibold text-ink">Opening the Valley Metro reduced-fare page for {started}.</p> : null}
        <h2 className="mt-4 font-display text-2xl text-ink">Other Options</h2>
        <a className="mt-1 block text-sm font-semibold text-teal underline" href="https://www.valleymetro.org/fares/reduced-fare" target="_blank" rel="noreferrer">Check Application Status</a>
        <a className="mt-2 block text-sm font-semibold text-teal underline" href="https://www.valleymetro.org/" target="_blank" rel="noreferrer">Find a Reduced Fare Location</a>
      </div>
    </Screen>
  );
}

export function MoodScreen() {
  const addCheckIn = useApp((s) => s.addCheckIn);
  const navigate = useNavigate();
  const [mood, setMood] = useState(7);
  const [anxiety, setAnxiety] = useState(4);
  const [energy, setEnergy] = useState(6);
  const [sleep, setSleep] = useState(7);
  const [word, setWord] = useState("");
  const facility = 0;

  function submit() {
    addCheckIn({ mood, anxiety, energy, sleep, word, facility });
    void navigate({ to: "/trends" });
  }

  return (
    <Screen>
      <div className="px-4 pt-8 pb-8">
        <h1 className="text-center font-display text-4xl text-ink">Mood Check</h1>
        <p className="mt-2 text-center text-sm text-ink">Take a quick moment to check in with yourself. Tracking your mood helps you spot patterns and feel more in control.</p>
        <div className="card mt-4 px-4 py-4">
          <Slider label="Overall Mood" low="Very Low" high="Excellent" value={mood} onChange={setMood} />
          <Slider label="Anxiety / Stress Level" low="Calm" high="Extremely Anxious" value={anxiety} onChange={setAnxiety} />
          <Slider label="Energy Level" low="Drained" high="High Energy" value={energy} onChange={setEnergy} />
          <Slider label="Sleep Quality" low="Terrible" high="Excellent" value={sleep} onChange={setSleep} />
          <label className="mt-3 block text-sm font-bold text-ink">
            One Word Check-In
            <input className="field mt-1 font-normal" value={word} onChange={(event) => setWord(event.target.value)} placeholder="One word for today" />
          </label>
          <Link to="/tools/$page" params={{ page: "rate" }} className="btn mt-3 w-full">
            Rate Treatment Facility / Counselor
          </Link>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button className="btn slim" type="button" onClick={submit}>Submit Check-In</button>
            <Link to="/trends" className="btn slim">View My Trends</Link>
          </div>
          <Link to="/crisis-lines" className="mt-3 block text-center text-sm font-semibold text-teal">Need someone now? Open Help & Crisis Support</Link>
        </div>
      </div>
    </Screen>
  );
}

function Slider({ label, low, high, value, onChange }: { label: string; low: string; high: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="mt-3 block text-sm font-bold text-ink">
      <span className="flex justify-between"><span>{label}</span><span>{value}</span></span>
      <input type="range" min={1} max={10} value={value} onChange={(event) => onChange(Number(event.target.value))} />
      <span className="flex justify-between text-xs font-normal text-muted"><span>{low}</span><span>{high}</span></span>
    </label>
  );
}

export function TrendsScreen() {
  const checkIns = useApp((s) => s.checkIns);
  const journal = useApp((s) => s.journal);
  const mine = checkIns.slice(-7).map((item) => ({ day: item.day, mood: item.mood, anxiety: item.anxiety }));
  const data = mine.length > 0 ? mine : SAMPLE;
  const sample = mine.length === 0;
  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <h1 className="text-center font-display text-3xl text-ink">Mood Trends & Journal Insights</h1>
        <p className="text-center text-sm text-muted">A 7-day overview of your mood and journal entries.</p>
        <article className="card mt-3 px-3 py-3 text-ink">
          <h2 className="font-bold">Overall Mood Trend {sample ? "(sample week)" : "(your check-ins)"}</h2>
          <div className="mt-2 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid stroke="#d3e6e3" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis domain={[1, 10]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="mood" name="Mood Score" stroke="#1c6a6e" strokeWidth={2} dot />
                <Line type="monotone" dataKey="anxiety" name="Anxiety Level" stroke="#7eb8c4" strokeWidth={2} dot />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <h2 className="mt-3 font-bold">Key Insights from Your Journal</h2>
          {journal.length === 0 ? (
            <p className="mt-1 text-sm">Submit a journal entry and a mood check-in to see your own notes here. The chart above is a sample until then.</p>
          ) : (
            <ul className="mt-1 list-disc pl-4 text-sm">
              {journal.slice(0, 3).map((entry) => (
                <li key={entry.id}>{entry.at}: {entry.text}</li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-sm">If a pattern worries you, open Help. Someone can stay on the line with you.</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link to="/services/$slug" params={{ slug: "journal" }} className="btn slim">View Detailed Journal</Link>
            <Link to="/" className="btn plum slim">Back to Home</Link>
          </div>
        </article>
      </div>
    </Screen>
  );
}

export function JournalScreen() {
  const entries = useApp((s) => s.journal);
  const add = useApp((s) => s.addJournal);
  const [text, setText] = useState("");
  const [past, setPast] = useState(false);
  const today = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  return (
    <Screen>
      <div className="px-4 pt-5 pb-8">
        <div className="flex items-center justify-between">
          <span className="font-display text-2xl text-ink">Warrior Within</span>
          <Link to="/trends" className="icon-badge" aria-label="View trends">Go</Link>
        </div>
        <h1 className="mt-4 text-center font-display text-4xl leading-tight text-ink">Daily Journal<br />{today}</h1>
        <p className="mt-3 text-sm text-ink">Take a moment to reflect on your day.</p>
        <ul className="mt-2 list-disc pl-5 text-sm text-ink">
          <li>How would you rate your day overall?</li>
          <li>What were your main feelings or emotions today?</li>
          <li>What did you eat or drink today?</li>
          <li>Wins, challenges, or things you’re grateful for?</li>
        </ul>
        <p className="card mt-3 px-3 py-3 text-sm text-ink"><span className="font-bold">Pro Tip: </span>Tracking meals and hydration helps reveal mood patterns. You can also type a short note if speaking is easier later.</p>
        <textarea className="field mt-3 min-h-28" value={text} onChange={(event) => setText(event.target.value)} placeholder="Write about your day here... What felt important today?" aria-label="Journal entry" />
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            className="btn slim"
            type="button"
            onClick={() => {
              if (!text.trim()) return;
              add(text.trim());
              setText("");
              setPast(true);
            }}
          >
            Submit Entry
          </button>
          <button className="btn plum slim" type="button" onClick={() => setPast((value) => !value)}>View Past Entries</button>
        </div>
        {past ? (
          entries.length === 0 ? <p className="mt-3 text-sm text-ink">No entries yet.</p> : entries.map((entry) => (
            <article key={entry.id} className="card mt-3 px-3 py-3 text-sm text-ink">
              <p className="text-xs text-muted">{entry.at}</p>
              <p className="mt-1">{entry.text}</p>
            </article>
          ))
        ) : null}
      </div>
    </Screen>
  );
}

const BREATH = [
  { id: "in", label: "Breathe in", next: "hold1" },
  { id: "hold1", label: "Hold", next: "out" },
  { id: "out", label: "Breathe out", next: "hold2" },
  { id: "hold2", label: "Hold", next: "done" },
] as const;

function BoxGuide() {
  const [phase, setPhase] = useState<(typeof BREATH)[number]["id"] | "done">("in");
  const [count, setCount] = useState(4);
  useEffect(() => {
    if (phase === "done") return;
    setCount(4);
    let left = 4;
    const timer = window.setInterval(() => {
      left -= 1;
      if (left <= 0) {
        window.clearInterval(timer);
        const step = BREATH.find((item) => item.id === phase);
        setPhase(step?.next === "done" ? "done" : step?.next ?? "done");
      } else {
        setCount(left);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);
  if (phase === "done") {
    return <p className="px-3 py-4 text-center text-sm leading-relaxed text-ink">Everything is going to work out as the Creator intended it to.</p>;
  }
  const label = BREATH.find((item) => item.id === phase)?.label;
  return (
    <div className="px-3 py-4 text-center text-ink">
      <p className="font-display text-2xl">{label}</p>
      <p className="mt-1 font-display text-5xl text-teal">{count}</p>
    </div>
  );
}

export function CopingScreen() {
  const favorites = useApp((s) => s.favorites);
  const toggle = useApp((s) => s.toggleFavorite);
  const [breath, setBreath] = useState(false);
  const [counting, setCounting] = useState(false);
  const [run, setRun] = useState(0);
  const tools = [
    ["1", "Box Breathing", "Guided breathing exercise (4 seconds in, hold, out, hold)"],
    ["2", "5-4-3-2-1 Grounding", "Bring yourself back to the present moment"],
    ["3", "Urge Surfing", "Ride out cravings without acting out"],
    ["4", "Progressive Relaxation", "Release tension from your body"],
    ["5", "Positive Affirmations", "Strength-building"],
    ["6", "Quick Mindfulness", "1-minute mindful awareness exercise"],
    ["7", "Mindfulness", "Strength-building statements"],
    ["8", "Distraction Techniques", "Healthy ways to shift focus"],
    ["9", "Reach Out", "Call a sponsor, friend, or peer support"],
  ];
  return (
    <Screen>
      <div className="px-4 pt-6 pb-8">
        <h1 className="text-center font-display text-4xl text-ink">Coping Tools</h1>
        <p className="mt-2 text-center text-sm text-ink">Quick tools to help you through tough moments. Use these anytime you need support.</p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {tools.map(([n, title, body]) => (
            <button
              key={title}
              className="card px-2 py-2 text-left text-xs text-ink"
              type="button"
              onClick={() => {
                if (title === "Box Breathing") {
                  setCounting(false);
                  setRun((value) => value + 1);
                  setBreath(true);
                  return;
                }
                toggle(title);
              }}
            >
              <span className="font-bold text-teal">{n}</span>
              <p className="mt-1 font-bold leading-tight">{title}</p>
              <p className="text-muted">{body}</p>
              {favorites.includes(title) ? <p className="text-good">Saved</p> : null}
            </button>
          ))}
        </div>
        {breath ? (
          <div className="card mt-3 overflow-hidden text-ink">
            <video
              key={run}
              className="w-full bg-black"
              src="./media/box-breathing.mp4"
              controls
              playsInline
              autoPlay
              onEnded={() => setCounting(true)}
            />
            <p className="px-3 pt-3 text-center text-sm">Hello Warrior. I'm here to guide you through box breathing.</p>
            {counting ? <BoxGuide /> : <p className="px-3 py-3 text-center text-sm text-muted">The count starts when she finishes.</p>}
          </div>
        ) : null}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            className="btn slim"
            type="button"
            onClick={() => {
              setCounting(false);
              setRun((value) => value + 1);
              setBreath(true);
            }}
          >
            Start Breathing Exercise
          </button>
          <p className="btn ghost slim">Save Favorite Tools</p>
        </div>
      </div>
    </Screen>
  );
}

export function ActivitiesScreen() {
  const extra = useApp((s) => s.activities);
  const add = useApp((s) => s.addActivity);
  const [mine, setMine] = useState(false);
  const [name, setName] = useState("");
  const [near, setNear] = useState(false);
  // A third value is the slug of that activity's detail page (lib/sober-activities.ts).
  const items: [string, string, string?][] = [
    ["Morning Hike or Walk in Nature", "Free", "morning-hike"],
    ["12-Step or Recovery Meetings", "Free", "recovery-meetings"],
    ["Sober Game Night or Board Games", "Low-Cost", "game-night"],
    ["Volunteer Work or Community Service", "Free", "volunteer"],
    ["Gym / Exercise Classes", "Low-Cost", "gym"],
    ["Creative Arts (Painting, Music)", "Low-Cost", "creative-arts"],
    ["Creative Arts (Painting, Music, Writing)", "Low-Cost", "creative-writing"],
    ["Sober Coffee Meetups or Support Groups", "Free", "sober-coffee"],
    ["Outdoor Sports (Basketball, Pickleball, etc.)", "Low-Cost", "outdoor-sports"],
  ];
  return (
    <Screen>
      <div className="px-4 pt-6 pb-8">
        <h1 className="text-center font-display text-4xl leading-tight text-ink">Sober Activities</h1>
        <p className="mt-2 text-center text-sm text-ink">Healthy, fun, and free (or low-cost) ways to stay busy, connect with others, and enjoy life sober.</p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {items.map(([title, cost, page]) => {
            const inner = (
              <>
                <Leaf className="mx-auto text-teal" size={16} />
                <p className="mt-1 font-bold leading-tight">{title}</p>
                <p className="text-teal">{cost}</p>
              </>
            );
            return page ? (
              <Link key={title} to="/activities/$slug" params={{ slug: page }} className="card block px-2 py-2 text-center text-xs text-ink" aria-label={`${title}, ${cost}. See listings`}>
                {inner}
              </Link>
            ) : (
              <article key={title} className="card px-2 py-2 text-center text-xs text-ink">
                {inner}
              </article>
            );
          })}
        </div>
        <button className="btn mt-4 w-full" type="button" onClick={() => setNear(true)}>Find Activities Near Me →</button>
        {near ? <p className="mt-2 text-center text-sm text-ink">Red Road Warriors home group, a sober coffee meetup, and a park walk are the closest starting points in this demo.</p> : null}
        <button className="mt-3 w-full text-center text-sm font-semibold text-ink" type="button" onClick={() => setMine(true)}>Add My Own Activity</button>
        {mine ? (
          <form className="mt-2 flex gap-2" onSubmit={(event) => { event.preventDefault(); if (!name.trim()) return; add(name.trim()); setName(""); }}>
            <input className="field" value={name} onChange={(event) => setName(event.target.value)} aria-label="Activity" />
            <button className="btn slim" type="submit">Add</button>
          </form>
        ) : null}
        {extra.map((item) => <p key={item} className="card mt-2 px-3 py-2 text-sm text-ink">{item}</p>)}
      </div>
    </Screen>
  );
}

export function HousingScreen() {
  const [near, setNear] = useState(false);
  const options: [string, string, string, string][] = [
    ["1", "Emergency Shelter", "Temporary safe place to stay while you get back on your feet.", "shelters"],
    ["2", "Sober Living", "Shared sober homes where you pay weekly. Many allow you to start with little or no money.", "sober-living"],
    ["3", "Recovery Housing", "Supervised group homes with therapy, structure, and peer support.", "recovery-housing"],
    ["4", "Permanent Supportive Housing", "Long-term housing with built-in services for those who qualify.", "psh"],
    ["5", "Transitional Housing", "Temporary housing that helps you build skills for independent living.", "transitional"],
  ];
  return (
    <Screen>
      <div className="px-4 pt-8 pb-8">
        <h1 className="text-center font-display text-4xl text-ink">Housing</h1>
        <p className="mt-2 text-center text-sm text-ink">There are many housing options available to you. You don’t have to be on the street.</p>
        {options.map(([n, title, body, page]) => (
          <Link key={n} to="/tools/$page" params={{ page }} className="card mt-3 flex gap-3 px-3 py-3 text-sm text-ink no-underline">
            <span className="icon-badge h-8 w-8 text-sm">{n}</span>
            <div>
              <p className="font-bold">{title}</p>
              <p>{body}</p>
            </div>
          </Link>
        ))}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button className="btn ghost slim" type="button" onClick={() => setNear(true)}>Find Housing Near Me</button>
          <Link to="/crisis-lines" className="btn slim">Get Help Now</Link>
        </div>
        {near ? <p className="mt-2 text-sm text-ink">Your housing navigator has new shelter bed options. Open Messages to ask what to bring.</p> : null}
      </div>
    </Screen>
  );
}

export function PeerScreen() {
  const posts = useApp((s) => s.peerPosts);
  const add = useApp((s) => s.addPeerPost);
  const [query, setQuery] = useState("");
  const [text, setText] = useState("");
  const [writing, setWriting] = useState(false);
  const shown = posts.filter((post) => post.text.toLowerCase().includes(query.toLowerCase()));
  return (
    <Screen>
      <div className="px-4 pt-5 pb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-ink">
            <Users size={18} />
            <span className="text-xs font-bold">Warrior Within</span>
          </div>
          <Menu />
        </div>
        <h1 className="mt-3 text-center font-display text-4xl text-ink">Peer Support</h1>
        <label className="card mt-3 flex items-center gap-2 px-3 py-2 text-sm text-muted">
          <input className="w-full bg-transparent text-ink outline-none" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Anonymous User Feed" aria-label="Search posts" />
          <Search size={16} />
        </label>
        {shown.map((post) => (
          <article key={post.id} className="mt-4 text-ink">
            <p className="text-sm font-bold">Anonymous User · {post.ago}</p>
            <p className="mt-2 text-sm leading-relaxed">{post.text}</p>
          </article>
        ))}
        {writing ? (
          <form className="mt-4" onSubmit={(event) => { event.preventDefault(); if (!text.trim()) return; add(text.trim()); setText(""); setWriting(false); }}>
            <textarea className="field min-h-24" value={text} onChange={(event) => setText(event.target.value)} placeholder="Share without using your name" aria-label="Post" />
            <button className="btn mt-2 w-full" type="submit">Post</button>
          </form>
        ) : (
          <button className="btn mt-5 w-full" type="button" onClick={() => setWriting(true)}>Share Your Thoughts</button>
        )}
      </div>
    </Screen>
  );
}

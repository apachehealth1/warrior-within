import { Link, useNavigate } from "@tanstack/react-router";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Mark } from "@/components/brand";
import { openPhoneLink } from "@/lib/call";
import { Screen } from "@/components/shell";
import { useApp, type RideRequest } from "@/lib/store";
import { ratingLabel, REVIEWS, stars } from "@/lib/reviews";
import { accountsEnabled, hasRole, useAuth } from "@/services/auth";
import { facilitiesFor, facilityIdFromText, facilityName, newClientKey, SERVICES, startAdmissions, submitAdmission, type ServiceType } from "@/services/admissions";
import { acceptRide, DEMO_COMPANIES, declineRide, rideWindow, selectRide, startRides, submitRide, useRides } from "@/services/rides";

export function Head({ title, sub }: { title: string; sub?: string }) {
  return (
    <header className="text-center text-ink">
      <div className="flex items-center justify-center gap-2">
        <Mark className="h-10 w-10" />
        <span className="font-display text-xl font-semibold">Warrior Within</span>
      </div>
      <h1 className="mt-2 font-display text-3xl leading-tight font-semibold">{title}</h1>
      {sub ? <p className="mt-1 text-sm">{sub}</p> : null}
    </header>
  );
}

function Programs({ title, intro, items, admit = false, plain = false, reviews = false, service }: { title: string; intro: string; items: { name: string; lines: string[]; page?: string; review?: string }[]; admit?: boolean; plain?: boolean; reviews?: boolean; service?: ServiceType }) {
  const admission = useApp((s) => s.admission);
  const setAdmission = useApp((s) => s.setAdmission);
  const openReviews = useApp((s) => s.openReviews);
  const [picked, setPicked] = useState("");
  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-4">
        <Head title={title} />
        <p className="mt-3 text-sm leading-relaxed text-ink">{intro}</p>
        {items.map((item) => (
          <article key={item.name} className="card mt-3 px-3 py-3 text-sm text-ink">
            {item.lines.map((line, index) => (
              <p key={line}>
                {line}
                {index === 0 && item.review ? <span className="mt-1 block font-semibold text-teal">{ratingLabel(item.review)}</span> : null}
              </p>
            ))}
            {plain ? null : (
              <div className="mt-2 flex flex-wrap gap-2">
                {admit ? (
                  <Link
                    to="/tools/$page"
                    params={{ page: item.page ?? "admission" }}
                    className="btn slim"
                    onClick={() => {
                      if (!item.page) setAdmission({ ...admission, house: item.lines[0] ?? item.name, serviceType: service, facilityId: facilityIdFromText(item.lines[0] ?? item.name), status: "idle" });
                    }}
                  >
                    Select
                  </Link>
                ) : (
                  <button className="btn slim" type="button" onClick={() => setPicked(item.name)}>
                    {picked === item.name ? "Selected" : "Select"}
                  </button>
                )}
                {reviews && item.review ? (
                  <Link to="/tools/$page" params={{ page: "reviews" }} className="btn ghost slim" onClick={() => openReviews(item.review ?? "")}>
                    Read Reviews
                  </Link>
                ) : null}
              </div>
            )}
          </article>
        ))}
      </div>
    </Screen>
  );
}

export function NemtScreen() {
  const openReviews = useApp((s) => s.openReviews);
  const providers = [
    { id: "sunrise-transport", lines: ["Sunrise Medical Transport", "Service Area: Phoenix Metro, Tempe, Scottsdale", "Phone: (602) 555-0123", "Availability: 24/7 | Wheelchair Accessible: Yes"] },
    { id: "desert-pathways", lines: ["Desert Pathways NEMT", "Service Area: Phoenix, Glendale, Peoria", "Phone: (623) 555-0456", "Availability: 6 AM – 8 PM | Wheelchair Accessible: Yes"] },
    { id: "red-road-riders", lines: ["Red Road Riders Transport", "Service Area: Phoenix, Mesa, Chandler", "Phone: (480) 555-0789", "Availability: 7 AM – 7 PM | Wheelchair Accessible: Yes"] },
  ];
  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <Head title="NEMT Services" sub="Phoenix, AZ" />
        <p className="mt-3 text-center text-sm text-ink">
          NEMT stands for Non-Emergency Medical Transportation. These rides are for AHCCCS members who need transport to and from medical appointments, treatments, or other covered healthcare services.
        </p>
        <div className="card mt-3 px-3 py-3 text-sm text-ink">
          {providers.map((provider) => (
            <div key={provider.id} className="mt-3 border-t border-line pt-3 first:mt-0 first:border-0 first:pt-0">
              {provider.lines.map((line, index) => (
                <p key={line} className={index === 0 ? "font-bold" : ""}>
                  {line}
                  {index === 0 ? <span className="mt-1 block font-semibold text-teal">{ratingLabel(provider.id)}</span> : null}
                </p>
              ))}
              <Link to="/tools/$page" params={{ page: "reviews" }} className="btn ghost slim mt-2" onClick={() => openReviews(provider.id)}>
                Read Reviews
              </Link>
            </div>
          ))}
        </div>
        <Link to="/tools/$page" params={{ page: "ride" }} className="btn mt-4 w-full">Request Ride from NEMT Network</Link>
        <Link to="/tools/$page" params={{ page: "ride-status" }} className="btn ghost mt-2 w-full">Check My Ride Status</Link>
      </div>
    </Screen>
  );
}

const SAMPLE_RIDE: RideRequest = {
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
  status: "pending",
};

export function RideForm() {
  const profile = useApp((s) => s.profile);
  const setRide = useApp((s) => s.setRide);
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    startRides();
  }, []);
  const [form, setForm] = useState<RideRequest>({
    ...SAMPLE_RIDE,
    name: profile.fullName,
    dob: profile.dob,
    ahcccsId: profile.insuranceId,
    status: "pending",
  });
  const set = (key: keyof RideRequest, value: string) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-4">
        <Head title="Request a Ride" />
        <button
          className="btn mt-3 w-full"
          type="button"
          onClick={() => setForm({ ...SAMPLE_RIDE, name: "", dob: "", ahcccsId: "", pickup: "", dropoff: "", reason: "", instructions: "", status: "pending" })}
        >
          Request for Someone Else
        </button>
        <button
          className="btn ghost mt-2 w-full"
          type="button"
          onClick={() => setForm((current) => ({ ...current, name: profile.fullName, dob: profile.dob, ahcccsId: profile.insuranceId }))}
        >
          Use my profile
        </button>
        <form
          className="card mt-3 flex flex-col gap-2 p-3 text-sm text-ink"
          onSubmit={async (event) => {
            event.preventDefault();
            if (sending) return;
            setSending(true);
            setError(null);
            setRide({ ...form, status: "pending" });
            const result = await submitRide({ ...form, status: "pending" });
            setSending(false);
            if (result.error) {
              setError(result.error);
              return;
            }
            void navigate({ to: "/tools/$page", params: { page: "ride-status" } });
          }}
        >
          <p className="rounded-xl bg-line px-3 py-2 text-xs font-semibold">Demo: fictional data only. Please don't enter real personal or health information.</p>
          <Field label="Full Name" value={form.name} onChange={(value) => set("name", value)} />
          <Field label="AHCCCS Insurance ID" value={form.ahcccsId} onChange={(value) => set("ahcccsId", value)} />
          <Field label="Pick Up Location" value={form.pickup} onChange={(value) => set("pickup", value)} />
          <Field label="Drop Off Location" value={form.dropoff} onChange={(value) => set("dropoff", value)} />
          <Field label="Date of Service" value={form.date} onChange={(value) => set("date", value)} />
          <label className="font-bold">
            Preferred Pickup Time
            <select className="field mt-1 font-normal" value={form.time} onChange={(event) => set("time", event.target.value)}>
              {["7:00 AM", "9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM"].map((time) => (
                <option key={time}>{time}</option>
              ))}
            </select>
          </label>
          <label className="font-bold">
            Reason for the Ride
            <textarea className="field mt-1 min-h-16 font-normal" value={form.reason} onChange={(event) => set("reason", event.target.value)} />
          </label>
          <Choice label="Is this for a Medical or Treatment Appointment?" value={form.medical} onChange={(value) => set("medical", value)} />
          <Choice label="Do you require a Wheelchair Accessible Vehicle?" value={form.wheelchair} onChange={(value) => set("wheelchair", value)} />
          <label className="font-bold">
            Any Special Instructions?
            <textarea className="field mt-1 min-h-16 font-normal" value={form.instructions} onChange={(event) => set("instructions", event.target.value)} />
          </label>
          <button className="btn mt-2" type="submit" disabled={sending}>{sending ? "SENDING…" : "SUBMIT RIDE REQUEST"}</button>
          {error ? <p className="text-center font-semibold text-[#c44747]">{error}</p> : null}
        </form>
      </div>
    </Screen>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="font-bold">
      {label}
      <input className="field mt-1 font-normal" value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function Choice({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <fieldset>
      <legend className="font-bold">{label}</legend>
      <div className="mt-1 flex gap-4">
        {["Yes", "No"].map((option) => (
          <label key={option} className="flex items-center gap-1 font-normal">
            <input type="radio" checked={value === option} onChange={() => onChange(option)} />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function RideReview() {
  const localRide = useApp((s) => s.ride);
  const setRide = useApp((s) => s.setRide);
  const rides = useRides((s) => s.rides);
  const selectedId = useRides((s) => s.selectedId);
  const navigate = useNavigate();
  const [companyIndex, setCompanyIndex] = useState(0);
  const [driver, setDriver] = useState<string>(DEMO_COMPANIES[0].driver);
  const [vehicle, setVehicle] = useState<string>(DEMO_COMPANIES[0].vehicle);
  const [reason, setReason] = useState("No wheelchair-accessible van is available at that time.");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    startRides();
  }, []);

  // A shared demo request (from a member on any device) if there is one; otherwise the original sample ride.
  const shared = rides.find((item) => item.id === selectedId) ?? rides.find((item) => item.status === "pending") ?? rides[0];
  const ride = shared ?? localRide;
  const company = DEMO_COMPANIES[companyIndex];

  const decide = async (action: () => Promise<string | null>) => {
    setBusy(true);
    setError(null);
    const problem = await action();
    setBusy(false);
    if (problem) setError(problem);
  };
  const accept = () => {
    if (!shared) return setRide({ ...localRide, status: "accepted" });
    selectRide(shared.id);
    void decide(() => acceptRide(shared.id, company, driver.trim() || company.driver, vehicle.trim() || company.vehicle, rideWindow(shared.time)));
  };
  const decline = () => {
    if (!shared) return setRide({ ...localRide, status: "declined" });
    selectRide(shared.id);
    void decide(() => declineRide(shared.id, company, reason.trim()));
  };

  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <Head title="New Ride Request" />
        <article className="card mt-3 px-3 py-3 text-sm text-ink">
          <p className="font-bold">RIDER INFORMATION</p>
          <p>Full Name: {ride.name}</p>
          <p>Date of Birth: {ride.dob}</p>
          <p>AHCCCS Insurance ID: {ride.ahcccsId}</p>
          <p className="mt-2 font-bold">TRIP DETAILS</p>
          <p>Pick Up Location: {ride.pickup}</p>
          <p>Drop Off Location: {ride.dropoff}</p>
          <p>Date of Service: {ride.date}</p>
          <p>Preferred Pickup Time: {ride.time}</p>
          <p>Reason for Ride: {ride.reason}</p>
          <p className="mt-2 font-bold">SERVICE REQUIREMENTS</p>
          <p>Appointment Type: {ride.medical === "Yes" ? "Medical/Treatment Appointment" : "Other"}</p>
          <p>Wheelchair Accessible Vehicle Required: {ride.wheelchair.toUpperCase()}</p>
          <p>Special Instructions: {ride.instructions}</p>
          <p className="mt-2 font-bold">REQUEST SUMMARY</p>
          <p>Est. Distance: 8.5 miles</p>
          <p>Est. Duration: 20 minutes</p>
          <p>Fare Amount: $35.00 (AHCCCS Reimbursable)</p>
        </article>
        {shared && shared.status === "pending" ? (
          <article className="card mt-3 flex flex-col gap-2 px-3 py-3 text-sm text-ink">
            <p className="font-bold">ASSIGN A DRIVER (DEMO)</p>
            <label className="font-bold">
              Transportation Company
              <select
                className="field mt-1 font-normal"
                value={companyIndex}
                onChange={(event) => {
                  const index = Number(event.target.value);
                  setCompanyIndex(index);
                  setDriver(DEMO_COMPANIES[index].driver);
                  setVehicle(DEMO_COMPANIES[index].vehicle);
                }}
              >
                {DEMO_COMPANIES.map((item, index) => (
                  <option key={item.name} value={index}>{item.name}</option>
                ))}
              </select>
            </label>
            <Field label="Driver" value={driver} onChange={setDriver} />
            <Field label="Vehicle" value={vehicle} onChange={setVehicle} />
            <Field label="Reason if declined" value={reason} onChange={setReason} />
          </article>
        ) : null}
        {shared && shared.status !== "pending" ? null : (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button className="btn slim" type="button" disabled={busy} onClick={accept}>ACCEPT REQUEST</button>
            <button className="btn alert slim" type="button" disabled={busy} onClick={decline}>DECLINE REQUEST</button>
          </div>
        )}
        {error ? <p className="mt-3 text-center text-sm font-semibold text-[#c44747]">{error}</p> : null}
        {ride.status === "declined" ? <p className="mt-3 text-center text-sm font-semibold text-ink">Ride declined. The member will be asked to request another time.</p> : null}
        {shared && shared.status === "declined" ? (
          <button className="btn slim mt-3 w-full" type="button" onClick={() => void navigate({ to: "/tools/$page", params: { page: "transportation" } })}>OK</button>
        ) : null}
        {ride.status === "accepted" ? (
          <div className="card mt-4 px-4 py-5 text-center text-ink">
            <p className="font-display text-2xl font-semibold text-teal">Ride Accepted!</p>
            <p className="mt-2 text-sm">Warrior Within will pick you up at your location at the time you listed. Please be ready to go.</p>
            {shared?.driver ? <p className="mt-2 text-sm font-semibold">Assigned: {shared.driver}, {shared.company}. The member has been notified in the app.</p> : null}
            <button
              className="btn slim mt-3"
              type="button"
              onClick={() => (shared ? void navigate({ to: "/tools/$page", params: { page: "transportation" } }) : setRide({ ...localRide, status: "pending" }))}
            >
              OK
            </button>
          </div>
        ) : null}
      </div>
    </Screen>
  );
}

export function TanfScreen() {
  return (
    <Programs
      title="TANF / Cash Assistance Benefits"
      intro="The Temporary Assistance for Needy Families (TANF) program provides short-term cash help for low-income families with children. Eligibility depends on income, household size, and work rules. Apply through Arizona DES."
      items={[
        { name: "des", lines: ["Program Name: Arizona DES - TANF Application", "Location: Statewide – Online", "Processing Time: 30 Days (7 days for expedited)", "Link: des.az.gov"] },
        { name: "phx", lines: ["Program Name: Phoenix TANF Outreach Center", "Location: Phoenix, AZ", "Distance: 3.1 miles away", "Focus: In-Person Application Help & Eligibility Screening"] },
        { name: "mesa", lines: ["Program Name: Maricopa County Cash Assistance Office", "Location: Mesa, AZ", "Distance: 11.2 miles away", "Focus: Document Submission & Case Management"] },
      ]}
    />
  );
}

export function PshScreen() {
  return (
    <Programs
      reviews
      title="Permanent Supportive Housing"
      intro="Permanent Supportive Housing provides long-term, affordable housing with voluntary services. It is meant for people who have been homeless, including people with disabilities, and there is no set end date."
      items={[
        { name: "a", review: "horizon-psh", lines: ["Program Name: Horizon Permanent Housing", "Location: Phoenix, AZ", "Distance: 2.4 miles away", "Focus: Long-term Housing, Case Management, Mental Health Support"] },
        { name: "b", review: "az-housing-alliance", lines: ["Program Name: Arizona Housing Alliance (PSH)", "Location: Scottsdale, AZ", "Distance: 8.1 miles away", "Focus: Family Housing, Job Training, Recovery Support"] },
        { name: "c", review: "valley-pathways", lines: ["Program Name: Valley Pathways Program", "Location: Tempe, AZ", "Distance: 15.3 miles away", "Focus: Chronic Homelessness, Disability Support, Senior Housing"] },
      ]}
    />
  );
}

export function ShelterScreen() {
  return (
    <Programs
      reviews
      title="Emergency Shelters"
      intro="Emergency shelters provide a temporary safe place, meals, and a connection to other help. They are open 24/7 and are often the first step out of homelessness or an unsafe situation."
      items={[
        { name: "a", review: "phoenix-rescue", lines: ["Program Name: Phoenix Rescue Mission", "Location: Phoenix, AZ", "Distance: 1.2 miles away", "Focus: 24/7 Intake, Men & Women, Meals Provided"] },
        { name: "b", review: "cass", lines: ["Program Name: Central Arizona Shelter Services (CASS)", "Location: Phoenix, AZ", "Distance: 3.5 miles away", "Focus: Family-Focused, Domestic Violence Support"] },
        { name: "c", review: "east-valley-mens", lines: ["Program Name: East Valley Men's Center", "Location: Mesa, AZ", "Distance: 12.1 miles away", "Focus: Men Only, Work & Recovery Programs"] },
      ]}
    />
  );
}

export function SoberLivingScreen() {
  return (
    <Programs
      reviews
      title="Sober Living Homes"
      intro="Sober living homes are shared, structured houses for people in recovery. Residents follow house rules, attend meetings, and pay weekly when they can. It is a step between treatment and living on your own."
      items={[
        { name: "a", review: "serenity-haven", lines: ["Program Name: Serenity Haven Sober Living", "Location: Phoenix, AZ", "Distance: 2.5 miles away", "Focus: 12-Step Based, Gender-Specific"] },
        { name: "b", review: "new-dawn-residence", lines: ["Program Name: New Dawn Recovery Residence", "Location: Mesa, AZ", "Distance: 8.1 miles away", "Focus: Faith-Based, Work-Ready Program"] },
        { name: "c", review: "promise-to-pay", lines: ["Program Name: Promise to Pay Sober Living", "Location: Glendale, AZ", "Distance: 5.4 miles away", "Focus: Sliding Scale Fees, Flexible Payment Plans"] },
      ]}
    />
  );
}

export function TransitionalScreen() {
  return (
    <Programs
      reviews
      title="Transitional Housing"
      intro="Transitional housing is a temporary, safer place to stabilize, usually for up to 24 months, with case management, life skills, and help finding work."
      items={[
        { name: "a", review: "phoenix-transition", lines: ["Program Name: Phoenix Transition Center", "Location: Phoenix, AZ", "Distance: 1.8 miles away", "Focus: Temporary Shelter, Life Skills, Employment Assistance"] },
        { name: "b", review: "az-bridge", lines: ["Program Name: Arizona Bridge to Independence", "Location: Scottsdale, AZ", "Distance: 7.5 miles away", "Focus: Family Stabilization, Budgeting, Job Placement"] },
        { name: "c", review: "tempe-hope", lines: ["Program Name: Tempe Hope House Program", "Location: Tempe, AZ", "Distance: 14.2 miles away", "Focus: Youth Transition, Education Support, Mental Health"] },
      ]}
    />
  );
}

export function TreatmentScreen() {
  const rows: { title: string; detail: string; page: string }[] = [
    { title: "Outpatient Clinic / MAT", detail: "Medication and counseling while you live at home.", page: "mat" },
    { title: "Intensive Outpatient Program (IOP)", detail: "More structure than weekly therapy. You still live at home.", page: "iop" },
    { title: "Residential / Inpatient Treatment", detail: "24-hour care in a treatment setting.", page: "recovery-housing" },
    { title: "Individual & Group Counseling", detail: "Meet with a counselor, or with a group.", page: "counseling" },
    { title: "AA / NA & 12-Step Meetings", detail: "Support groups of people in recovery.", page: "meetings" },
    { title: "Virtual Care", detail: "Online therapy and support.", page: "virtual" },
    { title: "Community-Based Recovery", detail: "Support that meets you in your own community.", page: "community-recovery" },
    { title: "My Admission Requests", detail: "See the status of admission and referral requests you've sent.", page: "admission-status" },
  ];
  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <Head title="Treatment Options" />
        <p className="mt-2 text-center text-sm text-ink">There are many paths to recovery. Find the level of care that fits your needs right now.</p>
        {rows.map((row) => (
          <Link key={row.title} to="/tools/$page" params={{ page: row.page }} className="card mt-3 block px-3 py-3 text-ink no-underline">
            <p className="font-bold">{row.title}</p>
            <p className="text-sm">{row.detail}</p>
          </Link>
        ))}
        <a className="btn mt-4 w-full" href="tel:211" onClick={(event) => { event.preventDefault(); openPhoneLink("tel:211"); }}>Find Treatment Near Me</a>
        <a className="mt-2 block text-center text-sm font-semibold text-ink" href="tel:211" onClick={(event) => { event.preventDefault(); openPhoneLink("tel:211"); }}>Call 2-1-1 for Help</a>
      </div>
    </Screen>
  );
}

export function MatScreen() {
  return (
    <Programs
      admit
      service="outpatient"
      reviews
      title="Outpatient / MAT"
      intro="Medication-Assisted Treatment combines FDA-approved medication with counseling. It is for people who want to keep working or going to school while they manage withdrawal and cravings."
      items={[
        { name: "a", review: "valley-vista", lines: ["Clinic Name: Valley Vista Recovery Center", "Location: Phoenix, AZ", "Distance: 3.2 miles away", "Specialties: Opioid Use Disorder, Alcohol Addiction"] },
        { name: "b", review: "desert-oasis", lines: ["Clinic Name: Desert Oasis Wellness Clinic", "Location: Scottsdale, AZ", "Distance: 6.4 miles away", "Specialties: Buprenorphine Treatment, Naltrexone Therapy"] },
        { name: "c", review: "sunlight-mat", lines: ["Clinic Name: Sunlight Recovery MAT Program", "Location: Mesa, AZ", "Distance: 9.1 miles away", "Specialties: Comprehensive Substance Use, Dual Diagnosis"] },
      ]}
    />
  );
}

export function IopScreen() {
  return (
    <Programs
      admit
      service="iop"
      reviews
      title="Intensive Outpatient Clinics"
      intro="Intensive Outpatient Programs offer several hours of treatment a week. You get more support than a weekly visit, and you do not stay overnight."
      items={[
        { name: "a", review: "phoenix-rising", lines: ["Clinic Name: Phoenix Rising Behavioral Health", "Location: Phoenix, AZ", "Distance: 2.5 miles away", "Specialties: Substance Abuse, Trauma Recovery"] },
        { name: "b", review: "horizon-wellness", lines: ["Clinic Name: Horizon Mental Wellness Center", "Location: Scottsdale, AZ", "Distance: 5.1 miles away", "Specialties: Depression, Anxiety Disorders"] },
        { name: "c", review: "new-dawn-iop", lines: ["Clinic Name: New Dawn Recovery Clinic", "Location: Mesa, AZ", "Distance: 8.3 miles away", "Specialties: Addiction, Dual Diagnosis"] },
      ]}
    />
  );
}

export function CounselingScreen() {
  return (
    <Programs
      admit
      service="counseling"
      title="Individual & Group Counseling"
      intro="Meet one-to-one with a counselor, or join a small group. You live at home and come in for scheduled sessions."
      items={[
        { name: "jordan", page: "jordan", lines: ["Counselor: Jordan M. Eaglefeather, LMFT", "Location: Mesa, AZ", "Distance: 4.0 miles away", "Specialties: Family and group counseling, trauma, youth"] },
        { name: "a", lines: ["Counselor: Sarah Nez, LCSW", "Location: Phoenix, AZ", "Distance: 2.1 miles away", "Specialties: Individual therapy, substance use, trauma"] },
        { name: "b", lines: ["Counselor: Michael Begay, LPC", "Location: Mesa, AZ", "Distance: 6.8 miles away", "Specialties: Group counseling, relapse prevention"] },
        { name: "c", lines: ["Counselor: Elena Rivera, LCSW", "Location: Scottsdale, AZ", "Distance: 8.4 miles away", "Specialties: Anxiety, family sessions, dual diagnosis"] },
      ]}
    />
  );
}

export function JordanScreen() {
  const admission = useApp((s) => s.admission);
  const setAdmission = useApp((s) => s.setAdmission);
  const [playing, setPlaying] = useState(false);
  return (
    <Screen nav>
      <div className="px-4 pt-2 pb-6 text-ink">
        <div className="text-center">
          <Mark className="mx-auto h-16 w-16" />
          <p className="font-display text-3xl font-semibold">Warrior Within</p>
          <h1 className="mt-2 font-display text-3xl leading-tight font-semibold">Jordan M. Eaglefeather, LMFT</h1>
          <p className="font-display text-xl">Family & Group Counseling</p>
        </div>
        <article className="card mt-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <img src="./media/jordan.png" alt="" className="h-16 w-16 rounded-full object-cover" />
            <div>
              <p className="font-bold leading-tight">
                Jordan M. Eaglefeather, <span className="ml-1 inline-block rounded-full bg-teal px-2 py-0.5 text-xs font-semibold text-white">LMFT</span>
              </p>
              <p className="text-sm text-muted">Family & Group Counseling</p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed">
            Jordan is a Licensed Marriage and Family Therapist specializing in culturally sensitive, strength-based therapy for families and youth. She blends evidence-based practices with deep respect for traditional healing and community values to help clients heal from trauma, strengthen family bonds, build resilience, and develop healthy coping skills. Whether in individual sessions or supportive groups, Jordan creates a safe, empowering space where people feel seen and equipped to thrive.
          </p>
        </article>
        <article className="card mt-3 px-4 py-4">
          <h2 className="font-display text-2xl font-semibold">Video Introduction</h2>
          {playing ? (
            <video className="mt-3 w-full rounded-2xl bg-black" src="./media/jordan-intro.mp4" poster="./media/jordan-poster.jpg" controls autoPlay playsInline />
          ) : (
            <button type="button" className="relative mt-3 block w-full overflow-hidden rounded-2xl" onClick={() => setPlaying(true)}>
              <img src="./media/jordan-poster.jpg" alt="" className="h-40 w-full object-cover" />
              <span className="absolute inset-0 bg-black/25" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-teal text-white">
                  <Play size={26} fill="currentColor" />
                </span>
              </span>
              <span className="absolute bottom-3 left-3 text-sm font-semibold text-white">Watch Jordan's Story</span>
            </button>
          )}
        </article>
        <Link
          to="/tools/$page"
          params={{ page: "admission" }}
          className="btn mt-4 w-full rounded-full"
          onClick={() => setAdmission({ ...admission, house: "Jordan M. Eaglefeather, LMFT", serviceType: "counseling", facilityId: "jordan", status: "idle" })}
        >
          Book a Session with Jordan
        </Link>
        <button className="mt-3 w-full text-center text-sm font-semibold" type="button" onClick={() => openPhoneLink("tel:211")}>
          Call 2-1-1 for Help
        </button>
      </div>
    </Screen>
  );
}

export function MeetingsScreen() {
  return (
    <Programs
      plain
      title="AA / NA Meetings"
      intro="These are sample meetings near Mesa and Phoenix. Times and rooms change, so call the location before you go. Closed meetings are for people who want to stop drinking or using. Open meetings welcome anyone."
      items={[
        { name: "a", lines: ["Meeting: Sunrise Group (AA)", "Address: 2140 E Broadway Rd, Phoenix, AZ", "When: Tuesday and Thursday, 7:00 PM", "Type: Open discussion"] },
        { name: "b", lines: ["Meeting: Noon Relief (AA)", "Address: 1550 N Stapley Dr, Mesa, AZ", "When: Every day, 12:00 PM", "Type: Open meeting, wheelchair accessible"] },
        { name: "c", lines: ["Meeting: Desert Hope (NA)", "Address: 860 E Brown Rd, Mesa, AZ", "When: Monday, Wednesday, Friday, 6:30 PM", "Type: Closed step study"] },
        { name: "d", lines: ["Meeting: Saturday Women (AA)", "Address: 3300 N Central Ave, Phoenix, AZ", "When: Saturday, 10:00 AM", "Type: Women only"] },
        { name: "e", lines: ["Meeting: Primary Purpose (AA)", "Address: 1450 S Dobson Rd, Mesa, AZ", "When: Sunday, 5:00 PM", "Type: Open speaker meeting"] },
      ]}
    />
  );
}

export function CommunityRecoveryScreen() {
  return (
    <Programs
      plain
      title="Community Recovery"
      intro="These programs sit in the community, not inside a hospital. Names and addresses here are samples. The services are the kinds of help these programs actually provide."
      items={[
        { name: "a", lines: ["Valley Recovery Community Center", "Address: 420 W Main St, Mesa, AZ", "Peer-run center. Recovery coaching, all-recovery meetings, help applying for benefits, and a safe place to spend the day."] },
        { name: "b", lines: ["East Valley Peer Support", "Address: 900 N Country Club Dr, Mesa, AZ", "Certified peer specialists help you write a recovery plan, go with you to appointments, and check in between visits."] },
        { name: "c", lines: ["Open Table Recovery Cafe", "Address: 75 E 1st Ave, Mesa, AZ", "Free meals and an alcohol-free gathering place. Coping-skills groups, job-search help, and sober social time."] },
        { name: "d", lines: ["Family Recovery Circle", "Address: 2100 W Southern Ave, Mesa, AZ", "Education for family members. How to set limits, how to talk about treatment, and how to take care of themselves."] },
        { name: "e", lines: ["Night Outreach Team", "Address: 500 S Mesa Dr, Mesa, AZ", "Street outreach with naloxone, hygiene supplies, and a direct handoff to detox, medication treatment, or shelter when someone asks."] },
      ]}
    />
  );
}

export function VirtualScreen() {
  const [panel, setPanel] = useState("");
  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <Head title="Virtual Care" />
        <p className="mt-2 text-center text-sm text-ink">Connect with your therapist from anywhere. Sessions available 24/7.</p>
        <article className="card mt-4 px-4 py-4 text-ink">
          <p className="font-bold">Next Session</p>
          <p>Today at 3:00 PM</p>
          <p>Dr. Elena Rivera, LCSW</p>
        </article>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button className="btn" type="button" onClick={() => setPanel("The video room opens in the full app. Dr. Rivera is scheduled for 3:00 PM today.")}>Join Session Now</button>
          <button className="btn ghost" type="button" onClick={() => setPanel("Upcoming: today 3:00 PM with Dr. Elena Rivera, LCSW.")}>My Upcoming Sessions</button>
          <button className="btn ghost" type="button" onClick={() => setPanel("Request received. A coordinator will offer the next open time.")}>Schedule New Session</button>
          <button className="btn ghost" type="button" onClick={() => setPanel("Last visit: weekly session with Sarah Nez, LCSW. Notes stay with your care team.")}>Therapy History</button>
        </div>
        {panel ? <p className="card mt-3 px-3 py-3 text-sm text-ink">{panel}</p> : null}
        <p className="mt-4 text-center text-xs text-muted">Confidential · HIPAA Compliant · Licensed Professionals</p>
      </div>
    </Screen>
  );
}

const HOMES = [
  { name: "Desert Bloom Recovery Home", review: "desert-bloom", meta: "Capacity: 10 beds | Availability: 3 beds | Distance: 4.2 miles", points: ["Daily group therapy", "Medication management", "3 meals daily", "Outdoor courtyard"] },
  { name: "Sunrise Haven BHRF", review: "sunrise-haven", meta: "Capacity: 8 beds | Availability: 2 beds | Distance: 7.8 miles", points: ["Structured daily schedule", "Life skills classes", "Transportation support"] },
  { name: "Valley Resilience House", review: "valley-resilience", meta: "Capacity: 5 beds | Availability: 1 bed | Distance: 2.9 miles", points: ["Intensive therapy", "Full meal support", "Small intimate setting"] },
  { name: "Phoenix Pathways Recovery", review: "phoenix-pathways", meta: "Capacity: 10 beds | Availability: 4 beds | Distance: 11 miles", points: ["Vocational training", "Fitness therapy", "Aftercare planning"] },
];

export function RecoveryHousingScreen() {
  const admission = useApp((s) => s.admission);
  const setAdmission = useApp((s) => s.setAdmission);
  const openReviews = useApp((s) => s.openReviews);
  const [open, setOpen] = useState("");
  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-4">
        <Head title="Recovery Housing" />
        <p className="card mt-3 px-3 py-3 text-sm text-ink">
          Behavioral Health Residential Facilities (BHRFs) provide 24/7 supervised group homes. Daily group therapy, employment readiness, meals, and hygiene support are part of the house. A typical stay is 90 days and can be extended or shortened based on progress.
        </p>
        <h2 className="mt-4 text-center font-display text-2xl text-ink">Available Homes Near Phoenix, AZ</h2>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {HOMES.map((home, index) => (
            <article key={home.name} className="card px-2 py-2 text-xs text-ink">
              <p className="font-bold text-teal">{index + 1}</p>
              <p className="font-bold">{home.name}</p>
              <p className="font-semibold text-teal">{ratingLabel(home.review)}</p>
              <p>{home.meta}</p>
              {open === home.name ? <ul className="mt-1 list-disc pl-3">{home.points.map((point) => <li key={point}>{point}</li>)}</ul> : null}
              <button className="btn ghost slim mt-2 w-full" type="button" onClick={() => setOpen(open === home.name ? "" : home.name)}>View Details</button>
              <div className="mt-1 flex flex-col gap-1">
                <Link
                  to="/tools/$page"
                  params={{ page: "admission" }}
                  className="btn slim w-full"
                  onClick={() => setAdmission({ ...admission, house: home.name, serviceType: "bhrf", facilityId: facilityIdFromText(home.name), status: "idle" })}
                >
                  Apply Now
                </Link>
                <Link to="/tools/$page" params={{ page: "reviews" }} className="btn ghost slim w-full" onClick={() => openReviews(home.review)}>
                  Read Reviews
                </Link>
              </div>
            </article>
          ))}
        </div>
        <Link
          to="/tools/$page"
          params={{ page: "admission" }}
          className="btn ghost mt-3 w-full"
          onClick={() => setAdmission({ ...admission, house: "Help me find a provider", serviceType: "bhrf", facilityId: null, status: "idle" })}
        >
          Find Housing Near Me
        </Link>
        <Link to="/tools/$page" params={{ page: "admission-status" }} className="btn ghost mt-2 w-full">
          My Admission Requests
        </Link>
        <Link to="/crisis-lines" className="btn mt-2 w-full">Get Help Now</Link>
      </div>
    </Screen>
  );
}

export function ReviewsScreen() {
  const id = useApp((s) => s.reviewId);
  const place = REVIEWS[id];
  if (!place) {
    return (
      <Screen nav>
        <p className="px-5 pt-8 text-ink">Choose a provider, then open Read Reviews.</p>
      </Screen>
    );
  }
  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-4">
        <Head title={place.title} sub={`${place.rating.toFixed(1)} out of 5  ${stars(place.rating)}`} />
        {place.reviews.map((review) => (
          <article key={review.name + review.ago} className="card mt-3 px-3 py-3 text-sm text-ink">
            <p className="font-bold">{review.name}</p>
            <p className="text-teal">{stars(review.stars)} {review.stars}.0</p>
            <p className="mt-1">{review.text}</p>
            <p className="mt-1 text-xs text-muted">{review.ago}</p>
          </article>
        ))}
      </div>
    </Screen>
  );
}

/** Plain, non-medical sample wording (no diagnoses or health details). */
const SAMPLE_REQUEST: Record<ServiceType, string> = {
  bhrf: "I'm looking for a structured residential program near Phoenix with daily group support and help planning my next steps.",
  residential: "I'm looking for a residential program with 24-hour support near Phoenix, and help planning what comes after.",
  iop: "I'm looking for an intensive outpatient program I can attend while living at home, ideally with evening groups.",
  outpatient: "I'm looking for an outpatient clinic close to home with regular appointments and counseling.",
  counseling: "I'd like to start regular counseling sessions, in person or online, at a time that fits my work schedule.",
};

export function AdmissionForm() {
  const profile = useApp((s) => s.profile);
  const admission = useApp((s) => s.admission);
  const setAdmission = useApp((s) => s.setAdmission);
  const navigate = useNavigate();
  const startService: ServiceType = admission.serviceType ?? "bhrf";
  const startFacility = admission.facilityId !== undefined ? admission.facilityId : facilityIdFromText(admission.house);
  const [clientKey] = useState(newClientKey);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [draftSaved, setDraftSaved] = useState(false);
  const [form, setForm] = useState({
    name: profile.fullName,
    dob: profile.dob,
    serviceType: startService,
    facilityId: startFacility,
    preferredStart: admission.preferredStart ?? "As soon as possible",
    reason:
      admission.status === "draft" && admission.serviceType
        ? admission.reason
        : admission.suggested && admission.suggested.facilityId === startFacility
          ? admission.suggested.reason
          : SAMPLE_REQUEST[startService],
  });
  useEffect(() => {
    startAdmissions();
  }, []);
  const options = facilitiesFor(form.serviceType);
  const chosen = form.facilityId && options.some((f) => f.id === form.facilityId) ? form.facilityId : "";
  const set = (key: keyof typeof form, value: string | null) => setForm((current) => ({ ...current, [key]: value }));

  function saveDraft() {
    setAdmission({ ...admission, name: form.name, dob: form.dob, reason: form.reason, serviceType: form.serviceType, facilityId: chosen || null, preferredStart: form.preferredStart, house: facilityName(chosen) ?? "Help me find a provider", status: "draft" });
    setDraftSaved(true);
  }

  async function submit() {
    if (busy) return;
    setBusy(true);
    setProblem(null);
    const result = await submitAdmission({ clientKey, serviceType: form.serviceType, facilityId: chosen || null, name: form.name, dob: form.dob, preferredStart: form.preferredStart, reason: form.reason });
    setBusy(false);
    if (result.error) return setProblem(result.error);
    setAdmission({ ...admission, status: "idle" });
    void navigate({ to: "/tools/$page", params: { page: "admission-status" } });
  }

  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-4">
        <Head title="New Admission Request Form" />
        <button className="btn mt-3 w-full" type="button" onClick={() => setForm((current) => ({ ...current, name: "", dob: "" }))}>
          Request for Someone Else
        </button>
        <p className="mt-2 text-center text-sm text-ink">Selected Provider: {facilityName(chosen) ?? "Help me find a provider"}</p>
        <form className="card mt-3 flex flex-col gap-2 p-3 text-sm text-ink" onSubmit={(event) => { event.preventDefault(); void submit(); }}>
          <p className="rounded-xl bg-line px-3 py-2 text-xs font-semibold">Demo: fictional information only. Do not include diagnoses, medical records, insurance details or other health information.</p>
          <Field label="Full Name" value={form.name} onChange={(value) => set("name", value)} />
          <Field label="Date of Birth" value={form.dob} onChange={(value) => set("dob", value)} />
          <label className="font-bold">
            Service Type
            <select
              className="field mt-1 font-normal"
              value={form.serviceType}
              onChange={(event) => {
                const service = event.target.value as ServiceType;
                setForm((current) => ({
                  ...current,
                  serviceType: service,
                  facilityId: facilitiesFor(service).some((f) => f.id === current.facilityId) ? current.facilityId : null,
                  reason: current.reason === SAMPLE_REQUEST[current.serviceType] ? SAMPLE_REQUEST[service] : current.reason,
                }));
              }}
            >
              {SERVICES.map((service) => (
                <option key={service.id} value={service.id}>{service.label}</option>
              ))}
            </select>
          </label>
          <label className="font-bold">
            Provider
            <select className="field mt-1 font-normal" value={chosen} onChange={(event) => set("facilityId", event.target.value || null)}>
              <option value="">Help me find a provider (send to all who offer this service)</option>
              {options.map((facility) => (
                <option key={facility.id} value={facility.id}>{facility.name}</option>
              ))}
            </select>
          </label>
          <Field label="Preferred Start" value={form.preferredStart} onChange={(value) => set("preferredStart", value)} />
          <label className="font-bold">
            What Are You Looking For?
            <textarea className="field mt-1 min-h-28 font-normal" value={form.reason} maxLength={600} onChange={(event) => set("reason", event.target.value)} />
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button className="btn ghost slim" type="button" onClick={saveDraft}>Save as Draft</button>
            <button className="btn slim" type="submit" disabled={busy}>{busy ? "Sending…" : "Submit Request"}</button>
          </div>
          {draftSaved ? <p className="text-center font-semibold">Draft saved on this device.</p> : null}
          {problem ? (
            <p className="text-center font-semibold text-[#c44747]">
              {problem}{" "}
              <Link to="/tools/$page" params={{ page: "admission-status" }} className="underline">My Admission Requests</Link>
            </p>
          ) : null}
        </form>
        <Link to="/tools/$page" params={{ page: "admission-status" }} className="btn ghost mt-3 w-full">My Admission Requests</Link>
      </div>
    </Screen>
  );
}

export function RateScreen() {
  const [facility, setFacility] = useState("Phoenix Recovery Residence");
  const [overall, setOverall] = useState(4);
  const [rows, setRows] = useState({ quality: 5, staff: 5, clean: 4, food: 3, safety: 4 });
  const [comments, setComments] = useState("");
  const [done, setDone] = useState(false);
  const navigate = useNavigate();
  return (
    <Screen>
      <div className="px-4 pt-8">
        <Head title="Rate Your Treatment Experience" />
        <form
          className="card mt-4 flex flex-col gap-3 p-4 text-sm text-ink"
          onSubmit={(event) => {
            event.preventDefault();
            setDone(true);
          }}
        >
          <label className="font-bold">
            Facility Name
            <select className="field mt-1 font-normal" value={facility} onChange={(event) => setFacility(event.target.value)}>
              <option>Phoenix Recovery Residence</option>
              <option>Desert Bloom Recovery Home</option>
              <option>Sunrise Haven BHRF</option>
            </select>
          </label>
          <div>
            <p className="font-bold">Overall Star Rating</p>
            <Stars value={overall} onChange={setOverall} />
          </div>
          {(
            [
              ["quality", "Overall Quality"],
              ["staff", "Staff Support"],
              ["clean", "Cleanliness"],
              ["food", "Food & Meals"],
              ["safety", "Safety & Structure"],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="flex items-center justify-between gap-2">
              <span>{label}</span>
              <Stars value={rows[key]} onChange={(value) => setRows((current) => ({ ...current, [key]: value }))} />
            </div>
          ))}
          <label className="font-bold">
            Additional Comments / Suggestions
            <textarea className="field mt-1 min-h-20 font-normal" value={comments} onChange={(event) => setComments(event.target.value)} placeholder="Enter your comments here..." />
          </label>
          {done ? <p className="font-semibold">Thank you. Your feedback about {facility} was saved on this device.</p> : null}
          <div className="grid grid-cols-2 gap-2">
            <button className="btn slim" type="submit">Submit Feedback</button>
            <button className="btn ghost slim" type="button" onClick={() => void navigate({ to: "/services/$slug", params: { slug: "mood" } })}>Cancel</button>
          </div>
        </form>
      </div>
    </Screen>
  );
}

function Stars({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <div className="flex gap-1 text-lg text-teal">
      {[1, 2, 3, 4, 5].map((star) => (
        <button key={star} type="button" className={star <= value ? "" : "opacity-30"} onClick={() => onChange(star)} aria-label={`${star} stars`}>
          ★
        </button>
      ))}
    </div>
  );
}

export function LegalScreen() {
  // The third value is that option's page in lib/legal-resources.ts.
  const items = [
    ["Free Legal Consultations", "A short meeting to understand your case before you make a decision.", "consultations"],
    ["Low-Income Legal Aid", "Help that does not require you to pay a private attorney.", "legal-aid"],
    ["Court Advocacy Support", "Someone who can stand with you and explain the next court date.", "court-advocacy"],
    ["Record Expungement Help", "Ask whether an old record can be set aside.", "expungement"],
    ["Civil Legal Services", "Housing, benefits, and other non-criminal problems.", "civil"],
    ["Know Your Rights Resources", "What you can ask for, and what you do not have to agree to.", "know-your-rights"],
  ];
  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <Head title="Free Legal Assistance & Advocacy (Low Income)" />
        <p className="mt-3 text-center text-sm leading-relaxed text-ink">
          The Public Defender’s Office is often overwhelmed with cases and may push people to plead guilty to save time. But YOU are worth fighting for. YOUR freedom is important. Do not accept bad deals. Be sure to consult a free legal advisor.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {items.map(([title, body, page]) => (
            <Link key={title} to="/legal/$slug" params={{ slug: page }} className="card block px-2 py-3 text-left text-sm font-semibold text-ink" aria-label={`${title}. ${body}`}>
              {title}
            </Link>
          ))}
        </div>
      </div>
    </Screen>
  );
}

const PROVIDER_LINKS = [
  { page: "provider-dash", title: "Provider Dashboard", detail: "Cases, messages, and who needs you today." },
  { page: "outreach", title: "Outreach Details", detail: "Mood trends, a quick message, and an intervention." },
  { page: "case", title: "Case Management", detail: "Appointments, therapy, peer support, and risk." },
  { page: "soap", title: "SOAP Note & Billing", detail: "The note and the billing line for a visit." },
  { page: "peer-dash", title: "Peer Support", detail: "Assigned people, messages, and shift status." },
  { page: "transportation", title: "Transportation", detail: "Ride alerts for your drivers." },
  { page: "ride-review", title: "Ride Requests", detail: "Accept or decline a ride request." },
  { page: "admission-review", title: "Admission Requests", detail: "Review admission and referral requests routed to you." },
];

export function ProviderScreen() {
  const auth = useAuth();
  const account = useApp((s) => s.providerAccount);
  const practice = useApp((s) => s.practice);
  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-4">
        <Head title="Provider Console" sub={`${account.name}, ${account.credentials}`} />
        <p className="mt-2 text-center text-sm text-ink">{practice.name}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link to="/tools/$page" params={{ page: "provider-account" }} className="btn">Account</Link>
          <Link to="/tools/$page" params={{ page: "provider-practice" }} className="btn ghost">Practice</Link>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          {accountsEnabled && hasRole(auth, "admin") ? (
            <Link to="/admin" className="card block px-4 py-3 text-ink no-underline">
              <p className="font-bold">Administrator Tools</p>
              <p className="text-sm">Invitations, accounts, roles, password resets and data export.</p>
            </Link>
          ) : null}
          {PROVIDER_LINKS.map((item) => (
            <Link key={item.page} to="/tools/$page" params={{ page: item.page }} className="card block px-4 py-3 text-ink no-underline">
              <p className="font-bold">{item.title}</p>
              <p className="text-sm">{item.detail}</p>
            </Link>
          ))}
        </div>
      </div>
    </Screen>
  );
}

export function ProviderAccountScreen() {
  const saved = useApp((s) => s.providerAccount);
  const setProviderAccount = useApp((s) => s.setProviderAccount);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(saved);
  const fields: { key: keyof typeof saved; label: string }[] = [
    { key: "name", label: "Name" },
    { key: "credentials", label: "Credentials" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "license", label: "License number" },
  ];
  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-4">
        <Head title="Account" sub="This is you. Edit it any time." />
        <form
          className="card mt-4 flex flex-col gap-3 px-4 py-4 text-sm text-ink"
          onSubmit={(event) => {
            event.preventDefault();
            setProviderAccount(draft);
            setEditing(false);
          }}
        >
          {fields.map((field) => (
            <label key={field.key} className="font-bold">
              {field.label}
              {editing ? (
                <input className="field mt-1 font-normal" value={draft[field.key]} onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })} />
              ) : (
                <p className="font-normal">{saved[field.key]}</p>
              )}
            </label>
          ))}
          {editing ? (
            <button className="btn mt-2" type="submit">Save Account</button>
          ) : (
            <button className="btn mt-2" type="button" onClick={() => { setDraft(saved); setEditing(true); }}>Edit Account</button>
          )}
        </form>
      </div>
    </Screen>
  );
}

export function ProviderPracticeScreen() {
  const saved = useApp((s) => s.practice);
  const setPractice = useApp((s) => s.setPractice);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(saved);
  const fields: { key: keyof typeof saved; label: string; long?: boolean }[] = [
    { key: "name", label: "Practice name" },
    { key: "address", label: "Address" },
    { key: "phone", label: "Phone" },
    { key: "npi", label: "NPI" },
    { key: "hours", label: "Hours" },
    { key: "services", label: "Services", long: true },
  ];
  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-4">
        <Head title="Practice" sub="What members see about where you work." />
        <form
          className="card mt-4 flex flex-col gap-3 px-4 py-4 text-sm text-ink"
          onSubmit={(event) => {
            event.preventDefault();
            setPractice(draft);
            setEditing(false);
          }}
        >
          {fields.map((field) => (
            <label key={field.key} className="font-bold">
              {field.label}
              {editing ? (
                field.long ? (
                  <textarea className="field mt-1 min-h-24 font-normal" value={draft[field.key]} onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })} />
                ) : (
                  <input className="field mt-1 font-normal" value={draft[field.key]} onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })} />
                )
              ) : (
                <p className="font-normal">{saved[field.key]}</p>
              )}
            </label>
          ))}
          {editing ? (
            <button className="btn mt-2" type="submit">Save Practice</button>
          ) : (
            <button className="btn mt-2" type="button" onClick={() => { setDraft(saved); setEditing(true); }}>Edit Practice</button>
          )}
        </form>
      </div>
    </Screen>
  );
}

export function ProviderDash() {
  const watchClient = useApp((s) => s.watchClient);
  const [user, setUser] = useState("Jane Smith");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState("");
  const cases = [
    ["John Doe", "Day 18 Clean", "good"],
    ["Jane Smith", "Day 5 Clean", "alert"],
    ["Alex Johnson", "Day 30 Clean", "good"],
  ] as const;
  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <Head title="Provider Dashboard" sub="Manage Cases & Support Users" />
        <article className="card mt-3 px-3 py-3 text-sm text-ink">
          <p className="font-bold">Case Management</p>
          {cases.map(([name, streak, tone]) => (
            <div key={name} className="mt-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: tone === "alert" ? "#c44747" : "#1c6a6e" }} />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{name} – {streak}</p>
                <div className="mt-1 h-1.5 rounded-full bg-line"><div className="h-1.5 rounded-full bg-teal" style={{ width: name === "Jane Smith" ? "30%" : "70%" }} /></div>
              </div>
              <Link to="/tools/$page" params={{ page: "case" }} className="btn slim" onClick={() => watchClient(name)}>View Case</Link>
            </div>
          ))}
        </article>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link to="/tools/$page" params={{ page: "outreach" }} className="btn">Outreach</Link>
          <Link to="/tools/$page" params={{ page: "peer-dash" }} className="btn">Peer Support</Link>
        </div>
        <Link to="/tools/$page" params={{ page: "transportation" }} className="btn mt-2 w-full">Transportation</Link>
        <article className="card mt-3 px-3 py-3 text-sm text-ink">
          <p className="font-bold">Contact Users</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <input className="field" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Custom Message" aria-label="Custom message" />
            <select className="field" value={user} onChange={(event) => setUser(event.target.value)} aria-label="Select user">
              <option>Jane Smith</option>
              <option>John Doe</option>
              <option>Alex Johnson</option>
            </select>
            <button className="btn slim" type="button" onClick={() => message.trim() && setSent(`Sent to ${user}.`)}>Send Message</button>
            <select className="field" aria-label="Canned messages" onChange={(event) => setMessage(event.target.value)}>
              <option value="">Canned Messages</option>
              <option>Checking in. How are you today?</option>
              <option>Your appointment is still on the calendar.</option>
              <option>Proud of the step you took today.</option>
            </select>
          </div>
          {sent ? <p className="mt-2 font-semibold">{sent}</p> : null}
        </article>
        <p className="mt-4 text-center text-sm text-ink">Empowering providers to support recovery journeys.</p>
      </div>
    </Screen>
  );
}

const TREND = [
  { day: "1", mood: 4 },
  { day: "2", mood: 5 },
  { day: "3", mood: 5 },
  { day: "4", mood: 7 },
  { day: "5", mood: 6 },
  { day: "6", mood: 8 },
  { day: "7", mood: 8 },
];

export function OutreachScreen() {
  const [note, setNote] = useState("");
  const [kind, setKind] = useState("Therapist Referral");
  const [text, setText] = useState("Hey Jane, you’re doing great! Keep up the positive momentum.");
  const [sent, setSent] = useState("");
  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <Head title="Outreach Details" sub="User ID: H0023 – Jane Smith" />
        <article className="card mt-3 px-3 py-3 text-sm text-ink">
          <p className="font-bold">User Mood Trends</p>
          <div className="h-28">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TREND}>
                <Area dataKey="mood" stroke="#1c6a6e" fill="#b7ddd8" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p className="card px-2 py-2">Current Mood: 8/10 – Positive and Stable</p>
          <p className="mt-3 font-bold">Quick Message</p>
          <textarea className="field mt-1 min-h-16" value={text} onChange={(event) => setText(event.target.value)} />
          <button className="btn slim mt-2 w-full" type="button" onClick={() => setSent("Message sent to Jane.")}>Send Message</button>
          {sent ? <p className="mt-2">{sent}</p> : null}
          <p className="mt-3 font-bold">Create Intervention</p>
          <div className="mt-1 grid grid-cols-2 gap-2">
            <input className="field" value={kind} onChange={(event) => setKind(event.target.value)} aria-label="Intervention type" />
            <select className="field" value={kind} onChange={(event) => setKind(event.target.value)} aria-label="Intervention list">
              <option>Therapist Referral</option>
              <option>Peer Support</option>
              <option>Housing Follow-up</option>
            </select>
          </div>
          <textarea className="field mt-2 min-h-16" value={note} onChange={(event) => setNote(event.target.value)} placeholder="Notes for Intervention" />
          <button className="btn mt-2 w-full" type="button" onClick={() => setSent(`${kind} submitted.`)}>Submit Intervention</button>
        </article>
      </div>
    </Screen>
  );
}

export function CaseScreen() {
  const name = useApp((s) => s.clientIdWatch);
  const [risks, setRisks] = useState({ housing: false, support: true, meds: false });
  const [instructions, setInstructions] = useState("");
  const [when, setWhen] = useState("Counseling");
  const [sent, setSent] = useState("");
  const jane = name === "Jane Smith";
  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-4">
        <Head title="Case Management" sub={`User ID: ${jane ? "H0023" : "H0045"} – ${name}`} />
        <article className="card mt-3 px-3 py-3 text-sm text-ink">
          <p className="font-bold">Medical Appointment History</p>
          <p>{jane ? "Last Appointment: Oct 24, 2023 – General Physician. Diagnosis: Stable, no acute issues. Follow-up in 3 months." : `${name} is current on the last primary-care visit. No acute issues in this demo chart.`}</p>
          <p className="btn slim mt-2 inline-flex">Status: Attended</p>
        </article>
        <article className="card mt-3 px-3 py-3 text-sm text-ink">
          <p className="font-bold">Therapy History</p>
          <p>Current Provider: Dr. Sarah Jenkins (Licensed Clinical Psychologist)</p>
          <p>Last Session: Nov 2, 2023 – Weekly sessions ongoing. Focus: CBT and anxiety management.</p>
        </article>
        <article className="card mt-3 px-3 py-3 text-sm text-ink">
          <p className="font-bold">Peer Support History</p>
          <p>Assigned Buddy: Alex (Peer Mentor)</p>
          <p>Last Interaction: Nov 1, 2023 – Daily check-ins positive.</p>
        </article>
        <article className="card mt-3 px-3 py-3 text-sm text-ink">
          <p className="font-bold">Risk & Protective Factors</p>
          <label className="mt-1 flex gap-2"><input type="checkbox" checked={risks.housing} onChange={() => setRisks((s) => ({ ...s, housing: !s.housing }))} /> Housing Insecurity</label>
          <label className="flex gap-2"><input type="checkbox" checked={risks.support} onChange={() => setRisks((s) => ({ ...s, support: !s.support }))} /> Strong Social Support</label>
          <label className="flex gap-2"><input type="checkbox" checked={risks.meds} onChange={() => setRisks((s) => ({ ...s, meds: !s.meds }))} /> Medication Adherence</label>
          <input className="field mt-2" value={instructions} onChange={(event) => setInstructions(event.target.value)} placeholder="Type instructions or appointment details here..." />
          <select className="field mt-2" value={when} onChange={(event) => setWhen(event.target.value)}>
            <option>Counseling</option>
            <option>Peer support call</option>
            <option>Housing appointment</option>
          </select>
          <button className="btn mt-2 w-full" type="button" onClick={() => setSent(`${when} scheduled${instructions ? `: ${instructions}` : ""}.`)}>Send Message & Schedule Call</button>
          {sent ? <p className="mt-2 font-semibold">{sent}</p> : null}
          <Link to="/tools/$page" params={{ page: "soap" }} className="btn ghost mt-2 w-full">Open SOAP Note</Link>
        </article>
      </div>
    </Screen>
  );
}

export function SoapScreen() {
  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <Head title="SOAP Note & Billing" sub="User ID: H0023 – Jane Smith" />
        <article className="card mt-3 px-3 py-3 text-sm text-ink">
          <p className="font-bold">Subjective & Objective</p>
          <p className="mt-1">S: Patient reports ongoing anxiety but notes improved coping mechanisms since last session. Rates mood 6/10.</p>
          <p className="mt-2">O: Patient is alert and oriented x3. Maintained good eye contact.</p>
          <p>Vital signs stable.</p>
        </article>
        <article className="card mt-3 px-3 py-3 text-sm text-ink">
          <p className="font-bold">Assessment & Plan</p>
          <p>A: Moderate anxiety disorder, improving. (ICD-10: F41.1)</p>
          <p>P: Continue weekly CBT. Follow-up in 3 months with primary care.</p>
          <p className="mt-3 font-bold">Billing Information</p>
          <p>Date of Service: Nov 15, 2023</p>
          <p>Procedure Code: T2016 – Case Management</p>
          <p>Duration: 45 minutes</p>
          <p className="btn slim mt-2 inline-flex">Status: Billable – Pending Review</p>
        </article>
      </div>
    </Screen>
  );
}

export function PeerDash() {
  const [on, setOn] = useState(true);
  const [note, setNote] = useState("");
  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <Head title="Peer Support Dashboard" />
        <div className="card mt-3 flex items-center justify-between px-3 py-2 text-sm text-ink">
          <span>Shift: 9 AM – 5 PM | Status: {on ? "Available" : "Away"}</span>
          <button type="button" aria-pressed={on} className={on ? "h-6 w-11 rounded-full bg-teal" : "h-6 w-11 rounded-full bg-line"} onClick={() => setOn((value) => !value)} />
        </div>
        <article className="card mt-3 px-3 py-3 text-sm text-ink">
          <p className="font-bold">Assigned Users</p>
          <Row name="User: Alex J. (H0045)" state="Online" action="Message" onClick={() => setNote("Opening a message to Alex J.")} />
          <Row name="User: Sam R. (H0089)" state="Offline" action="Review Data" href="soap" />
          <Row name="User: Taylor M. (H0023)" state="Online" action="Message" onClick={() => setNote("Opening a message to Taylor M.")} />
        </article>
        <article className="card mt-3 px-3 py-3 text-sm text-ink">
          <p className="font-bold">Recent Messages</p>
          <p className="mt-2 flex justify-between gap-2">Alex J.: I practiced my coping mechanism today! <button className="font-semibold text-teal" type="button" onClick={() => setNote("Reply saved for Alex J.")}>Reply</button></p>
          <p className="mt-2 flex justify-between gap-2">Taylor M.: Are we still on for our peer support call? <button className="font-semibold text-teal" type="button" onClick={() => setNote("Reply saved for Taylor M.")}>Reply</button></p>
        </article>
        {note ? <p className="mt-3 text-sm font-semibold text-ink">{note}</p> : null}
        <Link to="/tools/$page" params={{ page: "soap" }} className="btn mt-4 ml-auto grid h-12 w-12 place-items-center rounded-full p-0 text-2xl" aria-label="New note">+</Link>
      </div>
    </Screen>
  );
}

function Row({ name, state, action, onClick, href }: { name: string; state: string; action: string; onClick?: () => void; href?: string }) {
  const button = href ? (
    <Link to="/tools/$page" params={{ page: href }} className="btn slim">{action}</Link>
  ) : (
    <button className="btn slim" type="button" onClick={onClick}>{action}</button>
  );
  return (
    <div className="mt-3 flex items-center justify-between gap-2">
      <div>
        <p className="font-semibold">{name}</p>
        <p className="text-xs">{state}</p>
      </div>
      {button}
    </div>
  );
}

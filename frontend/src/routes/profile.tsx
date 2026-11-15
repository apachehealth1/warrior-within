import { createFileRoute, Link } from "@tanstack/react-router";
import { accountsEnabled, hasRole, useAuth } from "@/services/auth";
import { useState } from "react";
import { Peaks } from "@/components/brand";
import { Screen } from "@/components/shell";
import { useApp, type Profile } from "@/lib/store";

export const Route = createFileRoute("/profile")({ component: ProfilePage });

const SECTIONS: { title: string; fields: { key: keyof Profile; label: string; placeholder: string }[] }[] = [
  {
    title: "Personal Information",
    fields: [
      { key: "fullName", label: "Full Name", placeholder: "Your full name" },
      { key: "dob", label: "Date of Birth", placeholder: "Month day, year" },
      { key: "tribal", label: "Tribal Affiliation", placeholder: "Tribe or community" },
      { key: "inTreatment", label: "Currently in Treatment", placeholder: "Yes or no, and for how long" },
    ],
  },
  {
    title: "Insurance & Identification",
    fields: [
      { key: "insuranceProvider", label: "Insurance Provider", placeholder: "AHCCCS, private, or none" },
      { key: "insuranceId", label: "Insurance ID", placeholder: "ID number" },
      { key: "clientId", label: "Client ID #", placeholder: "Client number, if you have one" },
    ],
  },
  {
    title: "Emergency Contact",
    fields: [
      { key: "emergencyName", label: "Name", placeholder: "Who should we call?" },
      { key: "emergencyRelation", label: "Relationship", placeholder: "Parent, partner, friend" },
      { key: "emergencyPhone", label: "Phone Number", placeholder: "Phone number" },
    ],
  },
  {
    title: "Recovery Support Network",
    fields: [
      { key: "sponsorName", label: "Sponsor Name", placeholder: "Sponsor name" },
      { key: "sponsorPhone", label: "Sponsor Phone", placeholder: "Sponsor phone" },
      { key: "counselor", label: "Primary Counselor", placeholder: "Counselor name" },
      { key: "homeGroup", label: "Meeting Home Group", placeholder: "Home group" },
    ],
  },
];

function ProfilePage() {
  const profile = useApp((s) => s.profile);
  const setProfile = useApp((s) => s.setProfile);
  const auth = useAuth();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Profile>(profile);

  function openEditor() {
    setDraft(profile);
    setEditing(true);
  }

  function save(event: React.FormEvent) {
    event.preventDefault();
    setProfile(draft);
    setEditing(false);
  }

  return (
    <Screen nav>
      <div className="px-4 pt-8">
        <div className="flex flex-col items-center text-card">
          <Peaks className="h-10 w-16 text-card" />
          <div className="font-display text-3xl leading-none font-semibold">Warrior</div>
          <div className="font-display text-3xl leading-none font-semibold">Within</div>
        </div>
        <article className="card mt-4 px-5 py-5 text-ink">
          <h1 className="text-center font-display text-4xl font-semibold">My Profile</h1>
          {editing ? (
            <form onSubmit={save}>
              {SECTIONS.map((section) => (
                <section key={section.title} className="mt-4">
                  <h2 className="font-display text-xl font-semibold">{section.title}</h2>
                  <div className="mt-2 flex flex-col gap-2">
                    {section.fields.map((field) => (
                      <label key={field.key} className="text-sm font-bold">
                        {field.label}
                        <input
                          className="field mt-1 font-normal"
                          value={draft[field.key]}
                          placeholder={field.placeholder}
                          onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })}
                        />
                      </label>
                    ))}
                  </div>
                </section>
              ))}
              <button className="btn mt-5 w-full" type="submit">
                Save Profile
              </button>
              <button className="btn ghost mt-3 w-full" type="button" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </form>
          ) : (
            <>
              {SECTIONS.map((section) => (
                <section key={section.title} className="mt-4">
                  <h2 className="font-display text-xl font-semibold">{section.title}</h2>
                  {section.fields.map((field) => (
                    <p key={field.key} className="text-sm leading-snug">
                      <span className="font-bold">{field.label}: </span>
                      {profile[field.key] || "Not set yet"}
                    </p>
                  ))}
                </section>
              ))}
              <Link to="/medical" className="btn mt-5 w-full flex-col gap-0 py-3">
                <span>My Medical Information</span>
                <span className="text-sm font-sans font-normal">For emergencies • Share with medical staff</span>
              </Link>
              <button className="btn ghost mt-3 w-full" type="button" onClick={openEditor}>
                Edit Profile
              </button>
              {hasRole(auth, "provider") ? (
                <Link to="/tools/$page" params={{ page: "provider" }} className="btn ghost mt-3 w-full">
                  Provider tools
                </Link>
              ) : null}
              {accountsEnabled ? (
                <Link to="/account" className="btn ghost mt-3 w-full">
                  My Account &amp; Sign Out
                </Link>
              ) : null}
            </>
          )}
        </article>
      </div>
    </Screen>
  );
}

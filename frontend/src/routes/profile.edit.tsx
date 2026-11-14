import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Back, Screen } from "@/components/shell";
import { useApp, type Profile } from "@/lib/store";

export const Route = createFileRoute("/profile/edit")({ component: EditProfile });

const FIELDS: { key: keyof Profile; label: string }[] = [
  { key: "fullName", label: "Full name" },
  { key: "dob", label: "Date of birth" },
  { key: "tribal", label: "Tribal affiliation" },
  { key: "inTreatment", label: "Currently in treatment" },
  { key: "insuranceProvider", label: "Insurance provider" },
  { key: "insuranceId", label: "Insurance ID" },
  { key: "clientId", label: "Client ID" },
  { key: "emergencyName", label: "Emergency contact name" },
  { key: "emergencyRelation", label: "Relationship" },
  { key: "emergencyPhone", label: "Emergency phone" },
  { key: "sponsorName", label: "Sponsor name" },
  { key: "sponsorPhone", label: "Sponsor phone" },
  { key: "counselor", label: "Primary counselor" },
  { key: "homeGroup", label: "Meeting home group" },
];

function EditProfile() {
  const saved = useApp((s) => s.profile);
  const setProfile = useApp((s) => s.setProfile);
  const navigate = useNavigate();
  const [draft, setDraft] = useState<Profile>(saved);

  return (
    <Screen>
      <form
        className="px-4 pt-5"
        onSubmit={(event) => {
          event.preventDefault();
          setProfile(draft);
          void navigate({ to: "/profile" });
        }}
      >
        <Back to="/profile" label="Profile" />
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Edit Profile</h1>
        <div className="mt-4 flex flex-col gap-3">
          {FIELDS.map((field) => (
            <label key={field.key} className="text-sm font-semibold text-ink">
              {field.label}
              <input
                className="field mt-1 font-normal"
                value={draft[field.key]}
                onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })}
              />
            </label>
          ))}
        </div>
        <button className="btn mt-5 w-full" type="submit">
          Save Profile
        </button>
      </form>
    </Screen>
  );
}

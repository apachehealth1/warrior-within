import { createFileRoute } from "@tanstack/react-router";
import { Share2 } from "lucide-react";
import { useState } from "react";
import { Back, Screen } from "@/components/shell";
import { Mark } from "@/components/brand";
import { useApp } from "@/lib/store";
import { uid } from "@/lib/utils";

export const Route = createFileRoute("/medical")({ component: Medical });

function Medical() {
  const data = useApp();
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState("");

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
      `Notes: ${data.notes}`,
    ].join("\n");

    try {
      if (navigator.share) {
        await navigator.share({ title: "My Medical Information", text });
        setNotice("Shared.");
        return;
      }
    } catch {
      /* user cancelled or share failed; fall through to copy */
    }
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Copied. You can paste it into a message.");
    } catch {
      setNotice("Could not copy from this browser. Select the text and copy it.");
    }
  }

  return (
    <Screen>
      <div className="px-4 pt-5 pb-8">
        <Back to="/profile" label="Profile" />
        <div className="mt-2 flex flex-col items-center">
          <Mark className="h-14 w-14" />
          <p className="font-display text-sm font-semibold text-ink">Warrior Within</p>
        </div>
        <h1 className="mt-2 text-center font-display text-4xl leading-none font-semibold text-ink">My Medical Information</h1>
        <p className="text-center text-sm font-semibold text-ink">For Emergency Use • Share with Medical Staff</p>
        <div className="mt-3 flex justify-center">
          <button className="text-sm font-bold text-teal" type="button" onClick={() => setEditing((value) => !value)}>
            {editing ? "Done editing" : "Edit information"}
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <section className="panel px-3 py-3">
            <h2 className="font-display text-lg font-semibold">Current Medications</h2>
            <ul className="mt-1 text-sm">
              {data.medications.map((item) => (
                <li key={item.id} className="mt-1">
                  {item.name} — {item.instructions}
                  {editing ? (
                    <button
                      className="ml-2 underline"
                      type="button"
                      onClick={() => data.setMedications(data.medications.filter((row) => row.id !== item.id))}
                    >
                      Remove
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
            {editing ? (
              <AddRow
                label="Add medication"
                onAdd={(name, extra) =>
                  data.setMedications([...data.medications, { id: uid(), name, instructions: extra || "As directed" }])
                }
              />
            ) : null}
          </section>
          <section className="panel px-3 py-3">
            <h2 className="font-display text-lg font-semibold">Allergies</h2>
            <ul className="mt-1 text-sm">
              {data.allergies.map((item) => (
                <li key={item.id} className="mt-1">
                  {item.name}
                  {item.reaction ? ` — ${item.reaction}` : ""}
                  {editing ? (
                    <button
                      className="ml-2 underline"
                      type="button"
                      onClick={() => data.setAllergies(data.allergies.filter((row) => row.id !== item.id))}
                    >
                      Remove
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
            {editing ? (
              <AddRow
                label="Add allergy"
                onAdd={(name, extra) => data.setAllergies([...data.allergies, { id: uid(), name, reaction: extra }])}
              />
            ) : null}
          </section>
        </div>

        <section className="panel mt-3 px-3 py-3">
          <h2 className="font-display text-lg font-semibold">Medical Conditions</h2>
          <ul className="mt-1 grid grid-cols-2 gap-x-3 text-sm">
            {data.conditions.map((item) => (
              <li key={item}>
                {item}
                {editing ? (
                  <button
                    className="ml-2 underline"
                    type="button"
                    onClick={() => data.setConditions(data.conditions.filter((row) => row !== item))}
                  >
                    Remove
                  </button>
                ) : null}
              </li>
            ))}
          </ul>
          {editing ? (
            <AddRow label="Add condition" single onAdd={(name) => data.setConditions([...data.conditions, name])} />
          ) : null}
        </section>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <section className="panel px-3 py-3">
            <h2 className="font-display text-lg font-semibold">Emergency Contacts</h2>
            <ul className="mt-1 text-sm">
              {data.contacts.map((item) => (
                <li key={item.id} className="mt-2">
                  {item.role}: {item.name}
                  <br />
                  {item.phone}
                  {editing ? (
                    <button
                      className="mt-1 block underline"
                      type="button"
                      onClick={() => data.setContacts(data.contacts.filter((row) => row.id !== item.id))}
                    >
                      Remove
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
          <section className="panel px-3 py-3 text-sm">
            <h2 className="font-display text-lg font-semibold">Important Info</h2>
            {editing ? (
              <div className="mt-2 flex flex-col gap-2">
                <input className="field" value={data.ahcccsId} onChange={(event) => data.setImportant({ ahcccsId: event.target.value })} aria-label="AHCCCS ID" />
                <input className="field" value={data.bloodType} onChange={(event) => data.setImportant({ bloodType: event.target.value })} aria-label="Blood type" />
                <textarea className="field" value={data.notes} onChange={(event) => data.setImportant({ notes: event.target.value })} aria-label="Notes" />
              </div>
            ) : (
              <>
                <p className="mt-1">AHCCCS ID: {data.ahcccsId}</p>
                <p>Blood Type: {data.bloodType}</p>
                <p>Notes: {data.notes}</p>
              </>
            )}
          </section>
        </div>

        <button className="btn mx-auto mt-5 flex" type="button" onClick={() => void share()}>
          <Share2 size={18} />
          Share Info
        </button>
        {notice ? <p className="mt-2 text-center text-sm font-semibold text-ink">{notice}</p> : null}
      </div>
    </Screen>
  );
}

function AddRow({
  label,
  onAdd,
  single = false,
}: {
  label: string;
  onAdd: (name: string, extra: string) => void;
  single?: boolean;
}) {
  const [name, setName] = useState("");
  const [extra, setExtra] = useState("");
  return (
    <form
      className="mt-2 flex flex-col gap-1"
      onSubmit={(event) => {
        event.preventDefault();
        if (!name.trim()) return;
        onAdd(name.trim(), extra.trim());
        setName("");
        setExtra("");
      }}
    >
      <input className="field" value={name} onChange={(event) => setName(event.target.value)} placeholder={label} aria-label={label} />
      {single ? null : (
        <input className="field" value={extra} onChange={(event) => setExtra(event.target.value)} placeholder="Detail" aria-label={`${label} detail`} />
      )}
      <button className="text-left text-sm font-bold underline" type="submit">
        {label}
      </button>
    </form>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Mark } from "@/components/brand";
import { Back, Screen } from "@/components/shell";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/reminders")({ component: Reminders });

const GROUPS = ["Medications", "Appointments", "Benefits & Resources", "Other Items"];

function Reminders() {
  const reminders = useApp((s) => s.reminders);
  const toggle = useApp((s) => s.toggleReminder);

  return (
    <Screen>
      <div className="px-4 pt-5 pb-8">
        <Back to="/community" label="Community" />
        <div className="mt-3 flex flex-col items-center">
          <Mark className="h-14 w-14" />
          <p className="font-display text-sm font-semibold text-ink">Warrior Within</p>
        </div>
        <div className="panel mx-auto mt-3 px-4 py-2 text-center font-display text-xl font-semibold">Reminders & Appointments</div>
        <h1 className="mt-4 text-center font-display text-3xl font-semibold text-ink">You’re doing great, Warrior</h1>
        <h2 className="mt-4 font-display text-2xl font-semibold text-card">Today’s Reminders</h2>
        <div className="mt-3 flex flex-col gap-3">
          {GROUPS.map((group) => (
            <section key={group} className="panel px-4 py-3">
              <h3 className="font-display text-xl font-semibold">{group}</h3>
              <ul className="mt-1">
                {reminders
                  .filter((item) => item.group === group)
                  .map((item) => (
                    <li key={item.id}>
                      <button className="flex w-full items-start gap-2 py-1 text-left text-sm" type="button" onClick={() => toggle(item.id)}>
                        <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-good text-card">
                          {item.done ? <Check size={14} /> : null}
                        </span>
                        <span className={item.done ? "opacity-80" : ""}>{item.text}</span>
                      </button>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </Screen>
  );
}

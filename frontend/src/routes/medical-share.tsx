import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Mark } from "@/components/brand";
import { Back, Screen } from "@/components/shell";
import { useApp } from "@/lib/store";
import { buildMedicalSummary, isValidEmail, MEDICAL_SHARE_SUBJECT, medicalShareService } from "@/services/medical-share";

export const Route = createFileRoute("/medical-share")({ component: ShareMedical });

/**
 * Share Medical Information: an email-style composer. In this demonstration the send is
 * simulated: nothing leaves the device (see src/services/medical-share.ts).
 */
function ShareMedical() {
  const data = useApp();
  const navigate = useNavigate();
  const toId = useId();
  const [to, setTo] = useState("");
  const [touched, setTouched] = useState(false);
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const okRef = useRef<HTMLButtonElement>(null);

  const body = buildMedicalSummary({
    fullName: data.profile.fullName,
    medications: data.medications,
    allergies: data.allergies,
    conditions: data.conditions,
    contacts: data.contacts,
    ahcccsId: data.ahcccsId,
    bloodType: data.bloodType,
    notes: data.notes,
  });
  const valid = isValidEmail(to);

  useEffect(() => {
    if (sentTo) okRef.current?.focus();
  }, [sentTo]);

  async function send() {
    if (!valid || sending || sentTo) return; // one send per tap
    setSending(true);
    const recipient = to.trim();
    await medicalShareService.send({ to: recipient, subject: MEDICAL_SHARE_SUBJECT, body });
    setSentTo(recipient);
  }

  return (
    <Screen>
      <div className="px-4 pt-5 pb-8">
        <Back to="/medical" label="My Medical Information" />
        <div className="mt-2 flex flex-col items-center">
          <Mark className="h-14 w-14" />
          <p className="font-display text-sm font-semibold text-ink">Warrior Within</p>
        </div>
        <h1 className="mt-2 text-center font-display text-4xl leading-none font-semibold text-ink">Share Medical Information</h1>

        <form
          className="card mt-4 flex flex-col gap-3 p-4 text-sm text-ink"
          onSubmit={(event) => {
            event.preventDefault();
            void send();
          }}
        >
          <div>
            <label className="font-bold" htmlFor={toId}>
              To:
            </label>
            <input
              id={toId}
              className="field mt-1"
              type="email"
              inputMode="email"
              autoComplete="off"
              placeholder="name@example.com"
              value={to}
              aria-invalid={touched && to !== "" && !valid}
              aria-describedby={`${toId}-hint`}
              onChange={(event) => setTo(event.target.value)}
              onBlur={() => setTouched(true)}
            />
            <span id={`${toId}-hint`} className={`mt-1 block text-xs ${touched && to !== "" && !valid ? "font-semibold text-[#c44747]" : "text-muted"}`}>
              {touched && to !== "" && !valid ? "Please enter a valid email address." : "The recipient's email address."}
            </span>
          </div>

          <div>
            <label className="font-bold" htmlFor={`${toId}-subject`}>
              Subject:
            </label>
            <textarea id={`${toId}-subject`} className="field mt-1 resize-none" rows={2} value={MEDICAL_SHARE_SUBJECT} readOnly aria-readonly="true" />
          </div>

          <div>
            <p className="font-bold" id={`${toId}-body-label`}>
              Message:
            </p>
            <div
              className="panel mt-1 max-h-80 overflow-y-auto px-3 py-3 font-normal leading-relaxed whitespace-pre-wrap"
              role="textbox"
              aria-readonly="true"
              aria-multiline="true"
              aria-labelledby={`${toId}-body-label`}
              tabIndex={0}
              data-medical-summary
            >
              {body}
            </div>
            <p className="mt-1 text-xs text-muted">To change this information, edit My Medical Information in your profile.</p>
          </div>

          <p className="rounded-xl bg-line px-3 py-2 text-center text-xs font-semibold">
            Demonstration: sending is simulated. No email is delivered, and your medical information stays on this device.
          </p>

          <button className="btn w-full" type="submit" disabled={!valid || sending}>
            <Send size={18} />
            {sending && !sentTo ? "Sending…" : "Send Medical Information"}
          </button>
        </form>
      </div>

      {sentTo ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(22,48,68,0.45)] p-6" role="dialog" aria-modal="true" aria-labelledby="sent-title">
          <div className="card w-full max-w-sm px-5 py-5 text-center text-ink">
            <p id="sent-title" className="font-display text-2xl font-semibold">
              Demo: Medical Information Sent
            </p>
            <p className="mt-2 text-sm">
              Your medical information was simulated as sent to <span className="font-bold break-all">{sentTo}</span>. No actual email was delivered.
            </p>
            <button ref={okRef} className="btn mt-4 w-full" type="button" onClick={() => void navigate({ to: "/" })}>
              OK
            </button>
          </div>
        </div>
      ) : null}
    </Screen>
  );
}

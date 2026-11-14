import { createFileRoute, Link } from "@tanstack/react-router";
import { Mic } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Mark, Wordmark } from "@/components/brand";
import { Screen } from "@/components/shell";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/consent")({ component: Consent });

function Consent() {
  const consent = useApp((s) => s.consent);
  const signConsent = useApp((s) => s.signConsent);
  const [agreed, setAgreed] = useState(Boolean(consent.method));
  const [signing, setSigning] = useState(false);
  const [strokes, setStrokes] = useState(false);

  return (
    <Screen>
      <div className="px-5 pt-5 pb-10 text-ink">
        <Link to="/services/$slug" params={{ slug: "treatment" }} className="inline-flex items-center gap-1 text-sm font-semibold text-teal">
          Back
        </Link>
        <div className="mt-4 flex flex-col items-center">
          <Mark />
          <div className="mt-2">
            <Wordmark />
          </div>
        </div>
        <h1 className="mt-4 text-center font-display text-4xl leading-tight font-semibold">Informed Consent & Agreement</h1>
        <p className="mt-4 text-sm leading-relaxed">By using Warrior Within, you agree to receive the following services:</p>
        <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed">
          <li>Targeted Outreach (H0023)</li>
          <li>Peer Support Services</li>
          <li>Case Management</li>
          <li>Counseling & Therapy (including telehealth)</li>
        </ul>
        <p className="mt-3 text-sm leading-relaxed">
          We will respect your privacy and only share information when you give permission or in a crisis. You can stop services at any time.
        </p>
        <label className="mt-4 flex items-start gap-2 text-sm font-semibold">
          <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} className="mt-1 h-5 w-5" />
          I understand and agree to these services
        </label>

        {consent.method ? (
          <div className="card mt-4 px-4 py-3 text-sm">
            <p className="font-bold">Consent on file</p>
            <p>
              {consent.method === "digital" ? "Signed digitally" : "Verbal consent recorded"} on {consent.at}.
            </p>
            {consent.signature ? <img src={consent.signature} alt="Saved signature" className="mt-2 h-16 w-full object-contain" /> : null}
          </div>
        ) : null}

        {signing ? (
          <Signature
            ready={strokes}
            onDraw={() => setStrokes(true)}
            onClear={() => setStrokes(false)}
            onSave={(image) => {
              signConsent("digital", image);
              setSigning(false);
            }}
          />
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button className="btn flex-col py-4" type="button" disabled={!agreed} onClick={() => setSigning(true)}>
              <span className="font-display text-3xl italic">Sign</span>
              Sign Digitally
            </button>
            <button
              className="btn flex-col py-4"
              type="button"
              disabled={!agreed}
              onClick={() => signConsent("verbal")}
            >
              <Mic />
              Verbal Consent
            </button>
          </div>
        )}
        <p className="mt-4 text-center text-xs">This consent is required to access full services and bill AHCCCS</p>
      </div>
    </Screen>
  );
}

function Signature({
  onSave,
  onDraw,
  onClear,
  ready,
}: {
  onSave: (data: string) => void;
  onDraw: () => void;
  onClear: () => void;
  ready: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(2, 2);
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#163044";
  }, []);

  function point(event: PointerEvent<HTMLCanvasElement>) {
    const canvas = ref.current!;
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  return (
    <div className="card mt-4 p-3">
      <p className="text-sm font-semibold">Sign with your finger or mouse</p>
      <canvas
        ref={ref}
        className="mt-2 h-28 w-full rounded-xl bg-white"
        onPointerDown={(event) => {
          const ctx = ref.current?.getContext("2d");
          if (!ctx) return;
          drawing.current = true;
          const p = point(event);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drawing.current) return;
          const ctx = ref.current?.getContext("2d");
          if (!ctx) return;
          const p = point(event);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
          onDraw();
        }}
        onPointerUp={() => {
          drawing.current = false;
        }}
      />
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          className="btn ghost"
          type="button"
          onClick={() => {
            const canvas = ref.current;
            const ctx = canvas?.getContext("2d");
            if (!canvas || !ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            onClear();
          }}
        >
          Clear
        </button>
        <button className="btn" type="button" disabled={!ready} onClick={() => onSave(ref.current?.toDataURL("image/png") ?? "")}>
          Save signature
        </button>
      </div>
    </div>
  );
}

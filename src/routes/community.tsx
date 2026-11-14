import { createFileRoute, Link } from "@tanstack/react-router";
import { Screen } from "@/components/shell";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/community")({ component: Community });

function Community() {
  const homeGroup = useApp((s) => s.profile.homeGroup);
  const open = useApp((s) => s.reminders.filter((item) => !item.done).length);

  return (
    <Screen nav>
      <div className="px-4 pt-8">
        <h1 className="text-center font-display text-4xl font-semibold text-ink">Community</h1>
        <p className="mt-2 text-center text-sm text-muted">People and plans that keep the next step small.</p>
        <Link to="/reminders" className="card mt-5 block px-4 py-4 text-ink no-underline">
          <p className="font-display text-2xl font-semibold">Reminders & Appointments</p>
          <p className="mt-1 text-sm">{open === 0 ? "You are caught up for today." : `${open} still open today and tomorrow.`}</p>
        </Link>
        <article className="card mt-3 px-4 py-4 text-ink">
          <h2 className="font-display text-2xl font-semibold">Your circle</h2>
          <p className="mt-2 text-sm">Home group: {homeGroup}</p>
          <p className="text-sm">Peer support group tomorrow at 6:00 PM, virtual.</p>
          <Link to="/services/$slug" params={{ slug: "peers" }} className="btn mt-4 w-full">
            Peer Support
          </Link>
        </article>
        <article className="card mt-3 px-4 py-4 text-sm text-ink">
          <h2 className="font-display text-2xl font-semibold">How this works</h2>
          <p className="mt-2 leading-relaxed">
            Warrior Within does not replace your provider. It helps you find the door: housing, food, treatment, a ride, or someone who will sit with you while you call.
          </p>
        </article>
      </div>
    </Screen>
  );
}

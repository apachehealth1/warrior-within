import { createFileRoute, Link } from "@tanstack/react-router";
import { Mark, Wordmark } from "@/components/brand";
import { ICONS } from "@/components/icons";
import { Screen } from "@/components/shell";
import { HOME_TILES } from "@/lib/content";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <Screen nav>
      <div className="flex flex-col items-center px-4 pt-8">
        <div className="flex items-center gap-3 text-ink">
          <Mark className="h-16 w-16" />
          <Wordmark />
        </div>
        <h1 className="mt-6 text-center font-display text-3xl font-semibold text-ink">Welcome Back, Warrior</h1>
        <p className="mt-4 max-w-xs text-center font-display text-3xl leading-tight font-semibold text-ink">
          “You’re still here. That means the fight isn’t over.”
        </p>
        <div className="mt-6 grid w-full grid-cols-2 gap-3 pb-2">
          {HOME_TILES.map((tile) => {
            const Icon = ICONS[tile.icon];
            return (
              <Link key={tile.slug} to="/services/$slug" params={{ slug: tile.slug }} className="tile">
                <span className="icon-badge">
                  <Icon size={18} />
                </span>
                <span className="text-sm leading-tight font-semibold">{tile.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </Screen>
  );
}

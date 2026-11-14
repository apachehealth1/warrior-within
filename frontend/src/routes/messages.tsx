import { createFileRoute, Link } from "@tanstack/react-router";
import { Phoenix } from "@/components/brand";
import { Screen } from "@/components/shell";
import { THREADS } from "@/lib/content";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/messages")({ component: Messages });

function Messages() {
  const read = useApp((s) => s.read);
  return (
    <Screen nav>
      <div className="px-4 pt-8">
        <div className="flex justify-center">
          <Phoenix />
        </div>
        <h1 className="mt-2 text-center font-display text-4xl font-semibold text-ink">Messages</h1>
        <ul className="mt-4 flex flex-col gap-3">
          {THREADS.map((thread) => {
            const unread = thread.unread && !read[thread.id];
            return (
              <li key={thread.id}>
                <Link
                  to="/messages/$id"
                  params={{ id: thread.id }}
                  className="card flex items-start gap-3 px-4 py-3 text-ink no-underline"
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-bold">
                      {thread.name}
                      {unread ? <span className="h-2.5 w-2.5 rounded-full bg-teal" /> : null}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted">{thread.preview}</span>
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted">{thread.time}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </Screen>
  );
}

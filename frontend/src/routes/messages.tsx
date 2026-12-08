import { createFileRoute, Link } from "@tanstack/react-router";
import { Phoenix } from "@/components/brand";
import { SponsoredTag } from "@/components/announcements";
import { Screen } from "@/components/shell";
import { ANNOUNCEMENTS } from "@/lib/announcements";
import { THREADS } from "@/lib/content";
import { useApp } from "@/lib/store";
import { useEffect } from "react";
import { messageTime, startMessages, useMessages } from "@/services/messages";

export const Route = createFileRoute("/messages")({ component: Messages });

function Messages() {
  const read = useApp((s) => s.read);
  const updates = useMessages((s) => s.items);
  useEffect(() => {
    startMessages();
  }, []);
  return (
    <Screen nav>
      <div className="px-4 pt-8">
        <div className="flex justify-center">
          <Phoenix />
        </div>
        <h1 className="mt-2 text-center font-display text-4xl font-semibold text-ink">Messages</h1>
        <ul className="mt-4 flex flex-col gap-3">
          {ANNOUNCEMENTS.map((ad) => (
            <li key={ad.id}>
              <Link
                to="/messages/$id"
                params={{ id: ad.id }}
                className="card flex items-start gap-3 px-4 py-3 text-ink no-underline"
                data-ad={ad.id}
              >
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2 font-bold">
                    {ad.sponsor}
                    <SponsoredTag />
                    {!read[ad.id] ? <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-teal" /> : null}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted">{ad.headline}</span>
                </span>
                <span className="flex items-center gap-1 text-xs whitespace-nowrap text-muted">{ad.time}</span>
              </Link>
            </li>
          ))}
          {updates.map((message) => (
            <li key={String(message.id)}>
              <Link
                to="/messages/$id"
                params={{ id: `ww-${message.id}` }}
                className="card flex items-start gap-3 px-4 py-3 text-ink no-underline"
                data-message={message.linkId}
              >
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 font-bold">
                    {message.title}
                    {!message.read ? <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-teal" /> : null}
                  </span>
                  <span className="mt-0.5 block truncate text-sm text-muted">{message.body.split("\n")[0]}</span>
                </span>
                <span className="flex items-center gap-1 text-xs whitespace-nowrap text-muted">{messageTime(message.createdAt)}</span>
              </Link>
            </li>
          ))}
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

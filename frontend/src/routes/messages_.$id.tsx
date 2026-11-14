import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Back, Screen } from "@/components/shell";
import { THREADS } from "@/lib/content";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/messages_/$id")({ component: Thread });

// One shared empty list, so the screen doesn't redraw in a loop before any replies exist.
const NO_REPLIES: never[] = [];

function Thread() {
  const { id } = Route.useParams();
  const thread = THREADS.find((item) => item.id === id);
  const replies = useApp((s) => s.replies[id]) ?? NO_REPLIES;
  const sendReply = useApp((s) => s.sendReply);
  const markRead = useApp((s) => s.markRead);
  const [text, setText] = useState("");

  useEffect(() => {
    markRead(id);
  }, [id, markRead]);

  if (!thread) {
    return (
      <Screen>
        <div className="px-5 pt-6">
          <Back to="/messages" label="Messages" />
          <p className="mt-6 text-ink">That conversation is not here.</p>
        </div>
      </Screen>
    );
  }

  return (
    <Screen>
      <div className="flex min-h-full flex-col px-4 pt-5">
        <Back to="/messages" label="Messages" />
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">{thread.name}</h1>
        <p className="text-sm text-muted">{thread.from}</p>
        <div className="card mt-4 px-4 py-3 text-sm leading-relaxed text-ink">{thread.body}</div>
        <div className="mt-3 flex flex-col gap-2">
          {replies.map((reply) => (
            <div key={reply.id} className="panel ml-8 px-4 py-3 text-sm">
              {reply.text}
            </div>
          ))}
        </div>
        <form
          className="mt-auto flex gap-2 pt-6"
          onSubmit={(event) => {
            event.preventDefault();
            const next = text.trim();
            if (!next) return;
            sendReply(id, next);
            setText("");
          }}
        >
          <input
            className="field"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Write a reply"
            aria-label="Reply"
          />
          <button className="btn px-4" type="submit">
            Send
          </button>
        </form>
      </div>
    </Screen>
  );
}

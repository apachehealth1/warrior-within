import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AdMessage } from "@/components/announcements";
import { Back, Screen } from "@/components/shell";
import { THREADS } from "@/lib/content";
import { useApp } from "@/lib/store";
import { focusAdmission, markRequestSeen, startAdmissions } from "@/services/admissions";
import { markMessageRead, messageTime, startMessages, useMessages } from "@/services/messages";

export const Route = createFileRoute("/messages_/$id")({ component: Thread });

// One shared empty list, so the screen doesn't redraw in a loop before any replies exist.
const NO_REPLIES: never[] = [];

function Thread() {
  const { id } = Route.useParams();
  if (id.startsWith("ad-")) return <AdMessage id={id} />;
  return id.startsWith("ww-") ? <UpdateMessage id={id.slice(3)} /> : <Conversation id={id} />;
}

/** An automatic "Warrior Within — … Update" message, shown in the conversation layout. */
function UpdateMessage({ id }: { id: string }) {
  const items = useMessages((s) => s.items);
  const ready = useMessages((s) => s.ready);
  const message = items.find((m) => String(m.id) === id);
  const navigate = useNavigate();

  useEffect(() => {
    startMessages();
  }, []);
  useEffect(() => {
    if (message && !message.read) void markMessageRead(message.id);
    // Reading the message covers the matching pop-up notification too.
    if (message?.linkType === "admission") {
      startAdmissions();
      markRequestSeen(message.linkId);
    }
  }, [message]);

  if (!message) {
    return (
      <Screen>
        <div className="px-5 pt-6">
          <Back to="/messages" label="Messages" />
          <p className="mt-6 text-ink">{ready ? "That message is not here." : "Loading…"}</p>
        </div>
      </Screen>
    );
  }
  const admission = message.linkType === "admission";
  return (
    <Screen>
      <div className="flex min-h-full flex-col px-4 pt-5">
        <Back to="/messages" label="Messages" />
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">{message.title}</h1>
        <p className="text-sm text-muted">
          Warrior Within · {messageTime(message.createdAt)}
        </p>
        <div className="card mt-4 px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap text-ink" data-message-body>
          {message.body}
        </div>
        <div className="mt-auto pt-6">
          <button
            className="btn w-full"
            type="button"
            onClick={() => {
              if (admission) focusAdmission(message.linkId);
              void navigate({ to: "/tools/$page", params: { page: admission ? "admission-status" : "ride-status" } });
            }}
          >
            {admission ? "Open My Admission Request" : "Open My Ride Status"}
          </button>
        </div>
      </div>
    </Screen>
  );
}

function Conversation({ id }: { id: string }) {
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

"use client";

import { useState } from "react";
import { Eye, Flag, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { MessageThread as Thread } from "@/lib/data/types";
import { fmtDate, fmtTime } from "@/lib/format";
import { cn } from "@/lib/utils";

type Viewer = "mentor" | "mentee" | "parent";

export function MessageThread({
  thread,
  names,
  viewer,
  readOnly = false,
  labels = { staffNote: "Messages are visible to SGSF staff and your parent/guardian to keep everyone safe.", placeholder: "Write a message…", staff: "SGSF staff" },
}: {
  thread: Thread;
  names: { mentor: string; mentee: string };
  viewer: Viewer;
  readOnly?: boolean;
  labels?: { staffNote: string; placeholder: string; staff: string };
}) {
  const [messages, setMessages] = useState(thread.messages);
  const [draft, setDraft] = useState("");
  const mine = viewer === "parent" ? null : viewer;

  function send() {
    if (!draft.trim() || !mine) return;
    setMessages((m) => [...m, { from: mine, at: new Date().toISOString(), body: draft.trim() }]);
    setDraft("");
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-start gap-2 rounded-lg bg-accent/60 px-3 py-2 text-xs text-accent-foreground">
        <Eye className="mt-0.5 size-3.5 shrink-0" /> {labels.staffNote}
      </p>
      <ul className="space-y-2.5">
        {messages.map((m, i) => {
          const own = m.from === mine;
          const who = m.from === "staff" ? labels.staff : m.from === "mentor" ? names.mentor : names.mentee;
          return (
            <li key={i} className={cn("flex flex-col", own ? "items-end" : "items-start")}>
              <span className="mb-0.5 px-1 text-[11px] text-muted-foreground">
                {who} · {fmtDate(m.at, "short")} {fmtTime(m.at)}
              </span>
              <p
                className={cn(
                  "max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-snug",
                  m.from === "staff"
                    ? "border border-dashed border-brand-teal/50 bg-brand-teal/5"
                    : own
                      ? "rounded-br-md bg-primary text-primary-foreground"
                      : "rounded-bl-md bg-muted",
                )}
              >
                {m.flagged && <Flag className="mr-1 inline size-3 text-destructive" />}
                {m.body}
              </p>
            </li>
          );
        })}
      </ul>
      {!readOnly && (
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <Input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={labels.placeholder} className="h-10" />
          <Button type="submit" size="icon-lg" className="size-10" aria-label="Send" disabled={!draft.trim()}>
            <Send />
          </Button>
        </form>
      )}
    </div>
  );
}

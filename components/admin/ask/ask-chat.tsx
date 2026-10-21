"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ArrowUp, Check, Copy, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sunburst } from "@/components/brand/sunburst";
import type { AskAnswer } from "@/lib/integrations/ai/types";
import { cn } from "@/lib/utils";

type Message = { id: number; role: "user" | "assistant"; text: string; table?: AskAnswer["table"] };

export const SUGGESTIONS = [
  "Which 9th graders missed 3 check-ins?",
  "How is the gala doing vs. last year?",
  "Is SMS working better than email?",
  "Draft my monthly board report",
  "Draft a grant narrative",
  "What's our donor retention?",
  "Which mentors logged the most hours?",
];

const GREETING: Message = {
  id: 0,
  role: "assistant",
  text: "Hi Loretta! Ask me anything about SHINE's donors, girls, mentors or campaigns. I can also draft board reports and grant narratives with your real numbers already filled in.",
};

/** Minimal markdown: **bold**, paragraphs and line breaks. */
function RichText({ text }: { text: string }) {
  return (
    <div className="space-y-2.5">
      {text.split(/\n{2,}/).map((para, i) => (
        <p key={i}>
          {para.split("\n").map((line, j) => (
            <span key={j}>
              {j > 0 && <br />}
              {line.split(/(\*\*[^*]+\*\*)/g).map((chunk, k) =>
                chunk.startsWith("**") && chunk.endsWith("**") ? (
                  <strong key={k} className="font-semibold">
                    {chunk.slice(2, -2)}
                  </strong>
                ) : (
                  chunk
                ),
              )}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

function AnswerTable({ table }: { table: NonNullable<AskAnswer["table"]> }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-lg border bg-background">
      <table className="w-full text-xs">
        <thead className="bg-muted/60">
          <tr>
            {table.columns.map((c) => (
              <th key={c} className="px-3 py-2 text-left font-semibold whitespace-nowrap">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y">
          {table.rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (
                <td key={j} className={cn("px-3 py-1.5 whitespace-nowrap", typeof cell === "number" && "tabular")}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CopyButton({ message }: { message: Message }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const tableText = message.table ? `\n\n${[message.table.columns, ...message.table.rows].map((r) => r.join("\t")).join("\n")}` : "";
    try {
      await navigator.clipboard.writeText(message.text.replace(/\*\*/g, "") + tableText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Copy isn't available in this browser");
    }
  };
  return (
    <Button variant="ghost" size="xs" onClick={copy} className="text-muted-foreground">
      {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy"}
    </Button>
  );
}

export function AskChat() {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    if (messages.length > 1) endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, thinking]);

  const ask = async (question: string) => {
    const q = question.trim();
    if (!q || thinking) return;
    setInput("");
    setMessages((m) => [...m, { id: nextId.current++, role: "user", text: q }]);
    setThinking(true);
    try {
      const res = await fetch("/api/ai/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q }) });
      const data = (await res.json()) as AskAnswer;
      setMessages((m) => [...m, { id: nextId.current++, role: "assistant", text: data.answer, table: data.table }]);
    } catch {
      setMessages((m) => [...m, { id: nextId.current++, role: "assistant", text: "Sorry, I couldn't reach SHINE's data just now. Please try again." }]);
    } finally {
      setThinking(false);
    }
  };

  const asked = new Set(messages.filter((m) => m.role === "user").map((m) => m.text));

  return (
    <Card className="flex min-h-[460px] flex-col gap-0 py-0 sm:min-h-[640px]">
      <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6">
        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="flex justify-end">
              <p className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground">{m.text}</p>
            </div>
          ) : (
            <div key={m.id} className="flex gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent">
                <Sunburst className="size-7" showLabel={false} />
              </span>
              <div className="min-w-0 max-w-[92%] flex-1">
                <div className="rounded-2xl rounded-tl-md bg-muted/60 px-4 py-3 text-sm leading-relaxed">
                  <RichText text={m.text} />
                  {m.table && <AnswerTable table={m.table} />}
                </div>
                {m.id !== 0 && (
                  <div className="mt-1 flex items-center gap-1">
                    <CopyButton message={m} />
                  </div>
                )}
              </div>
            </div>
          ),
        )}
        {thinking && (
          <div className="flex gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent">
              <Sunburst className="size-7 animate-spin [animation-duration:3s]" showLabel={false} />
            </span>
            <div className="flex items-center gap-1 rounded-2xl rounded-tl-md bg-muted/60 px-4 py-3" aria-label="Thinking">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: `${i * 150}ms` }} />
              ))}
              <span className="ml-2 text-xs text-muted-foreground">Checking Zeffy, check-ins and mentor logs…</span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="border-t bg-muted/20 px-4 pt-3 pb-4 sm:px-6">
        <div className="mb-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          {SUGGESTIONS.filter((s) => !asked.has(s)).map((s) => (
            <button
              key={s}
              onClick={() => ask(s)}
              disabled={thinking}
              className="shrink-0 rounded-full border bg-background px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors hover:border-brand-teal hover:bg-brand-teal/10 disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="flex items-end gap-2"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                ask(input);
              }
            }}
            rows={1}
            placeholder="Ask SHINE anything…"
            className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border bg-background px-3.5 py-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
          />
          <Button type="submit" size="icon-lg" className="size-11 rounded-xl" disabled={!input.trim() || thinking} aria-label="Send">
            <ArrowUp className="size-5" />
          </Button>
          {messages.length > 1 && (
            <Button type="button" variant="ghost" size="icon-lg" className="size-11 rounded-xl" onClick={() => setMessages([GREETING])} aria-label="New conversation">
              <RotateCcw className="size-4" />
            </Button>
          )}
        </form>
      </div>
    </Card>
  );
}

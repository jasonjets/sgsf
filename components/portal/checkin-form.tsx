"use client";

import { useState } from "react";
import { Flame, HandHelping, Loader2, PartyPopper } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { broadcastLive } from "@/hooks/use-live-feed";
import type { LiveEvent } from "@/lib/realtime/types";
import { cn } from "@/lib/utils";
import { MOODS } from "./moods";

export function CheckinForm({
  token,
  firstName,
  streak,
  mentorFirstName,
  size = "default",
  header,
}: {
  token: string;
  firstName: string;
  streak: number;
  mentorFirstName?: string | null;
  size?: "default" | "large";
  /** Shown above the mood picker; hidden once the check-in is sent. */
  header?: React.ReactNode;
}) {
  const [mood, setMood] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [help, setHelp] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const large = size === "large";

  async function submit() {
    if (!mood) return;
    setState("sending");
    try {
      const res = await fetch("/api/checkins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, mood, note: note.trim() || undefined, needsHelp: help }),
      });
      if (!res.ok) throw new Error("failed");
      const { event } = (await res.json()) as { event: LiveEvent };
      broadcastLive(event);
      setState("done");
      if (help) toast.success(`${mentorFirstName ?? "Your mentor"} and the SHINE team will reach out soon.`);
    } catch {
      setState("idle");
      toast.error("Couldn't send your check-in. Try again?");
    }
  }

  if (state === "done") {
    const chosen = MOODS.find((m) => m.value === mood)!;
    return (
      <div className="animate-in fade-in zoom-in-95 flex flex-col items-center py-4 text-center duration-500">
        <div className="relative mb-3">
          <span className={cn("block", large ? "text-7xl" : "text-6xl")}>{chosen.emoji}</span>
          <PartyPopper className="absolute -top-2 -right-6 size-7 text-brand-sun" />
        </div>
        <p className={cn("font-semibold", large ? "text-2xl" : "text-xl")}>Thanks, {firstName}! You&apos;re checked in.</p>
        <p className="mt-1 max-w-xs text-sm text-muted-foreground">
          {help ? `We let ${mentorFirstName ?? "your mentor"} know you'd like some help.` : "Your mentor will see how your week went."}
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-sun/20 px-4 py-2 text-sm font-semibold text-amber-800 dark:text-amber-200">
          <Flame className="size-4" /> {streak + 1}-week streak
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {header}
      <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label="How was your week?">
        {MOODS.map((m) => (
          <button
            key={m.value}
            type="button"
            role="radio"
            aria-checked={mood === m.value}
            onClick={() => setMood(m.value)}
            className={cn(
              "flex flex-col items-center gap-1 rounded-2xl border-2 bg-card py-2.5 transition-all hover:-translate-y-0.5 hover:border-brand-teal/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
              large && "py-4",
              mood === m.value ? "scale-[1.04] border-brand-teal bg-brand-teal/10 shadow-sm" : "border-transparent ring-1 ring-foreground/10",
              mood !== null && mood !== m.value && "opacity-60",
            )}
          >
            <span className={cn(large ? "text-4xl" : "text-3xl")}>{m.emoji}</span>
            <span className="text-[11px] font-medium text-muted-foreground">{m.en}</span>
          </button>
        ))}
      </div>

      <div className={cn("grid gap-4 transition-all", mood ? "opacity-100" : "pointer-events-none opacity-50")}>
        <Textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Anything you want to share? (optional)"
          className="min-h-20 resize-none"
          maxLength={280}
        />
        <label className="flex items-center justify-between gap-3 rounded-xl bg-muted/60 px-3 py-2.5 text-sm">
          <span className="flex items-center gap-2">
            <HandHelping className="size-4 text-brand-teal" /> I&apos;d like help from {mentorFirstName ? `${mentorFirstName} (my mentor)` : "the SHINE team"}
          </span>
          <Switch checked={help} onCheckedChange={setHelp} />
        </label>
        <Button size="lg" className={cn("w-full", large && "h-12 text-base")} disabled={!mood || state === "sending"} onClick={submit}>
          {state === "sending" ? <Loader2 className="animate-spin" /> : null}
          Send my check-in
        </Button>
      </div>
    </div>
  );
}

"use client";

import { CreditCard, HeartHandshake, MessageSquareText, Smile, Ticket } from "lucide-react";
import { useEffect, useState } from "react";
import { useLiveFeed } from "@/hooks/use-live-feed";
import { relativeTime, usd } from "@/lib/format";
import type { LiveEventKind } from "@/lib/realtime/types";
import { cn } from "@/lib/utils";

const ICONS: Record<LiveEventKind, React.ComponentType<{ className?: string }>> = {
  donation: HeartHandshake,
  ticket: Ticket,
  membership: CreditCard,
  checkin: Smile,
  sms: MessageSquareText,
};

export function LiveTicker({ seed }: { seed: { id: string; kind: LiveEventKind; at: string; title: string; detail: string; amount?: number }[] }) {
  const { events, connected } = useLiveFeed();
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const liveTotal = events.reduce((s, e) => s + (e.amount ?? 0), 0);
  const all = [...events.map((e) => ({ ...e, live: true })), ...seed.map((e) => ({ ...e, live: false }))].slice(0, 7);

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <span className={cn("relative flex size-2", connected ? "text-success" : "text-muted-foreground")}>
            {connected && <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />}
            <span className={cn("relative inline-flex size-2 rounded-full", connected ? "bg-success" : "bg-muted-foreground")} />
          </span>
          {connected ? "Live · Zeffy + SMS webhooks" : "Connecting…"}
        </span>
        {liveTotal > 0 && <span className="font-semibold text-success">+{usd(liveTotal)} this session</span>}
      </div>
      <ul className="-mx-1 flex-1 space-y-1 overflow-hidden">
        {all.map((e) => {
          const Icon = ICONS[e.kind];
          return (
            <li
              key={e.id}
              className={cn(
                "flex items-start gap-3 rounded-lg px-1 py-1.5",
                e.live && "animate-in fade-in slide-in-from-top-2 bg-accent/50 duration-500",
              )}
            >
              <span className={cn("mt-0.5 grid size-7 shrink-0 place-items-center rounded-full", e.kind === "checkin" || e.kind === "sms" ? "bg-brand-teal/15 text-brand-teal" : "bg-primary/10 text-primary dark:text-primary")}>
                <Icon className="size-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{e.title}</p>
                <p className="truncate text-xs text-muted-foreground">{e.detail}</p>
              </div>
              <div className="shrink-0 text-right">
                {e.amount ? <p className="text-sm font-semibold tabular">{usd(e.amount)}</p> : null}
                <p className="text-[11px] text-muted-foreground">{e.live && now ? relativeTime(e.at, now) : e.live ? "now" : relativeTime(e.at, new Date("2026-10-20T15:00:00Z"))}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { fmtDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CalendarSend } from "./campaigns-view";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const chipStyle = (s: CalendarSend) =>
  s.status === "paused"
    ? "bg-muted text-muted-foreground line-through decoration-1"
    : s.channel === "email"
      ? "bg-primary/10 text-primary"
      : "bg-brand-teal/15 text-brand-teal";

export function SendCalendar({ sends, start, today }: { sends: CalendarSend[]; start: string; today: string }) {
  const startDate = new Date(`${start}T12:00:00Z`);
  const days = Array.from({ length: 28 }, (_, i) => new Date(startDate.getTime() + i * 86_400_000).toISOString().slice(0, 10));
  const byDay = new Map<string, CalendarSend[]>();
  sends.forEach((s) => byDay.set(s.date, [...(byDay.get(s.date) ?? []), s]));
  const upcoming = sends.filter((s) => s.date >= today && s.status !== "paused").sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
      <Card>
        <CardHeader>
          <CardTitle className="text-[15px] font-semibold">Next 4 weeks</CardTitle>
          <CardDescription>Every scheduled send across Constant Contact and Twilio</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="hidden grid-cols-7 gap-1.5 md:grid">
            {DAYS.map((d) => (
              <p key={d} className="pb-1 text-center text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                {d}
              </p>
            ))}
            {days.map((day) => {
              const items = byDay.get(day) ?? [];
              const isToday = day === today;
              const past = day < today;
              return (
                <div key={day} className={cn("min-h-24 rounded-lg border p-1.5", isToday && "border-brand-teal ring-2 ring-brand-teal/30", past && "bg-muted/40 opacity-60")}>
                  <p className={cn("mb-1 text-xs font-medium tabular", isToday ? "text-brand-teal" : "text-muted-foreground")}>
                    {day.endsWith("-01") || day === days[0] ? fmtDate(day, "short") : Number(day.slice(8))}
                  </p>
                  <ul className="space-y-1">
                    {items.map((s) => (
                      <li key={s.automationId} className={cn("truncate rounded px-1.5 py-0.5 text-[11px] font-medium", chipStyle(s))} title={`${s.name} · ${s.channel}`}>
                        {s.name}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <ul className="divide-y md:hidden">
            {upcoming.map((s) => (
              <li key={`${s.date}-${s.automationId}`} className="flex items-center gap-3 py-2">
                <span className="w-16 text-xs font-medium text-muted-foreground">{fmtDate(s.date, "short")}</span>
                <span className={cn("truncate rounded px-2 py-0.5 text-xs font-medium", chipStyle(s))}>{s.name}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-primary/30" /> Email
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-brand-teal/40" /> Email + SMS
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-muted-foreground/30" /> Paused
            </span>
            <span>Triggered journeys (thank-yous, second-gift) send whenever a Zeffy payment arrives.</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-[15px] font-semibold">Coming up</CardTitle>
          <CardDescription>{upcoming.length} sends in the next 4 weeks</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {upcoming.slice(0, 9).map((s) => (
              <li key={`${s.date}-${s.automationId}`} className="flex items-start gap-3">
                <div className="grid w-11 shrink-0 place-items-center rounded-lg bg-accent py-1 text-accent-foreground">
                  <span className="text-[10px] font-semibold uppercase">{fmtDate(s.date, "short").split(" ")[0]}</span>
                  <span className="text-base leading-none font-semibold">{fmtDate(s.date, "short").split(" ")[1]}</span>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{s.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {s.channel === "email" ? "Email" : "Email + SMS"} · {s.approval === "auto" ? "auto-send" : "needs your review"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

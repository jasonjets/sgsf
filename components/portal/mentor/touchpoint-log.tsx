"use client";

import { useState } from "react";
import { Clock, MessageSquare, MonitorPlay, PartyPopper, Plus, Users } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { NativeSelect } from "@/components/common/native-select";
import type { Touchpoint } from "@/lib/data/types";
import { fmtDate } from "@/lib/format";

const KINDS: Touchpoint["kind"][] = ["Video call", "In person", "Message", "Event"];
const KIND_ICON = { "Video call": MonitorPlay, "In person": Users, Message: MessageSquare, Event: PartyPopper } as const;

export function TouchpointLog({
  mentorId,
  mentees,
  initial,
  initialHours,
  today,
}: {
  mentorId: string;
  mentees: { id: string; name: string }[];
  initial: Touchpoint[];
  initialHours: number;
  today: string;
}) {
  const [items, setItems] = useState(initial);
  const [minutesAdded, setMinutesAdded] = useState(0);
  const [form, setForm] = useState({ girlId: mentees[0]?.id ?? "", date: today, kind: "Video call" as Touchpoint["kind"], minutes: "45", summary: "" });
  const name = (id: string) => mentees.find((m) => m.id === id)?.name ?? "";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const minutes = Math.max(5, Number(form.minutes) || 0);
    const tp: Touchpoint = {
      id: `new-${Date.now()}`,
      mentorId,
      girlId: form.girlId,
      date: form.date,
      kind: form.kind,
      minutes,
      summary: form.summary.trim() || `${form.kind} check-in`,
    };
    setItems((x) => [tp, ...x]);
    setMinutesAdded((m) => m + minutes);
    setForm((f) => ({ ...f, summary: "" }));
    toast.success(`Logged ${minutes} min with ${name(form.girlId).split(" ")[0]}`, { description: "Your hours roll up into SGSF's sponsor reports automatically." });
  }

  const hours = initialHours + minutesAdded / 60;

  return (
    <Card id="log" className="scroll-mt-20">
      <CardHeader>
        <CardTitle className="text-[15px] font-semibold">Log a touchpoint</CardTitle>
        <CardDescription>Every call, meetup and message counts toward your volunteer hours.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="flex items-center gap-3 rounded-2xl bg-primary px-4 py-3 text-primary-foreground">
          <Clock className="size-5 text-brand-teal" />
          <div>
            <p className="text-2xl leading-none font-semibold tabular">{hours.toFixed(hours % 1 ? 1 : 0)} hrs</p>
            <p className="text-xs text-primary-foreground/75">mentoring this year · ≈ ${Math.round(hours * 34.79).toLocaleString()} in volunteer value</p>
          </div>
        </div>

        <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="tp-girl">Mentee</Label>
            <NativeSelect id="tp-girl" value={form.girlId} onChange={(e) => setForm({ ...form, girlId: e.target.value })}>
              {mentees.map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </NativeSelect>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="tp-date">Date</Label>
            <Input id="tp-date" type="date" className="h-9" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="tp-kind">Type</Label>
            <NativeSelect id="tp-kind" value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value as Touchpoint["kind"] })}>
              {KINDS.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </NativeSelect>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="tp-min">Minutes</Label>
            <Input id="tp-min" type="number" min={5} step={5} className="h-9" value={form.minutes} onChange={(e) => setForm({ ...form, minutes: e.target.value })} />
          </div>
          <div className="grid gap-1.5 sm:col-span-2">
            <Label htmlFor="tp-sum">What did you talk about?</Label>
            <Textarea id="tp-sum" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} placeholder="e.g. Reviewed her internship essay draft" className="min-h-16 resize-none" />
          </div>
          <Button type="submit" size="lg" className="sm:col-span-2">
            <Plus /> Log touchpoint
          </Button>
        </form>

        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground uppercase">Recent</p>
          <ul className="divide-y">
            {items.slice(0, 6).map((t) => {
              const Icon = KIND_ICON[t.kind];
              return (
                <li key={t.id} className="flex items-start gap-3 py-2.5 animate-in fade-in">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                    <Icon className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">
                      {name(t.girlId)} <span className="font-normal text-muted-foreground">· {t.kind}</span>
                    </p>
                    <p className="truncate text-xs text-muted-foreground">{t.summary}</p>
                  </div>
                  <div className="shrink-0 text-right text-xs text-muted-foreground">
                    <p className="font-medium text-foreground tabular">{t.minutes} min</p>
                    <p>{fmtDate(t.date, "short")}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

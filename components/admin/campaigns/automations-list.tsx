"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CalendarClock, Pencil, Plus, ShieldCheck, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import type { Automation } from "@/lib/data/types";
import { fmtDate, fmtTime, pct } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ChannelBadge } from "./channel-badge";

const STATUS_STYLE: Record<Automation["status"], string> = {
  active: "bg-success/15 text-success",
  paused: "bg-warning/15 text-warning",
  draft: "bg-muted text-muted-foreground",
};

export function AutomationsList({
  automations,
  onEdit,
  onNew,
}: {
  automations: Automation[];
  onEdit: (a: Automation) => void;
  onNew: () => void;
}) {
  const [items, setItems] = useState(automations);

  const toggle = (id: string, on: boolean) => {
    setItems((prev) => prev.map((a) => (a.id === id ? { ...a, status: on ? "active" : "paused" } : a)));
    const a = items.find((x) => x.id === id)!;
    toast.success(on ? `“${a.name}” is live` : `“${a.name}” paused`, {
      description: on ? "Next send will go out on schedule." : "No messages will send until you resume it.",
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          {items.filter((a) => a.status === "active").length} running · {items.filter((a) => a.approval === "review").length} wait for your approval before each send
        </p>
        <Button size="lg" onClick={onNew}>
          <Plus /> New automation
        </Button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {items.map((a) => (
          <Card key={a.id} className={cn("gap-3 px-4 transition-opacity", a.status !== "active" && "opacity-80")}>
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                <Zap className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="truncate font-semibold">{a.name}</p>
                  <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium capitalize", STATUS_STYLE[a.status])}>{a.status}</span>
                </div>
                <p className="text-xs text-muted-foreground">{a.type}</p>
              </div>
              <Switch
                checked={a.status === "active"}
                disabled={a.status === "draft"}
                onCheckedChange={(on) => toggle(a.id, on)}
                aria-label={`Toggle ${a.name}`}
              />
            </div>

            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              <div>
                <dt className="text-muted-foreground">Audience</dt>
                <dd className="font-medium">{a.audience}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Cadence</dt>
                <dd className="font-medium">{a.cadence}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Channel</dt>
                <dd className="mt-0.5">
                  <ChannelBadge channel={a.channel} />
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Approval</dt>
                <dd className="mt-0.5">
                  <Badge variant={a.approval === "auto" ? "secondary" : "outline"}>
                    {a.approval === "auto" ? <Zap /> : <ShieldCheck />}
                    {a.approval === "auto" ? "Auto-send" : "Needs review"}
                  </Badge>
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs">
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <CalendarClock className="size-3.5" />
                {a.status === "draft"
                  ? "Draft: not scheduled"
                  : a.status === "paused"
                    ? "Paused"
                    : a.nextSend
                      ? `Next: ${fmtDate(a.nextSend, "weekday")} · ${fmtTime(a.nextSend)}`
                      : "Triggered by Zeffy payments"}
              </span>
              {a.lastResult ? (
                <span className="flex items-center gap-3 tabular">
                  <span>
                    <span className="text-muted-foreground">Open </span>
                    <span className="font-semibold">{pct(a.lastResult.openRate)}</span>
                  </span>
                  {a.lastResult.responseRate !== undefined && (
                    <span>
                      <span className="text-muted-foreground">Responded </span>
                      <span className="font-semibold text-brand-teal">{pct(a.lastResult.responseRate)}</span>
                    </span>
                  )}
                  <span>
                    <span className="text-muted-foreground">Click </span>
                    <span className="font-semibold">{pct(a.lastResult.clickRate)}</span>
                  </span>
                </span>
              ) : (
                <span className="text-muted-foreground">No sends yet</span>
              )}
            </div>
            <div className="-mt-1 flex justify-end">
              <Button variant="ghost" size="sm" onClick={() => onEdit(a)}>
                <Pencil /> {a.status === "draft" ? "Review draft with AI" : "Edit in AI builder"}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

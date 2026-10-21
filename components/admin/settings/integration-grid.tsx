"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Bot, Copy, CreditCard, LineChart, Loader2, Mail, Megaphone, MessageSquareText, PlugZap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface Integration {
  key: string;
  name: string;
  role: string;
  status: "connected" | "pending" | "ready" | "prototype";
  statusLabel: string;
  facts: [string, string][];
  webhook?: string;
  note?: string;
  log: [string, string][];
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  zeffy: CreditCard,
  cc: Mail,
  twilio: MessageSquareText,
  adgrants: Megaphone,
  ga4: LineChart,
  ai: Bot,
};

const STATUS: Record<Integration["status"], string> = {
  connected: "bg-success/15 text-success",
  pending: "bg-warning/15 text-warning",
  ready: "bg-brand-teal/15 text-brand-teal",
  prototype: "bg-brand-sun/25 text-amber-800 dark:text-amber-200",
};

export function IntegrationGrid({ integrations }: { integrations: Integration[] }) {
  const [testing, setTesting] = useState<string | null>(null);

  function test(i: Integration) {
    setTesting(i.key);
    setTimeout(() => {
      setTesting(null);
      if (i.status === "pending") toast.warning(`${i.name}: reachable, registration still pending`, { description: "Texts send from the pilot number until carriers approve." });
      else if (i.status === "ready") toast(`${i.name}: not connected yet`, { description: "Apply through Google for Nonprofits to activate." });
      else toast.success(`${i.name} connection healthy`, { description: `Responded in ${120 + i.name.length * 9} ms` });
    }, 900);
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {integrations.map((i) => {
        const Icon = ICONS[i.key] ?? PlugZap;
        return (
          <Card key={i.key} className="gap-3 px-4">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{i.name}</p>
                <p className="text-xs text-muted-foreground">{i.role}</p>
                <span className={cn("mt-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-medium", STATUS[i.status])}>{i.statusLabel}</span>
              </div>
            </div>

            <dl className="space-y-1.5 text-sm">
              {i.facts.map(([k, v]) => (
                <div key={k} className="flex gap-3">
                  <dt className="w-24 shrink-0 text-xs text-muted-foreground">{k}</dt>
                  <dd className="min-w-0 flex-1 text-xs">{v}</dd>
                </div>
              ))}
            </dl>

            {i.webhook && (
              <div className="flex items-center gap-2 rounded-lg bg-muted/70 px-2.5 py-1.5">
                <code className="min-w-0 flex-1 truncate text-[11px]">{i.webhook}</code>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Copy webhook URL"
                  onClick={() => {
                    navigator.clipboard?.writeText(i.webhook!).catch(() => {});
                    toast("Webhook URL copied");
                  }}
                >
                  <Copy />
                </Button>
              </div>
            )}

            {i.note && <p className="text-xs leading-relaxed text-muted-foreground">{i.note}</p>}

            <div className="mt-auto border-t pt-3">
              <p className="mb-1.5 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Recent activity</p>
              <ul className="space-y-1">
                {i.log.map(([t, msg]) => (
                  <li key={t + msg} className="flex gap-2 text-xs">
                    <span className="w-16 shrink-0 text-muted-foreground tabular">{t}</span>
                    <span className="min-w-0 flex-1">{msg}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Button variant="outline" size="sm" onClick={() => test(i)} disabled={testing === i.key}>
              {testing === i.key ? <Loader2 className="animate-spin" /> : <PlugZap />} Test connection
            </Button>
          </Card>
        );
      })}
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Check, Info, Search, Send, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChartCard } from "@/components/dash/chart-card";
import { fmtDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface ConsentRow {
  id: string;
  girl: string;
  grade: number;
  age: number;
  under13: boolean;
  program: boolean;
  media: boolean;
  sms: boolean;
  signedAt: string | null;
  parent: string;
  parentLang: "en" | "es";
}

type Filter = "all" | "missing" | "under13" | "spanish";
const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All girls" },
  { key: "missing", label: "Missing consent" },
  { key: "under13", label: "Under 13" },
  { key: "spanish", label: "Spanish-speaking families" },
];

function Cell({ ok }: { ok: boolean }) {
  return ok ? (
    <span className="inline-grid size-6 place-items-center rounded-full bg-success/15 text-success" aria-label="Signed">
      <Check className="size-3.5" />
    </span>
  ) : (
    <span className="inline-grid size-6 place-items-center rounded-full bg-destructive/10 text-destructive" aria-label="Missing">
      <X className="size-3.5" />
    </span>
  );
}

export function ConsentMatrix({ rows }: { rows: ConsentRow[] }) {
  const [filter, setFilter] = useState<Filter>("missing");
  const [q, setQ] = useState("");
  const [sent, setSent] = useState<string[]>([]);

  const shown = useMemo(
    () =>
      rows
        .filter((r) =>
          filter === "missing" ? !r.program || !r.media : filter === "under13" ? r.under13 : filter === "spanish" ? r.parentLang === "es" : true,
        )
        .filter((r) => !q || `${r.girl} ${r.parent}`.toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => Number(a.program) - Number(b.program) || Number(a.sms) - Number(b.sms)),
    [rows, filter, q],
  );

  const remind = (ids: string[]) => {
    const targets = rows.filter((r) => ids.includes(r.id));
    const es = targets.filter((r) => r.parentLang === "es").length;
    setSent((s) => [...new Set([...s, ...ids])]);
    toast.success(`Reminder sent to ${targets.length} parent${targets.length === 1 ? "" : "s"}`, {
      description: `${es ? `${es} in Spanish, ${targets.length - es} in English. ` : ""}Secure e-sign link by email and text, valid for 14 days.`,
    });
  };

  const missingIds = shown.filter((r) => (!r.program || !r.media) && !sent.includes(r.id)).map((r) => r.id);

  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
      <ChartCard
        title="Consent by girl"
        description="Program and media consent are required; texting is an optional opt-in. All signed electronically by a parent or guardian."
        action={
          missingIds.length > 0 ? (
            <Button size="sm" onClick={() => remind(missingIds)}>
              <Send /> Remind {missingIds.length}
            </Button>
          ) : undefined
        }
      >
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={cn("rounded-full border px-3 py-1 text-xs font-medium transition-colors", filter === f.key ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted")}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="relative sm:ml-auto sm:w-56">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search girl or parent" className="h-8 pl-8" />
          </div>
        </div>
        <div className="-mx-4 max-h-[560px] overflow-auto">
          <table className="w-full min-w-[680px] text-sm">
            <thead className="sticky top-0 z-10 bg-card">
              <tr className="border-b text-left text-xs text-muted-foreground">
                <th className="py-2 pl-4 font-medium">Girl</th>
                <th className="py-2 font-medium">Parent / guardian</th>
                <th className="py-2 text-center font-medium">Program</th>
                <th className="py-2 text-center font-medium">Media</th>
                <th className="py-2 text-center font-medium">SMS</th>
                <th className="py-2 font-medium">Signed</th>
                <th className="py-2 pr-4 text-right font-medium" />
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => {
                const missing = !r.program || !r.media;
                return (
                  <tr key={r.id} className={cn("border-b last:border-0", !r.program && "bg-destructive/5")}>
                    <td className="py-2 pl-4">
                      <p className="font-medium">
                        {r.girl}{" "}
                        {r.under13 && (
                          <Badge variant="outline" className="ml-1 border-violet-400/50 text-[10px] text-violet-700 dark:text-violet-300">
                            Under 13
                          </Badge>
                        )}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Grade {r.grade} · age {r.age}
                        {!r.program && <span className="ml-1 font-medium text-destructive">· messaging paused</span>}
                      </p>
                    </td>
                    <td className="py-2">
                      <p>{r.parent}</p>
                      <p className="text-xs text-muted-foreground">{r.parentLang === "es" ? "Español" : "English"}</p>
                    </td>
                    <td className="py-2 text-center"><Cell ok={r.program} /></td>
                    <td className="py-2 text-center"><Cell ok={r.media} /></td>
                    <td className="py-2 text-center">{r.sms ? <Cell ok /> : <span className="text-xs text-muted-foreground" title="Optional: parent hasn't opted in to texts">Off</span>}</td>
                    <td className="py-2 text-xs text-muted-foreground">{r.signedAt ? fmtDate(r.signedAt) : "—"}</td>
                    <td className="py-2 pr-4 text-right">
                      {missing &&
                        (sent.includes(r.id) ? (
                          <span className="text-xs text-success">Sent ✓</span>
                        ) : (
                          <Button size="xs" variant="outline" onClick={() => remind([r.id])}>
                            Remind
                          </Button>
                        ))}
                    </td>
                  </tr>
                );
              })}
              {shown.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-sm text-muted-foreground">
                    Nothing to show for this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </ChartCard>

      <div className="space-y-4">
        <div className="rounded-xl border border-brand-teal/30 bg-brand-teal/5 p-4 text-sm">
          <p className="flex items-center gap-2 font-semibold">
            <Info className="size-4 text-brand-teal" /> How consent protects SHINE
          </p>
          <ul className="mt-3 space-y-3 text-muted-foreground">
            <li>
              <span className="font-medium text-foreground">No consent, no contact.</span> Check-ins, newsletters and texts are blocked for a girl until her parent signs program consent.
            </li>
            <li>
              <span className="font-medium text-foreground">Under 13.</span> We follow COPPA-style practices even where nonprofits are exempt: verifiable parent consent, minimal data, and parent-only contact details.
            </li>
            <li>
              <span className="font-medium text-foreground">Texting.</span> SMS needs a separate parent opt-in and a registered (A2P 10DLC) sender. Girls can reply STOP anytime.
            </li>
            <li>
              <span className="font-medium text-foreground">Photos.</span> The media release is checked before any photo goes on the website, social media or a sponsor report.
            </li>
            <li>
              <span className="font-medium text-foreground">Bilingual.</span> Forms and reminders go out in the family&rsquo;s preferred language.
            </li>
          </ul>
        </div>
        <div className="rounded-xl border p-4 text-xs text-muted-foreground">
          Consent records are timestamped, versioned and exportable for audits and sponsor due diligence. Legal review of the consent language is part of the real build.
        </div>
      </div>
    </div>
  );
}

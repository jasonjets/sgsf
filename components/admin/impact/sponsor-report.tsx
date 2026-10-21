"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, CircleDashed, FileDown, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sunburst } from "@/components/brand/sunburst";
import { Meter } from "@/components/dash/meter";
import { fmtDate, usd } from "@/lib/format";
import type { SponsorReport as SponsorReportData, SponsorReportInput } from "@/lib/integrations/ai/types";
import { cn } from "@/lib/utils";
import { fmtGoal, type GoalRow } from "./format-goal";

export type SponsorCard = {
  id: string;
  name: string;
  program: string;
  amount: number;
  since: number;
  renewal: string;
  contact: string;
  goals: GoalRow[];
  highlights: string[];
};

// Print only the report: hide the admin chrome and every block marked no-print.
const PRINT_CSS = `
@media print {
  @page { size: letter; margin: 12mm; }
  aside, header.no-print { display: none !important; }
  main { padding: 0 !important; max-width: none !important; }
  div:has(> main) { padding-left: 0 !important; }
  #sponsor-report { box-shadow: none !important; break-inside: avoid; }
  #sponsor-report * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}`;

export function SponsorReports({ sponsors, today }: { sponsors: SponsorCard[]; today: string }) {
  const [selected, setSelected] = useState(sponsors[0].id);
  const [reports, setReports] = useState<Record<string, SponsorReportData>>({});
  const [loading, setLoading] = useState(false);
  const sponsor = sponsors.find((s) => s.id === selected)!;
  const report = reports[selected];

  const generate = async () => {
    setLoading(true);
    try {
      const input: SponsorReportInput = {
        sponsorName: sponsor.name,
        program: sponsor.program,
        amount: sponsor.amount,
        goals: sponsor.goals.map((g) => ({ label: g.label, target: g.target, actual: g.actual, unit: g.unit })),
        highlights: sponsor.highlights,
      };
      const res = await fetch("/api/ai/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) });
      const data = (await res.json()) as SponsorReportData;
      setReports((r) => ({ ...r, [selected]: data }));
    } catch {
      toast.error("Couldn't generate the report. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,340px)_minmax(0,1fr)] print:block">
      <style>{PRINT_CSS}</style>

      <div className="no-print space-y-2">
        {sponsors.map((s) => {
          const met = s.goals.filter((g) => g.ratio >= 1).length;
          return (
            <button
              key={s.id}
              onClick={() => setSelected(s.id)}
              aria-pressed={selected === s.id}
              className={cn(
                "w-full rounded-xl border bg-card p-4 text-left transition-all",
                selected === s.id ? "border-brand-teal shadow-sm ring-2 ring-brand-teal/25" : "hover:border-foreground/20",
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{s.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {s.program} · since {s.since}
                  </p>
                </div>
                <p className="text-sm font-semibold tabular">{usd(s.amount, { compact: true })}/yr</p>
              </div>
              <div className="mt-3 space-y-1.5">
                {s.goals.map((g) => (
                  <Meter key={g.label} value={g.actual} max={g.target} tone={g.ratio >= 1 ? "success" : g.ratio >= 0.85 ? "teal" : "warning"} className="h-1.5" />
                ))}
              </div>
              <p className="mt-2.5 flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  <span className="font-semibold text-foreground">{met}</span> of {s.goals.length} goals met
                </span>
                <span>Renews {fmtDate(s.renewal, "short")}</span>
              </p>
            </button>
          );
        })}
      </div>

      <div className="min-w-0 space-y-3">
        <div className="no-print flex flex-wrap items-center gap-2">
          <Button size="lg" onClick={generate} disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : <Sparkles />} {report ? "Rewrite narrative" : "Write report with AI"}
          </Button>
          <Button size="lg" variant="outline" onClick={() => window.print()} disabled={!report}>
            <FileDown /> Export PDF
          </Button>
          <p className="text-xs text-muted-foreground">One page, tied to the goals in {sponsor.name}&apos;s grant.</p>
        </div>

        <article id="sponsor-report" className="overflow-hidden rounded-2xl border bg-white text-slate-900 shadow-sm">
          <header className="relative overflow-hidden bg-[#0b4a63] px-6 py-6 text-white sm:px-8">
            <Sunburst className="pointer-events-none absolute -top-16 -right-14 size-56 opacity-15" showLabel={false} />
            <div className="relative flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-white">
                <Sunburst className="size-10" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">SUPERGirls SHINE Foundation</p>
                <p className="text-xs text-white/70">Sponsor Impact Report · {fmtDate(today, "long")}</p>
              </div>
            </div>
            <h2 className="relative mt-5 text-2xl font-semibold tracking-tight sm:text-[28px]">
              {sponsor.name} × {sponsor.program}
            </h2>
            <p className="relative mt-1 text-sm text-white/80">
              Return on Objective · {usd(sponsor.amount)} annual investment · partner since {sponsor.since}
            </p>
          </header>
          <div className="h-1 bg-gradient-to-r from-[#1aa6a6] via-[#f5b841] to-[#1aa6a6]" />

          <div className="space-y-6 px-6 py-6 sm:px-8">
            {report ? (
              <p className="text-lg leading-snug font-semibold text-[#0b4a63]">{report.headline}</p>
            ) : (
              <p className="text-lg leading-snug font-semibold text-[#0b4a63]">
                {sponsor.goals.filter((g) => g.ratio >= 1).length} of {sponsor.goals.length} goals met for {sponsor.program}.
              </p>
            )}

            <section>
              <h3 className="mb-3 text-xs font-semibold tracking-[0.14em] text-[#1aa6a6] uppercase">Goals in the grant</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {sponsor.goals.map((g) => {
                  const met = g.ratio >= 1;
                  return (
                    <li key={g.label} className="rounded-xl border border-slate-200 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-slate-700">{g.label}</p>
                        {met ? <CheckCircle2 className="size-4 shrink-0 text-emerald-600" /> : <CircleDashed className="size-4 shrink-0 text-amber-500" />}
                      </div>
                      <p className="mt-2 text-2xl font-semibold tabular">
                        {fmtGoal(g, g.actual)} <span className="text-sm font-normal text-slate-500">/ {fmtGoal(g, g.target)}</span>
                      </p>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div className={cn("h-full rounded-full", met ? "bg-[#1aa6a6]" : "bg-[#f5b841]")} style={{ width: `${Math.min(100, g.ratio * 100)}%` }} />
                      </div>
                      <p className="mt-1.5 text-xs text-slate-500">{met ? `Goal exceeded by ${Math.round((g.ratio - 1) * 100)}%` : `${Math.round(g.ratio * 100)}% of goal`}</p>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section>
              <h3 className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#1aa6a6] uppercase">The story behind the numbers</h3>
              {loading ? (
                <div className="space-y-2" aria-label="Writing">
                  {[100, 94, 97, 70].map((w, i) => (
                    <div key={i} className="h-3.5 animate-pulse rounded bg-slate-100" style={{ width: `${w}%` }} />
                  ))}
                </div>
              ) : report ? (
                <p className="text-sm leading-relaxed text-slate-700">{report.narrative}</p>
              ) : (
                <div className="no-print rounded-xl border border-dashed border-slate-300 px-4 py-6 text-center text-sm text-slate-500">
                  Press <strong className="text-slate-700">Write report with AI</strong> to draft the narrative from {sponsor.program}&apos;s live data.
                </div>
              )}
            </section>

            {report && !loading && (
              <section>
                <h3 className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#1aa6a6] uppercase">What&apos;s next</h3>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {report.nextSteps.map((s) => (
                    <li key={s} className="flex gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#1aa6a6]" />
                      {s}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-6 py-3 text-[11px] text-slate-500 sm:px-8">
            <span>Prepared for {sponsor.contact} · Renewal {fmtDate(sponsor.renewal, "long")}</span>
            <span>Sample data · prototype by Blackshore</span>
          </footer>
        </article>
      </div>
    </div>
  );
}

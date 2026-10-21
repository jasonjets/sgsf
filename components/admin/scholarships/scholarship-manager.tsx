"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ArrowRight, Award, Star, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartCard } from "@/components/dash/chart-card";
import { Meter } from "@/components/dash/meter";
import { fmtDate, usd } from "@/lib/format";
import type { ScholarshipStage } from "@/lib/data/types";
import { cn } from "@/lib/utils";

export interface ScholarshipRow {
  id: string;
  girl: string;
  grade: number;
  school: string;
  mentor: string | null;
  submittedAt: string;
  stage: ScholarshipStage;
  essayTitle: string;
  gpa: number;
  intendedMajor: string;
  collegePlan: string | null;
  scores: { reviewer: string; academics: number; essay: number; need: number; involvement: number }[];
  avgScore: number | null;
  award: number;
}

const STAGES: ScholarshipStage[] = ["Submitted", "Under review", "Finalist", "Awarded", "Not selected"];
const NEXT: Partial<Record<ScholarshipStage, ScholarshipStage>> = { Submitted: "Under review", "Under review": "Finalist" };
const STAGE_STYLE: Record<ScholarshipStage, string> = {
  Submitted: "bg-muted text-foreground",
  "Under review": "bg-accent text-accent-foreground",
  Finalist: "bg-brand-sun/25 text-amber-900 dark:text-amber-100",
  Awarded: "bg-success/15 text-success",
  "Not selected": "bg-muted text-muted-foreground",
};
const CRITERIA = ["academics", "essay", "need", "involvement"] as const;

export function ScholarshipManager({ rows: initial, budget }: { rows: ScholarshipRow[]; budget: number }) {
  const [rows, setRows] = useState(initial);
  const [filter, setFilter] = useState<ScholarshipStage | "All">("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const [amount, setAmount] = useState("1500");
  const open = rows.find((r) => r.id === openId) ?? null;
  const awarded = rows.reduce((s, r) => s + r.award, 0);
  const remaining = budget - awarded;
  const shown = useMemo(() => (filter === "All" ? rows : rows.filter((r) => r.stage === filter)).sort((a, b) => (b.avgScore ?? 0) - (a.avgScore ?? 0)), [rows, filter]);

  const update = (id: string, patch: Partial<ScholarshipRow>) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  function award(r: ScholarshipRow) {
    const amt = Number(amount);
    if (!amt || amt <= 0) return toast.error("Enter an award amount");
    if (amt > remaining) return toast.error("Over budget", { description: `Only ${usd(remaining)} left in this year's ${usd(budget)} scholarship budget.` });
    update(r.id, { stage: "Awarded", award: amt });
    toast.success(`${usd(amt)} awarded to ${r.girl}`, { description: "Award letter emailed to her and her parent. Funds go straight to her college." });
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-3">
        <ChartCard title="Scholarship budget" description={`${usd(budget)} available this cycle`}>
          <p className="text-3xl font-semibold tabular">{usd(awarded)}</p>
          <p className="text-sm text-muted-foreground">committed · {usd(remaining)} remaining</p>
          <Meter value={awarded} max={budget} tone="teal" className="mt-3 h-3" />
          <p className="mt-3 text-xs text-muted-foreground">Past cycles are kept as history, so you can show sponsors every dollar awarded and where each scholar enrolled.</p>
        </ChartCard>
        <ChartCard className="lg:col-span-2" title="Pipeline" description="Click a stage to filter the table">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {STAGES.map((s) => {
              const n = rows.filter((r) => r.stage === s).length;
              return (
                <button
                  key={s}
                  onClick={() => setFilter(filter === s ? "All" : s)}
                  className={cn("rounded-xl border p-3 text-left transition-colors hover:bg-muted/60", filter === s && "border-primary ring-2 ring-primary/20")}
                >
                  <p className="text-xs text-muted-foreground">{s}</p>
                  <p className="text-2xl font-semibold tabular">{n}</p>
                  <Meter value={n} max={rows.length} className="mt-1.5 h-1" tone={s === "Awarded" ? "success" : s === "Finalist" ? "sun" : "primary"} />
                </button>
              );
            })}
          </div>
        </ChartCard>
      </div>

      <ChartCard
        title="Applications"
        description="Ranked by average reviewer score (1–5)"
        action={filter !== "All" ? <Button variant="ghost" size="sm" onClick={() => setFilter("All")}>Clear filter <X /></Button> : undefined}
      >
        <div className="-mx-4 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Applicant</TableHead>
                <TableHead>GPA</TableHead>
                <TableHead className="hidden md:table-cell">Intended major</TableHead>
                <TableHead className="hidden lg:table-cell">Essay</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead className="pr-4 text-right">Award</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.map((r) => (
                <TableRow key={r.id} className="cursor-pointer" onClick={() => setOpenId(r.id)}>
                  <TableCell className="pl-4">
                    <p className="font-medium">{r.girl}</p>
                    <p className="text-xs text-muted-foreground">
                      Grade {r.grade} · {r.school}
                    </p>
                  </TableCell>
                  <TableCell className="tabular">{r.gpa.toFixed(2)}</TableCell>
                  <TableCell className="hidden md:table-cell">{r.intendedMajor}</TableCell>
                  <TableCell className="hidden max-w-[260px] truncate text-muted-foreground lg:table-cell">&ldquo;{r.essayTitle}&rdquo;</TableCell>
                  <TableCell>
                    {r.avgScore ? (
                      <span className="inline-flex items-center gap-1 font-semibold tabular">
                        <Star className="size-3.5 fill-brand-sun text-brand-sun" /> {r.avgScore.toFixed(1)}
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground">Unscored</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap", STAGE_STYLE[r.stage])}>{r.stage}</span>
                  </TableCell>
                  <TableCell className="pr-4 text-right font-medium tabular">{r.award ? usd(r.award) : "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </ChartCard>

      <Sheet open={!!open} onOpenChange={(o) => !o && setOpenId(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-md">
          {open && (
            <>
              <SheetHeader>
                <SheetTitle>{open.girl}</SheetTitle>
                <SheetDescription>
                  Grade {open.grade} · {open.school} · submitted {fmtDate(open.submittedAt, "short")}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-5 px-4 pb-6 text-sm">
                <div className="flex flex-wrap gap-1.5">
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", STAGE_STYLE[open.stage])}>{open.stage}</span>
                  <Badge variant="outline">GPA {open.gpa.toFixed(2)}</Badge>
                  <Badge variant="outline">{open.intendedMajor}</Badge>
                  {open.collegePlan && <Badge variant="outline">{open.collegePlan}</Badge>}
                </div>
                <div className="rounded-lg bg-muted/60 p-3">
                  <p className="text-xs text-muted-foreground uppercase">Essay</p>
                  <p className="mt-0.5 font-medium">&ldquo;{open.essayTitle}&rdquo;</p>
                  {open.mentor && <p className="mt-1 text-xs text-muted-foreground">Recommendation from mentor {open.mentor}</p>}
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Rubric</p>
                  {open.scores.length === 0 ? (
                    <p className="rounded-lg border border-dashed p-3 text-center text-xs text-muted-foreground">Not yet reviewed. Move to &ldquo;Under review&rdquo; to assign reviewers.</p>
                  ) : (
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-xs text-muted-foreground">
                          <th className="py-1 text-left font-medium">Criterion</th>
                          {open.scores.map((s) => (
                            <th key={s.reviewer} className="py-1 text-right font-medium">
                              {s.reviewer}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {CRITERIA.map((c) => (
                          <tr key={c} className="border-t">
                            <td className="py-1.5 capitalize">{c}</td>
                            {open.scores.map((s) => (
                              <td key={s.reviewer} className="py-1.5 text-right tabular">
                                {s[c].toFixed(1)}
                              </td>
                            ))}
                          </tr>
                        ))}
                        <tr className="border-t font-semibold">
                          <td className="py-1.5">Average</td>
                          <td colSpan={open.scores.length} className="py-1.5 text-right tabular">
                            {open.avgScore?.toFixed(1)} / 5
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  )}
                </div>

                {open.stage === "Awarded" ? (
                  <div className="flex items-center gap-2 rounded-lg bg-success/10 p-3 text-success">
                    <Award className="size-4" /> Awarded {usd(open.award)}
                  </div>
                ) : open.stage === "Not selected" ? (
                  <p className="rounded-lg bg-muted p-3 text-xs text-muted-foreground">Not selected this cycle. She&rsquo;ll get a kind note with feedback and an invite to reapply.</p>
                ) : (
                  <div className="space-y-3">
                    {open.stage === "Finalist" && (
                      <div className="flex items-end gap-2">
                        <div className="flex-1 space-y-1.5">
                          <Label htmlFor="award-amt">Award amount</Label>
                          <Input id="award-amt" type="number" min={100} step={100} value={amount} onChange={(e) => setAmount(e.target.value)} />
                        </div>
                        <Button onClick={() => award(open)}>
                          <Award /> Award
                        </Button>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground">{usd(remaining)} left in the budget.</p>
                    <div className="flex gap-2">
                      {NEXT[open.stage] && (
                        <Button
                          className="flex-1"
                          variant={open.stage === "Finalist" ? "outline" : "default"}
                          onClick={() => {
                            const next = NEXT[open.stage]!;
                            update(open.id, {
                              stage: next,
                              scores: open.scores.length ? open.scores : [{ reviewer: "L. Gurnell", academics: 4, essay: 4, need: 4, involvement: 4 }],
                              avgScore: open.avgScore ?? 4,
                            });
                            toast.success(`${open.girl} moved to ${next}`);
                          }}
                        >
                          Move to {NEXT[open.stage]} <ArrowRight />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        onClick={() => {
                          update(open.id, { stage: "Not selected" });
                          toast(`${open.girl} marked not selected`);
                        }}
                      >
                        Decline
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

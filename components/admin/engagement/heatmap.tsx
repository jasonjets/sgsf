"use client";

import { useMemo, useState } from "react";
import { NativeSelect } from "@/components/common/native-select";
import { fmtDate, pct } from "@/lib/format";
import { cn } from "@/lib/utils";

export type HeatRow = {
  id: string;
  name: string;
  grade: number;
  cohort: string;
  rate8: number;
  score: number;
  missRun: number;
  history: (boolean | null)[];
};

type SortKey = "attention" | "name" | "rate" | "score";

export function CheckinHeatmap({ rows, weeks }: { rows: HeatRow[]; weeks: string[] }) {
  const [cohort, setCohort] = useState("all");
  const [grade, setGrade] = useState("all");
  const [sort, setSort] = useState<SortKey>("attention");

  const cohorts = useMemo(() => [...new Set(rows.map((r) => r.cohort))].sort(), [rows]);
  const grades = useMemo(() => [...new Set(rows.map((r) => r.grade))].sort((a, b) => a - b), [rows]);

  const visible = useMemo(() => {
    const list = rows.filter((r) => (cohort === "all" || r.cohort === cohort) && (grade === "all" || r.grade === Number(grade)));
    const cmp: Record<SortKey, (a: HeatRow, b: HeatRow) => number> = {
      attention: (a, b) => b.missRun - a.missRun || a.rate8 - b.rate8,
      name: (a, b) => a.name.localeCompare(b.name),
      rate: (a, b) => b.rate8 - a.rate8,
      score: (a, b) => b.score - a.score,
    };
    return [...list].sort(cmp[sort]);
  }, [rows, cohort, grade, sort]);

  const last = weeks.length - 1;
  const cols = `minmax(130px,200px) repeat(${weeks.length}, minmax(20px,1fr)) 52px`;

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <NativeSelect aria-label="Cohort" value={cohort} onChange={(e) => setCohort(e.target.value)} className="sm:w-44">
            <option value="all">All cohorts</option>
            {cohorts.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </NativeSelect>
          <NativeSelect aria-label="Grade" value={grade} onChange={(e) => setGrade(e.target.value)} className="sm:w-32">
            <option value="all">All grades</option>
            {grades.map((g) => (
              <option key={g} value={g}>
                Grade {g}
              </option>
            ))}
          </NativeSelect>
          <NativeSelect aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="col-span-2 sm:col-span-1 sm:w-48">
            <option value="attention">Needs attention first</option>
            <option value="rate">Highest response rate</option>
            <option value="score">Engagement score</option>
            <option value="name">Name A–Z</option>
          </NativeSelect>
        </div>
        <Legend />
      </div>

      <div className="max-h-[520px] overflow-auto rounded-lg border">
        <div className="min-w-[560px]">
          <div className="sticky top-0 z-10 grid items-end gap-x-1 border-b bg-card px-3 py-2 text-[10px] text-muted-foreground" style={{ gridTemplateColumns: cols }}>
            <span className="text-xs font-medium text-foreground">{visible.length} girls</span>
            {weeks.map((w, i) => (
              <span key={w} className={cn("text-center leading-tight", i === last && "font-semibold text-brand-teal")} title={`Week of ${fmtDate(w, "medium")}`}>
                {i % 2 === 1 || i === last ? (
                  <>
                    {fmtDate(w, "short").split(" ")[0]}
                    <br />
                    {fmtDate(w, "short").split(" ")[1]}
                  </>
                ) : (
                  ""
                )}
              </span>
            ))}
            <span className="text-right">8-wk</span>
          </div>
          {visible.map((r) => (
            <div key={r.id} className="grid items-center gap-x-1 px-3 py-[3px] hover:bg-accent/40" style={{ gridTemplateColumns: cols }}>
              <span className="truncate text-xs">
                <span className="font-medium">{r.name}</span> <span className="text-muted-foreground">· {r.grade}</span>
              </span>
              {r.history.map((h, i) => {
                const status = h === null ? "Not sent" : h ? "Responded" : i === last ? "Waiting (this week)" : "Missed";
                return (
                  <span key={i} className="grid place-items-center" title={`${r.name} · week of ${fmtDate(weeks[i], "short")} · ${status}`}>
                    <Dot state={h === null ? "none" : h ? "yes" : i === last ? "pending" : "no"} />
                  </span>
                );
              })}
              <span className={cn("text-right text-xs font-medium tabular", r.rate8 < 0.4 ? "text-destructive" : r.rate8 >= 0.75 ? "text-success" : "")}>{pct(r.rate8)}</span>
            </div>
          ))}
          {visible.length === 0 && <p className="p-6 text-center text-sm text-muted-foreground">No girls match these filters.</p>}
        </div>
      </div>
    </div>
  );
}

function Dot({ state }: { state: "yes" | "no" | "none" | "pending" }) {
  return (
    <span
      className={cn(
        "block rounded-full",
        state === "yes" && "size-3.5 bg-brand-teal shadow-[0_0_0_2px_color-mix(in_oklab,var(--brand-teal)_20%,transparent)]",
        state === "no" && "size-3 border-2 border-primary/45 dark:border-primary/60",
        state === "pending" && "size-3 border border-dashed border-muted-foreground/60",
        state === "none" && "size-1.5 bg-muted-foreground/25",
      )}
    />
  );
}

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <Dot state="yes" /> Responded
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Dot state="no" /> Missed
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Dot state="pending" /> This week (open)
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Dot state="none" /> Not sent
      </span>
    </div>
  );
}

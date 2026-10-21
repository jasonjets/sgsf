import { usd } from "@/lib/format";

export type GoalRow = { label: string; target: number; actual: number; unit: string; metric: string; ratio: number };

/** Dollar goals are stored with a generic unit, so detect them by metric key. */
export function fmtGoal(g: Pick<GoalRow, "unit" | "metric">, v: number) {
  if (g.metric === "scholarships.awarded") return usd(v);
  if (g.unit === "%") return `${v}%`;
  return `${v.toLocaleString()}${g.unit === "hours" ? " hrs" : ""}`;
}

"use client";

import { Bar, CartesianGrid, ComposedChart, ResponsiveContainer, Scatter, Tooltip, XAxis, YAxis } from "recharts";
import { C, ChartTooltip, axisProps } from "@/components/dash/chart-theme";
import { pct } from "@/lib/format";

export type MissionRow = { label: string; baseline: number; current: number; target: number };

export function MissionChart({ data }: { data: MissionRow[] }) {
  return (
    <div className="hidden h-[260px] w-full sm:block">
      <ResponsiveContainer>
        <ComposedChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }} barGap={4}>
          <CartesianGrid vertical={false} stroke={C.grid} strokeDasharray="3 3" />
          <XAxis dataKey="label" {...axisProps} interval={0} tickFormatter={(l: string) => l.replace("Alumnae ", "").replace("Girls in ", "")} />
          <YAxis domain={[0, 1]} tickFormatter={(v) => pct(v)} {...axisProps} width={44} />
          <Tooltip content={<ChartTooltip formatter={(v) => pct(v)} />} cursor={{ fill: "var(--muted)", opacity: 0.5 }} />
          <Bar dataKey="baseline" name="2020 baseline" fill="var(--muted-foreground)" fillOpacity={0.35} radius={[4, 4, 0, 0]} maxBarSize={44} />
          <Bar dataKey="current" name="Today" fill={C.teal} radius={[4, 4, 0, 0]} maxBarSize={44} />
          <Scatter dataKey="target" name="+25% target" fill={C.sun} shape={(p: { cx?: number; cy?: number }) => <rect x={(p.cx ?? 0) - 26} y={(p.cy ?? 0) - 1.5} width={52} height={3} rx={1.5} fill="var(--brand-sun)" />} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

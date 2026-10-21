"use client";

import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { C, ChartTooltip, axisProps } from "@/components/dash/chart-theme";
import { monthLabel, pct } from "@/lib/format";

export function MonthlyBars({ data, height = 220 }: { data: { month: string; rate: number; completed: number; sent: number }[]; height?: number }) {
  const rows = data.map((d) => ({ ...d, key: d.month.slice(0, 7) }));
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer>
        <BarChart data={rows} margin={{ top: 20, right: 4, left: -12, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={C.grid} strokeDasharray="3 3" />
          <XAxis dataKey="key" tickFormatter={monthLabel} {...axisProps} />
          <YAxis domain={[0, 1]} tickFormatter={(v) => pct(v)} {...axisProps} width={44} />
          <Tooltip cursor={{ fill: "var(--muted)", opacity: 0.6 }} content={<ChartTooltip formatter={(v) => pct(v)} labelFormatter={(l) => `${monthLabel(String(l))} check-in`} />} />
          <Bar dataKey="rate" name="Completed" fill={C.teal} radius={[6, 6, 0, 0]} maxBarSize={44}>
            <LabelList dataKey="rate" position="top" formatter={(v) => pct(Number(v))} fontSize={11} fill="var(--muted-foreground)" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

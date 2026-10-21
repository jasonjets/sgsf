"use client";

import { CartesianGrid, Line, LineChart, ReferenceArea, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { C, ChartTooltip, axisProps } from "@/components/dash/chart-theme";
import { fmtDate, pct } from "@/lib/format";

export type ResponseRow = { week: string; rate: number; emailRate: number | null; smsRate: number | null; openRate?: number | null; inProgress?: boolean };

export function ResponseLines({
  data,
  smsStart,
  height = 240,
  showOpens = false,
}: {
  data: ResponseRow[];
  smsStart?: string;
  height?: number;
  showOpens?: boolean;
}) {
  const rows = data.filter((d) => !d.inProgress);
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer>
        <LineChart data={rows} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={C.grid} strokeDasharray="3 3" />
          {smsStart && <ReferenceArea x1={smsStart} x2={rows[rows.length - 1]?.week} fill="var(--brand-teal)" fillOpacity={0.07} label={{ value: "SMS pilot", position: "insideTopLeft", fontSize: 10, fill: "var(--muted-foreground)" }} />}
          <XAxis dataKey="week" tickFormatter={(w) => fmtDate(w, "short")} {...axisProps} minTickGap={18} />
          <YAxis domain={[0, 1]} tickFormatter={(v) => pct(v)} {...axisProps} width={44} />
          <Tooltip content={<ChartTooltip formatter={(v) => pct(v)} labelFormatter={(l) => `Week of ${fmtDate(String(l), "short")}`} />} />
          <Line type="monotone" dataKey="rate" name="All responses" stroke={C.petrol} strokeWidth={2.5} dot={false} />
          <Line type="monotone" dataKey="emailRate" name="Email" stroke={C.violet} strokeWidth={1.5} strokeDasharray="4 3" dot={false} connectNulls />
          <Line type="monotone" dataKey="smsRate" name="SMS" stroke={C.teal} strokeWidth={2} dot={{ r: 2.5 }} connectNulls />
          {showOpens && <Line type="monotone" dataKey="openRate" name="Email opens (CC)" stroke={C.sun} strokeWidth={1.5} dot={false} />}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

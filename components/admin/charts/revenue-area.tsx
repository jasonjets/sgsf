"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { C, ChartTooltip, axisProps } from "@/components/dash/chart-theme";
import { monthLabel, usd } from "@/lib/format";

export type RevenueRow = { month: string; donation: number; membership: number; ticketing: number; "peer-to-peer": number };

const SERIES = [
  { key: "donation", name: "Donations", color: C.petrol },
  { key: "ticketing", name: "Tickets", color: C.teal },
  { key: "membership", name: "Memberships", color: C.sun },
  { key: "peer-to-peer", name: "Peer-to-peer", color: C.violet },
] as const;

export function RevenueArea({ data, height = 260 }: { data: RevenueRow[]; height?: number }) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
          <defs>
            {SERIES.map((s) => (
              <linearGradient key={s.key} id={`g-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity={0.55} />
                <stop offset="100%" stopColor={s.color} stopOpacity={0.05} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid vertical={false} stroke={C.grid} strokeDasharray="3 3" />
          <XAxis dataKey="month" tickFormatter={monthLabel} {...axisProps} interval="preserveStartEnd" minTickGap={16} />
          <YAxis tickFormatter={(v) => usd(v, { compact: true })} {...axisProps} width={52} />
          <Tooltip content={<ChartTooltip formatter={(v) => usd(v)} labelFormatter={(l) => monthLabel(String(l))} />} />
          {SERIES.map((s) => (
            <Area key={s.key} type="monotone" dataKey={s.key} name={s.name} stackId="1" stroke={s.color} strokeWidth={1.5} fill={`url(#g-${s.key})`} />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RevenueLegend() {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
      {SERIES.map((s) => (
        <span key={s.key} className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm" style={{ background: s.color }} /> {s.name}
        </span>
      ))}
    </div>
  );
}

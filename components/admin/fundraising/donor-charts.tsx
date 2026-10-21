"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { C, ChartTooltip, axisProps } from "@/components/dash/chart-theme";
import { monthLabel, num } from "@/lib/format";

export function NewVsReturningChart({ data, height = 240 }: { data: { month: string; new: number; returning: number }[]; height?: number }) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 8, right: 4, left: -16, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={C.grid} strokeDasharray="3 3" />
          <XAxis dataKey="month" tickFormatter={monthLabel} {...axisProps} minTickGap={12} />
          <YAxis {...axisProps} width={40} allowDecimals={false} />
          <Tooltip cursor={{ fill: "var(--muted)", opacity: 0.6 }} content={<ChartTooltip formatter={(v) => `${v} donors`} labelFormatter={(l) => monthLabel(String(l))} />} />
          <Bar dataKey="returning" name="Returning" stackId="a" fill={C.petrol} radius={[0, 0, 0, 0]} />
          <Bar dataKey="new" name="New" stackId="a" fill={C.teal} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ContactsGrowthChart({ data, height = 200 }: { data: { month: string; total: number }[]; height?: number }) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
          <defs>
            <linearGradient id="g-contacts" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C.teal} stopOpacity={0.45} />
              <stop offset="100%" stopColor={C.teal} stopOpacity={0.03} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke={C.grid} strokeDasharray="3 3" />
          <XAxis dataKey="month" tickFormatter={monthLabel} {...axisProps} minTickGap={20} />
          <YAxis {...axisProps} width={44} tickFormatter={(v) => num(v, true)} domain={["dataMin - 50", "dataMax + 50"]} />
          <Tooltip content={<ChartTooltip formatter={(v) => `${v.toLocaleString()} contacts`} labelFormatter={(l) => monthLabel(String(l))} />} />
          <Area type="monotone" dataKey="total" name="Contacts" stroke={C.teal} strokeWidth={2} fill="url(#g-contacts)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ChartLegend({ items }: { items: { label: string; color: string }[] }) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
      {items.map((s) => (
        <span key={s.label} className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm" style={{ background: s.color }} /> {s.label}
        </span>
      ))}
    </div>
  );
}

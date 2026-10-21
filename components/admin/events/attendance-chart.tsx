"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { C, ChartTooltip, axisProps } from "@/components/dash/chart-theme";

export function AttendanceChart({ data }: { data: { name: string; capacity: number; registered: number; attended: number }[] }) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 8, right: 4, left: -16, bottom: 0 }} barGap={2}>
          <CartesianGrid vertical={false} stroke={C.grid} strokeDasharray="3 3" />
          <XAxis dataKey="name" {...axisProps} interval={0} tick={{ fontSize: 10 }} />
          <YAxis {...axisProps} width={40} />
          <Tooltip cursor={{ fill: "var(--muted)", opacity: 0.5 }} content={<ChartTooltip />} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="capacity" name="Capacity" fill="var(--muted-foreground)" fillOpacity={0.25} radius={[4, 4, 0, 0]} />
          <Bar dataKey="registered" name="Registered" fill={C.petrol} radius={[4, 4, 0, 0]} />
          <Bar dataKey="attended" name="Attended (QR)" fill={C.teal} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

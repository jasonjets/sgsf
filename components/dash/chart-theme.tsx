"use client";

// Shared Recharts styling bound to the brand tokens.
export const C = {
  petrol: "var(--chart-1)",
  teal: "var(--chart-2)",
  sun: "var(--chart-3)",
  violet: "var(--chart-4)",
  rose: "var(--chart-5)",
  grid: "var(--border)",
  axis: "var(--muted-foreground)",
};

export const axisProps = {
  stroke: C.axis,
  fontSize: 11,
  tickLine: false,
  axisLine: false,
} as const;

type TooltipPayload = { name?: string; value?: number | string; color?: string; dataKey?: string | number; payload?: Record<string, unknown> };

export function ChartTooltip({
  active,
  payload,
  label,
  formatter,
  labelFormatter,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string | number;
  formatter?: (v: number, name: string) => string;
  labelFormatter?: (l: string | number) => string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-xs shadow-md">
      {label !== undefined && <p className="mb-1 font-semibold">{labelFormatter ? labelFormatter(label) : label}</p>}
      <ul className="space-y-0.5">
        {payload
          .filter((p) => p.value !== null && p.value !== undefined)
          .map((p) => (
            <li key={String(p.dataKey ?? p.name)} className="flex items-center gap-2">
              <span className="size-2 rounded-full" style={{ background: p.color }} />
              <span className="text-muted-foreground">{p.name}</span>
              <span className="ml-auto pl-3 font-medium tabular">{formatter ? formatter(Number(p.value), String(p.name)) : p.value}</span>
            </li>
          ))}
      </ul>
    </div>
  );
}

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function KpiCard({
  label,
  value,
  delta,
  deltaLabel,
  hint,
  icon: Icon,
  accent = false,
  children,
}: {
  label: string;
  value: React.ReactNode;
  delta?: number;
  deltaLabel?: string;
  hint?: React.ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
  accent?: boolean;
  children?: React.ReactNode;
}) {
  const up = (delta ?? 0) >= 0;
  return (
    <Card className={cn("gap-2 px-4", accent && "bg-primary text-primary-foreground ring-0")}>
      <div className="flex items-center justify-between gap-2">
        <p className={cn("text-xs font-medium tracking-wide uppercase", accent ? "text-primary-foreground/75" : "text-muted-foreground")}>{label}</p>
        {Icon && (
          <span className={cn("grid size-7 place-items-center rounded-lg", accent ? "bg-white/15" : "bg-accent text-accent-foreground")}>
            <Icon className="size-3.5" />
          </span>
        )}
      </div>
      <p className="tabular text-[26px] leading-none font-semibold tracking-tight">{value}</p>
      {(delta !== undefined || hint) && (
        <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 text-xs", accent ? "text-primary-foreground/80" : "text-muted-foreground")}>
          {delta !== undefined && (
            <span className={cn("inline-flex items-center gap-0.5 font-semibold", accent ? "text-white" : up ? "text-success" : "text-destructive")}>
              {up ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
              {Math.abs(delta * 100).toFixed(0)}%
            </span>
          )}
          {deltaLabel && <span>{deltaLabel}</span>}
          {hint && <span>{hint}</span>}
        </div>
      )}
      {children}
    </Card>
  );
}

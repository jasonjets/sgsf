import { cn } from "@/lib/utils";

export function Meter({
  value,
  max = 1,
  className,
  barClassName,
  tone = "primary",
  marker,
}: {
  value: number;
  max?: number;
  className?: string;
  barClassName?: string;
  tone?: "primary" | "teal" | "success" | "warning" | "destructive" | "sun";
  /** Optional benchmark tick, as a fraction of max. */
  marker?: number;
}) {
  const ratio = Math.max(0, Math.min(1, value / max));
  const tones = {
    primary: "bg-primary",
    teal: "bg-brand-teal",
    success: "bg-success",
    warning: "bg-warning",
    destructive: "bg-destructive",
    sun: "bg-brand-sun",
  };
  return (
    <div className={cn("relative h-2 w-full overflow-visible rounded-full bg-muted", className)} role="meter" aria-valuenow={value} aria-valuemax={max}>
      <div className={cn("h-full rounded-full transition-[width] duration-700", tones[tone], barClassName)} style={{ width: `${ratio * 100}%` }} />
      {marker !== undefined && (
        <span className="absolute -top-1 h-4 w-0.5 rounded bg-foreground/60" style={{ left: `${Math.min(1, marker) * 100}%` }} aria-hidden />
      )}
    </div>
  );
}

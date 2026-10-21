import { Database } from "lucide-react";
import { cn } from "@/lib/utils";

export function SampleBadge({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full bg-brand-sun/20 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:text-amber-200", className)} title="Prototype running on sample data — no real people">
      <Database className="size-3" /> Sample data
    </span>
  );
}

"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, QrCode, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChartCard } from "@/components/dash/chart-card";
import { Meter } from "@/components/dash/meter";
import { fmtDate } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Decorative QR-style pattern (demo only, not a scannable code). */
export function QrPattern({ value, className }: { value: string; className?: string }) {
  const N = 21;
  const cells = useMemo(() => {
    let h = 2166136261;
    for (const ch of value) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const out: boolean[] = [];
    for (let i = 0; i < N * N; i++) {
      h = Math.imul(h ^ (h >>> 13), 2654435761);
      out.push(((h >>> 7) & 1) === 1);
    }
    return out;
  }, [value]);
  const finder = (x: number, y: number) => {
    const inBox = (ox: number, oy: number) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7;
    for (const [ox, oy] of [[0, 0], [N - 7, 0], [0, N - 7]]) {
      if (inBox(ox, oy)) {
        const dx = x - ox, dy = y - oy;
        return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4) ? 1 : 0;
      }
    }
    return -1;
  };
  return (
    <svg viewBox={`-1 -1 ${N + 2} ${N + 2}`} className={cn("rounded-lg bg-white", className)} shapeRendering="crispEdges" role="img" aria-label="Check-in code">
      {cells.map((on, i) => {
        const x = i % N, y = Math.floor(i / N);
        const f = finder(x, y);
        return (f === 1 || (f === -1 && on)) && <rect key={i} x={x} y={y} width={1} height={1} fill="#0b4a63" />;
      })}
    </svg>
  );
}

export function QrCheckIn({ event, roster }: { event: { id: string; name: string; date: string; location: string }; roster: { id: string; name: string; grade: number }[] }) {
  const [checked, setChecked] = useState<string[]>([]);
  const [scanning, setScanning] = useState(false);
  const next = roster.find((g) => !checked.includes(g.id));

  function scan() {
    if (!next) return;
    setScanning(true);
    setTimeout(() => {
      setChecked((c) => [...c, next.id]);
      setScanning(false);
      toast.success(`${next.name} checked in`, { description: "Attendance recorded · engagement score updated · parent gets an arrival text." });
    }, 650);
  }

  return (
    <ChartCard
      title={
        <span className="inline-flex items-center gap-2">
          <QrCode className="size-4 text-brand-teal" /> Door check-in
        </span>
      }
      description={`${event.name} · ${fmtDate(event.date, "weekday")} · ${event.location}`}
    >
      <div className="grid gap-6 md:grid-cols-[220px_1fr]">
        <div className="flex flex-col items-center gap-3">
          <div className={cn("relative rounded-2xl border p-3 transition-shadow", scanning && "shadow-[0_0_0_4px_var(--brand-teal)]")}>
            <QrPattern value={next?.id ?? "done"} className="size-40" />
            {scanning && <span className="absolute inset-x-3 top-1/2 h-0.5 animate-pulse bg-brand-teal" />}
          </div>
          <p className="text-center text-xs text-muted-foreground">Each girl&rsquo;s ticket QR lives in her portal and her text reminder.</p>
          <Button onClick={scan} disabled={!next || scanning} className="w-full">
            <ScanLine /> {next ? `Scan ${next.name.split(" ")[0]}'s ticket` : "Everyone's in!"}
          </Button>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium">
              Checked in: <span className="tabular">{checked.length}</span> / {roster.length}
            </span>
            <span className="text-xs text-muted-foreground">Sample roster</span>
          </div>
          <Meter value={checked.length} max={roster.length} tone="teal" className="mb-3" />
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {roster.map((g) => {
              const ok = checked.includes(g.id);
              return (
                <li key={g.id} className={cn("flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors", ok && "border-success/40 bg-success/10")}>
                  <CheckCircle2 className={cn("size-4", ok ? "text-success" : "text-muted-foreground/40")} />
                  <span className="flex-1 truncate">{g.name}</span>
                  <span className="text-xs text-muted-foreground">Gr {g.grade}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </ChartCard>
  );
}

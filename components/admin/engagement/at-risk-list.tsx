"use client";

import { BellRing, Check, MessageSquareText } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type RiskRow = {
  id: string;
  name: string;
  grade: number;
  cohort: string;
  missRun: number;
  lastResponse: string | null;
  mentor: string | null;
  parent: string;
  parentLang: "en" | "es";
  smsConsent: boolean;
};

export function AtRiskList({ rows }: { rows: RiskRow[] }) {
  const [done, setDone] = useState<Record<string, string>>({});

  function act(r: RiskRow) {
    if (r.mentor) {
      setDone((d) => ({ ...d, [r.id]: "Mentor notified" }));
      toast.success(`${r.mentor} was notified`, {
        description: `"${r.name.split(" ")[0]} has missed ${r.missRun} check-ins in a row. Could you reach out this week?" — logged to her record.`,
      });
    } else {
      setDone((d) => ({ ...d, [r.id]: "Parent texted" }));
      toast.success(`Text sent to ${r.parent}${r.parentLang === "es" ? " (in Spanish)" : ""}`, {
        description:
          r.parentLang === "es"
            ? `"Hola, extrañamos a ${r.name.split(" ")[0]} en SHINE. ¿Todo bien? Responda para hablar con nuestro equipo."`
            : `"Hi from SHINE! We've missed ${r.name.split(" ")[0]} lately. Is everything OK? Reply to reach our team."`,
      });
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-sm">
        <thead>
          <tr className="border-b text-left text-xs text-muted-foreground">
            <th className="py-2 pr-3 font-medium">Girl</th>
            <th className="py-2 pr-3 font-medium">Missed in a row</th>
            <th className="py-2 pr-3 font-medium">Last response</th>
            <th className="py-2 pr-3 font-medium">Mentor</th>
            <th className="py-2 pr-3 font-medium">Parent</th>
            <th className="py-2 text-right font-medium">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((r) => (
            <tr key={r.id} className={cn(done[r.id] && "bg-success/5")}>
              <td className="py-2.5 pr-3">
                <p className="font-medium">{r.name}</p>
                <p className="text-xs text-muted-foreground">
                  Grade {r.grade} · {r.cohort}
                </p>
              </td>
              <td className="py-2.5 pr-3">
                <span className="inline-flex items-center gap-1">
                  {Array.from({ length: Math.min(r.missRun, 6) }, (_, i) => (
                    <span key={i} className="size-2.5 rounded-full border-2 border-destructive/70" />
                  ))}
                  <span className={cn("ml-1 font-semibold tabular", r.missRun >= 5 ? "text-destructive" : "text-warning")}>{r.missRun} weeks</span>
                </span>
              </td>
              <td className="py-2.5 pr-3 text-muted-foreground">{r.lastResponse ?? "Never"}</td>
              <td className="py-2.5 pr-3">{r.mentor ?? <span className="text-muted-foreground">Group program (IMPACT)</span>}</td>
              <td className="py-2.5 pr-3">
                <span className="inline-flex items-center gap-1.5">
                  {r.parent}
                  {r.parentLang === "es" && <Badge variant="outline">ES</Badge>}
                </span>
              </td>
              <td className="py-2.5 text-right">
                {done[r.id] ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                    <Check className="size-3.5" /> {done[r.id]}
                  </span>
                ) : r.mentor ? (
                  <Button size="sm" onClick={() => act(r)}>
                    <BellRing /> Notify mentor
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => act(r)}>
                    <MessageSquareText /> Text parent
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

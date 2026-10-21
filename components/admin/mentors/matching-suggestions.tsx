"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Check, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChartCard } from "@/components/dash/chart-card";
import { cn } from "@/lib/utils";

export interface MatchSuggestion {
  girl: { id: string; name: string; grade: number; school: string; interests: string[]; waitingDays: number };
  options: { mentorId: string; name: string; title: string; company: string; field: string; stage: string; score: number; reasons: string[] }[];
}

export function MatchingSuggestions({ suggestions }: { suggestions: MatchSuggestion[] }) {
  const [proposed, setProposed] = useState<Record<string, string>>({});

  return (
    <div id="matching" className="scroll-mt-20">
      <ChartCard
        title={
          <span className="inline-flex items-center gap-2">
            <Sparkles className="size-4 text-brand-teal" /> Matching suggestions
          </span>
        }
        description={`${suggestions.length} girls in 40/40 Mentorship are waiting for a mentor. Ranked by shared STEM interests, mentor capacity and experience.`}
      >
        {suggestions.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">Every girl in 40/40 Mentorship has a mentor. 🎉</p>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
            {suggestions.map((s) => (
              <div key={s.girl.id} className="rounded-xl border p-3">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold">{s.girl.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Grade {s.girl.grade} · {s.girl.school} · waiting {s.girl.waitingDays} days
                    </p>
                  </div>
                  {proposed[s.girl.id] && <Badge className="bg-success text-white">Proposed</Badge>}
                </div>
                <div className="mb-3 flex flex-wrap gap-1">
                  {s.girl.interests.map((i) => (
                    <Badge key={i} variant="secondary" className="text-[10px]">
                      {i}
                    </Badge>
                  ))}
                </div>
                <ul className="space-y-2">
                  {s.options.map((o, idx) => {
                    const chosen = proposed[s.girl.id] === o.mentorId;
                    return (
                      <li key={o.mentorId} className={cn("rounded-lg bg-muted/60 p-2.5", chosen && "ring-2 ring-success/60")}>
                        <div className="flex items-center gap-3">
                          <div className="grid size-10 shrink-0 place-items-center rounded-full bg-background text-sm font-semibold text-brand-teal tabular ring-1 ring-brand-teal/30">{o.score}</div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">
                              {o.name} {idx === 0 && <span className="text-[10px] font-semibold text-brand-teal uppercase">Best fit</span>}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              {o.title} · {o.company}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            variant={chosen ? "secondary" : idx === 0 ? "default" : "outline"}
                            disabled={!!proposed[s.girl.id]}
                            onClick={() => {
                              setProposed((p) => ({ ...p, [s.girl.id]: o.mentorId }));
                              toast.success(`Match proposed: ${s.girl.name} + ${o.name}`, { description: "Parent & mentor notified for approval. Nothing is shared until both say yes." });
                            }}
                          >
                            {chosen ? (
                              <>
                                <Check /> Sent
                              </>
                            ) : (
                              "Propose"
                            )}
                          </Button>
                        </div>
                        <p className="mt-1.5 pl-13 text-xs text-muted-foreground">{o.reasons.join(" · ")}</p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}
      </ChartCard>
    </div>
  );
}

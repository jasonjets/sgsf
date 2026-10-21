"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { AlertTriangle, ArrowRight, BadgeCheck, CheckCircle2, Clock, FileSignature, GraduationCap, Loader2, ShieldCheck, ShieldQuestion, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Meter } from "@/components/dash/meter";
import { NativeSelect } from "@/components/common/native-select";
import { fmtDate } from "@/lib/format";
import type { MentorStage } from "@/lib/data/types";
import { cn } from "@/lib/utils";

export interface BoardMentor {
  id: string;
  name: string;
  title: string;
  company: string;
  field: string;
  email: string;
  stage: MentorStage;
  appliedAt: string;
  check: { status: "clear" | "pending" | "not started"; expiresAt?: string };
  checkDaysLeft: number | null;
  modulesDone: number;
  conduct: boolean;
  hours: number;
  closedReason: string | null;
  mentees: { id: string; name: string; grade: number; school: string }[];
  touchpoints: { id: string; date: string; kind: string; minutes: number; summary: string; girl: string }[];
}

const STAGES: { stage: MentorStage; standard: string }[] = [
  { stage: "Applied", standard: "Recruitment" },
  { stage: "Screening", standard: "Screening" },
  { stage: "Training", standard: "Training" },
  { stage: "Matched", standard: "Matching & initiating" },
  { stage: "Active", standard: "Monitoring & support" },
  { stage: "Closed", standard: "Closure" },
];

const NEXT: Partial<Record<MentorStage, MentorStage>> = { Applied: "Screening", Screening: "Training", Training: "Matched", Matched: "Active" };
const PREVIEW = 4;

export function MentorBoard({ mentors: initial, trainingModules }: { mentors: BoardMentor[]; trainingModules: string[] }) {
  const [mentors, setMentors] = useState(initial);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [detailId, setDetailId] = useState<string | null>(null);
  const [closingId, setClosingId] = useState<string | null>(null);
  const detail = mentors.find((m) => m.id === detailId) ?? null;
  const closing = mentors.find((m) => m.id === closingId) ?? null;
  const total = trainingModules.length;

  const byStage = useMemo(() => {
    const map = new Map<MentorStage, BoardMentor[]>();
    STAGES.forEach((s) => map.set(s.stage, []));
    mentors.forEach((m) => map.get(m.stage)!.push(m));
    return map;
  }, [mentors]);

  const update = (id: string, patch: Partial<BoardMentor>) => setMentors((ms) => ms.map((m) => (m.id === id ? { ...m, ...patch } : m)));

  function advance(m: BoardMentor) {
    const next = NEXT[m.stage];
    if (!next) return;
    if (m.stage === "Screening" && m.check.status !== "clear") {
      toast.error(`${m.name} can't move to Training yet`, { description: "Background check must come back clear before training starts." });
      return;
    }
    if (m.stage === "Training" && (m.modulesDone < total || !m.conduct)) {
      toast.error(`${m.name} can't be matched yet`, {
        description: `${total - m.modulesDone} training module${total - m.modulesDone === 1 ? "" : "s"} left${m.conduct ? "" : " and the code of conduct isn't signed"}.`,
      });
      return;
    }
    const patch: Partial<BoardMentor> = { stage: next };
    if (m.stage === "Applied") patch.check = { status: "pending" };
    update(m.id, patch);
    toast.success(`${m.name} moved to ${next}`, {
      description:
        next === "Screening"
          ? "Background check ordered. We'll notify you when results arrive."
          : next === "Training"
            ? "Training invite sent with portal login."
            : next === "Matched"
              ? "Ready to match: see suggestions below."
              : "First meeting logged. Monthly support check-ins scheduled.",
    });
  }

  return (
    <section aria-labelledby="pipeline-title" className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 id="pipeline-title" className="text-lg font-semibold">Mentor pipeline</h2>
          <p className="text-sm text-muted-foreground">Each column is a standard from MENTOR&rsquo;s Elements of Effective Practice. Mentors can&rsquo;t skip a safety gate.</p>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {STAGES.map((s) => (
            <span key={s.stage} className="rounded-full border px-2 py-0.5 text-muted-foreground">
              {s.stage} <span className="font-semibold text-foreground tabular">{byStage.get(s.stage)!.length}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
        <div className="grid min-w-[1100px] grid-cols-6 gap-2.5">
          {STAGES.map(({ stage, standard }) => {
            const list = byStage.get(stage)!;
            const shown = expanded[stage] ? list : list.slice(0, PREVIEW);
            return (
              <div key={stage} className="flex flex-col rounded-xl bg-muted/60 p-2">
                <div className="flex items-center justify-between px-1.5 pt-1 pb-2">
                  <div>
                    <p className="text-sm font-semibold">{stage}</p>
                    <p className="text-[11px] text-muted-foreground">{standard}</p>
                  </div>
                  <span className="grid size-6 place-items-center rounded-full bg-background text-xs font-semibold tabular">{list.length}</span>
                </div>
                <div className="flex flex-col gap-2">
                  {shown.map((m) => (
                    <MentorCard
                      key={m.id}
                      m={m}
                      total={total}
                      onAdvance={() => advance(m)}
                      onOpen={() => setDetailId(m.id)}
                      onClear={() => {
                        update(m.id, { check: { status: "clear", expiresAt: "2028-10-20" }, checkDaysLeft: 730 });
                        toast.success(`Background check cleared for ${m.name}`);
                      }}
                      onModule={() => {
                        const done = Math.min(total, m.modulesDone + 1);
                        update(m.id, { modulesDone: done, conduct: done === total ? true : m.conduct });
                        toast(`Module complete: ${trainingModules[m.modulesDone]}`, { description: done === total ? "All training done and code of conduct signed." : `${done}/${total} modules` });
                      }}
                      onClose={() => setClosingId(m.id)}
                    />
                  ))}
                  {list.length > PREVIEW && (
                    <button onClick={() => setExpanded((e) => ({ ...e, [stage]: !e[stage] }))} className="rounded-lg py-1.5 text-xs font-medium text-muted-foreground hover:bg-background hover:text-foreground">
                      {expanded[stage] ? "Show less" : `Show all ${list.length}`}
                    </button>
                  )}
                  {list.length === 0 && <p className="px-2 py-6 text-center text-xs text-muted-foreground">No mentors here</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Sheet open={!!detail} onOpenChange={(o) => !o && setDetailId(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-md">
          {detail && (
            <>
              <SheetHeader>
                <SheetTitle>{detail.name}</SheetTitle>
                <SheetDescription>
                  {detail.title} · {detail.company}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-5 px-4 pb-6 text-sm">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <Stat label="Stage" value={detail.stage} />
                  <Stat label="Hours" value={String(detail.hours)} />
                  <Stat label="Mentees" value={String(detail.mentees.length)} />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Safety gates</p>
                  <GateRow ok={detail.check.status === "clear"} label={detail.check.status === "clear" ? `Background check clear · expires ${fmtDate(detail.check.expiresAt!, "medium")}` : `Background check ${detail.check.status}`} warn={detail.checkDaysLeft !== null && detail.checkDaysLeft < 30} />
                  <GateRow ok={detail.modulesDone >= total} label={`Training ${detail.modulesDone}/${total} modules`} />
                  {trainingModules.map((t, i) => (
                    <p key={t} className={cn("ml-6 flex items-center gap-1.5 text-xs", i < detail.modulesDone ? "text-foreground" : "text-muted-foreground")}>
                      {i < detail.modulesDone ? <CheckCircle2 className="size-3 text-success" /> : <span className="size-3 rounded-full border" />} {t}
                    </p>
                  ))}
                  <GateRow ok={detail.conduct} label="Code of conduct signed" />
                </div>
                {detail.mentees.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Mentees</p>
                    {detail.mentees.map((g) => (
                      <div key={g.id} className="flex items-center justify-between rounded-lg border px-3 py-2">
                        <span className="font-medium">{g.name}</span>
                        <span className="text-xs text-muted-foreground">
                          Grade {g.grade} · {g.school}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
                {detail.touchpoints.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Recent touchpoints</p>
                    <ul className="space-y-2">
                      {detail.touchpoints.map((t) => (
                        <li key={t.id} className="rounded-lg bg-muted/60 px-3 py-2">
                          <p className="flex justify-between text-xs text-muted-foreground">
                            <span>
                              {fmtDate(t.date, "short")} · {t.kind} with {t.girl}
                            </span>
                            <span>{t.minutes} min</span>
                          </p>
                          <p className="mt-0.5">{t.summary}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {detail.closedReason && <p className="rounded-lg bg-muted p-3 text-xs">Closed: {detail.closedReason}</p>}
                {detail.stage === "Active" && (
                  <Button variant="outline" className="w-full" onClick={() => setClosingId(detail.id)}>
                    Close a match…
                  </Button>
                )}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <ClosureDialog
        mentor={closing}
        onOpenChange={(o) => !o && setClosingId(null)}
        onConfirm={(reason, survey) => {
          if (!closing) return;
          update(closing.id, { stage: "Closed", closedReason: reason, mentees: [] });
          toast.success(`Match closed for ${closing.name}`, { description: survey ? "Closure survey sent to mentor, mentee and parent." : "Closure recorded." });
          setClosingId(null);
          setDetailId(null);
        }}
      />
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/60 py-2">
      <p className="text-[11px] text-muted-foreground uppercase">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}

function GateRow({ ok, label, warn }: { ok: boolean; label: string; warn?: boolean }) {
  return (
    <p className="flex items-center gap-2">
      {warn ? <AlertTriangle className="size-4 text-warning" /> : ok ? <BadgeCheck className="size-4 text-success" /> : <XCircle className="size-4 text-muted-foreground" />}
      <span className={cn(!ok && "text-muted-foreground")}>{label}</span>
    </p>
  );
}

function MentorCard({
  m,
  total,
  onAdvance,
  onOpen,
  onClear,
  onModule,
  onClose,
}: {
  m: BoardMentor;
  total: number;
  onAdvance: () => void;
  onOpen: () => void;
  onClear: () => void;
  onModule: () => void;
  onClose: () => void;
}) {
  const expiring = m.check.status === "clear" && m.checkDaysLeft !== null && m.checkDaysLeft < 30 && m.stage !== "Closed";
  return (
    <Card size="sm" className={cn("gap-2 px-3 shadow-xs", expiring && "ring-warning/60")}>
      <button onClick={onOpen} className="text-left">
        <p className="text-sm leading-tight font-semibold hover:underline">{m.name}</p>
        <p className="truncate text-xs text-muted-foreground">
          {m.title} · {m.company}
        </p>
      </button>
      <div className="flex flex-wrap items-center gap-1">
        <Badge variant="secondary" className="text-[10px]">{m.field}</Badge>
        {m.mentees.length > 0 && <Badge variant="outline" className="text-[10px]">{m.mentees.length} mentee{m.mentees.length === 1 ? "" : "s"}</Badge>}
      </div>

      <div className="space-y-1 text-[11px]">
        {m.stage !== "Applied" && m.stage !== "Closed" && (
          <p className={cn("flex items-center gap-1.5", expiring ? "font-medium text-warning" : "text-muted-foreground")}>
            {m.check.status === "clear" ? expiring ? <AlertTriangle className="size-3" /> : <ShieldCheck className="size-3 text-success" /> : m.check.status === "pending" ? <Loader2 className="size-3 animate-spin" /> : <ShieldQuestion className="size-3" />}
            {m.check.status === "clear" ? (expiring ? `Check expires in ${m.checkDaysLeft} days` : `Check clear to ${fmtDate(m.check.expiresAt!, "short")} '${m.check.expiresAt!.slice(2, 4)}`) : `Background check ${m.check.status}`}
          </p>
        )}
        {m.stage === "Training" && (
          <div className="space-y-1">
            <p className="flex items-center gap-1.5 text-muted-foreground">
              <GraduationCap className="size-3" /> Training {m.modulesDone}/{total}
              {!m.conduct && (
                <span className="ml-auto inline-flex items-center gap-0.5">
                  <FileSignature className="size-3" /> CoC
                </span>
              )}
            </p>
            <Meter value={m.modulesDone} max={total} tone="teal" className="h-1.5" />
          </div>
        )}
        {m.stage === "Applied" && (
          <p className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="size-3" /> Applied {fmtDate(m.appliedAt, "short")}
          </p>
        )}
        {m.stage === "Active" && <p className="text-muted-foreground">{m.hours} hours logged</p>}
        {m.stage === "Closed" && m.closedReason && <p className="text-muted-foreground">{m.closedReason}</p>}
      </div>

      {m.stage !== "Closed" && (
        <div className="flex flex-wrap justify-end gap-1.5">
          {m.stage === "Screening" && m.check.status !== "clear" && (
            <Button size="xs" variant="outline" onClick={onClear}>
              Record clear
            </Button>
          )}
          {m.stage === "Training" && m.modulesDone < total && (
            <Button size="xs" variant="outline" onClick={onModule}>
              +1 module
            </Button>
          )}
          {m.stage === "Active" ? (
            <Button size="xs" variant="ghost" className="ml-auto" onClick={onClose}>
              Close match
            </Button>
          ) : (
            <Button size="xs" className="ml-auto" onClick={onAdvance}>
              Advance <ArrowRight />
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}

const REASONS = ["Mentee graduated", "Mentor relocated", "Schedule conflict", "Mentee left the program", "Match not a good fit", "Other"];

function ClosureDialog({ mentor, onOpenChange, onConfirm }: { mentor: BoardMentor | null; onOpenChange: (o: boolean) => void; onConfirm: (reason: string, survey: boolean) => void }) {
  const [reason, setReason] = useState(REASONS[0]);
  const [survey, setSurvey] = useState(true);
  const [note, setNote] = useState("");
  return (
    <Dialog open={!!mentor} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Close mentoring match</DialogTitle>
          <DialogDescription>
            A planned, respectful goodbye protects the girl and honors the mentor, as MENTOR&rsquo;s closure standard recommends.
            {mentor && mentor.mentees.length > 0 && ` Affects: ${mentor.mentees.map((g) => g.name).join(", ")}.`}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="closure-reason">Reason</Label>
            <NativeSelect id="closure-reason" value={reason} onChange={(e) => setReason(e.target.value)}>
              {REASONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </NativeSelect>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="closure-note">Note for the file (staff only)</Label>
            <Textarea id="closure-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Final meeting planned for…" />
          </div>
          <label className="flex items-start gap-2 text-sm">
            <Checkbox checked={survey} onCheckedChange={(v) => setSurvey(!!v)} className="mt-0.5" />
            <span>
              Send closure survey to mentor, mentee and parent
              <span className="block text-xs text-muted-foreground">Schedules a final goodbye meeting and re-matches the girl if she&rsquo;s staying.</span>
            </span>
          </label>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={() => onConfirm(reason, survey)}>Close match</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

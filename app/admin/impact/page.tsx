import { Briefcase, GraduationCap, HandHeart, Target } from "lucide-react";
import { ChartCard } from "@/components/dash/chart-card";
import { KpiCard } from "@/components/dash/kpi-card";
import { Meter } from "@/components/dash/meter";
import { PageHeader } from "@/components/dash/page-header";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MissionChart } from "@/components/admin/impact/mission-chart";
import { SponsorReports, type SponsorCard } from "@/components/admin/impact/sponsor-report";
import { demoData, type DemoData } from "@/lib/data/seed";
import type { Sponsor } from "@/lib/data/types";
import { DEMO_NOW } from "@/lib/demo/constants";
import { pct, usd } from "@/lib/format";
import { MISSION_TARGET_LIFT, missionGoal, sponsorProgress } from "@/lib/outcomes";

export const metadata = { title: "Outcomes & Sponsors" };

/** A couple of data-driven sentences the AI weaves into each sponsor's narrative. */
function highlightsFor(d: DemoData, s: Sponsor): string[] {
  const today = DEMO_NOW.toISOString().slice(0, 10);
  switch (s.program) {
    case "IMPACT": {
      const impact = d.girls.filter((g) => g.program === "IMPACT" && g.consents.program);
      const avg = impact.reduce((a, g) => a + g.programHours, 0) / impact.length;
      return [
        `IMPACT girls averaged ${avg.toFixed(1)} hours of hands-on computing and STEM instruction this year.`,
        `${impact.filter((g) => g.age <= 12).length} of them are 12 or younger, reaching girls before they form the "STEM isn't for me" belief.`,
      ];
    }
    case "40/40 Mentorship": {
      const companies = new Set(d.mentors.filter((m) => m.stage === "Active").map((m) => m.company)).size;
      return [
        `Mentors come from ${companies} Houston employers, and every one is background-checked and trained before matching.`,
        `${d.mentors.filter((m) => ["Applied", "Screening", "Training"].includes(m.stage)).length} more industry professionals are in the mentor pipeline right now.`,
      ];
    }
    case "STEM Saturdays": {
      const past = d.events.filter((e) => e.audience === "Girls" && e.date <= today && e.date >= "2026-01-01");
      const seats = past.reduce((a, e) => a + e.attendedGirlIds.length, 0);
      return [`Girls filled ${seats} seats across ${past.length} hands-on events, from robotics builds to circuits and code.`];
    }
    default: {
      const finalists = d.scholarships.filter((a) => a.stage === "Finalist").length;
      return [
        `${d.scholarships.filter((a) => a.award).length} scholars have been awarded so far, with ${finalists} finalists still in review.`,
        `Applicants plan to study fields like engineering, computer science and nursing.`,
      ];
    }
  }
}

export default function ImpactPage() {
  const d = demoData();
  const mission = missionGoal(d);
  const programGirls = d.girls.filter((g) => g.consents.program);
  const hs = programGirls.filter((g) => g.grade >= 9);
  const hsAdvanced = hs.filter((g) => g.stemCourses.some((c) => c.startsWith("AP") || c.startsWith("Dual")));
  const alumniStem = d.alumni.filter((a) => a.stemMajor);
  const stemCareers = d.alumni.filter((a) => a.status === "STEM career");
  const ambassadors = d.alumni.filter((a) => a.ambassador);

  const funnel = [
    { label: "Girls in SHINE programs", value: programGirls.length, note: "ages 10–17" },
    { label: "High schoolers", value: hs.length, note: "grades 9–12" },
    { label: "In AP / dual-credit STEM", value: hsAdvanced.length, note: pct(hsAdvanced.length / hs.length) + " of high schoolers" },
    { label: "Alumnae tracked", value: d.alumni.length, note: "classes of 2019–2026" },
    { label: "Alumnae STEM majors", value: alumniStem.length, note: pct(alumniStem.length / d.alumni.length) + " of alumnae" },
    { label: "In STEM careers", value: stemCareers.length, note: "engineers, nurses, analysts…" },
  ];
  const funnelMax = funnel[0].value;

  const sponsors: SponsorCard[] = d.sponsors.map((s) => ({
    id: s.id,
    name: s.name,
    program: s.program,
    amount: s.amount,
    since: s.since,
    renewal: s.renewal,
    contact: s.contact,
    goals: sponsorProgress(d, s),
    highlights: highlightsFor(d, s),
  }));
  const totalSponsorship = d.sponsors.reduce((a, s) => a + s.amount, 0);
  const goalsAll = sponsors.flatMap((s) => s.goals);

  const alumniRows = [...d.alumni].sort((a, b) => b.classOf - a.classOf || Number(b.ambassador) - Number(a.ambassador)).slice(0, 12);

  return (
    <div className="space-y-6">
      <PageHeader
        className="no-print"
        eyebrow="Impact"
        title="Outcomes & Sponsors"
        description="SHINE's mission is to grow the number of girls in STEM classes, degrees and careers by 25%. This page tracks that progress, and turns it into one-page reports for each sponsor."
      />

      <div className="no-print grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard accent label="Mission goal" value={pct(mission.progress)} hint={`toward +${pct(MISSION_TARGET_LIFT)} in STEM`} icon={Target}>
          <Meter value={mission.progress} tone="sun" className="mt-1 bg-white/20" />
        </KpiCard>
        <KpiCard label="Alumnae in STEM majors" value={pct(alumniStem.length / d.alumni.length)} hint={`${alumniStem.length} of ${d.alumni.length} tracked`} icon={GraduationCap} />
        <KpiCard label="Collegiate ambassadors" value={ambassadors.length} hint="alumnae mentoring the next class" icon={Briefcase} />
        <KpiCard label="Sponsorship this year" value={usd(totalSponsorship)} hint={`${goalsAll.filter((g) => g.ratio >= 1).length} of ${goalsAll.length} sponsor goals met`} icon={HandHeart} />
      </div>

      <div className="no-print grid gap-4 xl:grid-cols-5">
        <ChartCard className="xl:col-span-3" title="Mission goal tracker" description="2020 baseline vs. today. The gold bar marks the +25% target.">
          <MissionChart data={mission.metrics.map((m) => ({ label: m.label, baseline: m.baseline, current: m.current, target: m.baseline * (1 + MISSION_TARGET_LIFT) }))} />
          <div className="grid gap-3 sm:mt-4 sm:grid-cols-3">
            {mission.metrics.map((m) => {
              const hit = m.lift >= MISSION_TARGET_LIFT;
              return (
                <div key={m.key} className="rounded-xl border p-3">
                  <p className="text-xs text-muted-foreground">{m.label}</p>
                  <p className="mt-1 flex items-baseline gap-2">
                    <span className="text-xl font-semibold tabular">{pct(m.current)}</span>
                    <span className={hit ? "text-xs font-semibold text-success" : "text-xs font-semibold text-warning"}>
                      {m.lift >= 0 ? "+" : ""}
                      {pct(m.lift)} lift
                    </span>
                  </p>
                  <Meter value={Math.max(0, m.lift)} max={MISSION_TARGET_LIFT} tone={hit ? "success" : "teal"} className="mt-2 h-1.5" />
                  <p className="mt-1 text-[11px] text-muted-foreground">{hit ? "Target reached" : `${pct(Math.max(0, m.lift) / MISSION_TARGET_LIFT)} of the way to +25%`}</p>
                </div>
              );
            })}
          </div>
        </ChartCard>

        <ChartCard className="xl:col-span-2" title="STEM pipeline" description="From first workshop to first STEM job">
          <ol className="space-y-2.5">
            {funnel.map((f, i) => (
              <li key={f.label}>
                <div className="mb-1 flex items-baseline justify-between gap-2 text-sm">
                  <span className="font-medium">{f.label}</span>
                  <span className="font-semibold tabular">{f.value}</span>
                </div>
                <div className="flex h-6 items-center gap-2 overflow-hidden rounded-md bg-muted">
                  <div
                    className="flex h-full shrink-0 items-center rounded-md px-2 text-[11px] font-medium whitespace-nowrap text-white"
                    style={{
                      width: `${Math.max(6, (f.value / funnelMax) * 100)}%`,
                      background: i < 3 ? "var(--brand-petrol)" : "var(--brand-teal)",
                    }}
                  >
                    {f.value / funnelMax >= 0.45 && f.note}
                  </div>
                  {f.value / funnelMax < 0.45 && <span className="truncate text-[11px] text-muted-foreground">{f.note}</span>}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-xs text-muted-foreground">Petrol bars are current girls; teal bars are alumnae.</p>
        </ChartCard>
      </div>

      <section className="space-y-3">
        <div className="no-print">
          <h2 className="text-lg font-semibold tracking-tight">Sponsor impact reports</h2>
          <p className="text-sm text-muted-foreground">Pick a sponsor and the AI writes a one-page &ldquo;Return on Objective&rdquo; report from live program data. Export it as a PDF for renewal meetings.</p>
        </div>
        <SponsorReports sponsors={sponsors} today={DEMO_NOW.toISOString().slice(0, 10)} />
      </section>

      <ChartCard className="no-print" title="Alumnae & collegiate ambassadors" description={`${d.alumni.length} alumnae tracked · ${ambassadors.length} serve as collegiate ambassadors`} contentClassName="px-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Name</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>College</TableHead>
                <TableHead>Major</TableHead>
                <TableHead className="pr-4">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alumniRows.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="pl-4 font-medium">
                    {a.name}
                    {a.ambassador && (
                      <Badge variant="secondary" className="ml-2">
                        Ambassador
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="tabular">{a.classOf}</TableCell>
                  <TableCell>{a.college}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-1.5">
                      <span className={a.stemMajor ? "size-1.5 rounded-full bg-brand-teal" : "size-1.5 rounded-full bg-muted-foreground/40"} />
                      {a.major}
                    </span>
                  </TableCell>
                  <TableCell className="pr-4 text-muted-foreground">
                    {a.status}
                    {a.employer ? ` · ${a.employer}` : ""}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </ChartCard>
    </div>
  );
}

import { AlertTriangle, CalendarCheck, Flame, Gauge, HeartPulse, MailOpen, MessageSquareText, Timer } from "lucide-react";
import { ButtonLink } from "@/components/common/button-link";
import { ChartCard } from "@/components/dash/chart-card";
import { KpiCard } from "@/components/dash/kpi-card";
import { Meter } from "@/components/dash/meter";
import { PageHeader } from "@/components/dash/page-header";
import { ResponseLines } from "@/components/admin/charts/response-lines";
import { AtRiskList, type RiskRow } from "@/components/admin/engagement/at-risk-list";
import { CheckinHeatmap, type HeatRow } from "@/components/admin/engagement/heatmap";
import { MonthlyBars } from "@/components/admin/engagement/monthly-bars";
import { demoData, SMS_PILOT_START_WEEK } from "@/lib/data/seed";
import { AT_RISK_MISSES, atRisk, breakdown, channelComparison, completedWeeks, girlEngagement, monthlySeries, weeklySeries } from "@/lib/engagement";
import { fmtDate, fullName, pct } from "@/lib/format";
import { getConstantContact } from "@/lib/integrations";

export const metadata = { title: "Engagement" };

const hours = (h: number) => (h < 10 ? `${h.toFixed(1)}h` : `${Math.round(h)}h`);

export default async function EngagementPage() {
  const d = demoData();
  const ccCampaigns = await getConstantContact().listEmailCampaigns();

  const weeks = weeklySeries(d.checkins, d.weekStarts);
  const doneWeeks = completedWeeks(d.weekStarts);
  const done = weeks.filter((w) => doneWeeks.includes(w.week));
  const lastWeek = done[done.length - 1];
  const prior4 = done.slice(-5, -1).reduce((a, w) => a + w.rate, 0) / 4;
  const monthly = monthlySeries(d.checkins);
  const latestMonth = monthly[monthly.length - 1];
  const prevMonth = monthly[monthly.length - 2];
  const comp = channelComparison(d.checkins, d.weekStarts, SMS_PILOT_START_WEEK);
  const rows = girlEngagement(d.girls, d.checkins, d.weekStarts, d.events, d.touchpoints).filter((r) => r.girl.consents.program);
  // A girl who already answered this week's check-in isn't at risk, even after a run of misses.
  const risk = atRisk(rows);
  const avgScore = rows.reduce((s, r) => s + r.score, 0) / rows.length;

  const mentorById = new Map(d.mentors.map((m) => [m.id, m]));
  const parentById = new Map(d.parents.map((p) => [p.id, p]));

  const heatRows: HeatRow[] = rows.map((r) => ({
    id: r.girl.id,
    name: fullName(r.girl),
    grade: r.girl.grade,
    cohort: r.girl.cohort,
    rate8: r.rate8,
    score: r.score,
    missRun: r.missRun,
    history: r.history,
  }));

  const riskRows: RiskRow[] = risk.map((r) => {
    const m = r.girl.mentorId ? mentorById.get(r.girl.mentorId) : null;
    const p = parentById.get(r.girl.parentId)!;
    return {
      id: r.girl.id,
      name: fullName(r.girl),
      grade: r.girl.grade,
      cohort: r.girl.cohort,
      missRun: r.missRun,
      lastResponse: r.lastResponse ? fmtDate(r.lastResponse, "medium") : null,
      mentor: m ? fullName(m) : null,
      parent: fullName(p),
      parentLang: p.language,
      smsConsent: r.girl.consents.sms,
    };
  });

  const byGrade = breakdown(rows, (r) => r.girl.grade).sort((a, b) => a.key - b.key);
  const byCohort = breakdown(rows, (r) => r.girl.cohort).sort((a, b) => String(a.key).localeCompare(String(b.key)));
  const byMentor = breakdown(rows, (r) => r.girl.mentorId)
    .map((b) => ({ ...b, mentor: mentorById.get(String(b.key))! }))
    .sort((a, b) => b.rate - a.rate);

  const buckets = [0, 20, 40, 60, 80].map((lo) => ({
    label: lo === 80 ? "80–100" : `${lo}–${lo + 19}`,
    count: rows.filter((r) => r.score >= lo && (lo === 80 ? r.score <= 100 : r.score < lo + 20)).length,
  }));
  const maxBucket = Math.max(...buckets.map((b) => b.count));
  const streaks = [...rows].sort((a, b) => b.streak - a.streak || b.score - a.score).slice(0, 5);

  // Constant Contact only sees opens/clicks on the email sends; SHINE links and SMS see real responses.
  const weeklyCc = ccCampaigns.filter((c) => c.kind === "Weekly Girls Newsletter" && doneWeeks.some((w) => c.name.endsWith(w)));
  const ccSends = weeklyCc.reduce((s, c) => s + c.sends, 0);
  const ccOpenRate = weeklyCc.reduce((s, c) => s + c.opens, 0) / ccSends;
  const ccClickRate = weeklyCc.reduce((s, c) => s + c.clicks, 0) / ccSends;
  const emailWeeks = done.filter((w) => w.emailRate !== null);
  const emailResponse = emailWeeks.reduce((s, w) => s + (w.emailRate ?? 0), 0) / emailWeeks.length;

  const lift = comp.sms.rate - comp.email.rate;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Engagement"
        title="Who's checking in, and who needs a nudge"
        description="Weekly and monthly check-ins by email and text. A response means a girl actually completed her check-in, not just opened an email."
        actions={
          <ButtonLink href="/admin/campaigns" variant="outline" size="lg">
            <CalendarCheck /> Check-in schedule
          </ButtonLink>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <KpiCard accent label="Last week's response" value={pct(lastWeek.rate)} delta={lastWeek.rate - prior4} deltaLabel="vs. 4-wk avg" icon={HeartPulse} />
        <KpiCard
          label="Monthly check-in"
          value={pct(latestMonth.rate)}
          delta={latestMonth.rate - prevMonth.rate}
          deltaLabel={`vs. ${fmtDate(prevMonth.month, "short").split(" ")[0]}`}
          icon={CalendarCheck}
        />
        <KpiCard label="Median reply time" value={`${hours(comp.sms.medianHours)} SMS`} hint={`vs. ${hours(comp.email.medianHours)} by email`} icon={Timer} />
        <KpiCard label="At-risk girls" value={risk.length} hint={`${AT_RISK_MISSES}+ missed in a row`} icon={AlertTriangle} />
        <KpiCard label="Avg engagement score" value={Math.round(avgScore)} hint="check-ins · events · mentor time" icon={Gauge} />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <ChartCard
          className="xl:col-span-2"
          title="Weekly check-in response rate"
          description="Completed check-ins, by channel. The gold line is the Constant Contact open rate on the email sends."
        >
          <ResponseLines data={weeks} smsStart={d.weekStarts[SMS_PILOT_START_WEEK]} showOpens height={280} />
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {[
              ["All responses", "var(--chart-1)"],
              ["Email", "var(--chart-4)"],
              ["SMS", "var(--chart-2)"],
              ["Email opens (Constant Contact)", "var(--chart-3)"],
            ].map(([l, c]) => (
              <span key={l} className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-3 rounded" style={{ background: c }} /> {l}
              </span>
            ))}
            <span>· This week is still open, so it&apos;s left off the chart.</span>
          </div>
        </ChartCard>

        <div className="relative overflow-hidden rounded-xl bg-primary p-5 text-primary-foreground">
          <div className="pointer-events-none absolute -top-10 -right-10 size-40 rounded-full bg-brand-teal/30 blur-2xl" />
          <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-primary-foreground/70 uppercase">
            <MessageSquareText className="size-3.5" /> SMS pilot result
          </p>
          <p className="mt-3 text-4xl font-semibold tabular">+{Math.round(lift * 100)} pts</p>
          <p className="text-sm text-primary-foreground/80">response rate by text vs. email since {fmtDate(d.weekStarts[SMS_PILOT_START_WEEK], "short")}</p>
          <div className="mt-5 space-y-3">
            {[
              { label: "Text (SMS)", rate: comp.sms.rate, h: comp.sms.medianHours, cls: "bg-brand-teal" },
              { label: "Email", rate: comp.email.rate, h: comp.email.medianHours, cls: "bg-white/60" },
            ].map((c) => (
              <div key={c.label}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{c.label}</span>
                  <span className="font-semibold tabular">
                    {pct(c.rate)} · {hours(c.h)} median
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/15">
                  <div className={`h-full rounded-full ${c.cls}`} style={{ width: `${c.rate * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm">
            <span className="font-semibold">Recommendation:</span> move every girl with SMS consent to text-first check-ins.
          </p>
          <p className="mt-2 text-xs text-primary-foreground/65">
            Girls on SMS opted in, so part of the gap may be self-selection. A randomized pilot this spring would confirm it.
          </p>
        </div>
      </div>

      <ChartCard
        title="Check-in heatmap"
        description="Every girl, every week. Hover a dot for details. Sorted so girls who need attention rise to the top."
      >
        <CheckinHeatmap rows={heatRows} weeks={d.weekStarts} />
      </ChartCard>

      <ChartCard
        className="scroll-mt-20 border-destructive/20"
        title={
          <span id="at-risk" className="inline-flex items-center gap-2">
            <AlertTriangle className="size-4 text-destructive" /> At-risk girls
          </span>
        }
        description={`${risk.length} girls have missed ${AT_RISK_MISSES} or more weekly check-ins in a row. One tap alerts their mentor, or texts a parent (in their language) for girls in group programs.`}
      >
        <AtRiskList rows={riskRows} />
      </ChartCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Monthly check-in completion" description="The longer monthly survey, sent on the 1st">
          <MonthlyBars data={monthly} />
        </ChartCard>
        <ChartCard
          title={
            <span className="inline-flex items-center gap-2">
              <MailOpen className="size-4 text-brand-sun" /> Opens aren&apos;t responses
            </span>
          }
          description="Weekly email sends, last 15 weeks"
        >
          <div className="space-y-4">
            {[
              { label: "Opened the email", sub: "Constant Contact report", v: ccOpenRate, tone: "sun" as const },
              { label: "Clicked a link", sub: "Constant Contact report", v: ccClickRate, tone: "teal" as const },
              { label: "Completed the check-in", sub: "SHINE check-in link", v: emailResponse, tone: "primary" as const },
            ].map((x) => (
              <div key={x.label}>
                <div className="mb-1 flex items-baseline justify-between gap-2 text-sm">
                  <span>
                    {x.label} <span className="text-xs text-muted-foreground">· {x.sub}</span>
                  </span>
                  <span className="font-semibold tabular">{pct(x.v)}</span>
                </div>
                <Meter value={x.v} tone={x.tone} className="h-2.5" />
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground">
            Constant Contact&apos;s API reports opens and clicks but <span className="font-semibold text-foreground">can&apos;t track replies</span>, and Apple Mail privacy features inflate opens. Every SHINE email carries a one-tap check-in link unique to each girl (and texts accept a 1–5 reply), so the response rate is what girls actually did.
          </p>
        </ChartCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ChartCard title="By grade" description="8-week response rate">
          <ul className="space-y-2.5">
            {byGrade.map((b) => (
              <li key={b.key} className="grid grid-cols-[64px_1fr_44px] items-center gap-3 text-sm">
                <span className="text-muted-foreground">Grade {b.key}</span>
                <Meter value={b.rate} tone={b.rate < 0.5 ? "warning" : "primary"} />
                <span className="text-right font-medium tabular">{pct(b.rate)}</span>
              </li>
            ))}
          </ul>
        </ChartCard>
        <ChartCard title="By cohort" description="8-week response rate · avg engagement score">
          <ul className="space-y-3">
            {byCohort.map((b) => (
              <li key={b.key} className="text-sm">
                <div className="mb-1 flex justify-between">
                  <span>{b.key}</span>
                  <span className="text-muted-foreground tabular">
                    <span className="font-medium text-foreground">{pct(b.rate)}</span> · score {Math.round(b.score)} · {b.girls} girls
                  </span>
                </div>
                <Meter value={b.rate} tone="teal" />
              </li>
            ))}
          </ul>
        </ChartCard>
        <ChartCard title="By mentor" description="Mentees' 8-week response rate">
          <ul className="max-h-[260px] space-y-2 overflow-y-auto pr-1">
            {byMentor.map((b) => (
              <li key={String(b.key)} className="grid grid-cols-[1fr_80px_40px] items-center gap-3 text-sm">
                <span className="truncate">
                  {fullName(b.mentor)} <span className="text-xs text-muted-foreground">· {b.girls}</span>
                </span>
                <Meter value={b.rate} tone={b.rate < 0.5 ? "warning" : "primary"} />
                <span className="text-right font-medium tabular">{pct(b.rate)}</span>
              </li>
            ))}
          </ul>
        </ChartCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Engagement score" description="60% check-ins · 20% events · 20% mentor time (girls without a 1:1 mentor: 75/25)">
          <div className="flex h-44 items-end gap-3">
            {buckets.map((b) => (
              <div key={b.label} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="text-xs font-medium tabular">{b.count}</span>
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-primary to-brand-teal"
                  style={{ height: `${Math.max(4, (b.count / maxBucket) * 120)}px` }}
                />
                <span className="text-[11px] text-muted-foreground">{b.label}</span>
              </div>
            ))}
          </div>
        </ChartCard>
        <ChartCard
          title={
            <span className="inline-flex items-center gap-2">
              <Flame className="size-4 text-brand-sun" /> Longest streaks
            </span>
          }
          description="Girls to celebrate in this week's newsletter"
        >
          <ol className="space-y-2.5">
            {streaks.map((r, i) => (
              <li key={r.girl.id} className="flex items-center gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-sun/25 text-[11px] font-semibold">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{fullName(r.girl)}</span>
                  <span className="block text-xs text-muted-foreground">
                    Grade {r.girl.grade} · score {r.score}
                  </span>
                </span>
                <span className="text-sm font-semibold tabular">{r.streak} weeks</span>
              </li>
            ))}
          </ol>
        </ChartCard>
      </div>
    </div>
  );
}

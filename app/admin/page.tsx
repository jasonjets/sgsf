import Link from "next/link";
import { AlertTriangle, CalendarDays, FileWarning, HandCoins, HeartPulse, Repeat, ShieldAlert, Sparkles, Target, UserPlus, Users } from "lucide-react";
import { ButtonLink } from "@/components/common/button-link";
import { ChartCard } from "@/components/dash/chart-card";
import { KpiCard } from "@/components/dash/kpi-card";
import { Meter } from "@/components/dash/meter";
import { PageHeader } from "@/components/dash/page-header";
import { Badge } from "@/components/ui/badge";
import { RevenueArea, RevenueLegend } from "@/components/admin/charts/revenue-area";
import { ResponseLines } from "@/components/admin/charts/response-lines";
import { LiveTicker } from "@/components/admin/overview/live-ticker";
import { demoData, SMS_PILOT_START_WEEK } from "@/lib/data/seed";
import { DEMO_NOW, DAY } from "@/lib/demo/constants";
import { atRisk, completedWeeks, girlEngagement, weeklySeries } from "@/lib/engagement";
import { byCampaign, donorRetention, monthlyByType, summary } from "@/lib/fundraising";
import { fmtDate, fullName, pct, usd } from "@/lib/format";
import { getConstantContact, getZeffy } from "@/lib/integrations";
import { missionGoal } from "@/lib/outcomes";
import type { LiveEventKind } from "@/lib/realtime/types";

export const metadata = { title: "Overview" };

export default async function AdminOverview() {
  const d = demoData();
  const zeffy = getZeffy();
  const [payments, contacts, campaigns] = await Promise.all([zeffy.listPayments(), zeffy.listContacts(), zeffy.listCampaigns()]);
  await getConstantContact().listLists();

  const s = summary(payments);
  const retention = donorRetention(payments);
  const revenue = monthlyByType(payments, 12);
  const weeks = weeklySeries(d.checkins, d.weekStarts);
  const done = weeks.filter((w) => completedWeeks(d.weekStarts).includes(w.week));
  const lastWeek = done[done.length - 1];
  const prior4 = done.slice(-5, -1).reduce((a, w) => a + w.rate, 0) / 4;
  const rows = girlEngagement(d.girls, d.checkins, d.weekStarts, d.events, d.touchpoints);
  const risk = atRisk(rows);
  const mission = missionGoal(d);
  const activeGirls = d.girls.filter((g) => g.consents.program).length;
  const today = DEMO_NOW.toISOString().slice(0, 10);

  const expiring = d.mentors.filter((m) => m.backgroundCheck.expiresAt && m.stage !== "Closed" && new Date(m.backgroundCheck.expiresAt).getTime() - DEMO_NOW.getTime() < 30 * DAY);
  const missingConsent = d.girls.filter((g) => !g.consents.program);
  const unmatched = d.girls.filter((g) => g.program === "40/40 Mentorship" && !g.mentorId && g.consents.program);
  const gala = byCampaign(payments, campaigns).find((c) => c.id === "zc-gala26")!;
  const upcoming = d.events.filter((e) => e.date > today).slice(0, 4);
  const nextSends = d.automations.filter((a) => a.nextSend).sort((a, b) => a.nextSend!.localeCompare(b.nextSend!)).slice(0, 4);

  const contactName = new Map(contacts.map((c) => [c.id, c.kind === "company" ? c.firstName : `${c.firstName} ${c.lastName[0] ?? ""}.`]));
  const campaignTitle = new Map(campaigns.map((c) => [c.id, c.title]));
  const kindOf: Record<string, LiveEventKind> = { donation: "donation", "peer-to-peer": "donation", ticketing: "ticket", membership: "membership" };
  const seed = payments
    .slice(-7)
    .reverse()
    .map((p) => ({
      id: p.id,
      kind: kindOf[p.formType],
      at: p.createdAt,
      amount: p.amount,
      title: `${contactName.get(p.contactId)} ${p.formType === "ticketing" ? "bought tickets" : p.formType === "membership" ? "paid a membership" : "donated"}`,
      detail: `${campaignTitle.get(p.campaignId)}${p.recurring ? " · monthly" : ""}`,
    }));

  const alerts = [
    { icon: AlertTriangle, tone: "text-destructive", title: `${risk.length} girls missed 3+ check-ins in a row`, detail: risk.slice(0, 3).map((r) => fullName(r.girl)).join(", ") + (risk.length > 3 ? "…" : ""), href: "/admin/engagement#at-risk" },
    { icon: ShieldAlert, tone: "text-warning", title: `${expiring.length} mentor background checks expire within 30 days`, detail: expiring.map((m) => `${fullName(m)} (${fmtDate(m.backgroundCheck.expiresAt!, "short")})`).join(", "), href: "/admin/mentors" },
    { icon: FileWarning, tone: "text-warning", title: `${missingConsent.length} girls missing parent consent`, detail: "Messaging is paused for these girls until a parent signs.", href: "/admin/consent" },
    { icon: UserPlus, tone: "text-primary", title: `${unmatched.length} mentorship girls waiting for a match`, detail: "Matching suggestions are ready.", href: "/admin/mentors#matching" },
    { icon: Repeat, tone: "text-primary", title: `${retention.lapsedIds.length} donors from last year haven't given yet`, detail: "Win-back campaign drafted and ready for review.", href: "/admin/fundraising#retention" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={fmtDate(DEMO_NOW, "weekday")}
        title="Good afternoon, Loretta"
        description="Everything SHINE in one place: Zeffy fundraising, girls' check-ins, mentors and campaigns, updated in real time."
        actions={
          <>
            <ButtonLink href="/admin/ask" variant="outline" size="lg">
              <Sparkles /> Ask SGSF
            </ButtonLink>
            <ButtonLink href="/admin/impact" size="lg">
              <Target /> Sponsor reports
            </ButtonLink>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <KpiCard accent label="Raised this year" value={usd(s.raisedYtd)} delta={s.raisedYtd / s.raisedLastYtd - 1} deltaLabel="vs. same date 2025" icon={HandCoins} />
        <KpiCard label="Donors this year" value={s.donorsYtd.toLocaleString()} hint={`avg gift ${usd(s.avgGift)}`} icon={Users} />
        <KpiCard label="Monthly giving" value={`${usd(s.mrr)}/mo`} hint={`${s.recurringDonors} recurring donors`} icon={Repeat} />
        <KpiCard label="Check-in response" value={pct(lastWeek.rate)} delta={lastWeek.rate - prior4} deltaLabel="vs. 4-wk avg" icon={HeartPulse} />
        <KpiCard label="Active girls" value={activeGirls} hint={`${d.girls.filter((g) => g.mentorId).length} with a mentor`} icon={Users} />
        <KpiCard label="Mission goal" value={pct(mission.progress)} hint="toward +25% in STEM" icon={Target}>
          <Meter value={mission.progress} tone="teal" className="mt-1" />
        </KpiCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <ChartCard
          className="xl:col-span-2"
          title="Revenue by source"
          description="Last 12 months, from the Zeffy API"
          action={<ButtonLink href="/admin/fundraising" variant="ghost" size="sm">Details →</ButtonLink>}
        >
          <RevenueArea data={revenue} height={330} />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <RevenueLegend />
            <p className="text-xs text-muted-foreground">
              Zeffy saved SGSF ~<span className="font-semibold text-foreground">{usd(s.feesSaved)}</span> in card fees this year
            </p>
          </div>
        </ChartCard>
        <ChartCard title="Live activity" description="Gifts, tickets and check-ins as they happen">
          <LiveTicker seed={seed} />
        </ChartCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <ChartCard
          title="Weekly check-in response rate"
          description="Share of girls who completed their check-in. SMS pilot started the week of Sep 14."
          action={<ButtonLink href="/admin/engagement" variant="ghost" size="sm">Engagement →</ButtonLink>}
        >
          <ResponseLines data={weeks} smsStart={d.weekStarts[SMS_PILOT_START_WEEK]} />
        </ChartCard>
        <ChartCard title="Needs your attention" description="Generated from today's data">
          <ul className="divide-y">
            {alerts.map((a) => (
              <li key={a.title}>
                <Link href={a.href} className="group flex items-start gap-3 py-2.5">
                  <a.icon className={`mt-0.5 size-4 shrink-0 ${a.tone}`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium group-hover:underline">{a.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{a.detail}</p>
                  </div>
                  <span className="text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">Open →</span>
                </Link>
              </li>
            ))}
          </ul>
        </ChartCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ChartCard title="SHINE Gala 2026" description={`${fmtDate("2026-11-14", "long")} · ${Math.round((new Date("2026-11-14").getTime() - DEMO_NOW.getTime()) / DAY)} days away`}>
          <p className="text-3xl font-semibold tabular">{usd(gala.raised)}</p>
          <p className="text-sm text-muted-foreground">of {usd(gala.goal!)} goal · {gala.count} orders</p>
          <Meter value={gala.raised} max={gala.goal!} tone="teal" className="mt-3 h-3" />
          <p className="mt-3 text-xs text-muted-foreground">
            {d.events.find((e) => e.id === "e9")!.registered} guests registered. The &ldquo;Gala countdown&rdquo; email goes out {fmtDate("2026-10-22", "weekday")}.
          </p>
        </ChartCard>
        <ChartCard title="Upcoming events" action={<ButtonLink href="/admin/events" variant="ghost" size="sm">All →</ButtonLink>}>
          <ul className="space-y-3">
            {upcoming.map((e) => (
              <li key={e.id} className="flex items-center gap-3">
                <div className="grid w-11 shrink-0 place-items-center rounded-lg bg-accent py-1 text-accent-foreground">
                  <span className="text-[10px] font-semibold uppercase">{fmtDate(e.date, "short").split(" ")[0]}</span>
                  <span className="text-base leading-none font-semibold">{fmtDate(e.date, "short").split(" ")[1]}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{e.name}</p>
                  <Meter value={e.registered} max={e.capacity} className="mt-1.5 h-1.5" />
                </div>
                <span className="text-xs text-muted-foreground tabular">
                  {e.registered}/{e.capacity}
                </span>
              </li>
            ))}
          </ul>
        </ChartCard>
        <ChartCard title="Next automated sends" action={<ButtonLink href="/admin/campaigns" variant="ghost" size="sm">Campaigns →</ButtonLink>}>
          <ul className="space-y-3">
            {nextSends.map((a) => (
              <li key={a.id} className="flex items-start gap-3">
                <CalendarDays className="mt-0.5 size-4 shrink-0 text-brand-teal" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{a.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {fmtDate(a.nextSend!, "weekday")} · {a.audience}
                  </p>
                </div>
                <Badge variant={a.approval === "auto" ? "secondary" : "outline"}>{a.approval === "auto" ? "Auto" : "Needs review"}</Badge>
              </li>
            ))}
          </ul>
        </ChartCard>
      </div>
    </div>
  );
}

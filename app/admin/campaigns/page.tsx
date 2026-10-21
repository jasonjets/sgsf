import { Mail, MessageSquareText, Send, Sparkles } from "lucide-react";
import { KpiCard } from "@/components/dash/kpi-card";
import { PageHeader } from "@/components/dash/page-header";
import { CampaignsView, type CalendarSend, type ReportRow } from "@/components/admin/campaigns/campaigns-view";
import { demoData } from "@/lib/data/seed";
import type { CampaignType } from "@/lib/data/types";
import { DEMO_NOW, DAY, startOfWeekUTC } from "@/lib/demo/constants";
import { weeklySeries } from "@/lib/engagement";
import { pct } from "@/lib/format";
import { getConstantContact } from "@/lib/integrations";

export const metadata = { title: "Campaigns" };

const CAMPAIGN_TYPES: CampaignType[] = [
  "Weekly Girls Newsletter",
  "Monthly Check-in",
  "Event Promo",
  "Donor Thank-you",
  "Second-gift Nurture",
  "Lapsed-donor Win-back",
  "Scholarship Deadline",
  "Mentor Digest",
];

const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Expand each automation's cadence into concrete sends over the next 4 weeks. */
function buildCalendar(start: Date, days: number) {
  const d = demoData();
  const sends: CalendarSend[] = [];
  const end = new Date(start.getTime() + days * DAY);
  const add = (date: Date, id: string) => {
    const a = d.automations.find((x) => x.id === id)!;
    if (date < start || date >= end) return;
    sends.push({ date: iso(date), automationId: a.id, name: a.name, channel: a.channel, status: a.status, approval: a.approval });
  };
  for (let t = start.getTime(); t < end.getTime(); t += DAY) {
    const date = new Date(t);
    const dow = date.getUTCDay();
    if (dow === 1) add(date, "a1"); // SHINE Weekly, Mondays
    if (dow === 1) add(date, "a8"); // Mentor digest (paused)
    if (date.getUTCDate() === 1) add(date, "a2"); // Monthly check-in
    if (dow === 4 && iso(date) <= "2026-11-14") add(date, "a6"); // Gala countdown, Thursdays
  }
  ["2026-11-17", "2026-11-24", "2026-11-29"].forEach((s) => add(new Date(`${s}T15:00:00Z`), "a7"));
  return sends;
}

export default async function CampaignsPage({ searchParams }: { searchParams: Promise<{ type?: string; tab?: string }> }) {
  const params = await searchParams;
  const d = demoData();
  const cc = getConstantContact();
  const [lists, campaigns] = await Promise.all([cc.listLists(), cc.listEmailCampaigns()]);

  const weeks = weeklySeries(d.checkins, d.weekStarts);
  const weekRate = new Map(weeks.map((w) => [w.week, w]));
  const reports: ReportRow[] = campaigns.map((c) => {
    const weekKey = c.kind === "Weekly Girls Newsletter" ? c.name.split("· ")[1] : null;
    const w = weekKey ? weekRate.get(weekKey) : undefined;
    return {
      id: c.id,
      name: c.name,
      kind: c.kind,
      list: lists.find((l) => l.id === c.listId)?.name ?? "—",
      sentAt: c.sentAt,
      sends: c.sends,
      openRate: c.sends ? c.opens / c.sends : 0,
      clickRate: c.sends ? c.clicks / c.sends : 0,
      bounces: c.bounces,
      optOuts: c.optOuts,
      responseRate: w ? w.emailRate : null,
      inProgress: w?.inProgress ?? false,
    };
  });

  const programGirls = d.girls.filter((g) => g.consents.program);
  const smsOptIn = programGirls.filter((g) => g.consents.sms).length;
  const initialType = CAMPAIGN_TYPES.find((t) => t === params.type);
  const calendarStart = startOfWeekUTC(DEMO_NOW);

  const active = d.automations.filter((a) => a.status === "active").length;
  const last30 = campaigns.filter((c) => new Date(c.sentAt).getTime() > DEMO_NOW.getTime() - 30 * DAY);
  const sent30 = last30.reduce((s, c) => s + c.sends, 0);
  const opens30 = last30.reduce((s, c) => s + c.opens, 0);
  const lastFull = weeks[weeks.length - 2];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Constant Contact · Twilio · AI"
        title="Campaigns"
        description="Set the campaign type, audience and cadence once. AI drafts every send in SHINE's voice; you choose which go out automatically and which wait for your review."
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard accent label="Active automations" value={active} hint={`of ${d.automations.length} configured`} icon={Sparkles} />
        <KpiCard label="Emails sent (30 days)" value={sent30.toLocaleString()} hint={`${pct(opens30 / Math.max(1, sent30))} opened`} icon={Mail} />
        <KpiCard label="Girls who responded" value={pct(lastFull.rate)} hint="last full week · email + SMS" icon={Send} />
        <KpiCard label="SMS opt-ins" value={`${smsOptIn}/${programGirls.length}`} hint="parent-consented girls" icon={MessageSquareText} />
      </div>

      <CampaignsView
        automations={d.automations}
        lists={lists}
        types={CAMPAIGN_TYPES}
        initialType={initialType}
        initialTab={initialType ? "builder" : params.tab}
        smsOptIn={smsOptIn}
        programGirls={programGirls.length}
        calendar={buildCalendar(calendarStart, 28)}
        calendarStart={iso(calendarStart)}
        today={iso(DEMO_NOW)}
        reports={reports}
      />
    </div>
  );
}

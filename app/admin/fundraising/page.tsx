import { CircleDollarSign, ExternalLink, Gift, HandCoins, PiggyBank, Repeat, RefreshCw, Users } from "lucide-react";
import { ButtonLink } from "@/components/common/button-link";
import { ChartCard } from "@/components/dash/chart-card";
import { C } from "@/components/dash/chart-theme";
import { KpiCard } from "@/components/dash/kpi-card";
import { Meter } from "@/components/dash/meter";
import { PageHeader } from "@/components/dash/page-header";
import { Badge } from "@/components/ui/badge";
import { RevenueArea, RevenueLegend } from "@/components/admin/charts/revenue-area";
import { ChartLegend, ContactsGrowthChart, NewVsReturningChart } from "@/components/admin/fundraising/donor-charts";
import { PaymentsTable, type PaymentRow } from "@/components/admin/fundraising/payments-table";
import { DEMO_NOW } from "@/lib/demo/constants";
import {
  BENCHMARK_RETENTION, byCampaign, contactGrowth, donorRetention, lapsedDonors, methodMix, monthlyByType, newVsReturning, summary, topDonors,
} from "@/lib/fundraising";
import { fmtDate, pct, usd } from "@/lib/format";
import { getZeffy } from "@/lib/integrations";
import type { ZeffyContact } from "@/lib/integrations/zeffy/types";

export const metadata = { title: "Fundraising" };

const FORM_LABEL = { donation: "Donation form", membership: "Membership", ticketing: "Ticketing", "peer-to-peer": "Peer-to-peer" } as const;
const METHOD_LABEL: Record<string, string> = { card: "Credit / debit card", apple_pay: "Apple Pay", google_pay: "Google Pay", ach: "Bank transfer (ACH)" };

const contactName = (c: ZeffyContact | undefined) => (!c ? "Unknown" : c.kind === "company" ? c.firstName : `${c.firstName} ${c.lastName}`.trim());

export default async function FundraisingPage() {
  const zeffy = getZeffy();
  const [payments, contacts, campaigns] = await Promise.all([zeffy.listPayments(), zeffy.listContacts(), zeffy.listCampaigns()]);

  const s = summary(payments);
  const revenue = monthlyByType(payments, 18);
  const camps = byCampaign(payments, campaigns);
  const nvr = newVsReturning(payments, 12);
  const retention = donorRetention(payments);
  const lapsed = lapsedDonors(payments, contacts).slice(0, 6);
  const top = topDonors(payments, contacts, 8);
  const growth = contactGrowth(contacts, 18);
  const methods = methodMix(payments).sort((a, b) => b.count - a.count);
  const methodTotal = methods.reduce((a, m) => a + m.count, 0);

  const byId = new Map(contacts.map((c) => [c.id, c]));
  const campaignTitle = new Map(campaigns.map((c) => [c.id, c.title]));
  const rows: PaymentRow[] = [...payments].reverse().map((p) => ({
    id: p.id,
    date: p.createdAt,
    donor: contactName(byId.get(p.contactId)),
    email: byId.get(p.contactId)?.email ?? "",
    campaignId: p.campaignId,
    campaign: campaignTitle.get(p.campaignId) ?? p.campaignId,
    type: p.formType,
    amount: p.amount,
    recurring: p.recurring === "monthly",
    method: p.method,
    status: p.status,
  }));

  const year = DEMO_NOW.getUTCFullYear();
  const newDonorsThisMonth = nvr[nvr.length - 1];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Fundraising"
        title="Every dollar, as it lands"
        description="Donations, memberships, tickets and peer-to-peer gifts from Zeffy, with retention insights Zeffy doesn't show on its own."
        actions={
          <>
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 text-xs text-muted-foreground">
              <RefreshCw className="size-3.5 text-success" /> Zeffy API · synced 2 min ago
            </span>
            <ButtonLink href="https://www.zeffy.com" target="_blank" rel="noreferrer" variant="outline" size="lg">
              Open Zeffy <ExternalLink />
            </ButtonLink>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <KpiCard accent label={`Raised in ${year}`} value={usd(s.raisedYtd)} delta={s.raisedYtd / s.raisedLastYtd - 1} deltaLabel="vs. same date last year" icon={HandCoins} />
        <KpiCard label="Gifts (donations)" value={usd(s.giftsYtd)} hint="excl. tickets & memberships" icon={Gift} />
        <KpiCard label="Donors" value={s.donorsYtd.toLocaleString()} hint={`${retention.newThisYear} new this year`} icon={Users} />
        <KpiCard label="Average gift" value={usd(s.avgGift)} hint={`${s.paymentsYtd.toLocaleString()} payments YTD`} icon={CircleDollarSign} />
        <KpiCard label="Monthly giving" value={`${usd(s.mrr)}/mo`} hint={`${s.recurringDonors} recurring · ${usd(s.mrr * 12)}/yr`} icon={Repeat} />
        <KpiCard label="Fees saved by Zeffy" value={usd(s.feesSaved)} hint="vs. a 2.9% + 30¢ processor · 100% reaches SGSF" icon={PiggyBank} />
      </div>

      <ChartCard title="Revenue by source" description="Last 18 months · donations, tickets, memberships and peer-to-peer">
        <RevenueArea data={revenue} height={300} />
        <div className="mt-3">
          <RevenueLegend />
        </div>
      </ChartCard>

      <ChartCard title="Campaigns" description="Every Zeffy form and event, with progress toward goal">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {camps.map((c) => (
            <div key={c.id} className="flex flex-col rounded-xl border bg-background/60 p-3.5">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm leading-snug font-semibold">{c.title}</p>
                <Badge variant={c.status === "active" ? "default" : "outline"} className={c.status === "active" ? "bg-success text-white" : ""}>
                  {c.status === "active" ? "Live" : "Closed"}
                </Badge>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {FORM_LABEL[c.formType]} · {c.count.toLocaleString()} payments · {c.donors.toLocaleString()} people
              </p>
              <p className="mt-3 text-xl font-semibold tabular">{usd(c.raised)}</p>
              {c.goal ? (
                <>
                  <Meter value={c.raised} max={c.goal} tone={c.raised >= c.goal ? "success" : "teal"} className="mt-2" />
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {pct(c.raised / c.goal)} of {usd(c.goal)} goal
                    {c.endsAt && c.status === "active" ? ` · ends ${fmtDate(c.endsAt, "short")}` : ""}
                  </p>
                </>
              ) : (
                <p className="mt-2 text-xs text-muted-foreground">No goal set · since {fmtDate(c.startsAt, "medium")}</p>
              )}
            </div>
          ))}
        </div>
      </ChartCard>

      <div className="grid gap-4 xl:grid-cols-5">
        <ChartCard
          className="xl:col-span-3"
          title="New vs. returning donors"
          description={`People giving each month · ${newDonorsThisMonth.new} new and ${newDonorsThisMonth.returning} returning so far this month`}
        >
          <NewVsReturningChart data={nvr} />
          <div className="mt-3">
            <ChartLegend items={[{ label: "Returning", color: C.petrol }, { label: "New", color: C.teal }]} />
          </div>
        </ChartCard>

        <ChartCard
          className="scroll-mt-20 xl:col-span-2"
          title={<span id="retention">Donor retention</span>}
          description={`Donors from ${year - 1} who have given again in ${year}`}
        >
          <div className="flex items-end gap-3">
            <p className="text-4xl font-semibold tabular">{pct(retention.rate)}</p>
            <p className="pb-1 text-sm text-muted-foreground">
              {retention.retainedCount} of {retention.lastYearDonors} donors
            </p>
          </div>
          <Meter value={retention.rate} tone={retention.rate >= BENCHMARK_RETENTION ? "success" : "warning"} marker={BENCHMARK_RETENTION} className="mt-4 h-3" />
          <div className="mt-1.5 flex justify-between text-[11px] text-muted-foreground">
            <span>0%</span>
            <span style={{ marginLeft: `${BENCHMARK_RETENTION * 100 - 12}%` }}>Sector avg ~{pct(BENCHMARK_RETENTION)}</span>
            <span>100%</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-muted/60 p-3">
              <p className="text-xs text-muted-foreground">First → second gift</p>
              <p className="text-xl font-semibold tabular">{pct(retention.secondGiftRate)}</p>
              <p className="text-[11px] text-muted-foreground">The &ldquo;Second-gift journey&rdquo; automation targets this</p>
            </div>
            <div className="rounded-lg bg-muted/60 p-3">
              <p className="text-xs text-muted-foreground">Haven&apos;t given yet this year</p>
              <p className="text-xl font-semibold tabular">{retention.lapsedIds.length}</p>
              <p className="text-[11px] text-muted-foreground">Gave in {year - 1}, not yet in {year}</p>
            </div>
          </div>
          <p className="mt-4 mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Top donors to win back</p>
          <ul className="divide-y text-sm">
            {lapsed.map((l) => (
              <li key={l.contact.id} className="flex items-center justify-between gap-3 py-1.5">
                <span className="min-w-0">
                  <span className="block truncate font-medium">{contactName(l.contact)}</span>
                  <span className="block text-xs text-muted-foreground">Last gave {fmtDate(l.lastGift.createdAt, "medium")}</span>
                </span>
                <span className="shrink-0 text-right tabular">
                  <span className="block font-medium">{usd(l.lifetime)}</span>
                  <span className="block text-[11px] text-muted-foreground">lifetime</span>
                </span>
              </li>
            ))}
          </ul>
          <ButtonLink href="/admin/campaigns?type=Lapsed-donor%20Win-back" className="mt-4 w-full" size="lg">
            <Repeat /> Launch win-back campaign
          </ButtonLink>
        </ChartCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ChartCard title="Top supporters" description="Lifetime giving in Zeffy">
          <ol className="space-y-2.5">
            {top.map((t, i) => (
              <li key={t.contact.id} className="flex items-center gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-[11px] font-semibold text-accent-foreground">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{contactName(t.contact)}</span>
                  <span className="block text-xs text-muted-foreground">
                    {t.contact.kind === "company" ? "Company" : t.contact.city} · {t.gifts} {t.gifts === 1 ? "payment" : "payments"}
                  </span>
                </span>
                <span className="text-sm font-semibold tabular">{usd(t.total)}</span>
              </li>
            ))}
          </ol>
        </ChartCard>
        <ChartCard title="Contacts growth" description={`${growth[growth.length - 1].total.toLocaleString()} people in Zeffy · +${(growth[growth.length - 1].total - growth[growth.length - 13].total).toLocaleString()} in 12 months`}>
          <ContactsGrowthChart data={growth} />
        </ChartCard>
        <ChartCard title="How people pay" description="Share of all Zeffy payments">
          <ul className="space-y-3.5">
            {methods.map((m) => (
              <li key={m.method}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{METHOD_LABEL[m.method] ?? m.method}</span>
                  <span className="font-medium tabular">{pct(m.count / methodTotal)}</span>
                </div>
                <Meter value={m.count} max={methodTotal} tone={m.method === "card" ? "primary" : "teal"} />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            {pct((methods.find((m) => m.method === "apple_pay")?.count ?? 0) / methodTotal + (methods.find((m) => m.method === "google_pay")?.count ?? 0) / methodTotal)} pay with a phone wallet, so the new site&apos;s donate flow is built mobile-first.
          </p>
        </ChartCard>
      </div>

      <ChartCard title="All payments" description="Search, filter and export. Exports match the filters you set.">
        <PaymentsTable rows={rows} campaigns={campaigns.map((c) => ({ id: c.id, title: c.title }))} />
      </ChartCard>
    </div>
  );
}

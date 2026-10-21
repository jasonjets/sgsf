import { CalendarCheck2, Percent, Ticket, Users } from "lucide-react";
import { KpiCard } from "@/components/dash/kpi-card";
import { PageHeader } from "@/components/dash/page-header";
import { ChartCard } from "@/components/dash/chart-card";
import { Meter } from "@/components/dash/meter";
import { Badge } from "@/components/ui/badge";
import { AttendanceChart } from "@/components/admin/events/attendance-chart";
import { QrCheckIn } from "@/components/admin/events/qr-checkin";
import { demoData } from "@/lib/data/seed";
import { DEMO_NOW } from "@/lib/demo/constants";
import { fmtDate, fullName, pct, usd } from "@/lib/format";

export const metadata = { title: "Events" };

export default function EventsPage() {
  const d = demoData();
  const today = DEMO_NOW.toISOString().slice(0, 10);
  const revenue = (cid: string | null) => (cid ? d.zeffy.payments.filter((p) => p.campaignId === cid && p.status === "succeeded").reduce((s, p) => s + p.amount, 0) : 0);
  const tracked = (e: (typeof d.events)[number]) => e.audience === "Girls" || e.audience === "Families";
  const past = d.events.filter((e) => e.date <= today).sort((a, b) => b.date.localeCompare(a.date));
  const upcoming = d.events.filter((e) => e.date > today);
  const pastGirl = past.filter((e) => e.audience === "Girls");
  const regTotal = pastGirl.reduce((s, e) => s + e.registered, 0);
  const attTotal = pastGirl.reduce((s, e) => s + e.attendedGirlIds.length, 0);
  const unique = new Set(past.filter((e) => e.date >= "2026-01-01").flatMap((e) => e.attendedGirlIds)).size;

  const chart = pastGirl
    .slice()
    .reverse()
    .map((e) => ({ name: e.name.replace("STEM Saturday: ", "STEM Sat: "), capacity: e.capacity, registered: e.registered, attended: e.attendedGirlIds.length }));

  const demoEvent = upcoming.find((e) => e.audience === "Girls")!;
  const roster = d.girls
    .filter((g) => g.consents.program && g.grade >= 10)
    .slice(0, 10)
    .map((g) => ({ id: g.id, name: fullName(g), grade: g.grade }));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Programs"
        title="Events"
        description="Zeffy ticket sales, capacity and real attendance side by side. Attendance comes from QR check-in at the door and feeds each girl's engagement score."
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard accent label="Upcoming events" value={upcoming.length} hint={`next: ${fmtDate(upcoming[0].date, "short")}`} icon={CalendarCheck2} />
        <KpiCard label="Show-up rate" value={pct(attTotal / Math.max(1, regTotal))} hint="girls' events, registered → showed up" icon={Percent} />
        <KpiCard label="Unique girls attending" value={unique} hint="in 2026" icon={Users} />
        <KpiCard label="Ticket revenue (Zeffy)" value={usd(d.events.reduce((s, e) => s + revenue(e.zeffyCampaignId), 0))} hint="galas + camp, no platform fees" icon={Ticket} />
      </div>

      <div className="grid gap-4 xl:grid-cols-5">
        <ChartCard className="xl:col-span-3" title="Registered vs. attended" description="Girls' events this summer and fall. Attendance is counted at the door by QR scan.">
          <AttendanceChart data={chart} />
        </ChartCard>
        <ChartCard className="xl:col-span-2" title="Coming up" description="Registrations update live from Zeffy and the portal">
          <ul className="space-y-4">
            {upcoming.map((e) => (
              <li key={e.id}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{e.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {fmtDate(e.date, "weekday")} · {e.location}
                    </p>
                  </div>
                  <Badge variant="secondary" className="shrink-0">{e.audience}</Badge>
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <Meter value={e.registered} max={e.capacity} tone={e.registered / e.capacity > 0.8 ? "teal" : "primary"} className="h-1.5" />
                  <span className="text-xs whitespace-nowrap text-muted-foreground tabular">
                    {e.registered}/{e.capacity}
                  </span>
                </div>
                {e.zeffyCampaignId && <p className="mt-1 text-xs text-muted-foreground">{usd(revenue(e.zeffyCampaignId))} in Zeffy ticket sales</p>}
              </li>
            ))}
          </ul>
        </ChartCard>
      </div>

      <QrCheckIn event={{ id: demoEvent.id, name: demoEvent.name, date: demoEvent.date, location: demoEvent.location }} roster={roster} />

      <ChartCard title="Past events">
        <div className="-mx-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b text-left text-xs text-muted-foreground">
                <th className="py-2 pl-4 font-medium">Event</th>
                <th className="py-2 font-medium">Date</th>
                <th className="py-2 font-medium">Audience</th>
                <th className="py-2 text-right font-medium">Registered</th>
                <th className="py-2 text-right font-medium">Attended</th>
                <th className="py-2 pr-4 text-right font-medium">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {past.map((e) => (
                <tr key={e.id} className="border-b last:border-0">
                  <td className="py-2.5 pl-4 font-medium">{e.name}</td>
                  <td className="py-2.5 text-muted-foreground">{fmtDate(e.date)}</td>
                  <td className="py-2.5">{e.audience}</td>
                  <td className="py-2.5 text-right tabular">{e.registered}</td>
                  <td className="py-2.5 text-right tabular">{tracked(e) ? `${e.attendedGirlIds.length} girls` : "—"}</td>
                  <td className="py-2.5 pr-4 text-right tabular">{e.zeffyCampaignId ? usd(revenue(e.zeffyCampaignId)) : "Free"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  );
}

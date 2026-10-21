import { CalendarDays, Database, FileText, HandCoins, Handshake, HeartPulse, Mail, ShieldCheck } from "lucide-react";
import { ChartCard } from "@/components/dash/chart-card";
import { PageHeader } from "@/components/dash/page-header";
import { AskChat } from "@/components/admin/ask/ask-chat";
import { demoData } from "@/lib/data/seed";

export const metadata = { title: "Ask SGSF" };

export default function AskPage() {
  const d = demoData();
  const sources = [
    { icon: HandCoins, label: "Zeffy", detail: `${d.zeffy.payments.length.toLocaleString()} payments · ${d.zeffy.contacts.length} contacts` },
    { icon: HeartPulse, label: "Check-ins", detail: `${d.checkins.length.toLocaleString()} weekly & monthly responses` },
    { icon: Handshake, label: "Mentorship", detail: `${d.mentors.length} mentors · ${d.touchpoints.length} touchpoints` },
    { icon: Mail, label: "Constant Contact", detail: `${d.cc.campaigns.length} campaigns · ${d.cc.lists.length} lists` },
    { icon: CalendarDays, label: "Events & scholarships", detail: `${d.events.length} events · ${d.scholarships.length} applications` },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="AI assistant"
        title="Ask SGSF"
        description="Plain-English questions about your organization, answered from your own data in seconds. It also drafts board reports and grant narratives with the numbers already in."
      />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
        <AskChat />
        <div className="space-y-4">
          <ChartCard title="Connected data" description="Every answer is grounded in these sources">
            <ul className="space-y-3">
              {sources.map((s) => (
                <li key={s.label} className="flex items-start gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
                    <s.icon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </ChartCard>
          <ChartCard title="Good to know">
            <ul className="space-y-3 text-xs text-muted-foreground">
              <li className="flex gap-2">
                <Database className="mt-0.5 size-3.5 shrink-0 text-brand-teal" />
                Answers use SGSF&apos;s live data. In the prototype they come from sample data; the real build uses Claude.
              </li>
              <li className="flex gap-2">
                <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-brand-teal" />
                Girls&apos; details stay private to signed-in SGSF staff.
              </li>
              <li className="flex gap-2">
                <FileText className="mt-0.5 size-3.5 shrink-0 text-brand-teal" />
                Copy any answer straight into an email, board deck or grant application.
              </li>
            </ul>
          </ChartCard>
        </div>
      </div>
    </div>
  );
}

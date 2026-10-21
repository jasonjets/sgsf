import { Award, FileText, GraduationCap, Wallet } from "lucide-react";
import { KpiCard } from "@/components/dash/kpi-card";
import { PageHeader } from "@/components/dash/page-header";
import { ScholarshipManager, type ScholarshipRow } from "@/components/admin/scholarships/scholarship-manager";
import { demoData } from "@/lib/data/seed";
import { fullName, usd } from "@/lib/format";

export const metadata = { title: "Scholarships" };

const SCHOLARSHIP_BUDGET = 10000;

export default function ScholarshipsPage() {
  const d = demoData();
  const girls = new Map(d.girls.map((g) => [g.id, g]));
  const rows: ScholarshipRow[] = d.scholarships.map((s) => {
    const g = girls.get(s.girlId)!;
    const all = s.scores.flatMap((r) => [r.academics, r.essay, r.need, r.involvement]);
    return {
      id: s.id,
      girl: fullName(g),
      grade: g.grade,
      school: g.school,
      mentor: g.mentorId ? fullName(d.mentors.find((m) => m.id === g.mentorId)!) : null,
      submittedAt: s.submittedAt,
      stage: s.stage,
      essayTitle: s.essayTitle,
      gpa: s.gpa,
      intendedMajor: s.intendedMajor,
      collegePlan: g.collegePlan,
      scores: s.scores,
      avgScore: all.length ? Math.round((all.reduce((a, b) => a + b, 0) / all.length) * 10) / 10 : null,
      award: s.award,
    };
  });
  const awarded = rows.reduce((s, r) => s + r.award, 0);
  const fund = d.zeffy.payments.filter((p) => p.campaignId === "zc-scholar26" && p.status === "succeeded").reduce((s, p) => s + p.amount, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Programs · Class of 2027"
        title="Scholarships"
        description="SHINE awards graduating seniors and collegiate ambassadors up to $10,000 a year. Applications, reviewer scoring and awards in one place. Girls apply from their portal."
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard accent label="Applications" value={rows.length} hint={`${rows.filter((r) => r.stage === "Submitted").length} not yet reviewed`} icon={FileText} />
        <KpiCard label="Finalists" value={rows.filter((r) => r.stage === "Finalist").length} hint="interviews week of Nov 9" icon={GraduationCap} />
        <KpiCard label="Awarded so far" value={usd(awarded)} hint={`${rows.filter((r) => r.award).length} early-decision scholars`} icon={Award} />
        <KpiCard label="Scholarship Fund (Zeffy)" value={usd(fund)} hint="peer-to-peer campaign, goal $10,000" icon={Wallet} />
      </div>
      <ScholarshipManager rows={rows} budget={SCHOLARSHIP_BUDGET} />
    </div>
  );
}

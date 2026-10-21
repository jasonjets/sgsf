import { PageHeader } from "@/components/dash/page-header";
import { PeopleDirectory, type PeopleData } from "@/components/admin/people/people-directory";
import { demoData } from "@/lib/data/seed";
import { girlEngagement } from "@/lib/engagement";
import { fullName } from "@/lib/format";

export const metadata = { title: "People" };

export default function PeoplePage() {
  const d = demoData();
  const mentorName = new Map(d.mentors.map((m) => [m.id, fullName(m)]));
  const girlName = new Map(d.girls.map((g) => [g.id, g.firstName]));
  const eng = girlEngagement(d.girls, d.checkins, d.weekStarts, d.events, d.touchpoints);

  const totals = new Map<string, { total: number; gifts: number; last: string }>();
  for (const p of d.zeffy.payments) {
    if (p.status !== "succeeded") continue;
    const t = totals.get(p.contactId) ?? { total: 0, gifts: 0, last: "" };
    t.total += p.amount;
    t.gifts += 1;
    if (p.createdAt > t.last) t.last = p.createdAt;
    totals.set(p.contactId, t);
  }

  const data: PeopleData = {
    girls: eng.map((r) => ({
      id: r.girl.id,
      name: fullName(r.girl),
      grade: r.girl.grade,
      school: r.girl.school,
      program: r.girl.program,
      mentor: r.girl.mentorId ? mentorName.get(r.girl.mentorId)! : null,
      score: r.score,
      rate8: r.rate8,
      consent: r.girl.consents.program,
      sms: r.girl.consents.sms,
    })),
    mentors: d.mentors.map((m) => ({ id: m.id, name: fullName(m), title: m.title, company: m.company, field: m.field, stage: m.stage, mentees: m.menteeIds.length, hours: m.hoursLogged })),
    parents: d.parents.map((p) => ({ id: p.id, name: fullName(p), email: p.email, phone: p.phone, language: p.language, girls: p.girlIds.map((id) => girlName.get(id)!).join(", ") })),
    donors: d.zeffy.contacts
      .map((c) => ({ id: c.id, name: c.kind === "company" ? c.firstName : fullName(c), kind: c.kind, city: c.city, ...(totals.get(c.id) ?? { total: 0, gifts: 0, last: c.createdAt }) }))
      .sort((a, b) => b.total - a.total),
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Organization"
        title="People"
        description="One directory for girls, mentors, parents and donors. Donors sync from Zeffy contacts; everyone else lives in SHINE's own database."
      />
      <PeopleDirectory data={data} />
    </div>
  );
}

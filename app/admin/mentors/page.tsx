import { Clock, HandHeart, Handshake, MessagesSquare, ShieldCheck } from "lucide-react";
import { KpiCard } from "@/components/dash/kpi-card";
import { PageHeader } from "@/components/dash/page-header";
import { MentorBoard, type BoardMentor } from "@/components/admin/mentors/mentor-board";
import { MatchingSuggestions, type MatchSuggestion } from "@/components/admin/mentors/matching-suggestions";
import { demoData } from "@/lib/data/seed";
import { DEMO_NOW, DAY, TRAINING_MODULES } from "@/lib/demo/constants";
import { fullName, num, usd } from "@/lib/format";
import type { Girl, Mentor } from "@/lib/data/types";

export const metadata = { title: "Mentors" };

/** Independent Sector's value of a volunteer hour (2024 national rate). */
const VOLUNTEER_RATE = 34.79;

const RELATED: Record<string, string[]> = {
  Engineering: ["Energy", "Robotics", "Aerospace", "Chemistry"],
  "Computer Science": ["Data Science", "Cybersecurity", "Robotics", "Mathematics"],
  "Data Science": ["Computer Science", "Mathematics", "Cybersecurity"],
  Energy: ["Engineering", "Environmental Science", "Chemistry"],
  Aerospace: ["Engineering", "Robotics", "Mathematics"],
  Cybersecurity: ["Computer Science", "Data Science"],
  Biotech: ["Medicine", "Chemistry"],
  Robotics: ["Engineering", "Computer Science", "Aerospace"],
  Chemistry: ["Biotech", "Engineering", "Energy"],
  Medicine: ["Biotech", "Chemistry"],
  "Environmental Science": ["Energy", "Chemistry"],
  Mathematics: ["Data Science", "Computer Science"],
};

function matchScore(girl: Girl, mentor: Mentor) {
  let score = 40;
  const reasons: string[] = [];
  if (girl.interests.includes(mentor.field)) {
    score += 40;
    reasons.push(`Shares her interest in ${mentor.field}`);
  } else {
    const rel = girl.interests.find((i) => RELATED[i]?.includes(mentor.field));
    if (rel) {
      score += 22;
      reasons.push(`${mentor.field} is close to her interest in ${rel}`);
    }
  }
  if (mentor.stage === "Active" || mentor.stage === "Matched") {
    score += 10;
    reasons.push(`Has room for ${3 - mentor.menteeIds.length} more mentee${3 - mentor.menteeIds.length === 1 ? "" : "s"}`);
  } else {
    reasons.push("Finishing training this week");
  }
  if (girl.grade >= 11 && mentor.hoursLogged > 40) {
    score += 6;
    reasons.push("Experienced mentor for college-application years");
  }
  return { score: Math.min(98, score), reasons };
}

export default function MentorsPage() {
  const d = demoData();
  const girlsById = new Map(d.girls.map((g) => [g.id, g]));
  const active = d.mentors.filter((m) => m.stage === "Active");
  const matched = d.girls.filter((g) => g.mentorId).length;
  const hours = d.mentors.reduce((s, m) => s + m.hoursLogged, 0);
  const since12w = new Date(DEMO_NOW.getTime() - 84 * DAY).toISOString().slice(0, 10);
  const recent = d.touchpoints.filter((t) => t.date >= since12w);
  const activeMatches = active.reduce((s, m) => s + m.menteeIds.length, 0);

  const board: BoardMentor[] = d.mentors.map((m) => ({
    id: m.id,
    name: fullName(m),
    title: m.title,
    company: m.company,
    field: m.field,
    email: m.email,
    stage: m.stage,
    appliedAt: m.appliedAt,
    check: m.backgroundCheck,
    checkDaysLeft: m.backgroundCheck.expiresAt ? Math.round((new Date(m.backgroundCheck.expiresAt).getTime() - DEMO_NOW.getTime()) / DAY) : null,
    modulesDone: m.trainingModulesDone,
    conduct: m.codeOfConductSigned,
    hours: m.hoursLogged,
    closedReason: m.closedReason ?? null,
    mentees: m.menteeIds.map((id) => {
      const g = girlsById.get(id)!;
      return { id, name: fullName(g), grade: g.grade, school: g.school };
    }),
    touchpoints: d.touchpoints
      .filter((t) => t.mentorId === m.id)
      .slice(0, 6)
      .map((t) => ({ id: t.id, date: t.date, kind: t.kind, minutes: t.minutes, summary: t.summary, girl: girlsById.get(t.girlId)?.firstName ?? "" })),
  }));

  const candidates = d.mentors.filter(
    (m) => ((m.stage === "Active" || m.stage === "Matched") && m.menteeIds.length < 3) || (m.stage === "Training" && m.trainingModulesDone >= TRAINING_MODULES.length - 1),
  );
  const unmatched = d.girls.filter((g) => g.program === "40/40 Mentorship" && !g.mentorId && g.consents.program);
  const suggestions: MatchSuggestion[] = unmatched.map((g) => ({
    girl: { id: g.id, name: fullName(g), grade: g.grade, school: g.school, interests: g.interests, waitingDays: 6 + ((Number(g.id.slice(1)) * 7) % 30) },
    options: candidates
      .map((m) => ({ mentorId: m.id, name: fullName(m), title: m.title, company: m.company, field: m.field, stage: m.stage, ...matchScore(g, m) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 2),
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Programs · 40/40 Mentorship"
        title="Mentors"
        description="Recruit, screen, train, match, support and close mentoring relationships, following MENTOR's Elements of Effective Practice."
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard accent label="Active mentors" value={active.length} hint={`${d.mentors.filter((m) => ["Applied", "Screening", "Training"].includes(m.stage)).length} more in the pipeline`} icon={Handshake} />
        <KpiCard label="Girls matched" value={matched} hint={`${unmatched.length} waiting for a match`} icon={HandHeart} />
        <KpiCard label="Hours given" value={num(hours)} hint={`≈ ${usd(hours * VOLUNTEER_RATE)} in volunteer time`} icon={Clock} />
        <KpiCard label="Touchpoints / match" value={(recent.length / Math.max(1, activeMatches)).toFixed(1)} hint="last 12 weeks" icon={MessagesSquare} />
      </div>

      <MentorBoard mentors={board} trainingModules={[...TRAINING_MODULES]} />

      <MatchingSuggestions suggestions={suggestions} />

      <div className="flex items-start gap-3 rounded-xl border border-brand-teal/30 bg-brand-teal/5 p-4 text-sm">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand-teal" />
        <div>
          <p className="font-medium">Youth safety is built in</p>
          <p className="mt-0.5 text-muted-foreground">
            Mentors can&rsquo;t be matched until their background check clears and all {TRAINING_MODULES.length} training modules are complete. Every
            mentor–mentee message and video call goes through the SHINE portal, where staff can see it and parents get a summary. No private
            phone numbers or DMs.
          </p>
        </div>
      </div>
    </div>
  );
}

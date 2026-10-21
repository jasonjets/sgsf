import type { DemoData } from "@/lib/data/seed";
import { DEMO_NOW } from "@/lib/demo/constants";
import { completedWeeks, weeklySeries } from "@/lib/engagement";
import type { Sponsor } from "@/lib/data/types";

// Mission metrics: "increase the number of girls in STEM classes, degrees and
// careers by 25%". Baselines are SGSF's 2020 cohort figures (sample values).

export const MISSION_TARGET_LIFT = 0.25;

export function missionGoal(d: DemoData) {
  const hs = d.girls.filter((g) => g.grade >= 9 && g.consents.program);
  const advanced = hs.filter((g) => g.stemCourses.some((c) => c.startsWith("AP") || c.startsWith("Dual"))).length / hs.length;
  const inCollege = d.alumni.filter((a) => a.status === "In college" || a.status === "Grad school");
  const stemMajors = inCollege.filter((a) => a.stemMajor).length / inCollege.length;
  const working = d.alumni.filter((a) => a.status === "STEM career" || a.status === "Non-STEM career");
  const stemCareers = working.length ? working.filter((a) => a.status === "STEM career").length / working.length : 0;
  const metrics = [
    { key: "classes", label: "Girls in advanced STEM classes", baseline: 0.55, current: advanced },
    { key: "degrees", label: "Alumnae pursuing STEM degrees", baseline: 0.67, current: stemMajors },
    { key: "careers", label: "Alumnae in STEM careers", baseline: 0.66, current: stemCareers },
  ].map((m) => ({ ...m, lift: m.current / m.baseline - 1 }));
  const progress = metrics.reduce((s, m) => s + Math.min(1, Math.max(0, m.lift / MISSION_TARGET_LIFT)), 0) / metrics.length;
  return { metrics, progress };
}

export function resolveMetric(d: DemoData, key: string): number {
  const today = DEMO_NOW.toISOString().slice(0, 10);
  const impact = d.girls.filter((g) => g.program === "IMPACT" && g.consents.program);
  const girlEvents = d.events.filter((e) => e.audience === "Girls" && e.date <= today && e.date >= "2026-01-01");
  switch (key) {
    case "impact.girls":
      return impact.length;
    case "impact.hours20":
      return Math.round((impact.filter((g) => g.programHours >= 20).length / impact.length) * 100);
    case "impact.interestUp":
      return Math.round((impact.filter((g) => g.survey.post > g.survey.pre).length / impact.length) * 100);
    case "events.girls":
      return girlEvents.length;
    case "events.uniqueGirls":
      return new Set(girlEvents.flatMap((e) => e.attendedGirlIds)).size;
    case "mentorship.matched":
      return d.girls.filter((g) => g.mentorId).length;
    case "mentorship.hours":
      return d.mentors.reduce((s, m) => s + m.hoursLogged, 0);
    case "engagement.responseRate": {
      const weeks = weeklySeries(d.checkins, d.weekStarts).filter((w) => completedWeeks(d.weekStarts).includes(w.week)).slice(-8);
      return Math.round((weeks.reduce((s, w) => s + w.rate, 0) / weeks.length) * 100);
    }
    case "scholarships.awarded":
      return d.scholarships.reduce((s, a) => s + a.award, 0);
    case "scholarships.applicants":
      return d.scholarships.length;
    default:
      return 0;
  }
}

export function sponsorProgress(d: DemoData, sponsor: Sponsor) {
  return sponsor.goals.map((g) => {
    const actual = resolveMetric(d, g.metric);
    return { ...g, actual, ratio: g.target ? actual / g.target : 0 };
  });
}

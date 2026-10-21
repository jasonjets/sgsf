import { DEMO_NOW, DAY } from "@/lib/demo/constants";
import type { CheckIn, Girl, SgsfEvent, Touchpoint } from "@/lib/data/types";

// Response-rate math across email and SMS. A "response" is a completed
// check-in (via tokenized link or SMS reply), not an email open.

const rate = (cs: CheckIn[]) => (cs.length ? cs.filter((c) => c.respondedAt).length / cs.length : 0);
const median = (xs: number[]) => {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const latencyHours = (c: CheckIn) => (new Date(c.respondedAt!).getTime() - new Date(c.sentAt).getTime()) / 3600_000;

export function weeklySeries(checkins: CheckIn[], weekStarts: string[]) {
  const weekly = checkins.filter((c) => c.kind === "weekly");
  return weekStarts.map((w, i) => {
    const cs = weekly.filter((c) => c.periodStart === w);
    const email = cs.filter((c) => c.channel === "email");
    const sms = cs.filter((c) => c.channel === "sms");
    return {
      week: w,
      inProgress: i === weekStarts.length - 1,
      sent: cs.length,
      responded: cs.filter((c) => c.respondedAt).length,
      rate: rate(cs),
      emailRate: email.length ? rate(email) : null,
      smsRate: sms.length ? rate(sms) : null,
      openRate: email.length ? email.filter((c) => c.opened).length / email.length : null,
      clickRate: email.length ? email.filter((c) => c.clicked).length / email.length : null,
    };
  });
}

export function monthlySeries(checkins: CheckIn[]) {
  const monthly = checkins.filter((c) => c.kind === "monthly");
  const periods = [...new Set(monthly.map((c) => c.periodStart))].sort();
  return periods.map((p) => {
    const cs = monthly.filter((c) => c.periodStart === p);
    return { month: p, sent: cs.length, completed: cs.filter((c) => c.respondedAt).length, rate: rate(cs) };
  });
}

/** Weeks that have fully elapsed (excludes the in-progress current week). */
export const completedWeeks = (weekStarts: string[]) => weekStarts.slice(0, -1);

export function channelComparison(checkins: CheckIn[], weekStarts: string[], fromWeek: number) {
  const window = new Set(completedWeeks(weekStarts).slice(fromWeek));
  const cs = checkins.filter((c) => c.kind === "weekly" && window.has(c.periodStart));
  const email = cs.filter((c) => c.channel === "email");
  const sms = cs.filter((c) => c.channel === "sms");
  return {
    email: { rate: rate(email), medianHours: median(email.filter((c) => c.respondedAt).map(latencyHours)), n: email.length },
    sms: { rate: rate(sms), medianHours: median(sms.filter((c) => c.respondedAt).map(latencyHours)), n: sms.length },
  };
}

export interface GirlEngagement {
  girl: Girl;
  history: (boolean | null)[]; // per week: responded? null = not sent
  rate8: number;
  streak: number;
  missRun: number;
  lastResponse: string | null;
  medianHours: number;
  score: number;
  eventsAttended: number;
  touches8w: number;
  latestMood: number | null;
  latestNote: string | null;
}

export function girlEngagement(
  girls: Girl[],
  checkins: CheckIn[],
  weekStarts: string[],
  events: SgsfEvent[],
  touchpoints: Touchpoint[],
  now = DEMO_NOW,
): GirlEngagement[] {
  const byGirl = new Map<string, CheckIn[]>();
  checkins.filter((c) => c.kind === "weekly").forEach((c) => byGirl.set(c.girlId, [...(byGirl.get(c.girlId) ?? []), c]));
  const done = completedWeeks(weekStarts);
  const pastGirlEvents = events.filter((e) => e.date <= now.toISOString().slice(0, 10) && e.audience !== "Donors" && e.audience !== "Mentors" && e.date >= new Date(now.getTime() - 120 * DAY).toISOString().slice(0, 10));
  const since8w = new Date(now.getTime() - 56 * DAY).toISOString().slice(0, 10);

  return girls.map((girl) => {
    const cs = byGirl.get(girl.id) ?? [];
    const byWeek = new Map(cs.map((c) => [c.periodStart, c]));
    const history = weekStarts.map((w) => (byWeek.has(w) ? !!byWeek.get(w)!.respondedAt : null));
    const doneHistory = done.map((w) => (byWeek.has(w) ? !!byWeek.get(w)!.respondedAt : null));
    const last8 = doneHistory.slice(-8).filter((x) => x !== null) as boolean[];
    let streak = 0;
    for (let i = history.length - 1; i >= 0; i--) {
      if (history[i]) streak++;
      else if (i === history.length - 1) continue; // current week not answered yet doesn't break a streak
      else break;
    }
    let missRun = 0;
    for (let i = doneHistory.length - 1; i >= 0 && doneHistory[i] === false; i--) missRun++;
    const responded = cs.filter((c) => c.respondedAt).sort((a, b) => b.respondedAt!.localeCompare(a.respondedAt!));
    const eventsAttended = pastGirlEvents.filter((e) => e.attendedGirlIds.includes(girl.id)).length;
    const touches8w = touchpoints.filter((t) => t.girlId === girl.id && t.date >= since8w).length;
    const rate8 = last8.length ? last8.filter(Boolean).length / last8.length : 0;
    const eventPart = Math.min(1, eventsAttended / Math.max(1, Math.ceil(pastGirlEvents.length * 0.6)));
    const touchPart = Math.min(1, touches8w / 4);
    const score = girl.mentorId ? 0.6 * rate8 + 0.2 * eventPart + 0.2 * touchPart : 0.75 * rate8 + 0.25 * eventPart;
    return {
      girl,
      history,
      rate8,
      streak,
      missRun,
      lastResponse: responded[0]?.respondedAt ?? null,
      medianHours: median(responded.map(latencyHours)),
      score: Math.round(score * 100),
      eventsAttended,
      touches8w,
      latestMood: responded[0]?.mood ?? null,
      latestNote: responded.find((c) => c.note)?.note ?? null,
    };
  });
}

export const AT_RISK_MISSES = 3;
export const atRisk = (rows: GirlEngagement[]) =>
  rows
    // Already answered the in-progress week? She's back — not at risk.
    .filter((r) => r.girl.consents.program && r.missRun >= AT_RISK_MISSES && r.history[r.history.length - 1] !== true)
    .sort((a, b) => b.missRun - a.missRun);

export function breakdown<K extends string | number>(rows: GirlEngagement[], key: (r: GirlEngagement) => K | null) {
  const groups = new Map<K, GirlEngagement[]>();
  rows.forEach((r) => {
    const k = key(r);
    if (k === null || !r.girl.consents.program) return;
    groups.set(k, [...(groups.get(k) ?? []), r]);
  });
  return [...groups.entries()].map(([k, rs]) => ({
    key: k,
    girls: rs.length,
    rate: rs.reduce((s, r) => s + r.rate8, 0) / rs.length,
    score: rs.reduce((s, r) => s + r.score, 0) / rs.length,
  }));
}

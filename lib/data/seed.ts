// Deterministic demo dataset. Nothing here is a real person; employers and
// most sponsors are fictional. Replace with the database in the real build.

import { makeRng } from "@/lib/demo/rng";
import {
  ADULT_FIRST_NAMES, CHECKIN_NOTES, DAY, DEMO_NOW, FIRST_NAMES, HIGH_SCHOOLS, INTERESTS, LAST_NAMES,
  MENTOR_COMPANIES, MENTOR_ROLES, MIDDLE_SCHOOLS, TRAINING_MODULES, WEEK, startOfWeekUTC,
} from "@/lib/demo/constants";
import type {
  Alumna, Automation, CheckIn, Girl, Mentor, MentorStage, MessageThread, Parent, ScholarshipApplication,
  SgsfEvent, Sponsor, Touchpoint,
} from "@/lib/data/types";
import type { ZeffyCampaign, ZeffyContact, ZeffyPayment } from "@/lib/integrations/zeffy/types";
import type { CCEmailCampaign, CCList } from "@/lib/integrations/constantContact/types";

export const WEEKS_TRACKED = 16;
/** Index (0-based, oldest first) of the first week the SMS pilot ran. */
export const SMS_PILOT_START_WEEK = 10;

const iso = (d: Date) => d.toISOString();
const dateOnly = (d: Date) => d.toISOString().slice(0, 10);
const utc = (y: number, m: number, d: number, h = 15) => new Date(Date.UTC(y, m - 1, d, h));
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const slug = (s: string) => s.toLowerCase().normalize("NFD").replace(/[^a-z]/g, "");

function build() {
  const rng = makeRng(20160301);

  // ---------------------------------------------------------------- mentors
  const stagePlan: [MentorStage, number][] = [
    ["Active", 22], ["Matched", 3], ["Training", 3], ["Screening", 4], ["Applied", 5], ["Closed", 3],
  ];
  const mentors: Mentor[] = [];
  let mi = 0;
  for (const [stage, count] of stagePlan) {
    for (let k = 0; k < count; k++) {
      const [title, field] = rng.pick(MENTOR_ROLES);
      const firstName = rng.pick(ADULT_FIRST_NAMES);
      const lastName = rng.pick(LAST_NAMES);
      const appliedDaysAgo =
        stage === "Applied" ? rng.int(1, 12) : stage === "Screening" ? rng.int(10, 30) : stage === "Training" ? rng.int(25, 50) : rng.int(60, 900);
      const cleared = stage === "Active" || stage === "Matched" || stage === "Training" || stage === "Closed";
      mentors.push({
        id: `m${++mi}`,
        firstName,
        lastName,
        title,
        company: rng.pick(MENTOR_COMPANIES),
        field,
        email: `${slug(firstName)}.${slug(lastName)}@example.com`,
        stage,
        appliedAt: iso(new Date(DEMO_NOW.getTime() - appliedDaysAgo * DAY)),
        backgroundCheck: cleared
          ? { status: "clear", expiresAt: dateOnly(new Date(DEMO_NOW.getTime() + rng.int(40, 700) * DAY)) }
          : stage === "Screening"
            ? { status: "pending" }
            : { status: "not started" },
        trainingModulesDone:
          stage === "Training" ? rng.int(1, TRAINING_MODULES.length - 1) : cleared ? TRAINING_MODULES.length : 0,
        codeOfConductSigned: cleared,
        hoursLogged: 0,
        menteeIds: [],
        closedReason: stage === "Closed" ? rng.pick(["Relocated out of Houston", "Mentee graduated", "Work schedule change"]) : undefined,
      });
    }
  }
  // A few clearances expiring soon so the alerts panel has something real to show.
  mentors.filter((m) => m.stage === "Active").slice(3, 6).forEach((m, i) => {
    m.backgroundCheck.expiresAt = dateOnly(new Date(DEMO_NOW.getTime() + [9, 17, 26][i] * DAY));
  });
  // Demo persona: the mentor shown in the mentor portal.
  Object.assign(mentors[0], {
    firstName: "Angela", lastName: "Okafor", title: "Senior Process Engineer", company: "Gulf Coast Energy",
    field: "Engineering", email: "angela.okafor@example.com",
  });

  // ------------------------------------------------------------------ girls
  const gradeWeights = [[5, 6], [6, 12], [7, 16], [8, 18], [9, 18], [10, 18], [11, 16], [12, 16]] as const;
  const girls: Girl[] = [];
  const parents: Parent[] = [];
  const usedNames = new Set<string>();
  for (let i = 0; i < 120; i++) {
    let firstName: string, lastName: string;
    do {
      firstName = rng.pick(FIRST_NAMES);
      lastName = rng.pick(LAST_NAMES);
    } while (usedNames.has(firstName + lastName));
    usedNames.add(firstName + lastName);
    const grade = rng.weighted(gradeWeights);
    const program = grade <= 7 ? "IMPACT" : "40/40 Mentorship";
    const hs = grade >= 9;
    const interests = rng.pickN(INTERESTS, rng.int(1, 3));
    const programConsent = rng.chance(0.94);
    const stemCourses = hs
      ? rng.pickN(["AP Biology", "AP Chemistry", "AP Calculus AB", "AP Computer Science A", "Dual-credit Physics", "Engineering Design", "AP Statistics", "Robotics I"], rng.int(0, 3))
      : rng.pickN(["Pre-AP Science", "Algebra I", "Coding Club", "Robotics Elective"], rng.int(0, 2));

    // Siblings occasionally share a parent.
    const sibling = i > 0 && rng.chance(0.08) ? girls[i - 1] : null;
    let parentId: string;
    if (sibling && sibling.lastName === lastName) {
      parentId = sibling.parentId;
      parents.find((p) => p.id === parentId)!.girlIds.push(`g${i + 1}`);
    } else {
      const hispanic = ["Garcia", "Martinez", "Hernandez", "Lopez", "Rodriguez", "Perez", "Ramirez", "Flores", "Reyes", "Ortiz"].includes(lastName);
      const pFirst = rng.pick(ADULT_FIRST_NAMES);
      parentId = `p${parents.length + 1}`;
      parents.push({
        id: parentId,
        firstName: pFirst,
        lastName,
        email: `${slug(pFirst)}.${slug(lastName)}${parents.length}@example.com`,
        phone: `(713) 555-0${String(100 + parents.length).slice(-3)}`,
        language: rng.chance(hispanic ? 0.6 : 0.06) ? "es" : "en",
        girlIds: [`g${i + 1}`],
      });
    }

    girls.push({
      id: `g${i + 1}`,
      firstName,
      lastName,
      grade,
      age: grade + 5 + (rng.chance(0.5) ? 0 : 1),
      school: hs ? rng.pick(HIGH_SCHOOLS) : rng.pick(MIDDLE_SCHOOLS),
      program,
      cohort: program === "IMPACT" ? "IMPACT 2026–27" : `40/40 Cohort ${rng.pick(["A", "B", "C"])}`,
      mentorId: null,
      parentId,
      interests,
      joinedAt: dateOnly(new Date(DEMO_NOW.getTime() - rng.int(30, 1100) * DAY)),
      consents: {
        program: programConsent,
        media: programConsent && rng.chance(0.86),
        sms: programConsent && rng.chance(0.68),
        signedAt: programConsent ? dateOnly(new Date(DEMO_NOW.getTime() - rng.int(20, 120) * DAY)) : undefined,
      },
      stemCourses,
      collegePlan: grade >= 11 ? rng.pick(["University of Houston", "Rice University", "Texas Southern University", "Prairie View A&M", "Texas A&M", "UT Austin", "Undecided"]) : null,
      checkinToken: `ck_${(i + 1).toString(36)}${Math.floor(rng.next() * 1e8).toString(36)}`,
      programHours: Math.round(program === "IMPACT" ? rng.normal(24, 7, 4, 42) : rng.normal(18, 6, 2, 36)),
      survey: (() => {
        const pre = Math.round(rng.normal(3, 0.8, 1, 5));
        return { pre, post: clamp(pre + rng.weighted([[0, 3], [1, 5], [2, 2], [-1, 0.5]] as const), 1, 5) };
      })(),
    });
  }
  // Demo persona: the mentee shown in the mentee portal.
  const maya = girls[0];
  Object.assign(maya, {
    firstName: "Maya", lastName: "Johnson", grade: 10, age: 15, school: "Energy Institute HS",
    program: "40/40 Mentorship", cohort: "40/40 Cohort A", interests: ["Engineering", "Energy", "Computer Science"],
    consents: { program: true, media: true, sms: true, signedAt: "2026-08-14" },
    stemCourses: ["AP Computer Science A", "Engineering Design"], collegePlan: null, checkinToken: "ck_demo_maya",
    programHours: 28, survey: { pre: 3, post: 5 },
  });
  Object.assign(parents.find((p) => p.id === maya.parentId)!, {
    firstName: "Monique", lastName: "Johnson", email: "monique.johnson@example.com", language: "en",
  });

  // Match 40/40 girls to Active (3 each) and Matched (2 each) mentors; the rest await a match.
  const matchable = girls.filter((g) => g.program === "40/40 Mentorship" && g.consents.program);
  const queue = [maya, ...matchable.filter((g) => g !== maya)];
  for (const m of mentors) {
    const n = m.stage === "Active" ? 3 : m.stage === "Matched" ? 2 : 0;
    for (let k = 0; k < n && queue.length > 0; k++) {
      const g = queue.shift()!;
      g.mentorId = m.id;
      m.menteeIds.push(g.id);
    }
  }

  // --------------------------------------------------------------- check-ins
  const thisMonday = startOfWeekUTC(DEMO_NOW);
  const weekStarts = Array.from({ length: WEEKS_TRACKED }, (_, w) => new Date(thisMonday.getTime() - (WEEKS_TRACKED - 1 - w) * WEEK));
  const propensity = new Map<string, number>();
  girls.forEach((g) => propensity.set(g.id, clamp(rng.normal(0.6, 0.2), 0.35, 0.96)));
  propensity.set(maya.id, 0.93);
  // Girls drifting away: force a run of recent misses.
  const atRiskIds = new Set(rng.pickN(girls.filter((g) => g !== maya && g.consents.program), 9).map((g) => g.id));

  const checkins: CheckIn[] = [];
  let ci = 0;
  const seasonal = (w: number) => (w <= 6 ? -0.12 : w <= 9 ? -0.03 : 0); // summer dip, back-to-school recovery

  const mood = () => rng.weighted([[5, 30], [4, 40], [3, 20], [2, 8], [1, 2]] as const);

  for (const g of girls) {
    if (!g.consents.program) continue;
    const p = propensity.get(g.id)!;
    const missRun = atRiskIds.has(g.id) ? rng.int(3, 5) : 0;
    weekStarts.forEach((ws, w) => {
      const sms = w >= SMS_PILOT_START_WEEK && g.consents.sms;
      const sentAt = new Date(ws.getTime() + 15 * 3600_000); // Monday 10am Central
      const forcedMiss = w >= WEEKS_TRACKED - missRun;
      let responded = !forcedMiss && rng.chance(clamp(p + seasonal(w) + (sms ? 0.2 : 0), 0.02, 0.98));
      const latencyH = sms ? rng.normal(2.5, 2.5, 0.1, 30) : rng.normal(30, 20, 1, 140);
      const respondedAt = new Date(sentAt.getTime() + latencyH * 3600_000);
      if (respondedAt > DEMO_NOW) responded = false;
      const opened = responded || (!sms && rng.chance(0.38));
      checkins.push({
        id: `c${++ci}`,
        girlId: g.id,
        kind: "weekly",
        periodStart: dateOnly(ws),
        channel: sms ? "sms" : "email",
        sentAt: iso(sentAt),
        opened,
        clicked: responded || (opened && rng.chance(0.15)),
        respondedAt: responded ? iso(respondedAt) : null,
        mood: responded ? mood() : null,
        note: responded && rng.chance(0.22) ? rng.pick(CHECKIN_NOTES) : null,
      });
    });
    // Monthly check-in survey on the 1st of each of the last 6 months.
    for (let k = 5; k >= 0; k--) {
      const first = new Date(Date.UTC(DEMO_NOW.getUTCFullYear(), DEMO_NOW.getUTCMonth() - k, 1, 15));
      const sms = k <= 1 && g.consents.sms;
      const forcedMiss = missRun >= 4 && k === 0;
      const responded = !forcedMiss && rng.chance(clamp(p + 0.04 + (sms ? 0.15 : 0) + (k >= 3 ? -0.08 : 0), 0.02, 0.98));
      const respondedAt = new Date(first.getTime() + rng.normal(sms ? 8 : 50, 20, 0.5, 200) * 3600_000);
      checkins.push({
        id: `c${++ci}`,
        girlId: g.id,
        kind: "monthly",
        periodStart: dateOnly(first),
        channel: sms ? "sms" : "email",
        sentAt: iso(first),
        opened: responded || rng.chance(0.4),
        clicked: responded,
        respondedAt: responded && respondedAt <= DEMO_NOW ? iso(respondedAt) : null,
        mood: responded ? mood() : null,
        note: null,
      });
    }
  }

  // ------------------------------------------------------- mentor touchpoints
  const touchpoints: Touchpoint[] = [];
  let ti = 0;
  const touchSummaries = [
    "Talked through AP class choices for next semester.",
    "Reviewed her robotics team build log.",
    "Mock interview practice for summer internship.",
    "Toured the lab virtually and talked about engineering careers.",
    "Worked on scholarship essay outline.",
    "Check-in on school stress; set two small goals.",
    "Explored Python mini-project ideas.",
    "Met at STEM Saturday and introduced her to colleagues.",
  ];
  for (const m of mentors.filter((x) => x.stage === "Active")) {
    const diligence = m.id === "m1" ? 0.95 : rng.float(0.35, 0.95);
    let minutes = rng.int(600, 3600); // prior-year hours
    for (const gid of m.menteeIds) {
      for (let w = 0; w < 12; w++) {
        if (!rng.chance(diligence * 0.55)) continue;
        const date = new Date(DEMO_NOW.getTime() - (w * 7 + rng.int(0, 6)) * DAY);
        const mins = rng.pick([20, 30, 45, 60, 60, 90]);
        minutes += mins;
        touchpoints.push({
          id: `t${++ti}`,
          mentorId: m.id,
          girlId: gid,
          date: dateOnly(date),
          kind: rng.weighted([["Video call", 4], ["In person", 2], ["Message", 3], ["Event", 1]] as const),
          minutes: mins,
          summary: rng.pick(touchSummaries),
        });
      }
    }
    m.hoursLogged = Math.round(minutes / 60);
  }
  // Demo persona: give Maya and Angela a consistent, healthy mentoring rhythm.
  {
    const r2 = makeRng(4040);
    const angela = mentors[0];
    for (let w = 0; w < 12; w += 2) {
      const date = new Date(DEMO_NOW.getTime() - (w * 7 + r2.int(1, 5)) * DAY);
      const mins = r2.pick([45, 60, 60, 90]);
      angela.hoursLogged += Math.round(mins / 60);
      touchpoints.push({
        id: `t${++ti}`, mentorId: angela.id, girlId: maya.id, date: dateOnly(date),
        kind: r2.weighted([["Video call", 3], ["In person", 2], ["Event", 1]] as const), minutes: mins, summary: r2.pick(touchSummaries),
      });
    }
  }
  touchpoints.sort((a, b) => b.date.localeCompare(a.date));

  const threads: MessageThread[] = [
    {
      id: "th1",
      mentorId: "m1",
      girlId: maya.id,
      messages: [
        { from: "mentor", at: "2026-10-13T22:10:00Z", body: "Great job on the circuits lab! Want to look at the Energy Institute summer internship together?" },
        { from: "mentee", at: "2026-10-14T01:32:00Z", body: "Yes!! The deadline is Nov 15 I think." },
        { from: "mentor", at: "2026-10-14T13:05:00Z", body: "Perfect. Let's do a video call Thursday at 6 and draft your answers." },
        { from: "staff", at: "2026-10-14T13:20:00Z", body: "Reminder from SGSF staff: video calls should use the portal link so they're logged. Thanks, Angela!" },
        { from: "mentee", at: "2026-10-19T23:44:00Z", body: "I finished the first draft of my essay 🙌" },
      ],
    },
  ];

  // ----------------------------------------------------------------- events
  const girlsByPropensity = (rate: number) => girls.filter((g) => g.consents.program && rng.chance(rate * (0.4 + propensity.get(g.id)!))).map((g) => g.id);
  const events: SgsfEvent[] = [
    { id: "e1", name: "SHINE Gala 2025", date: "2025-11-08", location: "Downtown Houston", zeffyCampaignId: "zc-gala25", capacity: 380, registered: 0, attendedGirlIds: [], audience: "Donors" },
    { id: "e2", name: "Summer STEM Camp 2026", date: "2026-07-13", location: "University of Houston", zeffyCampaignId: "zc-camp26", capacity: 60, registered: 0, attendedGirlIds: girlsByPropensity(0.5), audience: "Girls" },
    { id: "e3", name: "Robotics Build Day", date: "2026-08-15", location: "Energy Institute HS", zeffyCampaignId: null, capacity: 45, registered: 41, attendedGirlIds: girlsByPropensity(0.32), audience: "Girls" },
    { id: "e4", name: "STEM Saturday: Circuits & Code", date: "2026-09-12", location: "Energy Institute HS", zeffyCampaignId: null, capacity: 60, registered: 57, attendedGirlIds: girlsByPropensity(0.42), audience: "Girls" },
    { id: "e5", name: "Mentor Mixer", date: "2026-10-02", location: "Downtown Houston", zeffyCampaignId: null, capacity: 50, registered: 31, attendedGirlIds: [], audience: "Mentors" },
    { id: "e6", name: "Family STEM Night", date: "2026-10-10", location: "MLK Community Center", zeffyCampaignId: null, capacity: 120, registered: 96, attendedGirlIds: girlsByPropensity(0.45), audience: "Families" },
    { id: "e7", name: "College & Scholarship Workshop", date: "2026-10-31", location: "Texas Southern University", zeffyCampaignId: null, capacity: 50, registered: 41, attendedGirlIds: [], audience: "Girls" },
    { id: "e8", name: "STEM Saturday: Space City Missions", date: "2026-11-07", location: "Clear Lake", zeffyCampaignId: null, capacity: 60, registered: 33, attendedGirlIds: [], audience: "Girls" },
    { id: "e9", name: "SHINE Gala 2026", date: "2026-11-14", location: "Downtown Houston", zeffyCampaignId: "zc-gala26", capacity: 340, registered: 0, attendedGirlIds: [], audience: "Donors" },
  ];
  if (!events[3].attendedGirlIds.includes(maya.id)) events[3].attendedGirlIds.push(maya.id);

  // ------------------------------------------------------------------ Zeffy
  const zeffyCampaigns: ZeffyCampaign[] = [
    { id: "zc-general", title: "Give to SUPERGirls SHINE", formType: "donation", goal: null, startsAt: "2024-01-01", endsAt: null, status: "active", url: "https://www.zeffy.com/en-US/donation-form/sgsf" },
    { id: "zc-member25", title: "2025–26 Program Membership", formType: "membership", goal: null, startsAt: "2025-07-01", endsAt: "2025-10-31", status: "closed", url: "#" },
    { id: "zc-gala25", title: "SHINE Gala 2025", formType: "ticketing", goal: 60000, startsAt: "2025-08-01", endsAt: "2025-11-08", status: "closed", url: "#" },
    { id: "zc-gt25", title: "Giving Tuesday 2025", formType: "donation", goal: 15000, startsAt: "2025-11-17", endsAt: "2025-12-02", status: "closed", url: "#" },
    { id: "zc-scholar26", title: "SHINE Scholarship Fund", formType: "peer-to-peer", goal: 10000, startsAt: "2026-03-01", endsAt: "2026-12-31", status: "active", url: "#" },
    { id: "zc-camp26", title: "Summer STEM Camp 2026", formType: "ticketing", goal: null, startsAt: "2026-04-01", endsAt: "2026-07-10", status: "closed", url: "#" },
    { id: "zc-member26", title: "2026–27 Program Membership", formType: "membership", goal: null, startsAt: "2026-07-15", endsAt: "2026-10-31", status: "active", url: "#" },
    { id: "zc-gala26", title: "SHINE Gala 2026", formType: "ticketing", goal: 75000, startsAt: "2026-08-15", endsAt: "2026-11-14", status: "active", url: "#" },
  ];

  const contacts: ZeffyContact[] = [];
  const payments: ZeffyPayment[] = [];
  const windowStart = utc(2025, 4, 21);
  const span = DEMO_NOW.getTime() - windowStart.getTime();
  const cities = ["Houston", "Houston", "Houston", "Pearland", "Sugar Land", "Katy", "Missouri City", "Pasadena", "The Woodlands", "Bellaire"];
  const companyNames = [
    "Gulf Coast Energy", "Bayou City Robotics", "Space City Software", "Ship Channel Chemicals", "Energy Corridor Partners",
    "Buffalo Bayou Analytics", "Galveston Bay Biotech", "Third Ward Tech Labs", "Clear Lake Aerospace", "Lone Star Health",
  ];
  const newContact = (createdAt: Date, kind: "individual" | "company" = "individual", name?: [string, string]): ZeffyContact => {
    const [firstName, lastName] = name ?? [rng.pick([...ADULT_FIRST_NAMES, ...FIRST_NAMES.slice(0, 20)]), rng.pick(LAST_NAMES)];
    const c: ZeffyContact = {
      id: `zct${contacts.length + 1}`,
      firstName,
      lastName,
      email: kind === "company" ? `giving@${slug(firstName + lastName)}.example.com` : `${slug(firstName)}.${slug(lastName)}${contacts.length}@example.com`,
      city: rng.pick(cities),
      kind,
      createdAt: iso(createdAt),
    };
    contacts.push(c);
    return c;
  };
  let pi = 0;
  const pay = (contact: ZeffyContact, at: Date, amount: number, campaignId: string, formType: ZeffyPayment["formType"], recurring: ZeffyPayment["recurring"] = null) => {
    if (at > DEMO_NOW) return;
    payments.push({
      id: `zp${++pi}`,
      createdAt: iso(at),
      amount: Math.round(amount * 100) / 100,
      zeffyTip: rng.chance(0.72) ? Math.round(amount * rng.float(0.05, 0.15) * 100) / 100 : 0,
      status: rng.chance(0.006) ? "refunded" : "succeeded",
      contactId: contact.id,
      campaignId,
      formType,
      recurring,
      method: rng.weighted([["card", 70], ["apple_pay", 14], ["google_pay", 6], ["ach", 10]] as const),
    });
  };
  const between = (a: Date, b: Date) => new Date(a.getTime() + rng.next() * (b.getTime() - a.getTime()));
  // Weight later dates heavier toward a deadline (ticket sales, Giving Tuesday).
  const rampTo = (a: Date, b: Date) => new Date(a.getTime() + Math.sqrt(rng.next()) * (b.getTime() - a.getTime()));
  const giftAmount = () => rng.weighted([[25, 22], [50, 26], [100, 22], [250, 12], [500, 6], [35, 6], [75, 6]] as const) * (rng.chance(0.1) ? 1.5 : 1);

  // Recurring monthly donors.
  for (let k = 0; k < 38; k++) {
    const start = new Date(windowStart.getTime() + rng.next() * span * 0.85);
    const c = newContact(start);
    const amt = rng.pick([10, 15, 20, 25, 25, 50, 50, 100]);
    const cancelAfter = rng.chance(0.18) ? rng.int(3, 9) : 99;
    for (let mth = 0; mth < cancelAfter; mth++) {
      const d = new Date(start.getTime() + mth * 30.4 * DAY);
      if (d > DEMO_NOW) break;
      pay(c, d, amt, "zc-general", "donation", "monthly");
    }
  }
  // One-time donors through the general form, with ~38% giving again.
  const oneTimeDonors: ZeffyContact[] = [];
  for (let k = 0; k < 230; k++) {
    const d = new Date(windowStart.getTime() + rng.next() * span);
    const c = newContact(d);
    oneTimeDonors.push(c);
    pay(c, d, giftAmount(), "zc-general", "donation");
    if (rng.chance(0.38)) {
      const again = new Date(d.getTime() + rng.int(60, 420) * DAY);
      pay(c, again, giftAmount(), "zc-general", "donation");
    }
  }
  // Year-end spike in December 2025.
  for (let k = 0; k < 45; k++) {
    const c = rng.chance(0.4) ? rng.pick(oneTimeDonors) : newContact(utc(2025, 12, 1));
    pay(c, between(utc(2025, 12, 10), utc(2025, 12, 31)), giftAmount() * 1.3, "zc-general", "donation");
  }
  // Giving Tuesday 2025.
  for (let k = 0; k < 92; k++) {
    const c = rng.chance(0.35) ? rng.pick(oneTimeDonors) : newContact(utc(2025, 11, 20));
    pay(c, rampTo(utc(2025, 11, 17), utc(2025, 12, 2, 23)), giftAmount(), "zc-gt25", "donation");
  }
  // Scholarship peer-to-peer fundraiser.
  for (let k = 0; k < 96; k++) {
    const c = rng.chance(0.25) ? rng.pick(oneTimeDonors) : newContact(utc(2026, 3, 5));
    pay(c, between(utc(2026, 3, 1), DEMO_NOW), rng.pick([20, 25, 40, 50, 50, 75, 100, 150]), "zc-scholar26", "peer-to-peer");
  }
  // Major gifts from companies.
  companyNames.forEach((name, k) => {
    const c = newContact(between(windowStart, DEMO_NOW), "company", [name, ""]);
    pay(c, new Date(c.createdAt), rng.pick([2500, 5000, 5000, 7500, 10000]), k % 3 === 0 ? "zc-gala25" : "zc-general", "donation");
    if (rng.chance(0.4)) pay(c, new Date(new Date(c.createdAt).getTime() + 320 * DAY), rng.pick([2500, 5000]), "zc-general", "donation");
  });
  // Memberships paid by parents.
  const memberParents = (rate: number) => parents.filter(() => rng.chance(rate));
  for (const p of memberParents(0.78)) {
    const c = newContact(utc(2025, 7, 10), "individual", [p.firstName, p.lastName]);
    pay(c, between(utc(2025, 7, 1), utc(2025, 9, 30)), 150 * p.girlIds.length, "zc-member25", "membership");
  }
  for (const p of memberParents(0.84)) {
    const c = newContact(utc(2026, 7, 16), "individual", [p.firstName, p.lastName]);
    pay(c, between(utc(2026, 7, 15), DEMO_NOW), 150 * p.girlIds.length, "zc-member26", "membership");
  }
  // Galas: individual tickets and tables.
  const gala = (campaignId: string, open: Date, close: Date, tickets: number, tables: number) => {
    for (let k = 0; k < tickets; k++) {
      const c = rng.chance(0.3) ? rng.pick(oneTimeDonors) : newContact(open);
      pay(c, rampTo(open, close), 150 * rng.pick([1, 2, 2, 4]), campaignId, "ticketing");
    }
    for (let k = 0; k < tables; k++) pay(newContact(open, "company", [rng.pick(companyNames) + " Table", ""]), rampTo(open, close), 2500, campaignId, "ticketing");
  };
  gala("zc-gala25", utc(2025, 8, 1), utc(2025, 11, 8), 118, 9);
  gala("zc-gala26", utc(2026, 8, 15), DEMO_NOW, 74, 6);
  // Summer camp registrations.
  for (let k = 0; k < 52; k++) pay(newContact(utc(2026, 4, 1)), between(utc(2026, 4, 1), utc(2026, 7, 10)), 75, "zc-camp26", "ticketing");

  payments.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const ticketCount = (cid: string) => payments.filter((p) => p.campaignId === cid).reduce((s, p) => s + (p.amount >= 2500 ? 8 : p.amount / 150), 0);
  events[0].registered = Math.round(ticketCount("zc-gala25"));
  events[8].registered = Math.round(ticketCount("zc-gala26"));
  events[1].registered = payments.filter((p) => p.campaignId === "zc-camp26").length;

  // -------------------------------------------------------- Constant Contact
  const ccLists: CCList[] = [
    { id: "l-girls", name: "SHINE Girls", memberCount: girls.filter((g) => g.consents.program).length },
    { id: "l-parents", name: "Parents & Guardians", memberCount: parents.length },
    { id: "l-mentors", name: "Mentors", memberCount: mentors.filter((m) => m.stage !== "Closed").length },
    { id: "l-donors", name: "Donors & Friends", memberCount: 1248 },
    { id: "l-ambassadors", name: "Collegiate Ambassadors", memberCount: 24 },
    { id: "l-news", name: "Newsletter (General)", memberCount: 2864 },
  ];
  const ccCampaigns: CCEmailCampaign[] = [];
  let cci = 0;
  weekStarts.forEach((ws) => {
    const week = checkins.filter((c) => c.kind === "weekly" && c.channel === "email" && c.periodStart === dateOnly(ws));
    ccCampaigns.push({
      id: `cc${++cci}`,
      name: `SHINE Weekly · ${dateOnly(ws)}`,
      kind: "Weekly Girls Newsletter",
      listId: "l-girls",
      sentAt: week[0]?.sentAt ?? iso(ws),
      sends: week.length,
      opens: week.filter((c) => c.opened).length,
      clicks: week.filter((c) => c.clicked).length,
      bounces: rng.int(0, 2),
      optOuts: rng.chance(0.15) ? 1 : 0,
    });
  });
  for (let k = 17; k >= 0; k--) {
    const d = new Date(Date.UTC(DEMO_NOW.getUTCFullYear(), DEMO_NOW.getUTCMonth() - k, 8, 16));
    const sends = 2700 + (17 - k) * 9;
    const opens = Math.round(sends * rng.float(0.31, 0.42));
    ccCampaigns.push({ id: `cc${++cci}`, name: `SHINE Monthly · ${d.toLocaleString("en-US", { month: "long", year: "numeric", timeZone: "UTC" })}`, kind: "Donor Newsletter", listId: "l-news", sentAt: iso(d), sends, opens, clicks: Math.round(opens * rng.float(0.08, 0.16)), bounces: rng.int(8, 30), optOuts: rng.int(1, 9) });
  }
  [["SHINE Gala 2026 · Save the date", "2026-08-20"], ["SHINE Gala 2026 · Tickets on sale", "2026-09-10"], ["SHINE Gala 2026 · 4 weeks to go", "2026-10-15"], ["Giving Tuesday 2025 · Final hours", "2025-12-02"], ["Scholarship Fund · Meet our scholars", "2026-04-15"]].forEach(([name, date]) => {
    const sends = rng.int(1900, 2900);
    const opens = Math.round(sends * rng.float(0.34, 0.48));
    ccCampaigns.push({ id: `cc${++cci}`, name, kind: "Event Promo", listId: "l-news", sentAt: `${date}T16:00:00Z`, sends, opens, clicks: Math.round(opens * rng.float(0.12, 0.22)), bounces: rng.int(5, 20), optOuts: rng.int(0, 6) });
  });
  ccCampaigns.sort((a, b) => b.sentAt.localeCompare(a.sentAt));

  const automations: Automation[] = [
    { id: "a1", name: "SHINE Weekly", type: "Weekly Girls Newsletter", channel: "email+sms", audience: "SHINE Girls", cadence: "Every Monday · 10:00 AM", approval: "review", status: "active", nextSend: "2026-10-26T15:00:00Z", tone: "Upbeat, encouraging", lastResult: { sent: 113, openRate: 0.71, responseRate: 0.68, clickRate: 0.66 } },
    { id: "a2", name: "Monthly SHINE Check-in", type: "Monthly Check-in", channel: "email+sms", audience: "SHINE Girls", cadence: "1st of each month", approval: "auto", status: "active", nextSend: "2026-11-01T15:00:00Z", tone: "Warm, caring", lastResult: { sent: 113, openRate: 0.74, responseRate: 0.71, clickRate: 0.7 } },
    { id: "a3", name: "Donor thank-you (instant)", type: "Donor Thank-you", channel: "email", audience: "Triggered by Zeffy payment", cadence: "Within 5 minutes of a gift", approval: "auto", status: "active", nextSend: null, tone: "Grateful, personal", lastResult: { sent: 61, openRate: 0.79, clickRate: 0.18 } },
    { id: "a4", name: "Second-gift journey", type: "Second-gift Nurture", channel: "email", audience: "First-time donors", cadence: "Day 7 · Day 30 · Day 75 after first gift", approval: "auto", status: "active", nextSend: "2026-10-21T16:00:00Z", tone: "Story-driven", lastResult: { sent: 188, openRate: 0.52, clickRate: 0.11 } },
    { id: "a5", name: "We miss you", type: "Lapsed-donor Win-back", channel: "email", audience: "Gave last year, not this year", cadence: "Quarterly", approval: "review", status: "draft", nextSend: null, tone: "Heartfelt, impact-focused" },
    { id: "a6", name: "Gala countdown", type: "Event Promo", channel: "email", audience: "Donors & Friends", cadence: "Weekly until Nov 14", approval: "review", status: "active", nextSend: "2026-10-22T16:00:00Z", tone: "Exciting, elegant", lastResult: { sent: 2812, openRate: 0.44, clickRate: 0.09 } },
    { id: "a7", name: "Scholarship deadline reminders", type: "Scholarship Deadline", channel: "email+sms", audience: "Grades 11–12", cadence: "14, 7 and 2 days before deadline", approval: "auto", status: "active", nextSend: "2026-11-17T15:00:00Z", tone: "Motivating, clear" },
    { id: "a8", name: "Mentor Monday digest", type: "Mentor Digest", channel: "email", audience: "Active mentors", cadence: "Every Monday · 7:00 AM", approval: "auto", status: "paused", nextSend: null, tone: "Concise, appreciative", lastResult: { sent: 25, openRate: 0.81, clickRate: 0.34 } },
  ];

  // ------------------------------------------------------------ scholarships
  const seniors = girls.filter((g) => g.grade >= 11 && g.consents.program);
  const stages: ScholarshipApplication["stage"][] = [
    ...Array(5).fill("Submitted"), ...Array(6).fill("Under review"), ...Array(4).fill("Finalist"), ...Array(3).fill("Awarded"), ...Array(2).fill("Not selected"),
  ];
  const awards = [2500, 2000, 1500];
  const essayTitles = [
    "Why the energy transition needs girls like me", "Coding my way out of the comfort zone", "What a broken robot taught me",
    "My grandmother's diabetes and my path to medicine", "Building a water filter for my neighborhood", "From math anxiety to math club president",
  ];
  const scholarships: ScholarshipApplication[] = rng.pickN(seniors, stages.length).map((g, k) => {
    const st = stages[k];
    const reviewed = st !== "Submitted";
    const base = st === "Awarded" ? 4.5 : st === "Finalist" ? 4.1 : st === "Not selected" ? 2.9 : 3.6;
    const score = () => Math.round(clamp(rng.normal(base, 0.4), 1, 5) * 10) / 10;
    return {
      id: `s${k + 1}`,
      girlId: g.id,
      submittedAt: dateOnly(new Date(DEMO_NOW.getTime() - rng.int(2, 40) * DAY)),
      stage: st,
      essayTitle: rng.pick(essayTitles),
      gpa: Math.round(clamp(rng.normal(3.55, 0.3), 2.6, 4.0) * 100) / 100,
      intendedMajor: rng.pick(["Chemical Engineering", "Computer Science", "Biomedical Engineering", "Nursing", "Data Science", "Mechanical Engineering", "Biology (pre-med)", "Environmental Science"]),
      scores: reviewed
        ? ["L. Gurnell", "Review committee"].map((reviewer) => ({ reviewer, academics: score(), essay: score(), need: score(), involvement: score() }))
        : [],
      award: st === "Awarded" ? awards.shift()! : 0,
    };
  });

  // ------------------------------------------------------------------ alumni
  const colleges = ["University of Houston", "Rice University", "Texas Southern University", "Prairie View A&M", "Texas A&M", "UT Austin", "Spelman College", "Houston Community College", "Georgia Tech", "UT Health Science Center"];
  const stemMajors = ["Computer Science", "Chemical Engineering", "Biology", "Mechanical Engineering", "Nursing", "Mathematics", "Petroleum Engineering", "Biomedical Engineering", "Data Science", "Physics"];
  const otherMajors = ["Business", "Psychology", "Communications", "Political Science", "Education"];
  const alumni: Alumna[] = Array.from({ length: 64 }, (_, k) => {
    const classOf = 2019 + Math.floor(k / 9);
    const stem = rng.chance(0.74);
    const yearsOut = 2026 - classOf;
    const status: Alumna["status"] = yearsOut < 4 ? "In college" : stem ? rng.weighted([["STEM career", 7], ["Grad school", 2], ["Non-STEM career", 1]] as const) : rng.weighted([["Non-STEM career", 6], ["STEM career", 1]] as const);
    return {
      id: `al${k + 1}`,
      name: `${rng.pick(FIRST_NAMES)} ${rng.pick(LAST_NAMES)}`,
      classOf,
      college: rng.pick(colleges),
      major: stem ? rng.pick(stemMajors) : rng.pick(otherMajors),
      stemMajor: stem,
      status,
      employer: status === "STEM career" ? rng.pick(MENTOR_COMPANIES) : undefined,
      ambassador: status === "In college" && rng.chance(0.75),
    };
  });

  // ---------------------------------------------------------------- sponsors
  const sponsors: Sponsor[] = [
    {
      id: "sp-microsoft", name: "Microsoft", program: "IMPACT", amount: 50000, since: 2022, renewal: "2027-06-30", contact: "Community Engagement team",
      goals: [
        { label: "Middle-school girls served", target: 40, unit: "girls", metric: "impact.girls" },
        { label: "Girls completing 20+ hours of CS instruction", target: 75, unit: "%", metric: "impact.hours20" },
        { label: "Girls reporting higher interest in computing", target: 70, unit: "%", metric: "impact.interestUp" },
        { label: "Hands-on STEM events hosted", target: 4, unit: "events", metric: "events.girls" },
      ],
    },
    {
      id: "sp-gce", name: "Gulf Coast Energy Foundation", program: "40/40 Mentorship", amount: 35000, since: 2023, renewal: "2027-01-31", contact: "Foundation program officer",
      goals: [
        { label: "Girls matched with an industry mentor", target: 70, unit: "girls", metric: "mentorship.matched" },
        { label: "Mentoring hours logged", target: 1000, unit: "hours", metric: "mentorship.hours" },
        { label: "Weekly check-in response rate", target: 60, unit: "%", metric: "engagement.responseRate" },
      ],
    },
    {
      id: "sp-bcr", name: "Bayou City Robotics", program: "STEM Saturdays", amount: 12000, since: 2024, renewal: "2026-12-31", contact: "Employee giving lead",
      goals: [
        { label: "Hands-on STEM events hosted", target: 4, unit: "events", metric: "events.girls" },
        { label: "Unique girls attending", target: 85, unit: "girls", metric: "events.uniqueGirls" },
      ],
    },
    {
      id: "sp-hcf", name: "Houston Community Giving Circle", program: "SHINE Scholarships", amount: 10000, since: 2025, renewal: "2026-12-31", contact: "Giving circle chair",
      goals: [
        { label: "Scholarship dollars awarded", target: 10000, unit: "girls", metric: "scholarships.awarded" },
        { label: "Applicants from the program", target: 15, unit: "girls", metric: "scholarships.applicants" },
      ],
    },
  ];

  return {
    girls, parents, mentors, checkins, touchpoints, threads, events, scholarships, alumni, sponsors, automations,
    zeffy: { payments, contacts, campaigns: zeffyCampaigns },
    cc: { lists: ccLists, campaigns: ccCampaigns },
    weekStarts: weekStarts.map(dateOnly),
    atRiskSeedIds: [...atRiskIds],
  };
}

export type DemoData = ReturnType<typeof build>;

let cache: DemoData | null = null;
export function demoData(): DemoData {
  if (!cache) cache = build();
  return cache;
}

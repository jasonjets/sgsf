// Template-based stand-in for the AI writer so the pitch works offline.
// Outputs are grounded in the same demo data the dashboard shows.

import { demoData } from "@/lib/data/seed";
import { DEMO_NOW, DAY } from "@/lib/demo/constants";
import { atRisk, channelComparison, completedWeeks, girlEngagement, weeklySeries } from "@/lib/engagement";
import { donorRetention, summary } from "@/lib/fundraising";
import { fmtDate, pct, usd } from "@/lib/format";
import { SMS_PILOT_START_WEEK } from "@/lib/data/seed";
import type { AIClient, CampaignDraft, CampaignDraftInput } from "./types";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const bullets = (s: string) =>
  s
    .split(/\n|;|•/)
    .map((x) => x.trim())
    .filter(Boolean);

function draft(input: CampaignDraftInput): CampaignDraft {
  const d = demoData();
  const v = input.variant ?? 0;
  const points = bullets(input.keyPoints);
  const pointList = points.length ? points.map((p) => `• ${p}`).join("\n") : "";
  const nextEvent = d.events.find((e) => e.date > DEMO_NOW.toISOString().slice(0, 10) && e.audience === "Girls");
  const gala = d.events.find((e) => e.name === "SHINE Gala 2026")!;
  const warm = /warm|caring|heart/i.test(input.tone);
  const hype = /upbeat|excit|energ|motiv/i.test(input.tone);
  const opener = hype ? ["Hey SUPERGirl! ⚡", "Happy Monday, SHINE crew! ☀️", "Let's gooo, SUPERGirls! 🚀"][v % 3] : warm ? ["Hi there 💛", "Hello, friend,", "Dear SHINE family,"][v % 3] : ["Hello,", "Hi,", "Greetings,"][v % 3];

  switch (input.type) {
    case "Weekly Girls Newsletter":
      return {
        subject: ["Your SHINE week: 3 things + a 10-second check-in", "This week in SHINE ✨ (plus your check-in)", "New week, new wins — tell us how you're doing"][v % 3],
        previewText: "Tap one button to tell us how your week went.",
        body: `${opener}\n\nHere's what's happening in SHINE this week:\n\n${pointList || `• ${nextEvent ? `${nextEvent.name} is ${fmtDate(nextEvent.date, "weekday")} — save your seat` : "New internship listings are up in the portal"}\n• STEM spotlight: meet a Houston engineer who designs offshore wind farms\n• Scholarship essays: drop-in help Thursday at 6 PM`}\n\n👉 How was your week? Tap 1–5 below. It takes 10 seconds and your mentor sees it.\n\n[ 1 ] [ 2 ] [ 3 ] [ 4 ] [ 5 ]\n\nKeep shining,\nThe SUPERGirls SHINE team`,
        sms: input.channel !== "email" ? `${hype ? "Hey SUPERGirl! ⚡" : "Hi from SHINE!"} How was your week? Reply 1–5 (5 = amazing). ${nextEvent ? `Also: ${nextEvent.name} ${fmtDate(nextEvent.date, "short")}!` : ""} Reply STOP to opt out.` : undefined,
      };
    case "Monthly Check-in":
      return {
        subject: ["Your monthly SHINE check-in (2 minutes)", "How's your month going? 💬", "Monthly check-in: school, goals and you"][v % 3],
        previewText: "Five quick questions so your mentor can support you.",
        body: `${opener}\n\nIt's time for your monthly SHINE check-in. Five quick questions:\n\n1. How are classes going? (1–5)\n2. What's one STEM thing you did this month?\n3. Is anything getting in the way of school?\n4. How often did you connect with your mentor?\n5. What do you want help with next month?\n\n${pointList}\n\n[ Start my check-in → ]\n\nYour answers go only to SHINE staff and your mentor.\n\nWith you every step,\nThe SUPERGirls SHINE team`,
        sms: input.channel !== "email" ? `Hi from SHINE 💛 Your monthly check-in is ready (2 min): {link} Reply STOP to opt out.` : undefined,
      };
    case "Event Promo":
      return {
        subject: [`${gala.name}: ${Math.max(0, Math.round((new Date(gala.date).getTime() - DEMO_NOW.getTime()) / DAY))} days to go`, "Join us for a night that powers SUPERGirls", "Your seat at the SHINE Gala is waiting"][v % 3],
        previewText: `${fmtDate(gala.date, "long")} · ${gala.location}`,
        body: `${opener}\n\nOn ${fmtDate(gala.date, "long")}, Houston's STEM leaders, families and SUPERGirls come together at ${gala.location} to celebrate a year of growth and fund the next one.\n\n${pointList || "• Hear from our scholarship recipients\n• Meet the mentors behind the 40/40 program\n• Help fund next year's STEM Saturdays"}\n\n${gala.registered} guests have already said yes.\n\n[ Get tickets on Zeffy → ]\n\n100% of your ticket supports the girls. Zeffy charges SGSF no fees.\n\nSee you there,\nLoretta Williams Gurnell\nFounder, SUPERGirls SHINE Foundation`,
      };
    case "Donor Thank-you":
      return {
        subject: ["Thank you, {first_name} — here's what your gift does", "You just powered a SUPERGirl ☀️", "{first_name}, thank you!"][v % 3],
        previewText: "Your gift is already at work in Houston classrooms.",
        body: `Dear {first_name},\n\nThank you for your gift of {amount}. ${warm ? "It means the world to us — and to the girls." : "It goes straight to work."}\n\nThis year, gifts like yours helped ${d.girls.filter((g) => g.consents.program).length} Houston girls get STEM mentors, hands-on workshops and scholarship support.\n\n${pointList}\n\nYour receipt from Zeffy is attached for your records.\n\nWith gratitude,\nLoretta Williams Gurnell\nFounder`,
      };
    case "Second-gift Nurture":
      return {
        subject: ["Meet the girl your gift helped", "30 days ago, you said yes to a SUPERGirl", "What happened after your first gift"][v % 3],
        previewText: "A quick story from the 40/40 Mentorship program.",
        body: `${opener}\n\nA month ago you made your first gift to SUPERGirls SHINE. Here's what it helped make possible:\n\nWhen 10th-grader M. joined SHINE, she wasn't sure engineering was \"for girls like her.\" This fall she built her first circuit at STEM Saturday, and her mentor (a process engineer in the Energy Corridor) is helping her apply for a summer internship.\n\n${pointList}\n\nGirls like M. need us all year round. A monthly gift keeps STEM Saturdays, mentoring and scholarships going.\n\n[ Become a monthly SHINE supporter → ]\n\nThank you for believing in her,\nThe SUPERGirls SHINE team`,
      };
    case "Lapsed-donor Win-back":
      return {
        subject: ["We miss you, {first_name}", "A lot has happened since your last gift", "The girls you supported are thriving"][v % 3],
        previewText: "Here's what your past support built.",
        body: `Dear {first_name},\n\nLast year you stood with SUPERGirls SHINE. We wanted you to see what your support built:\n\n• ${d.girls.filter((g) => g.mentorId).length} girls matched with industry mentors\n• ${d.scholarships.filter((s) => s.award).length} scholarships awarded so far this cycle\n• ${d.events.filter((e) => e.audience === "Girls" && e.date <= DEMO_NOW.toISOString().slice(0, 10)).length} hands-on STEM events this year\n\n${pointList}\n\nWould you join us again this year? Any amount keeps a girl in the program.\n\n[ Renew my support → ]\n\nWith gratitude,\nLoretta`,
      };
    case "Scholarship Deadline":
      return {
        subject: ["⏰ SHINE Scholarship: applications close soon", "Up to $10,000 for college — apply by the deadline", "Your scholarship application is waiting"][v % 3],
        previewText: "Essays, transcripts and one recommendation.",
        body: `${opener}\n\nThe SHINE Scholarship deadline is coming up fast. Here's your checklist:\n\n☐ Personal essay (500 words): \"How will STEM help you change your community?\"\n☐ Unofficial transcript\n☐ One recommendation (your mentor counts!)\n\n${pointList}\n\nYou can save your application in the portal and come back anytime.\n\n[ Finish my application → ]\n\nWe're rooting for you,\nThe SHINE Scholarship Committee`,
        sms: input.channel !== "email" ? "SHINE Scholarship deadline is coming up! Finish your application in the portal: {link} Reply STOP to opt out." : undefined,
      };
    case "Mentor Digest":
      return {
        subject: ["Your Monday mentee snapshot", "Mentor digest: who could use a check-in", "This week in 40/40 Mentorship"][v % 3],
        previewText: "Check-in status, upcoming events and one quick ask.",
        body: `Good morning, {first_name}!\n\nHere's your mentee snapshot for the week:\n\n{mentee_table}\n\n${pointList || "• Mentor Mixer recap photos are up in the portal\n• New training module: \"Talking about college costs\""}\n\nThank you for the ${d.mentors.reduce((s, m) => s + m.hoursLogged, 0).toLocaleString()} hours our mentors have given this year.\n\n— SGSF Mentorship Team`,
      };
  }
  return { subject: "SHINE update", previewText: "", body: `${opener}\n\n${pointList}` };
}

function galaToDate() {
  const d = demoData();
  const ps = d.zeffy.payments.filter((p) => p.status === "succeeded");
  const daysOut = (eventDate: string) => (new Date(`${eventDate}T12:00:00Z`).getTime() - DEMO_NOW.getTime()) / DAY;
  const out = daysOut("2026-11-14");
  const g26 = ps.filter((p) => p.campaignId === "zc-gala26").reduce((s, p) => s + p.amount, 0);
  const cutoff25 = new Date(new Date("2025-11-08T12:00:00Z").getTime() - out * DAY).toISOString();
  const g25same = ps.filter((p) => p.campaignId === "zc-gala25" && p.createdAt <= cutoff25).reduce((s, p) => s + p.amount, 0);
  const g25final = ps.filter((p) => p.campaignId === "zc-gala25").reduce((s, p) => s + p.amount, 0);
  return { g26, g25same, g25final, daysOut: Math.round(out) };
}

export const mockAI: AIClient = {
  async draftCampaign(input) {
    await wait(700);
    return draft(input);
  },

  async sponsorReport(input) {
    await wait(900);
    const met = input.goals.filter((g) => g.actual >= g.target);
    const close = input.goals.filter((g) => g.actual < g.target && g.actual >= g.target * 0.85);
    const fmt = (g: (typeof input.goals)[number], v: number) => (g.unit === "%" ? `${v}%` : g.label.toLowerCase().includes("dollar") ? usd(v) : v.toLocaleString());
    return {
      headline: `${input.sponsorName}'s ${usd(input.amount)} investment in ${input.program}: ${met.length} of ${input.goals.length} goals met${close.length ? `, ${close.length} within reach` : ""}.`,
      narrative: `Thanks to ${input.sponsorName}, SUPERGirls SHINE Foundation delivered ${input.program} to Houston girls who are too often left out of STEM. ${input.goals
        .map((g) => `${g.label}: ${fmt(g, g.actual)} against a goal of ${fmt(g, g.target)}`)
        .join("; ")}. ${input.highlights.join(" ")}`,
      nextSteps: [
        close[0] ? `Close the gap on "${close[0].label.toLowerCase()}" before the renewal date with targeted outreach.` : "Sustain current results through the spring semester.",
        "Invite the sponsor team to a STEM Saturday as volunteer mentors.",
        "Share a girl's story (with media consent) in the sponsor's internal newsletter.",
      ],
    };
  },

  async ask(question) {
    await wait(800);
    const d = demoData();
    const q = question.toLowerCase();
    const rows = girlEngagement(d.girls, d.checkins, d.weekStarts, d.events, d.touchpoints);

    if (/(miss|at[- ]risk|haven'?t|not respond|silent)/.test(q)) {
      const grade = q.match(/(\d{1,2})(st|nd|rd|th)?[ -]?grade/)?.[1];
      const list = atRisk(rows).filter((r) => !grade || r.girl.grade === Number(grade));
      const mentorName = (g: (typeof list)[number]["girl"]) => {
        const m = d.mentors.find((x) => x.id === g.mentorId);
        if (m) return `${m.firstName} ${m.lastName}`;
        return g.program === "IMPACT" ? "— (IMPACT, group-based)" : "Awaiting match";
      };
      return {
        answer: list.length
          ? `${list.length} ${grade ? `${grade}th-grade ` : ""}girl${list.length === 1 ? " has" : "s have"} missed 3 or more weekly check-ins in a row. I'd start with the longest streaks and loop in their mentors.`
          : `Good news: no ${grade ? `${grade}th-grade ` : ""}girls have missed 3+ check-ins in a row.`,
        table: list.length
          ? { columns: ["Girl", "Grade", "Missed in a row", "Last response", "Mentor"], rows: list.map((r) => [`${r.girl.firstName} ${r.girl.lastName}`, r.girl.grade, r.missRun, r.lastResponse ? fmtDate(r.lastResponse, "short") : "—", mentorName(r.girl)]) }
          : undefined,
      };
    }
    if (/gala/.test(q)) {
      const g = galaToDate();
      return {
        answer: `SHINE Gala 2026 has raised ${usd(g.g26)} with ${g.daysOut} days to go. At the same point last year, Gala 2025 had ${usd(g.g25same)} (${g.g26 >= g.g25same ? "+" : ""}${pct(g.g26 / Math.max(1, g.g25same) - 1)}). Gala 2025 finished at ${usd(g.g25final)}; if 2026 follows the same curve it would land near ${usd((g.g26 / Math.max(1, g.g25same)) * g.g25final)}.`,
      };
    }
    if (/(retention|lapsed|come back|renew)/.test(q)) {
      const r = donorRetention(d.zeffy.payments);
      return {
        answer: `Donor retention is ${pct(r.rate)} (${r.retainedCount} of ${r.lastYearDonors} donors from last year have given again this year). The sector average is about 45%. ${r.lapsedIds.length} donors haven't given yet this year; the "We miss you" win-back automation is drafted and ready for your review.`,
      };
    }
    if (/(sms|text)/.test(q)) {
      const c = channelComparison(d.checkins, d.weekStarts, SMS_PILOT_START_WEEK);
      return {
        answer: `Since the SMS pilot started, girls who get texts respond ${pct(c.sms.rate)} of the time vs. ${pct(c.email.rate)} by email, and they answer in a median of ${c.sms.medianHours.toFixed(1)} hours vs. ${c.email.medianHours.toFixed(0)} hours. Recommendation: move all consented girls to SMS-first.`,
      };
    }
    if (/(mentor).*(hour)|(hour).*(mentor)/.test(q)) {
      const top = [...d.mentors].filter((m) => m.stage === "Active").sort((a, b) => b.hoursLogged - a.hoursLogged).slice(0, 8);
      return {
        answer: `Active mentors have logged ${d.mentors.reduce((s, m) => s + m.hoursLogged, 0).toLocaleString()} hours. At Independent Sector's value of volunteer time (2024 rate, about $34.79/hr) that's about ${usd(d.mentors.reduce((s, m) => s + m.hoursLogged, 0) * 34.79)} in donated time.`,
        table: { columns: ["Mentor", "Company", "Hours", "Mentees"], rows: top.map((m) => [`${m.firstName} ${m.lastName}`, m.company, m.hoursLogged, m.menteeIds.length]) },
      };
    }
    if (/(board|report|month)/.test(q)) {
      const s = summary(d.zeffy.payments);
      const w = weeklySeries(d.checkins, d.weekStarts).filter((x) => completedWeeks(d.weekStarts).includes(x.week)).slice(-4);
      return {
        answer: `**Board update — ${fmtDate(DEMO_NOW, "long")}**\n\n**Fundraising.** ${usd(s.raisedYtd)} raised year-to-date (${s.raisedLastYtd ? `${s.raisedYtd >= s.raisedLastYtd ? "+" : ""}${pct(s.raisedYtd / s.raisedLastYtd - 1)} vs. last year` : ""}), ${s.donorsYtd} donors, ${s.recurringDonors} monthly donors giving ${usd(s.mrr)}/month. Zeffy saved us roughly ${usd(s.feesSaved)} in processing fees.\n\n**Girls.** ${d.girls.filter((g) => g.consents.program).length} active girls; weekly check-in response averaged ${pct(w.reduce((a, b) => a + b.rate, 0) / w.length)} over the last 4 weeks. ${atRisk(rows).length} girls flagged for follow-up.\n\n**Mentorship.** ${d.girls.filter((g) => g.mentorId).length} girls matched; ${d.mentors.filter((m) => m.stage === "Applied" || m.stage === "Screening" || m.stage === "Training").length} new mentors in the pipeline.\n\n**Upcoming.** SHINE Gala 2026 on Nov 14 (${d.events.find((e) => e.name === "SHINE Gala 2026")!.registered} guests registered).`,
      };
    }
    if (/(grant|narrative|proposal)/.test(q)) {
      return {
        answer: `**Draft grant narrative — Program Impact**\n\nSince 2016, SUPERGirls SHINE Foundation has expanded STEM opportunity for Houston girls ages 10–17, most from under-resourced communities. This year ${d.girls.filter((g) => g.consents.program).length} girls participate across our 40/40 Mentorship and IMPACT programs; ${d.girls.filter((g) => g.mentorId).length} are matched one-to-one with industry mentors who have given ${d.mentors.reduce((s, m) => s + m.hoursLogged, 0).toLocaleString()} hours. Weekly check-ins (now by text and email) let us spot girls who are drifting and respond within days, not months. ${pct(d.alumni.filter((a) => a.stemMajor).length / d.alumni.length)} of our alumnae pursue STEM degrees.`,
      };
    }
    const s = summary(d.zeffy.payments);
    return {
      answer: `Here's a quick snapshot: ${usd(s.raisedYtd)} raised this year, ${d.girls.filter((g) => g.consents.program).length} active girls, ${atRisk(rows).length} flagged as at-risk. Try asking: "Which 9th graders missed 3 check-ins?", "How is the gala doing vs. last year?", "Is SMS working better than email?", or "Draft my board report."`,
    };
  },
};

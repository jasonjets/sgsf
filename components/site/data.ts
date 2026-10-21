import { demoData } from "@/lib/data/seed";
import { DEMO_NOW } from "@/lib/demo/constants";

// Serializable stats/events for the public site, computed server-side.

export type SiteEvent = {
  id: string;
  name: string;
  date: string;
  location: string;
  audience: string;
  registered: number;
  capacity: number;
  ticketed: boolean;
};

export function siteData() {
  const d = demoData();
  const today = DEMO_NOW.toISOString().slice(0, 10);
  const events: SiteEvent[] = d.events.map((e) => ({
    id: e.id,
    name: e.name,
    date: e.date,
    location: e.location,
    audience: e.audience,
    registered: e.registered,
    capacity: e.capacity,
    ticketed: !!e.zeffyCampaignId,
  }));
  const stemAlumni = d.alumni.filter((a) => a.stemMajor).length / d.alumni.length;
  return {
    stats: {
      girls: d.girls.filter((g) => g.consents.program).length,
      mentors: d.mentors.filter((m) => m.stage === "Active" || m.stage === "Matched").length,
      mentorHours: d.mentors.reduce((s, m) => s + m.hoursLogged, 0),
      events: d.events.filter((e) => e.date <= today && e.date >= "2026-01-01" && e.audience !== "Donors").length,
      stemAlumniPct: Math.round(stemAlumni * 100),
      scholarshipMax: 10000,
    },
    upcoming: events.filter((e) => e.date > today).sort((a, b) => a.date.localeCompare(b.date)),
    past: events.filter((e) => e.date <= today).sort((a, b) => b.date.localeCompare(a.date)),
    gala: events.find((e) => e.name === "SHINE Gala 2026")!,
  };
}

export type SiteData = ReturnType<typeof siteData>;

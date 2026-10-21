import { ParentView } from "@/components/portal/parent/parent-view";
import { demoData } from "@/lib/data/seed";
import { DEMO_NOW } from "@/lib/demo/constants";
import { girlEngagement } from "@/lib/engagement";
import { fullName } from "@/lib/format";

export const metadata = { title: "Family" };

export default function ParentPortal() {
  const d = demoData();
  const maya = d.girls[0];
  const parent = d.parents.find((p) => p.id === maya.parentId)!;
  const mentor = d.mentors.find((m) => m.id === maya.mentorId) ?? null;
  const [eng] = girlEngagement([maya], d.checkins, d.weekStarts, d.events, d.touchpoints);
  const today = DEMO_NOW.toISOString().slice(0, 10);

  // Membership lookup by the parent's Zeffy contact (real build: match on email).
  const contactIds = new Set(d.zeffy.contacts.filter((c) => c.firstName === parent.firstName && c.lastName === parent.lastName).map((c) => c.id));
  const membership = d.zeffy.payments.find((p) => p.campaignId === "zc-member26" && contactIds.has(p.contactId));

  return (
    <ParentView
      parentFirst={parent.firstName}
      parentFull={fullName(parent)}
      girl={{ firstName: maya.firstName, grade: maya.grade, school: maya.school, cohort: maya.cohort, programHours: maya.programHours }}
      mentor={mentor ? { name: fullName(mentor), title: mentor.title, company: mentor.company } : null}
      stats={{
        rate8: eng.rate8,
        streak: eng.streak,
        eventsAttended: d.events.filter((e) => e.attendedGirlIds.includes(maya.id)).length,
        mentorHours: Math.round(d.touchpoints.filter((t) => t.girlId === maya.id).reduce((s, t) => s + t.minutes, 0) / 60),
        latestMood: eng.latestMood,
      }}
      history={eng.history}
      membership={{ paid: !!membership, amount: membership?.amount ?? 150, date: membership?.createdAt ?? null }}
      consents={[
        { key: "program", en: "Program participation", es: "Participación en el programa", descEn: "Lets Maya join 40/40 Mentorship, workshops and events.", descEs: "Permite que Maya participe en la Mentoría 40/40, talleres y eventos.", signed: maya.consents.program, signedAt: maya.consents.signedAt },
        { key: "media", en: "Photo & media release", es: "Autorización de fotos y medios", descEn: "SGSF may share photos of Maya in newsletters and sponsor reports.", descEs: "SGSF puede compartir fotos de Maya en boletines e informes a patrocinadores.", signed: maya.consents.media, signedAt: maya.consents.signedAt },
        { key: "sms", en: "Text message check-ins", es: "Reportes por mensaje de texto", descEn: "Weekly check-in texts from the SHINE number. Reply STOP anytime.", descEs: "Mensajes semanales desde el número de SHINE. Responda STOP en cualquier momento.", signed: maya.consents.sms, signedAt: maya.consents.signedAt },
        { key: "trip-nov7", en: "Field trip: STEM Saturday, Nov 7", es: "Excursión: STEM Saturday, 7 de nov.", descEn: "Bus trip to Clear Lake for Space City Missions.", descEs: "Viaje en autobús a Clear Lake para Space City Missions.", signed: false },
      ]}
      events={d.events.filter((e) => e.date > today && (e.audience === "Girls" || e.audience === "Families")).map((e) => ({ id: e.id, name: e.name, date: e.date, location: e.location, audience: e.audience }))}
      thread={d.threads.find((t) => t.girlId === maya.id) ?? null}
    />
  );
}

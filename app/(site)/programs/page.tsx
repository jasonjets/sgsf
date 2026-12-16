import type { Metadata } from "next";
import { PageHero, Section } from "@/components/site/bits";
import { CtaTrio, ProgramCard } from "@/components/site/blocks";
import { programs } from "@/content/programs";

export const metadata: Metadata = {
  title: "Programs",
  description: "SGSF programs: 40/40 Mentor Membership for girls 10–17, Collegiate Ambassadors, Project-Based Internships and the SUPERLady NetWORK.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Programs that create awareness, access and equity in STEM."
        lead="Our programs are the essence of our organization. They open STEM, innovation and leadership pathways for more women and girls from underserved and underrepresented communities."
      />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p) => (
            <ProgramCard key={p.slug} program={p} />
          ))}
        </div>
      </Section>
      <CtaTrio />
    </>
  );
}

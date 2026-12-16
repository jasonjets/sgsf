import type { Metadata } from "next";
import { PageHero, Section, SectionHeading } from "@/components/site/bits";
import { CtaTrio, ProgramCard } from "@/components/site/blocks";
import { featuredPrograms, otherPrograms } from "@/content/programs";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "SGSF programs: the #SUPERGirls in STEM Mentorship Program, Project-Based Internships and the Global Pen Pal Program.",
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
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPrograms.map((p) => (
            <ProgramCard key={p.slug} program={p} />
          ))}
        </div>
      </Section>
      {otherPrograms.length > 0 && (
        <Section className="bg-secondary/60">
          <SectionHeading eyebrow="Also from SGSF" title="More ways to connect" />
          <div className="mt-8 grid max-w-4xl gap-5 sm:grid-cols-2">
            {otherPrograms.map((p) => (
              <ProgramCard key={p.slug} program={p} />
            ))}
          </div>
        </Section>
      )}
      <CtaTrio />
    </>
  );
}

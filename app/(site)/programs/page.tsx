import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, Section } from "@/components/site/bits";
import { CtaTrio, ProgramCard, SplitFeature } from "@/components/site/blocks";
import { photos } from "@/content/images";
import { featuredPrograms, otherPrograms } from "@/content/programs";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "SGSF programs: the #SUPERGirlsInSTEM Mentorship Program, the Project-Based Internship Program and the SGSF Global STEM Pal Program.",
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
          <div className="grid max-w-4xl gap-5 sm:grid-cols-2">
            {otherPrograms.map((p) => (
              <ProgramCard key={p.slug} program={p} />
            ))}
          </div>
        </Section>
      )}
      <SplitFeature id="alumnae" img={photos.internPanel} eyebrow="Coming soon" title="SGSF Alumnae Network Association">
        <p>Once a SUPERGirl, always a SUPERGirl. The SGSF Alumnae Network Association will keep our graduates connected to SGSF and to each other as they grow in college, careers and leadership.</p>
        <p>
          <Link href="/alumnae" className="inline-flex items-center gap-1 font-semibold text-primary hover:gap-2">
            About the Alumnae Network <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </SplitFeature>
      <CtaTrio />
    </>
  );
}

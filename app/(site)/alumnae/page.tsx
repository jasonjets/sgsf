import type { Metadata } from "next";
import { ArrowUpRight, Heart } from "lucide-react";
import { PageHero, Section, SectionHeading } from "@/components/site/bits";
import { CtaTrio, Photo } from "@/components/site/blocks";
import { ButtonLink } from "@/components/site/button-link";
import { DropDown } from "@/components/site/drop-down";
import { ZeffyForm } from "@/components/site/zeffy-form";
import { photos } from "@/content/images";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "SGSF Alumnae Network Association",
  description: "The SGSF Alumnae Network Association will keep SUPERGirls SHINE Foundation graduates connected to SGSF and to each other.",
};

const ALUMNAE_CHALLENGE_URL = "https://www.zeffy.com/en-US/donation-form/sgsf-alumnae-double-your-impact-challenge";

// Matching-gift news supplied by SGSF, December 2026. Remove when the campaign ends.
const matchNews = [
  "SUPERGirls SHINE Foundation has an exciting opportunity to double the IMPACT of our alumnae community! A generous donor has committed to matching alumnae contributions dollar for dollar, up to $5,000, giving us the opportunity to raise $10,000.",
  "As SGSF alumnae, you’ve experienced firsthand the power of mentorship, STEM exposure, leadership development, and career readiness. Now, you have the opportunity to pay it forward and invest in the next generation of SUPERGirls.",
  "Every dollar you give doubles your IMPACT, creating opportunities for more girls to break barriers, pursue STEM+ careers, and achieve economic mobility.",
  "Together, let’s raise $5,000, unlock the $5,000 match, and continue building a legacy of leadership, opportunity, and transformation.",
];

export default function AlumnaePage() {
  return (
    <>
      <PageHero eyebrow="Alumnae" title="SGSF Alumnae Network Association" />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-3xl">
            <Photo img={photos.internPanel} priority sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3]" />
          </div>
          <div>
            <SectionHeading
              eyebrow="Coming soon"
              title="Stay connected as you grow."
              lead="The SGSF Alumnae Network Association will keep our graduates connected to SGSF and to each other as they grow in college, careers and leadership."
            />
            <p className="mt-4 text-lg text-muted-foreground">Details are coming soon.</p>
            <ButtonLink href={site.connectUrl} target="_blank" rel="noopener noreferrer" className="mt-8 h-12 rounded-full px-6 text-base">
              Connect with us <ArrowUpRight />
              <span className="sr-only"> (opens in a new tab)</span>
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section id="match" className="bg-secondary/60">
        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Alumnae news" title="Once a SUPERGirl, Always a SUPERGirl." />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/85">
              {matchNews.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="font-semibold text-foreground">Your journey is proof of our IMPACT. Your giving is an investment in its future.</p>
            </div>
          </div>
          <div>
          <aside className="rounded-3xl bg-[var(--brand-petrol)] p-8 text-white">
            <h3 className="text-xl font-semibold">Every dollar you give doubles your IMPACT</h3>
            <dl className="mt-6 space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-white/80">Alumnae contributions</dt>
                <dd className="text-2xl font-semibold">$5,000</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-white/80">Donor match</dt>
                <dd className="text-2xl font-semibold">+ $5,000</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-white/25 pt-4">
                <dt className="font-semibold">Our goal</dt>
                <dd className="text-4xl font-semibold text-brand-teal-light">$10,000</dd>
              </div>
            </dl>
          </aside>
            <DropDown
              id="give-form"
              className="mt-5"
              buttonClassName="w-full justify-center"
              label={
                <>
                  <Heart className="size-4 fill-current" aria-hidden /> Double your IMPACT
                </>
              }
            >
              <ZeffyForm url={ALUMNAE_CHALLENGE_URL} title="SGSF Alumnae Double Your IMPACT Challenge" />
            </DropDown>
          </div>
        </div>
      </Section>

      <CtaTrio />
    </>
  );
}

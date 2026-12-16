import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Newspaper } from "lucide-react";
import { NewsletterForm } from "@/components/forms/forms";
import { PageHero, Section, SectionHeading } from "@/components/site/bits";
import { CtaTrio, StatBand } from "@/components/site/blocks";
import { impactStatement, impactStats, systemicGaps } from "@/content/about";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "IMPACT",
  description: "SUPERGirls SHINE Foundation’s IMPACT since 2016: 3,100+ students served, IMPACT Reports and newsletters.",
};

export default function ImpactPage() {
  return (
    <>
      <PageHero eyebrow="IMPACT" title={systemicGaps.title} lead={systemicGaps.body} />
      <StatBand stats={impactStats} />

      <Section>
        <p className="mx-auto max-w-3xl text-center text-xl leading-relaxed text-foreground/85">{impactStatement}</p>
      </Section>

      <Section id="report" className="bg-secondary/60">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <SectionHeading
            eyebrow="IMPACT Report"
            title="Our IMPACT Report"
            lead="Our latest IMPACT Report will be posted here. To request a copy in the meantime, connect with us."
          />
          <div className="rounded-3xl bg-card p-7">
            <FileText className="size-8 text-brand-teal" aria-hidden />
            <p className="mt-4 text-lg font-semibold">Request the IMPACT Report</p>
            <a
              href={site.connectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 font-semibold text-primary hover:gap-2"
            >
              Connect with us <ArrowUpRight className="size-4" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </Section>

      <Section id="newsletters">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Newsletters"
              title="SGSF newsletters"
              lead="Past newsletters will be posted here. Sign up to get the next one in your inbox."
            />
            <Link href="/news" className="mt-6 inline-flex items-center gap-1 font-semibold text-primary hover:gap-2">
              <Newspaper className="size-4" aria-hidden /> Read SGSF news <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="rounded-3xl border bg-card p-7">
            <p className="text-lg font-semibold">Get the SGSF newsletter</p>
            <div className="mt-4">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </Section>

      <CtaTrio />
    </>
  );
}

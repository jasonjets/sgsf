import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { NewsletterForm } from "@/components/forms/forms";
import { PageHero, Section, SectionHeading } from "@/components/site/bits";
import { ButtonLink } from "@/components/site/button-link";
import { CtaTrio, StatBand } from "@/components/site/blocks";
import { impactStatement, impactStats, latestImpactReport as report, systemicGaps } from "@/content/about";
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
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="IMPACT Report"
              title="Our IMPACT Report"
              lead="Our IMPACT Reports provide transformational metrics and stories of rising leadHERs. Request a copy and stay connected."
            />
            <p className="mt-6 text-sm font-semibold tracking-wider text-brand-teal uppercase">Latest report</p>
            <p className="mt-1 text-lg font-semibold">{report.title}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={report.pdf} target="_blank" rel="noopener noreferrer" className="h-12 rounded-full px-6 text-base">
                <Download /> View the IMPACT Report
                <span className="sr-only"> (PDF, {report.pdfSize}, opens in a new tab)</span>
              </ButtonLink>
              <ButtonLink
                href={site.connectUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                className="h-12 rounded-full px-6 text-base"
              >
                Request a copy <ArrowUpRight />
                <span className="sr-only"> (opens in a new tab)</span>
              </ButtonLink>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">PDF · {report.pdfSize}</p>
          </div>
          <a
            href={report.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="group mx-auto block w-full max-w-sm overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5 transition-transform hover:-translate-y-1"
          >
            <Image src={report.cover.src} alt={report.cover.alt} width={report.cover.width} height={report.cover.height} sizes="384px" className="h-auto w-full" />
            <span className="sr-only">Open the {report.title} (PDF, opens in a new tab)</span>
          </a>
        </div>
      </Section>

      <Section id="newsletters">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Newsletters"
              title="SGSF Newsletter"
              lead="Our newsletters share our SHINE stories, IMPACT, and ways to connect. Sign up to receive your monthly “Dose of SHINE.”"
            />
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

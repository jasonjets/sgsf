import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Mail, ShieldCheck } from "lucide-react";
import { PageHero, Section, SectionHeading } from "@/components/site/bits";
import { Photo } from "@/components/site/blocks";
import { photos } from "@/content/images";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "GIVE",
  description: "Support SUPERGirls SHINE Foundation. Your gift funds STEM activities, certifications, mentorships, scholarships and internships for underserved girls.",
};

const funds = [
  "STEM activities and hands-on industry experiences",
  "Certifications for SUPERGirls",
  "Mentorships with industry leaders",
  "Scholarships and continual education",
  "Professional development and training",
  "Internships for rising leadHERs in STEM",
];

export default function DonatePage() {
  const zeffy = site.zeffyDonateUrl;
  // Zeffy serves an iframe-friendly version of each form under /embed/.
  const zeffyEmbed = zeffy?.replace("/donation-form/", "/embed/donation-form/");

  return (
    <>
      <PageHero
        eyebrow="GIVE"
        title="Invest in a girl’s future in STEM."
        lead="With your donations and partnerships, girls like Kelly become leadHERs today, building a stronger family, business, economy, and community for us all."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            {zeffy ? (
              <div className="overflow-hidden rounded-3xl border bg-card shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b px-6 py-5">
                  <div>
                    <p className="text-lg font-semibold">SGSF’s Founders Legacy Fund</p>
                    <p className="text-sm text-muted-foreground">Give below, or open the secure Zeffy form on its own page.</p>
                  </div>
                  <a
                    href={zeffy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-teal px-5 text-sm font-semibold text-white hover:bg-[#0b6363]"
                  >
                    Give now <ArrowUpRight className="size-4" aria-hidden />
                    <span className="sr-only"> (opens Zeffy in a new tab)</span>
                  </a>
                </div>
                <iframe
                  title="Donation form powered by Zeffy"
                  src={zeffyEmbed}
                  className="h-[1100px] w-full border-0"
                  allow="payment"
                  allowTransparency
                />
              </div>
            ) : (
              <div className="rounded-3xl border bg-card p-8 shadow-sm">
                <h2 className="text-2xl font-semibold">Give by mail</h2>
                <p className="mt-3 text-muted-foreground">
                  Online giving is coming to this page soon. In the meantime, you can mail a check payable to{" "}
                  <strong className="text-foreground">{site.name}</strong> to:
                </p>
                <address className="mt-4 rounded-2xl bg-secondary/70 px-5 py-4 text-lg not-italic">
                  {site.name}
                  {site.mailingAddress.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <p className="mt-6 flex items-start gap-2 text-sm text-muted-foreground">
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand-teal" aria-hidden />
                  <span>
                    Questions about giving, gifts of $5,000 or more, or in-kind donations? Email{" "}
                    <a href={`mailto:${site.email}`} className="font-medium text-primary hover:underline">
                      {site.email}
                    </a>
                    .
                  </span>
                </p>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            <div className="overflow-hidden rounded-3xl">
              <Photo img={photos.scholarshipCheck} sizes="(min-width: 1024px) 35vw, 100vw" className="aspect-[4/3]" />
            </div>
            <div className="rounded-3xl bg-secondary/70 p-7">
              <SectionHeading title="Where your gift goes" className="[&_h2]:text-2xl" />
              <ul className="mt-5 space-y-3">
                {funds.map((f) => (
                  <li key={f} className="flex gap-3 text-[15px]">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-teal" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex gap-3 rounded-3xl border p-6 text-sm leading-relaxed text-muted-foreground">
              <ShieldCheck className="size-5 shrink-0 text-brand-teal" aria-hidden />
              <p>
                {site.name} is a 501(c)(3) tax-exempt nonprofit organization{site.ein ? ` (EIN ${site.ein})` : ""}. Donations are
                tax-deductible as allowed by law.
                {zeffy && " Online donations are processed securely by Zeffy, so 100% of your gift goes to SGSF."}
              </p>
            </div>
            <Link href="/get-involved#sponsor" className="inline-flex items-center gap-1 font-semibold text-primary hover:gap-2">
              Corporate sponsorship <ArrowRight className="size-4" aria-hidden />
            </Link>
          </aside>
        </div>
      </Section>
    </>
  );
}

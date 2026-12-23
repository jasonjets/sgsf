import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Check, Mail, MapPin } from "lucide-react";
import { ContactForm, JoinForm, MentorForm, SponsorForm, VolunteerForm } from "@/components/forms/forms";
import { PageHero, Section, SectionHeading } from "@/components/site/bits";
import { Photo } from "@/components/site/blocks";
import { sponsorImpact } from "@/content/about";
import { photos } from "@/content/images";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Join an SGSF program, become a mentor, volunteer, sponsor SUPERGirls SHINE Foundation, or get in touch.",
};

const jump = [
  { href: "#join", label: "Join a Program" },
  { href: "#mentor", label: "Mentor" },
  { href: "#volunteer", label: "Volunteer" },
  { href: "#sponsor", label: "Sponsor" },
  { href: "#contact", label: "Contact" },
];

function FormCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-3xl border bg-card p-6 shadow-sm sm:p-8", className)}>{children}</div>;
}

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="There’s a place for you in the SGSF community."
        lead="Join a program, mentor a SUPERGirl, volunteer at an event or partner with us. Every role opens a door for a girl to see herself in STEM."
      >
        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
          {jump.map((j) => (
            <a key={j.href} href={j.href} className="rounded-full border border-white/25 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/15">
              {j.label}
            </a>
          ))}
        </nav>
      </PageHero>

      <Section id="join">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Join a Program"
              title="Apply to SGSF Programming."
              lead="“Membership has its perks!” Parents and guardians join the waiting list for the #SUPERGirlsInSTEM Mentorship Program or the SGSF Global STEM Pen Pal Program. College and graduate students apply for the Project-Based Internship Program."
            />
            <ul className="mt-6 space-y-2 text-sm">
              <li>
                <Link href="/programs/mentor-membership" className="inline-flex items-center gap-1 font-semibold text-primary hover:gap-2">
                  About the #SUPERGirlsInSTEM Mentorship Program <ArrowRight className="size-4" aria-hidden />
                </Link>
              </li>
              <li>
                <Link href="/programs/internships" className="inline-flex items-center gap-1 font-semibold text-primary hover:gap-2">
                  About the Project-Based Internship Program <ArrowRight className="size-4" aria-hidden />
                </Link>
              </li>
              <li>
                <Link href="/programs/global-pen-pal" className="inline-flex items-center gap-1 font-semibold text-primary hover:gap-2">
                  About the SGSF Global STEM Pen Pal Program <ArrowRight className="size-4" aria-hidden />
                </Link>
              </li>
            </ul>
            <div className="mt-8 hidden overflow-hidden rounded-3xl lg:block">
              <Photo img={photos.eventHandsRaised} sizes="40vw" className="aspect-[4/3]" />
            </div>
          </div>
          <FormCard>
            <JoinForm />
          </FormCard>
        </div>
      </Section>

      <Section id="mentor" className="bg-secondary/60">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Become a Mentor"
              title="Share your career with future talent, SHINING in STEM, leadership and community IMPACT."
              lead="SGSF Mentors are leader champions who guide our #SUPERGirlsInSTEM with monthly engagement, career exploration, and skill-building networks to reach their goals."
            />
            <ol className="mt-8 space-y-4">
              {[
                ["Apply", "Tell us about your work and why SGSF."],
                [
                  "Screening & training",
                  "Mentors working with minors complete a national background check at one’s own expense and will complete a youth-safety risk management training.",
                ],
                ["Get matched", "We match you with a SUPERGirl by interests and field."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">{i + 1}</span>
                  <div>
                    <p className="font-semibold">{t}</p>
                    <p className="text-sm text-muted-foreground">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <FormCard>
            <MentorForm />
          </FormCard>
        </div>
      </Section>

      <Section id="volunteer">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Volunteer"
              title="Inspire future workforce with STEM, workshops, and skill-building."
              lead="Partner with SGSF through volunteering and monetary gifts. Tell us how you’d like to get involved!"
            />
            <div className="mt-8 hidden overflow-hidden rounded-3xl lg:block">
              <Photo img={photos.volunteerPhotographing} sizes="40vw" className="aspect-[4/3]" />
            </div>
          </div>
          <FormCard>
            <VolunteerForm />
          </FormCard>
        </div>
      </Section>

      <Section id="sponsor" className="bg-secondary/60">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Sponsor & Partner"
              title="Invest in the future STEM workforce."
              lead="Whether you sponsor a Program, Program Management, a Scholarship or Community IMPACT Activation, the IMPACT is transformational. More future STEM workforce SHINE while building skills to advance their economics through STEM."
            />
            <ul className="mt-6 space-y-3">
              {sponsorImpact.map((s) => (
                <li key={s} className="flex gap-3 text-[15px] leading-snug">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-teal" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-8 hidden overflow-hidden rounded-3xl lg:block">
              <Photo img={photos.ichhaTeaching} sizes="40vw" className="aspect-[4/3]" />
            </div>
          </div>
          <FormCard>
            <SponsorForm />
          </FormCard>
        </div>
      </Section>

      <Section id="contact">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="We’d love to hear from you."
              lead="Whether you have questions, ideas or want to collaborate, we’d love to hear from you."
            />
            <ul className="mt-8 space-y-4 text-[15px]">
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-brand-teal" aria-hidden />
                <a href={`mailto:${site.email}`} className="font-medium hover:underline">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand-teal" aria-hidden />
                <address className="not-italic">
                  Mailing address:
                  <br />
                  <span className="block font-medium">{site.name}</span>
                  {site.mailingAddress.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </li>
              <li className="flex gap-3">
                <Building2 className="mt-0.5 size-5 shrink-0 text-brand-teal" aria-hidden />
                <address className="not-italic">
                  Office location:
                  <br />
                  <span className="block font-medium">{site.name}</span>
                  {site.officeAddress.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </li>
            </ul>
          </div>
          <FormCard>
            <ContactForm />
          </FormCard>
        </div>
      </Section>
    </>
  );
}

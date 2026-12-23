import Link from "next/link";
import { ArrowRight, Heart, Mail, Quote } from "lucide-react";
import { Eyebrow, Section, SectionHeading } from "@/components/site/bits";
import { CountUp } from "@/components/site/count-up";
import { EventCard, NewsletterCard, Photo, ProgramCard, SplitFeature, SponsorCollage, StatBand } from "@/components/site/blocks";
import { ButtonLink } from "@/components/site/button-link";
import { founder, impactStatement, impactStats, sponsors, systemicGaps } from "@/content/about";
import { pastEvents, upcomingEvents } from "@/content/events";
import { photos } from "@/content/images";
import { newsletters } from "@/content/newsletters";
import { featuredPrograms } from "@/content/programs";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const upcoming = upcomingEvents();
  const recent = pastEvents().slice(0, 2);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[var(--brand-petrol)] text-white">
        <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[560px] rounded-full bg-brand-teal-bright/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:py-20">
          <div>
            <Eyebrow light>{site.tagline}</Eyebrow>
            <h1 className="mt-4 text-[2.6rem] leading-[1.04] font-semibold tracking-tight text-balance sm:text-6xl">
              Equipping future workforce talent to <span className="text-brand-sun">SHINE</span> in STEM.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Since 2016, SUPERGirls SHINE Foundation (SGSF) has closed gaps and broken barriers for equitable opportunities in STEM through
              mentorships, internships, scholarships, and business entrepreneurships to leadHERship.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/get-involved#join" className="h-12 rounded-full bg-white px-6 text-base text-[var(--brand-petrol)] hover:bg-white/90">
                Join a program <ArrowRight />
              </ButtonLink>
              <ButtonLink
                href="/get-involved#mentor"
                variant="outline"
                className="h-12 rounded-full border-white/40 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white"
              >
                Become a mentor
              </ButtonLink>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-2xl shadow-black/30 ring-1 ring-white/10">
              <Photo img={photos.groupBannerSteps} priority sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3]" />
            </div>
            <div className="absolute -bottom-5 left-4 hidden rounded-2xl bg-white px-4 py-3 text-[var(--brand-petrol)] shadow-xl sm:block">
              <p className="text-2xl leading-none font-semibold">
                <CountUp value={impactStats[0].value} />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600">students served since 2016</p>
            </div>
          </div>
        </div>
      </section>

      <Section className="pb-0 sm:pb-0">
        <SectionHeading center eyebrow="Our IMPACT" title={systemicGaps.title} lead={systemicGaps.body} className="mx-auto max-w-none" />
        <p className="mt-4 text-center text-muted-foreground">{impactStatement}</p>
      </Section>
      <StatBand stats={impactStats} className="mt-10" />

      {/* Programs */}
      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Programs"
            title="A path from first spark to first career."
            lead="From #SUPERGirlsInSTEM mentorship to project-based internships and the SGSF Global STEM Pal Program, SGSF stays with girls and young women at every step."
          />
          <ButtonLink href="/programs" variant="outline" size="lg" className="h-11 rounded-full px-5">
            All programs <ArrowRight />
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPrograms.map((p) => (
            <ProgramCard key={p.slug} program={p} />
          ))}
        </div>
      </Section>

      {/* Founder */}
      <SplitFeature img={founder.photo} eyebrow="Our story" title="It started in a middle school science classroom." tone="muted">
        <figure>
          <Quote className="size-7 text-brand-teal" aria-hidden />
          <blockquote className="mt-2 text-foreground">{founder.quote}</blockquote>
          <figcaption className="mt-3 text-sm font-medium">
            {founder.person.name}, {founder.person.role}
          </figcaption>
        </figure>
        <p>
          <Link href="/about#herstory" className="inline-flex items-center gap-1 font-semibold text-primary hover:gap-2">
            Read our HERstory <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </SplitFeature>

      {/* Events */}
      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Events" title={upcoming.length ? "Come see SGSF in action." : "New dates are on the way."} />
          <ButtonLink href="/events" variant="outline" size="lg" className="h-11 rounded-full px-5">
            All events <ArrowRight />
          </ButtonLink>
        </div>
        {upcoming.length > 0 ? (
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {upcoming.slice(0, 3).map((e) => (
              <EventCard key={e.slug} event={e} />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-4 md:grid-cols-[1fr_1fr_1fr]">
            <div className="rounded-2xl border border-dashed border-brand-teal/50 bg-accent/40 p-6">
              <p className="font-semibold">Be the first to know</p>
              <p className="mt-2 text-sm text-muted-foreground">
                <Link href="/impact#newsletters" className="font-medium text-primary underline underline-offset-2">Sign up for our newsletter</Link> and we’ll share upcoming events as soon as they’re scheduled.
              </p>
            </div>
            {recent.map((e) => (
              <EventCard key={e.slug} event={e} past />
            ))}
          </div>
        )}
      </Section>

      {/* Partners */}
      <section aria-labelledby="partners-heading" className="border-y bg-card px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Eyebrow>Sponsors who make it possible</Eyebrow>
              <h2 id="partners-heading" className="mt-2 text-2xl font-semibold tracking-tight">
                Thank you to our sponsors
              </h2>
            </div>
            <Link href="/get-involved#sponsor" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2">
              Become a sponsor <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <SponsorCollage partners={sponsors} className="mt-10 sm:mt-12" />
        </div>
      </section>

      {/* Newsletters */}
      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Newsletter" title="Dose of SHINE" lead="Our monthly newsletter shares SHINE stories, IMPACT, and ways to connect." />
          <ButtonLink href="/impact#newsletters" variant="outline" size="lg" className="h-11 rounded-full px-5">
            All newsletters <ArrowRight />
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {newsletters.slice(0, 2).map((n) => (
            <NewsletterCard key={n.slug} issue={n} />
          ))}
          <Link
            href="/impact#newsletters"
            className="group flex flex-col justify-center rounded-2xl border border-transparent bg-brand-teal p-7 text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            <Mail className="size-8" aria-hidden />
            <h3 className="mt-4 text-2xl font-semibold">Get your monthly Dose of SHINE</h3>
            <p className="mt-2 text-sm text-white/90">Sign up and each new issue comes straight to your inbox.</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold group-hover:gap-2.5">
              Subscribe <ArrowRight className="size-4 transition-all" aria-hidden />
            </span>
          </Link>
        </div>
      </Section>

      {/* Ready to SHINE: Join / Mentor / GIVE */}
      <Section className="bg-secondary/60">
        <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">Ready to SHINE with us?</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            {
              href: "/get-involved#join",
              img: photos.eventHandsRaised,
              eyebrow: "For girls & parents",
              title: "Join a Program",
              body: "Apply to SGSF programming, where “Membership has its perks!”",
              cta: "Apply now",
            },
            {
              href: "/get-involved#mentor",
              img: photos.internPanel,
              eyebrow: "For professionals",
              title: "Mentor or Volunteer",
              body: "Share your career with future talent, SHINING in STEM, leadership and community IMPACT.",
              cta: "Get involved",
            },
            {
              href: "/donate",
              img: photos.scholarshipCheck,
              eyebrow: "For supporters",
              title: "GIVE",
              body: "Fund certifications, mentorships, scholarships, internships, and management to advance economics for girls in STEM.",
              cta: "Give now",
              primary: true,
            },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className={cn(
                "group flex flex-col overflow-hidden rounded-2xl border transition-all hover:-translate-y-0.5 hover:shadow-lg",
                c.primary ? "border-transparent bg-brand-teal text-white" : "bg-card",
              )}
            >
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                <Photo img={c.img} sizes="(min-width: 768px) 33vw, 100vw" className="transition-transform duration-500 group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className={cn("text-xs font-semibold tracking-wider uppercase", c.primary ? "text-white" : "text-brand-teal")}>{c.eyebrow}</p>
                <h3 className="mt-2 text-2xl font-semibold">{c.title}</h3>
                <p className={cn("mt-2 text-sm", c.primary ? "text-white/90" : "text-muted-foreground")}>{c.body}</p>
                <span className={cn("mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold group-hover:gap-2.5", !c.primary && "text-primary")}>
                  {c.primary && <Heart className="size-4 fill-current" aria-hidden />}
                  {c.cta} <ArrowRight className="size-4 transition-all" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}

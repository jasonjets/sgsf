import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { Eyebrow, Section, SectionHeading } from "@/components/site/bits";
import { CtaTrio, EventCard, NewsCard, Photo, ProgramCard, SplitFeature, SponsorRow, StatBand } from "@/components/site/blocks";
import { ButtonLink } from "@/components/site/button-link";
import { founder, impactStatement, impactStats, sponsors, systemicGaps } from "@/content/about";
import { news, pastEvents, upcomingEvents } from "@/content/events";
import { photos } from "@/content/images";
import { featuredPrograms } from "@/content/programs";
import { site } from "@/content/site";

// The home page shows one row of sponsors; /about#partners lists them all.
const HOME_SPONSORS = ["Microsoft", "Halliburton Charitable Foundation", "ExxonMobil Foundation", "TC Energy", "New York Life Foundation", "Civitas", "CI&T"];
const homeSponsors = HOME_SPONSORS.flatMap((n) => sponsors.filter((s) => s.name === n));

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
              Equipping Houston girls to <span className="text-brand-sun">SHINE</span> in STEM.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Since 2016, SUPERGirls SHINE Foundation has connected girls ages 10–17 from underserved communities with industry
              mentors, hands-on STEM experiences, certifications and internships.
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
              <p className="text-2xl leading-none font-semibold">{impactStats[0].value}</p>
              <p className="mt-1 text-xs font-medium text-slate-600">students served since 2016</p>
            </div>
          </div>
        </div>
      </section>

      {/* Three paths */}
      <Section className="pb-0 sm:pb-0">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { href: "/get-involved#join", img: photos.eventHandsRaised, title: "Be a SUPERGirl", body: "A 10-month mentorship journey for girls 10–17.", cta: "Join a program" },
            { href: "/get-involved#mentor", img: photos.internPanel, title: "Mentor & volunteer", body: "Open doors for the next generation of leadHERs.", cta: "Get involved" },
            { href: "/donate", img: photos.demoDay2021, title: "Support SGSF", body: "Every gift funds STEM experiences and opportunity.", cta: "Donate" },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="group overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-lg">
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                <Photo img={c.img} sizes="(min-width: 768px) 33vw, 100vw" className="transition-transform duration-500 group-hover:scale-[1.03]" />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-semibold">{c.title}</h2>
                <p className="mt-1.5 text-sm text-muted-foreground">{c.body}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2">
                  {c.cta} <ArrowRight className="size-4 transition-all" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="pb-0 sm:pb-0">
        <SectionHeading center eyebrow="Our IMPACT" title={systemicGaps.title} lead={systemicGaps.body} className="mx-auto max-w-3xl" />
        <p className="mx-auto mt-4 max-w-3xl text-center text-muted-foreground">{impactStatement}</p>
      </Section>
      <StatBand stats={impactStats} className="mt-10" />

      {/* Programs */}
      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Programs"
            title="A path from first spark to first career."
            lead="From middle school mentorship to project-based internships and global pen pals, SGSF stays with girls and young women at every step."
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
                Sign up for SGSF news at the bottom of this page and we’ll share upcoming events as soon as they’re scheduled.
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
              <Eyebrow>Partners who make it possible</Eyebrow>
              <h2 id="partners-heading" className="mt-2 text-2xl font-semibold tracking-tight">
                Thank you to our sponsors
              </h2>
            </div>
            <Link href="/get-involved#sponsor" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2">
              Become a sponsor <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <SponsorRow partners={homeSponsors} className="mt-8" />
          <Link href="/about#partners" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2">
            See all sponsors <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* News */}
      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="News" title="SUPERGirl news" />
          <ButtonLink href="/news" variant="outline" size="lg" className="h-11 rounded-full px-5">
            All news <ArrowRight />
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {news.slice(0, 3).map((p) => (
            <NewsCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>

      <CtaTrio />
    </>
  );
}

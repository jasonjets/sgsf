import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Handshake, Lightbulb, Quote, RefreshCw, Users } from "lucide-react";
import { PageHero, Section, SectionHeading } from "@/components/site/bits";
import { CtaTrio, Photo, Prose, SponsorCollage, StatBand } from "@/components/site/blocks";
import {
  advisors,
  beliefs,
  board,
  boardRecruiting,
  leadershipTeam,
  coreValues,
  creed,
  founder,
  history,
  impactStats,
  mission,
  partnerReasons,
  partnersIntro,
  affiliatesQuote,
  schoolAffiliates,
  sponsors,
  vision,
} from "@/content/about";
import { photos } from "@/content/images";
import type { Person } from "@/content/types";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "SUPERGirls SHINE Foundation’s mission, vision, core values, HERstory, team and partners.",
};

const jump = [
  { href: "#mission", label: "Mission" },
  { href: "#vision", label: "Vision" },
  { href: "#values", label: "Core Values" },
  { href: "#herstory", label: "Our HERstory" },
  { href: "#leadership", label: "Leadership Team" },
  { href: "#board", label: "Board" },
  { href: "#partners", label: "Partners" },
  { href: "#sponsors", label: "Sponsors" },
  { href: "#affiliates", label: "School Affiliates" },
];

const valueIcons = [Lightbulb, RefreshCw, Handshake, Users];

/** Stands in for a board member whose headshot SGSF has not sent yet. */
const initials = (name: string) =>
  name
    .replace(/[“”"]/g, "")
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

/** Headshot, name, role and optional employer and LinkedIn link. */
function PersonCard({ person: p }: { person: Person }) {
  return (
    <li className="text-center">
      <div className="mx-auto grid size-36 place-items-center overflow-hidden rounded-full bg-muted ring-4 ring-accent">
        {p.photo ? (
          <Image src={p.photo.src} alt={p.photo.alt} width={p.photo.width} height={p.photo.height} sizes="144px" className="h-full w-full object-cover" />
        ) : (
          <span aria-hidden className="text-3xl font-semibold text-muted-foreground">
            {initials(p.name)}
          </span>
        )}
      </div>
      <p className="mt-4 font-semibold">{p.name}</p>
      <p className="text-sm font-medium text-brand-teal">{p.role}</p>
      {p.org && <p className="mt-1 text-sm text-muted-foreground">{p.org}</p>}
      {p.linkedin && (
        <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-medium text-primary hover:underline">
          LinkedIn<span className="sr-only"> profile of {p.name}</span>
        </a>
      )}
    </li>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title="A STEM workforce development partner for untapped talent."
        lead="SUPERGirls SHINE Foundation equips girls and young women from underserved communities with STEM, innovation and leadHERship opportunities, building a stronger Houston through diversity of thought, creativity and innovation."
      >
        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
          {jump.map((j) => (
            <a key={j.href} href={j.href} className="rounded-full border border-white/25 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/15">
              {j.label}
            </a>
          ))}
        </nav>
      </PageHero>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <div id="mission" className="rounded-3xl bg-[var(--brand-petrol)] p-8 text-white">
            <h2 className="text-sm font-semibold tracking-[0.2em] text-brand-teal-light uppercase">Our mission</h2>
            <p className="mt-3 text-2xl leading-snug font-medium">{mission}</p>
          </div>
          <div id="vision" className="rounded-3xl bg-secondary p-8">
            <h2 className="text-sm font-semibold tracking-[0.2em] text-brand-teal uppercase">Our vision</h2>
            <p className="mt-3 text-2xl leading-snug font-medium">{vision}</p>
          </div>
        </div>

        <div id="values" className="mt-16">
          <SectionHeading center eyebrow="Core values" title={coreValues.note} className="max-w-none" />
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {coreValues.values.map((v, i) => {
              const Icon = valueIcons[i % valueIcons.length];
              return (
                <li key={v} className="rounded-3xl border bg-card p-6 text-center">
                  <span className="mx-auto grid size-14 place-items-center rounded-full bg-accent text-accent-foreground">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <p className="mt-4 text-lg font-semibold">{v}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <StatBand stats={impactStats} />

      <Section id="herstory">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading eyebrow="Our HERstory" title="The HERstory of SUPERGirls SHINE" />
            <Prose className="mt-6">
              {history.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p>{beliefs}</p>
            </Prose>
          </div>
          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl">
              <Photo img={photos.groupPinkShirts} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[16/10]" />
            </div>
            <div className="rounded-3xl border bg-card p-7">
              <h3 className="text-center text-xl font-semibold">{creed.title}</h3>
              <ul className="mt-4 space-y-2 text-center text-[15px] leading-relaxed text-balance">
                {creed.lines.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="mt-5 border-t pt-4 text-right text-[13px] text-muted-foreground">
                © {creed.year} Written By: {creed.author}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="team" className="bg-secondary/60">
        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-3xl">
              <Photo img={founder.photo} sizes="(min-width: 1024px) 35vw, 100vw" className="aspect-[4/3]" />
            </div>
            <p className="mt-5 text-xl font-semibold">{founder.person.name}</p>
            <p className="text-muted-foreground">{founder.person.role}</p>
          </div>
          <div>
            <SectionHeading eyebrow="Our team · Meet our founder" title="“I love science and math!”" />
            <figure className="mt-6 rounded-2xl bg-card p-6 shadow-sm">
              <Quote className="size-6 text-brand-teal" aria-hidden />
              <blockquote className="mt-2 text-lg leading-relaxed font-medium">{founder.quote}</blockquote>
            </figure>
            <Prose className="mt-6">
              {founder.story.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Prose>
            <Link href="/donate" className="mt-6 inline-flex items-center gap-1 font-semibold text-primary hover:gap-2">
              Support girls like Kelly <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </Section>

      <Section id="leadership">
        <SectionHeading eyebrow="Our team" title="Our Leadership Team" />
        <ul className="mt-10 grid gap-6 sm:grid-cols-3">
          {leadershipTeam.map((p) => (
            <PersonCard key={p.name} person={p} />
          ))}
        </ul>
      </Section>

      <Section id="board" className="pt-0 sm:pt-0">
        <SectionHeading eyebrow="Our team" title="Our board" lead={boardRecruiting} className="max-w-none" />
        <p className="mt-4">
          <a href={`mailto:${site.boardEmail}`} className="font-semibold text-primary hover:underline">
            {site.boardEmail}
          </a>
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {board.map((p) => (
            <PersonCard key={p.name} person={p} />
          ))}
        </ul>
        <div className="mt-12 rounded-3xl bg-secondary/60 p-7">
          <h3 className="text-lg font-semibold">Advisory board</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {advisors.map((a) => (
              <li key={a.name} className="text-[15px]">
                <span className="font-medium">{a.name}</span>
                <span className="text-muted-foreground"> · {a.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="partners" className="bg-secondary/60">
        <SectionHeading
          eyebrow="Our partners"
          title="Our partners power the future of STEM talent, and the future of Houston’s economy."
          className="max-w-none"
        />
        <Prose className="mt-6 max-w-none">
          {partnersIntro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Prose>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partnerReasons.map((r) => (
            <div key={r.title} className="rounded-2xl bg-card p-5">
              <h3 className="font-semibold">{r.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
            </div>
          ))}
        </div>
        <Link href="/get-involved#sponsor" className="mt-8 inline-flex items-center gap-1 font-semibold text-primary hover:gap-2">
          Become a partner <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Section>

      <Section id="sponsors">
        <SectionHeading title="Our Sponsors" className="mx-auto text-center" />
        <SponsorCollage partners={sponsors} className="mt-10" />
        <p className="mt-12 text-center">
          <Link href="/get-involved#sponsor" className="inline-flex items-center gap-1 font-semibold text-primary hover:gap-2">
            Become a sponsor <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </Section>

      <Section id="affiliates" className="pt-0 sm:pt-0">
        <div className="rounded-3xl bg-secondary/60 px-6 py-10 sm:px-10">
          <h2 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">School & University Affiliates</h2>
          <SponsorCollage partners={schoolAffiliates} className="mt-10" />
          <figure className="mt-12 text-center">
            <blockquote className="text-lg text-foreground/80 italic">“{affiliatesQuote.text}”</blockquote>
            <figcaption className="mt-1 text-sm text-muted-foreground">— {affiliatesQuote.author}</figcaption>
          </figure>
        </div>
      </Section>

      <CtaTrio />
    </>
  );
}

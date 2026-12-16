import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Eyebrow, Section } from "@/components/site/bits";
import { CtaTrio, Photo, ProgramCard } from "@/components/site/blocks";
import { ButtonLink } from "@/components/site/button-link";
import { featuredPrograms, getProgram, programs } from "@/content/programs";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProgram((await params).slug);
  if (!p) return {};
  return { title: p.name, description: p.summary, openGraph: { images: [{ url: p.image.src, alt: p.image.alt }] } };
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const program = getProgram((await params).slug);
  if (!program) notFound();
  const others = featuredPrograms.filter((p) => p.slug !== program.slug);

  return (
    <>
      <section className="bg-[var(--brand-petrol)] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <Eyebrow light>{program.audience}</Eyebrow>
            <h1 className="mt-3 text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">{program.name}</h1>
            <p className="mt-5 text-lg leading-relaxed text-white/85">{program.summary}</p>
            <ButtonLink href={program.cta.href} className="mt-8 h-12 rounded-full bg-white px-6 text-base text-[var(--brand-petrol)] hover:bg-white/90">
              {program.cta.label} <ArrowRight />
            </ButtonLink>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-2xl shadow-black/30">
            <Photo img={program.image} priority sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3]" />
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5 text-lg leading-relaxed text-foreground/85">
            {program.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {program.benefits && (
              <div className="pt-4">
                <h2 className="text-2xl font-semibold text-foreground">{program.benefits.title}</h2>
                <ul className="mt-5 space-y-3 text-base">
                  {program.benefits.items.map((b) => (
                    <li key={b} className="flex gap-3">
                      <Check className="mt-1 size-4 shrink-0 text-brand-teal" aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {program.highlights && program.highlights.length > 0 && (
          <aside className="h-fit rounded-3xl bg-secondary/70 p-7">
            <h2 className="text-xl font-semibold">{program.highlightsTitle}</h2>
            <ul className="mt-5 space-y-3">
              {program.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-[15px] leading-snug">
                  <span className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-teal" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
            <ButtonLink href={program.cta.href} className="mt-7 h-11 w-full rounded-full text-base">
              {program.cta.label}
            </ButtonLink>
          </aside>
          )}
        </div>
      </Section>

      <Section className="bg-secondary/60">
        <h2 className="text-2xl font-semibold">More programs</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p) => (
            <ProgramCard key={p.slug} program={p} />
          ))}
        </div>
      </Section>
      <CtaTrio />
    </>
  );
}

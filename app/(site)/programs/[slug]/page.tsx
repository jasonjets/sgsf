import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Heart, Play } from "lucide-react";
import { Eyebrow, Section, SectionHeading } from "@/components/site/bits";
import { CtaTrio, Photo, ProgramCard } from "@/components/site/blocks";
import { ButtonLink } from "@/components/site/button-link";
import { DropDown } from "@/components/site/drop-down";
import { ZeffyForm } from "@/components/site/zeffy-form";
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
  // Programs without a benefits list have a short intro, so their section is laid out tighter.
  const compact = !program.benefits;
  const shortHighlights = program.highlights?.every((h) => h.length <= 35);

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

      {program.videos && (
        <Section className="pb-0 sm:pb-0">
          <SectionHeading eyebrow={program.videos.eyebrow} title={program.videos.title} lead={program.videos.lead} center className="mx-auto" />
          <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
            {program.videos.items.map((v) => (
              <figure key={v.title}>
              <div className="aspect-video overflow-hidden rounded-2xl bg-[var(--brand-petrol)] shadow-lg">
                {v.youtubeId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?rel=0`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <div className="relative h-full w-full">
                    <Photo img={v.poster} sizes="(min-width: 768px) 448px, 100vw" className="opacity-40" />
                    <div className="absolute inset-0 grid place-items-center text-center text-white">
                      <div>
                        <span className="mx-auto grid size-14 place-items-center rounded-full bg-white/90 text-[var(--brand-petrol)] shadow-lg">
                          <Play className="ml-0.5 size-6 fill-current" aria-hidden />
                        </span>
                        <p className="mt-3 font-semibold">Video coming soon</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {v.caption && <figcaption className="mt-3 text-center text-sm font-medium text-muted-foreground">{v.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </Section>
      )}

      <Section>
        <div className={compact ? "grid items-center gap-10 lg:grid-cols-2" : "grid gap-12 lg:grid-cols-[1.1fr_0.9fr]"}>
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
          // A longer list leads, because the text beside it follows on from it.
          <aside className={`h-fit rounded-3xl bg-secondary/70 p-7 ${compact && !shortHighlights ? "order-first" : ""}`}>
            <h2 className="text-xl font-semibold">{program.highlightsTitle}</h2>
            {compact && shortHighlights ? (
              // Short items (e.g. degrees) as tags, so the box stays about as tall as the intro beside it.
              <ul className="mt-5 flex flex-wrap gap-2">
                {program.highlights.map((h) => (
                  <li key={h} className="rounded-full border border-brand-teal/30 bg-card px-3.5 py-1.5 text-sm font-medium">
                    {h}
                  </li>
                ))}
              </ul>
            ) : (
            <ul className="mt-5 space-y-3">
              {program.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-[15px] leading-snug">
                  <span className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-teal" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
            )}
            <ButtonLink href={program.cta.href} className="mt-7 h-11 w-full rounded-full text-base">
              {program.cta.label}
            </ButtonLink>
          </aside>
          )}
        </div>
      </Section>

      {program.donateUrl && (
        <Section id="give" className="pt-0 sm:pt-0">
          <SectionHeading eyebrow="GIVE" title="Support this program" center className="mx-auto" />
          <DropDown
            id="give-form"
            className="mx-auto mt-8 max-w-3xl"
            buttonClassName="mx-auto"
            label={
              <>
                <Heart className="size-4 fill-current" aria-hidden /> Give to this program
              </>
            }
          >
            <ZeffyForm url={program.donateUrl} title={program.name} />
          </DropDown>
        </Section>
      )}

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

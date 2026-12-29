import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, Check, MapPin } from "lucide-react";
import { Eyebrow, Section } from "@/components/site/bits";
import { CtaTrio, Panelists, Photo } from "@/components/site/blocks";
import { ButtonLink } from "@/components/site/button-link";
import { DropDown } from "@/components/site/drop-down";
import { eventPages, getEventPage, isPast, registerEmbedUrl } from "@/content/events";
import { fmtDate } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return eventPages.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const event = getEventPage((await params).slug);
  if (!event) return {};
  return {
    title: `${event.name}, ${fmtDate(event.date, "long")}`,
    description: event.summary,
    openGraph: { images: [{ url: event.flyer.src, width: event.flyer.width, height: event.flyer.height, alt: event.flyer.alt }] },
  };
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const event = getEventPage((await params).slug);
  if (!event) notFound();
  const canRegister = !!event.registerUrl && !isPast(event);
  const embed = canRegister ? registerEmbedUrl(event) : undefined;

  return (
    <>
      <Section>
        <Link href="/events" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden /> All events
        </Link>
        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-x-14">
          <div>
            <Eyebrow>Event</Eyebrow>
            <h1 className="mt-3 text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">{event.name}</h1>
            <div className="mt-6 space-y-2 text-muted-foreground">
              <p className="flex items-start gap-2">
                <CalendarDays className="mt-1 size-4 shrink-0" aria-hidden />
                <span>
                  <time dateTime={event.date}>{fmtDate(event.date, "weekday")}</time>
                  {event.time && ` · ${event.time}`}
                </span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-1 size-4 shrink-0" aria-hidden /> {event.location}
              </p>
            </div>
            <p className="mt-6 text-lg leading-relaxed">
              {event.summary}
              {event.note && <strong className="font-semibold"> {event.note}</strong>}
            </p>
            {event.details?.paragraphs?.map((p) => (
              <p key={p} className="mt-4 leading-relaxed">
                {p}
              </p>
            ))}
            {event.details?.list && (
              <>
                <h2 className="mt-8 text-xl font-semibold">{event.details.list.title}</h2>
                <ul className="mt-4 space-y-3">
                  {event.details.list.items.map((i) => (
                    <li key={i} className="flex gap-3">
                      <Check className="mt-1 size-4 shrink-0 text-brand-teal" aria-hidden />
                      {i}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <Panelists event={event} className="mt-8 text-base" />
            {canRegister && !embed && (
              <ButtonLink href={event.registerUrl!} target="_blank" rel="noopener noreferrer" className="mt-8 h-12 rounded-full px-6 text-base">
                Register <ArrowUpRight />
                <span className="sr-only"> (opens in a new tab)</span>
              </ButtonLink>
            )}
            {embed && (
              <DropDown id="register" label="Register" className="mt-8">
                <div className="overflow-hidden rounded-3xl border bg-card shadow-sm">
                  <iframe src={embed} title={`${event.name} registration form`} loading="lazy" className="h-[1480px] w-full border-0 sm:h-[1340px]" />
                </div>
                <a href={event.registerUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                  Open form in a new tab <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </DropDown>
            )}
          </div>
          <div>
            {/* Stays in view beside the registration form. */}
            <a href={event.flyer.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-3xl border shadow-lg lg:sticky lg:top-24">
              <Photo img={event.flyer} priority sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto" />
              <span className="sr-only">Open the flyer image in a new tab</span>
            </a>
          </div>
        </div>
      </Section>
      <CtaTrio />
    </>
  );
}

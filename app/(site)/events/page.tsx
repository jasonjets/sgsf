import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero, Section, SectionHeading } from "@/components/site/bits";
import { AlbumCard, CtaTrio, EventCard } from "@/components/site/blocks";
import { ButtonLink } from "@/components/site/button-link";
import { galleryAlbums, pastEvents, upcomingBoardDates, upcomingEvents } from "@/content/events";
import { site } from "@/content/site";
import { fmtDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming SUPERGirls SHINE Foundation events, past highlights and photo galleries.",
};

export default function EventsPage() {
  const upcoming = upcomingEvents();
  const past = pastEvents();
  const boardDates = upcomingBoardDates();

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Gatherings that connect SUPERGirls, families, mentors, and partners."
        lead="Community IMPACT Activation Days are open-to-the-public events that teach students and young professionals skills they can immediately apply."
      />

      <Section id="calendar">
        <SectionHeading eyebrow="Calendar" title={upcoming.length ? "Upcoming events" : "New dates are on the way"} />
        {upcoming.length > 0 ? (
          <>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {upcoming.map((e) => (
                <EventCard key={e.slug} event={e} />
              ))}
            </div>
            {/* One form for every event, until SGSF has per-event ticket pages. */}
            <div className="mt-10 rounded-3xl border bg-card p-6 text-center sm:p-8">
              <p className="text-lg font-semibold">Want to attend, volunteer or bring a group?</p>
              <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
                Tell us which event you have in mind and we’ll follow up with the details.
              </p>
              <ButtonLink
                href={site.connectEventsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 h-12 rounded-full px-6 text-base"
              >
                Connect with SGSF <ArrowUpRight />
                <span className="sr-only"> (opens in a new tab)</span>
              </ButtonLink>
            </div>
          </>
        ) : (
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            We’re planning our next events now. <Link href="/impact#newsletters" className="font-medium text-primary underline underline-offset-2">Sign up for our newsletter</Link> to hear about them first.
          </p>
        )}
      </Section>

      {boardDates.length > 0 && (
        <Section id="board-dates" className="pt-0 sm:pt-0">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-xl font-semibold">Board of Directors</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              Governance dates for SGSF’s board. Interested in serving?{" "}
              <Link href="/about#board" className="font-medium text-primary hover:underline">
                Read about our board
              </Link>
              .
            </p>
            <ul className="mt-6 divide-y border-y">
              {boardDates.map((e) => (
                <li key={e.slug} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 text-sm">
                  <span className="font-medium">{e.name}</span>
                  <span className="text-muted-foreground">
                    <time dateTime={e.date}>{fmtDate(e.date, "long")}</time>
                    {e.time && ` · ${e.time}`} · {e.location}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {past.length > 0 && (
        <Section className="bg-secondary/60">
          <SectionHeading eyebrow="Past events" title="Recent highlights" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {past.map((e) => (
              <EventCard key={e.slug} event={e} past />
            ))}
          </div>
        </Section>
      )}

      <Section id="gallery">
        <SectionHeading eyebrow="Gallery" title="Photo galleries" lead="Browse full photo albums from SGSF events and visits." />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleryAlbums.map((a) => (
            <AlbumCard key={a.href} album={a} />
          ))}
        </div>
      </Section>

      <CtaTrio />
    </>
  );
}

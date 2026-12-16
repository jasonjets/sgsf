import type { Metadata } from "next";
import { PageHero, Section, SectionHeading } from "@/components/site/bits";
import { AlbumCard, CtaTrio, EventCard } from "@/components/site/blocks";
import { galleryAlbums, pastEvents, upcomingEvents } from "@/content/events";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming SUPERGirls SHINE Foundation events, past highlights and photo galleries.",
};

export default function EventsPage() {
  const upcoming = upcomingEvents();
  const past = pastEvents();

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Gatherings that connect SUPERGirls, families, mentors and partners."
        lead="Community IMPACT Activation Days are open-to-the-public events that teach students and young professionals skills they can immediately apply."
      />

      <Section id="calendar">
        <SectionHeading eyebrow="Calendar" title={upcoming.length ? "Upcoming events" : "New dates are on the way"} />
        {upcoming.length > 0 ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {upcoming.map((e) => (
              <EventCard key={e.slug} event={e} />
            ))}
          </div>
        ) : (
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            We’re planning our next events now. Sign up for SGSF news at the bottom of this page to hear about them first.
          </p>
        )}
      </Section>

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

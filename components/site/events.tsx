"use client";

import Link from "next/link";
import { CalendarDays, MapPin, Ticket, Users } from "lucide-react";
import { useT } from "@/components/providers/language";
import { fmtDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { PageHero, SampleNote, Section } from "./bits";
import { trackConversion } from "./track";
import type { SiteData, SiteEvent } from "./data";

const AUDIENCE: Record<string, { en: string; es: string }> = {
  Girls: { en: "For girls", es: "Para niñas" },
  Families: { en: "For families", es: "Para familias" },
  Donors: { en: "Fundraiser", es: "Recaudación" },
  Mentors: { en: "For mentors", es: "Para mentores" },
  Everyone: { en: "Everyone", es: "Para todos" },
};

function EventCard({ e, past }: { e: SiteEvent; past?: boolean }) {
  const t = useT();
  const [mon, day] = fmtDate(e.date, "short").split(" ");
  const spotsLeft = Math.max(0, e.capacity - e.registered);
  return (
    <article className={cn("flex flex-col gap-5 rounded-2xl border bg-card p-5 sm:flex-row sm:items-center sm:p-6", past && "opacity-75")}>
      <div className={cn("grid h-20 w-20 shrink-0 place-items-center rounded-2xl", past ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground")}>
        <div className="text-center leading-none">
          <p className="text-xs font-semibold tracking-wider uppercase">{mon}</p>
          <p className="mt-1 text-3xl font-semibold">{day}</p>
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">{t(AUDIENCE[e.audience] ?? AUDIENCE.Everyone)}</span>
        <h3 className="mt-2 text-lg font-semibold">{e.name}</h3>
        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5" /> {fmtDate(e.date, "weekday")}</span>
          <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5" /> {e.location}</span>
          {!past && (
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-3.5" /> {spotsLeft > 0 ? t({ en: `${spotsLeft} spots left`, es: `Quedan ${spotsLeft} lugares` }) : t({ en: "Waitlist", es: "Lista de espera" })}
            </span>
          )}
        </div>
      </div>
      {!past && (
        <Link
          href={e.ticketed ? "/donate#gala" : "/login"}
          onClick={() => trackConversion(e.ticketed ? "gala_ticket_click" : "event_register_click", { event: e.id })}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-teal px-5 text-sm font-medium text-white hover:bg-brand-teal/90"
        >
          <Ticket className="size-4" />
          {e.ticketed ? t({ en: "Get tickets on Zeffy", es: "Boletos en Zeffy" }) : t({ en: "Register in the portal", es: "Regístrate en el portal" })}
        </Link>
      )}
    </article>
  );
}

export function Events({ data }: { data: Pick<SiteData, "upcoming" | "past"> }) {
  const t = useT();
  return (
    <>
      <PageHero
        eyebrow={t({ en: "Events", es: "Eventos" })}
        title={t({ en: "Build it, code it, celebrate it.", es: "Constrúyelo, prográmalo, celébralo." })}
        lead={t({
          en: "STEM Saturdays, workshops, family nights and the SHINE Gala. Tickets and registrations run through Zeffy, so 100% supports the girls.",
          es: "STEM Saturdays, talleres, noches familiares y la Gala SHINE. Los boletos y registros se procesan en Zeffy, así que el 100% apoya a las niñas.",
        })}
      />
      <Section>
        <h2 className="text-2xl font-semibold">{t({ en: "Upcoming", es: "Próximos" })}</h2>
        <div className="mt-6 space-y-4">
          {data.upcoming.map((e) => (
            <EventCard key={e.id} e={e} />
          ))}
        </div>
        <h2 className="mt-16 text-2xl font-semibold">{t({ en: "Recently", es: "Recientes" })}</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {data.past.slice(0, 6).map((e) => (
            <EventCard key={e.id} e={e} past />
          ))}
        </div>
        <SampleNote className="mt-6">{t({ en: "Sample events for this prototype.", es: "Eventos de muestra para este prototipo." })}</SampleNote>
      </Section>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Heart, MapPin } from "lucide-react";
import type { GalleryAlbum, Img, NewsPost, Newsletter, Partner, Program, SgsfEvent, Stat } from "@/content/types";
import { dateParts, fmtDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Eyebrow, Section } from "./bits";
import { CountUp } from "./count-up";

export function Photo({ img, className, sizes, priority }: { img: Img; className?: string; sizes: string; priority?: boolean }) {
  return (
    <Image
      src={img.src}
      alt={img.alt}
      width={img.width}
      height={img.height}
      sizes={sizes}
      priority={priority}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

export function StatBand({ stats, className }: { stats: Stat[]; className?: string }) {
  const cols = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" }[stats.length] ?? "lg:grid-cols-4";
  return (
    <section aria-label="Our impact" className={cn("border-y bg-card", className)}>
      <dl className={cn("mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border", cols)}>
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={cn("bg-card px-4 py-8 sm:px-6", stats.length % 2 === 1 && i === stats.length - 1 && "col-span-2 lg:col-span-1")}
          >
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <p className="text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
                <CountUp value={s.value} />
              </p>
              <p className="mt-2 text-sm leading-snug text-muted-foreground">{s.label}</p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function ProgramCard({ program }: { program: Program }) {
  return (
    <Link
      href={`/programs/${program.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-0.5 hover:border-brand-teal/50 hover:shadow-lg"
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <Photo img={program.image} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold tracking-wider text-brand-teal uppercase">{program.audience}</p>
        <h3 className="mt-1.5 text-lg leading-snug font-semibold">{program.name}</h3>
        <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-muted-foreground">{program.summary}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-primary group-hover:gap-2">
          Learn more <ArrowRight className="size-4 transition-all" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function Panelists({ event, className }: { event: SgsfEvent; className?: string }) {
  if (!event.panelists?.length) return null;
  return (
    <div className={className}>
      <p className="font-semibold">Panelists</p>
      <ul className="mt-1 space-y-1">
        {event.panelists.map((p) => (
          <li key={p.name}>
            {p.linkedin ? (
              <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-2">
                {p.name}
                <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
              </a>
            ) : (
              <span className="font-medium">{p.name}</span>
            )}
            {p.role && <span className="text-muted-foreground">, {p.role}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function EventCard({ event, past }: { event: SgsfEvent; past?: boolean }) {
  const { month, day, year } = dateParts(event.date);
  return (
    <article className="@container rounded-2xl border bg-card p-5">
      <div className="flex gap-4">
      <div className={cn("grid h-20 w-16 shrink-0 place-items-center rounded-xl text-center leading-none", past ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground")}>
        <div>
          <p className="text-xs font-semibold tracking-wider uppercase">{month}</p>
          <p className="mt-1 text-2xl font-semibold">{day}</p>
          <p className="mt-1 text-[11px]">{year}</p>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-4 @md:flex-row @md:justify-between">
        <div className="min-w-0">
        <h3 className="font-semibold">{event.name}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <CalendarDays className="size-3.5 shrink-0" aria-hidden />
          <time dateTime={event.date}>{fmtDate(event.date, "weekday")}</time>
          {event.time && <span>· {event.time}</span>}
        </p>
        <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" aria-hidden /> {event.location}
        </p>
        <p className="mt-2 text-sm leading-relaxed">
          {event.summary}
          {event.note && <strong className="font-semibold"> {event.note}</strong>}
        </p>
        <Panelists event={event} className="mt-3 text-sm" />
        {event.registerUrl && !past && (
          <Link
            // Events with their own page register there; the rest go straight to the form.
            href={event.flyer ? `/events/${event.slug}#register` : event.registerUrl}
            {...(event.flyer ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-1.5 hover:underline"
          >
            Register {event.flyer ? <ArrowRight className="size-4" aria-hidden /> : <ArrowUpRight className="size-4" aria-hidden />}
            <span className="sr-only"> for {event.name} on {fmtDate(event.date, "long")}{!event.flyer && " (opens in a new tab)"}</span>
          </Link>
        )}
        </div>
        {/* Beside the text where the card is wide enough, below it where it isn't. */}
        {event.flyer && (
          <Link href={`/events/${event.slug}`} className="group w-32 shrink-0 text-sm font-semibold text-primary">
            <span className="block overflow-hidden rounded-lg border shadow-sm transition-shadow group-hover:shadow-md">
              <Photo img={event.flyer} sizes="128px" className="h-auto" />
            </span>
            <span className="mt-2 inline-flex items-center gap-1 group-hover:underline">
              View flyer <ArrowRight className="size-4" aria-hidden />
              <span className="sr-only"> and details for {event.name} on {fmtDate(event.date, "long")}</span>
            </span>
          </Link>
        )}
      </div>
      </div>
    </article>
  );
}

export function NewsCard({ post }: { post: NewsPost }) {
  return (
    <Link href={`/news/${post.slug}`} className="group block overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-lg">
      <div className="aspect-[3/2] overflow-hidden bg-muted">
        <Photo img={post.cover} sizes="(min-width: 768px) 33vw, 100vw" className="transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="p-5">
        <time dateTime={post.date} className="text-xs font-medium text-muted-foreground">
          {fmtDate(post.date, "long")}
        </time>
        <h3 className="mt-1 text-lg font-semibold group-hover:text-primary">{post.title}</h3>
      </div>
    </Link>
  );
}

export function NewsletterCard({ issue }: { issue: Newsletter }) {
  return (
    <Link href={`/newsletters/${issue.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-lg">
      <div className="aspect-[3/2] overflow-hidden bg-muted">
        <Photo img={issue.cover} sizes="(min-width: 768px) 33vw, 100vw" className="object-top transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <time dateTime={issue.date} className="text-xs font-medium text-muted-foreground">
          {fmtDate(issue.date, "long")}
        </time>
        <h3 className="mt-1 text-lg font-semibold group-hover:text-primary">{issue.title}</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">{issue.summary}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-primary group-hover:gap-2">
          Read the newsletter <ArrowRight className="size-4 transition-all" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function AlbumCard({ album }: { album: GalleryAlbum }) {
  return (
    <a href={album.href} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-lg">
      <div className="aspect-[3/2] overflow-hidden bg-muted">
        <Photo img={album.cover} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <p className="flex items-start justify-between gap-2 p-4 text-sm font-semibold">
        {album.title}
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-label="(opens photo gallery in a new tab)" />
      </p>
    </a>
  );
}

/** Image on one side, text on the other; `reverse` flips it for rhythm. */
export function SplitFeature({
  img,
  eyebrow,
  title,
  children,
  reverse,
  tone = "light",
  id,
}: {
  img: Img;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  reverse?: boolean;
  tone?: "light" | "muted";
  id?: string;
}) {
  return (
    <Section id={id} className={tone === "muted" ? "bg-secondary/60" : undefined}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={cn("overflow-hidden rounded-3xl shadow-sm", reverse && "lg:order-2")}>
          <Photo img={img} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3]" />
        </div>
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{children}</div>
        </div>
      </div>
    </Section>
  );
}

const PATHS = [
  { href: "/get-involved#join", eyebrow: "For girls & parents", title: "Join a Program", body: "Apply to SGSF programming, where “Membership has its perks!”", cta: "Apply now" },
  { href: "/get-involved#mentor", eyebrow: "For professionals", title: "Mentor or Volunteer", body: "Share your career with future talent, SHINING in STEM, leadership and community IMPACT.", cta: "Get involved" },
  {
    href: "/donate",
    eyebrow: "For supporters",
    title: "GIVE",
    body: "Fund certifications, mentorships, scholarships, internships, and management to advance economics for girls in STEM.",
    cta: "Give now",
    primary: true,
  },
];

/** The Join / Mentor / GIVE trio that closes most pages. */
export function CtaTrio({ title = "Ready to SHINE with us?" }: { title?: string }) {
  return (
    <Section className="bg-secondary/60">
      <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {PATHS.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className={cn(
              "group flex flex-col rounded-2xl border p-7 transition-all hover:-translate-y-0.5 hover:shadow-lg",
              p.primary ? "border-transparent bg-brand-teal text-white" : "bg-card",
            )}
          >
            <p className={cn("text-xs font-semibold tracking-wider uppercase", p.primary ? "text-white" : "text-brand-teal")}>{p.eyebrow}</p>
            <h3 className="mt-2 text-2xl font-semibold">{p.title}</h3>
            <p className={cn("mt-2 text-sm", p.primary ? "text-white/90" : "text-muted-foreground")}>{p.body}</p>
            <span className={cn("mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold group-hover:gap-2.5", !p.primary && "text-primary")}>
              {p.primary && <Heart className="size-4 fill-current" aria-hidden />}
              {p.cta} <ArrowRight className="size-4 transition-all" aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}

export function Prose({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("max-w-3xl space-y-4 text-base leading-relaxed text-foreground/85 sm:text-lg", className)}>{children}</div>;
}

// Size multipliers and vertical offsets (px) cycled across logos for a collage feel.
const COLLAGE_SCALE = [1.03, 0.97, 1.05, 0.95, 1, 1.02, 0.98];
const COLLAGE_OFFSET = [-10, 14, -4, 18, -14, 6, -8, 12];

/**
 * Sponsor logos as a loose collage: no cards, staggered heights. Each logo's
 * height is set from its aspect ratio so wide and square logos carry similar
 * visual weight.
 */
export function SponsorCollage({ partners, className }: { partners: Partner[]; className?: string }) {
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-8 gap-y-8 [--logo-k:50px] [--offset:0.5] sm:gap-x-12 sm:gap-y-10 sm:[--logo-k:74px] sm:[--offset:1]",
        className,
      )}
    >
      {partners.map((p, i) => {
        const ratio = p.logo.width / p.logo.height;
        const scale = ((p.logoScale ?? 1) * COLLAGE_SCALE[i % COLLAGE_SCALE.length]) / Math.sqrt(ratio);
        return (
          <li key={p.name}>
            <Image
              src={p.logo.src}
              alt={p.logo.alt}
              width={p.logo.width}
              height={p.logo.height}
              sizes="220px"
              // Offset and blend on the image itself: a transform on a parent
              // would isolate it and stop the white JPG background blending away.
              className="w-auto mix-blend-multiply transition-transform duration-300 hover:scale-105"
              style={{
                height: `calc(var(--logo-k) * ${scale.toFixed(3)})`,
                translate: `0 calc(var(--offset) * ${COLLAGE_OFFSET[i % COLLAGE_OFFSET.length]}px)`,
              }}
            />
          </li>
        );
      })}
    </ul>
  );
}

"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, Heart, MapPin, MessageSquareText, Quote, Sparkles, Ticket } from "lucide-react";
import { ButtonLink } from "@/components/common/button-link";
import { useT } from "@/components/providers/language";
import { fmtDate, num } from "@/lib/format";
import { cn } from "@/lib/utils";
import { HeroBurst } from "./hero-burst";
import { Eyebrow, SampleNote, Section, SectionHeading } from "./bits";
import { PROGRAMS } from "./programs-data";
import { trackConversion } from "./track";
import type { SiteData } from "./data";

export function Home({ data }: { data: SiteData }) {
  const t = useT();
  const { stats, upcoming, gala } = data;

  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden bg-[var(--brand-petrol)] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.6) 1.3px, transparent 1.5px)",
            backgroundSize: "24px 24px",
            maskImage: "linear-gradient(115deg, transparent 35%, black 75%)",
            WebkitMaskImage: "linear-gradient(115deg, transparent 35%, black 75%)",
          }}
        />
        <div aria-hidden className="pointer-events-none absolute top-1/2 right-[-10%] size-[700px] -translate-y-1/2 rounded-full bg-brand-teal/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20 lg:pb-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-white/85">
              <Sparkles className="size-3.5 text-brand-sun" />
              {t({ en: "Houston · Lighting up STEM since 2016", es: "Houston · Iluminando STEM desde 2016" })}
            </p>
            <h1 className="mt-6 text-[2.6rem] leading-[1.02] font-semibold tracking-tight text-balance sm:text-6xl lg:text-[4.2rem]">
              {t({ en: "Every girl deserves to ", es: "Toda niña merece " })}
              <span className="relative whitespace-nowrap text-brand-teal">
                {t({ en: "shine", es: "brillar" })}
                <svg aria-hidden viewBox="0 0 200 12" className="absolute -bottom-2 left-0 h-3 w-full" preserveAspectRatio="none">
                  <path d="M2 9 C 50 2, 150 2, 198 8" stroke="var(--brand-sun)" strokeWidth="4" fill="none" strokeLinecap="round" />
                </svg>
              </span>{" "}
              {t({ en: "in STEM.", es: "en STEM." })}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              {t({
                en: "SUPERGirls SHINE Foundation connects Houston girls ages 10–17 with industry mentors, hands-on STEM experiences, scholarships and internships, especially girls from communities too often left out.",
                es: "SUPERGirls SHINE Foundation conecta a niñas de Houston de 10 a 17 años con mentores de la industria, experiencias prácticas de STEM, becas y pasantías, especialmente a niñas de comunidades que a menudo quedan fuera.",
              })}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink
                href="/donate"
                className="h-12 rounded-full bg-brand-teal px-6 text-base text-white hover:bg-brand-teal/90"
                onClick={() => trackConversion("donate_click", { location: "hero" })}
              >
                <Heart className="fill-current" /> {t({ en: "Donate", es: "Donar" })}
              </ButtonLink>
              <ButtonLink
                href="/get-involved#mentor"
                variant="outline"
                className="h-12 rounded-full border-white/30 bg-white/5 px-6 text-base text-white hover:bg-white/15 hover:text-white dark:bg-white/5"
                onClick={() => trackConversion("mentor_cta_click", { location: "hero" })}
              >
                {t({ en: "Become a mentor", es: "Sé mentor" })}
              </ButtonLink>
              <Link
                href="/programs#enroll"
                onClick={() => trackConversion("enroll_click", { location: "hero" })}
                className="inline-flex h-12 items-center gap-1.5 px-2 text-base font-medium text-white/85 underline-offset-4 hover:text-white hover:underline"
              >
                {t({ en: "Enroll your daughter", es: "Inscribe a tu hija" })} <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[460px]">
            <HeroBurst />
            <div className="absolute top-[8%] -left-2 rounded-2xl bg-white px-3.5 py-2.5 text-[var(--brand-petrol)] shadow-xl shadow-black/20 sm:-left-6">
              <p className="text-2xl leading-none font-semibold tabular">{stats.girls}</p>
              <p className="mt-1 text-[11px] font-medium text-slate-500">{t({ en: "girls in SHINE this year", es: "niñas en SHINE este año" })}</p>
            </div>
            <div className="absolute right-0 bottom-[10%] flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 text-[var(--brand-petrol)] shadow-xl shadow-black/20 sm:-right-4">
              <span className="grid size-8 place-items-center rounded-full bg-brand-teal/15 text-brand-teal">
                <MessageSquareText className="size-4" />
              </span>
              <div>
                <p className="text-sm leading-tight font-semibold">{t({ en: "“5 — best week ever!”", es: "“5 — ¡la mejor semana!”" })}</p>
                <p className="text-[11px] text-slate-500">{t({ en: "Weekly check-in, by text", es: "Seguimiento semanal, por texto" })}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- Stats */}
      <section className="border-b bg-card px-4 sm:px-6">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-border lg:grid-cols-4 lg:divide-x">
          {[
            { v: num(stats.girls), l: { en: "Girls served this year", es: "Niñas atendidas este año" } },
            { v: num(stats.mentors), l: { en: "Industry mentors", es: "Mentores de la industria" } },
            { v: num(stats.mentorHours), l: { en: "Mentoring hours given", es: "Horas de mentoría donadas" } },
            { v: "$10K", l: { en: "In scholarships each year, up to", es: "En becas cada año, hasta" } },
          ].map((s, i) => (
            <div key={i} className={cn("px-2 py-8 sm:px-6", i < 2 && "border-b lg:border-b-0")}>
              <p className="text-4xl font-semibold tracking-tight text-primary tabular sm:text-5xl">{s.v}</p>
              <p className="mt-2 text-sm text-muted-foreground">{t(s.l)}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto max-w-7xl pb-3">
          <SampleNote>{t({ en: "Sample figures for this prototype.", es: "Cifras de muestra para este prototipo." })}</SampleNote>
        </div>
      </section>

      {/* ------------------------------------------------------------ Programs */}
      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t({ en: "Programs", es: "Programas" })}
            title={t({ en: "A path from first spark to first job.", es: "Un camino desde la primera chispa hasta el primer empleo." })}
            lead={t({
              en: "From middle-school robotics to college scholarships, SHINE stays with girls at every step.",
              es: "Desde la robótica en secundaria hasta las becas universitarias, SHINE acompaña a las niñas en cada paso.",
            })}
          />
          <ButtonLink href="/programs" variant="outline" size="lg" className="rounded-full px-4">
            {t({ en: "All programs", es: "Todos los programas" })} <ArrowRight />
          </ButtonLink>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p, i) => (
            <Link
              key={p.id}
              href={`/programs#${p.id}`}
              className={cn(
                "group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-brand-teal/50 hover:shadow-lg hover:shadow-brand-teal/5",
                i === 0 && "lg:row-span-2 lg:flex lg:flex-col lg:bg-[var(--brand-petrol)] lg:text-white",
              )}
            >
              <span className={cn("grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground", i === 0 && "lg:bg-white/10 lg:text-brand-teal")}>
                <p.icon className="size-5" />
              </span>
              <p className={cn("mt-5 text-xs font-semibold tracking-wider text-brand-teal uppercase")}>{t(p.who)}</p>
              <h3 className="mt-1.5 text-xl font-semibold">{t(p.name)}</h3>
              <p className={cn("mt-2 text-sm leading-relaxed text-muted-foreground", i === 0 && "lg:text-white/75")}>{t(p.short)}</p>
              {i === 0 && (
                <ul className="mt-6 hidden space-y-2 text-sm text-white/85 lg:block">
                  {p.points.map((pt, k) => (
                    <li key={k} className="flex gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-teal" />
                      {t(pt)}
                    </li>
                  ))}
                </ul>
              )}
              <span className={cn("mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 lg:mt-auto lg:pt-5", i === 0 && "lg:text-brand-teal")}>
                {t({ en: "Learn more", es: "Más información" })} <ArrowRight className="size-4 transition-all" />
              </span>
              {i === 0 && <HeroBurst className="pointer-events-none absolute -right-20 -bottom-20 hidden size-64 opacity-15 lg:block" label="" />}
            </Link>
          ))}
        </div>
      </Section>

      {/* -------------------------------------------------------- How it works */}
      <Section className="bg-secondary/60">
        <SectionHeading
          center
          eyebrow={t({ en: "How SHINE works", es: "Cómo funciona SHINE" })}
          title={t({ en: "Support that shows up every single week.", es: "Apoyo que llega cada semana." })}
          lead={t({
            en: "Mentors open doors. Weekly check-ins make sure no girl quietly slips away. Scholarships make the degree possible.",
            es: "Los mentores abren puertas. El seguimiento semanal asegura que ninguna niña se aleje sin que lo notemos. Las becas hacen posible el título.",
          })}
        />
        <ol className="relative mt-14 grid gap-6 md:grid-cols-3">
          <div aria-hidden className="absolute top-7 right-[16%] left-[16%] hidden h-px border-t-2 border-dashed border-brand-teal/40 md:block" />
          {[
            {
              t: { en: "Match with a mentor", es: "Conecta con una mentora" },
              d: { en: "Screened, trained industry professionals matched by interests, from energy to medicine to code.", es: "Profesionales evaluados y capacitados, asignados según intereses: energía, medicina, programación y más." },
            },
            {
              t: { en: "Check in every week", es: "Seguimiento cada semana" },
              d: { en: "A 10-second check-in by text or email. If a girl goes quiet, her mentor and our team know within days.", es: "Un seguimiento de 10 segundos por texto o correo. Si una niña deja de responder, su mentora y nuestro equipo lo saben en días." },
            },
            {
              t: { en: "Launch into college & career", es: "Despega hacia la universidad y la carrera" },
              d: { en: "Scholarships up to $10,000, internships and a lifelong ambassador network.", es: "Becas de hasta $10,000, pasantías y una red de embajadoras para toda la vida." },
            },
          ].map((s, i) => (
            <li key={i} className="relative rounded-2xl border bg-card p-6 text-center shadow-sm">
              <span className="relative mx-auto grid size-14 place-items-center rounded-full bg-primary text-xl font-semibold text-primary-foreground ring-8 ring-secondary">{i + 1}</span>
              <h3 className="mt-5 text-lg font-semibold">{t(s.t)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(s.d)}</p>
            </li>
          ))}
        </ol>

        <figure className="mx-auto mt-14 max-w-3xl rounded-3xl bg-card p-8 text-center shadow-sm ring-1 ring-border sm:p-10">
          <Quote className="mx-auto size-8 text-brand-teal" />
          <blockquote className="mt-4 text-xl leading-relaxed font-medium text-balance sm:text-2xl">
            {t({
              en: "“Before SHINE I didn't know anyone who was an engineer. Now I text my mentor about my circuits project every week.”",
              es: "“Antes de SHINE no conocía a ninguna ingeniera. Ahora le escribo a mi mentora cada semana sobre mi proyecto de circuitos.”",
            })}
          </blockquote>
          <figcaption className="mt-4 text-sm text-muted-foreground">
            {t({ en: "Illustrative quote · a SHINE mentee, 10th grade", es: "Cita ilustrativa · una mentoreada de SHINE, 10.º grado" })}
          </figcaption>
        </figure>
      </Section>

      {/* -------------------------------------------------------------- Events */}
      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow={t({ en: "Upcoming", es: "Próximamente" })} title={t({ en: "Come see SHINE in action.", es: "Ven a ver SHINE en acción." })} />
          <ButtonLink href="/events" variant="outline" size="lg" className="rounded-full px-4">
            {t({ en: "All events", es: "Todos los eventos" })} <ArrowRight />
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {upcoming.slice(0, 3).map((e) => {
            const [mon, day] = fmtDate(e.date, "short").split(" ");
            return (
              <article key={e.id} className="flex gap-4 rounded-2xl border bg-card p-5">
                <div className="grid h-16 w-14 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <div className="text-center leading-none">
                    <p className="text-[11px] font-semibold tracking-wider uppercase">{mon}</p>
                    <p className="mt-1 text-2xl font-semibold">{day}</p>
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold">{e.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-3.5 shrink-0" /> <span className="truncate">{e.location}</span>
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <CalendarDays className="size-3.5 shrink-0" /> {fmtDate(e.date, "weekday")}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* ------------------------------------------------------------ Partners */}
      <section className="border-y bg-card px-4 py-12 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <Eyebrow>{t({ en: "Partners who make it possible", es: "Aliados que lo hacen posible" })}</Eyebrow>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              {t({ en: "Microsoft has sponsored our IMPACT program for several years.", es: "Microsoft ha patrocinado nuestro programa IMPACT durante varios años." })}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex h-16 items-center gap-2.5 rounded-xl border px-6">
              <span className="text-lg font-semibold text-foreground/80">Microsoft</span>
            </div>
            <Link
              href="/get-involved#sponsor"
              className="flex h-16 items-center rounded-xl border-2 border-dashed border-brand-teal/50 px-6 text-sm font-medium text-brand-teal transition-colors hover:bg-brand-teal/5"
            >
              {t({ en: "Your company here →", es: "Tu empresa aquí →" })}
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Gala */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl bg-[var(--brand-petrol-deep)] p-8 text-white sm:p-12">
          <HeroBurst className="pointer-events-none absolute -top-24 -right-24 size-[420px] opacity-30" label="" />
          <div className="relative max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-brand-sun px-3 py-1 text-xs font-semibold text-[var(--brand-petrol-deep)]">
              <Ticket className="size-3.5" /> {fmtDate(gala.date, "long")}
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">SHINE Gala 2026</h2>
            <p className="mt-4 text-lg text-white/80">
              {t({
                en: `An evening in downtown Houston with Houston's STEM leaders, families and the SUPERGirls themselves. Every ticket funds next year's mentors, STEM Saturdays and scholarships.`,
                es: `Una noche en el centro de Houston con líderes de STEM de Houston, familias y las propias SUPERGirls. Cada boleto financia los mentores, los STEM Saturdays y las becas del próximo año.`,
              })}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink
                href="/donate#gala"
                className="h-12 rounded-full bg-white px-6 text-base text-[var(--brand-petrol)] hover:bg-white/90"
                onClick={() => trackConversion("gala_ticket_click", { location: "home" })}
              >
                {t({ en: "Get tickets", es: "Comprar boletos" })} <ArrowRight />
              </ButtonLink>
              <p className="text-sm text-white/70">
                {t({ en: `${gala.registered} guests have already said yes`, es: `${gala.registered} invitados ya confirmaron` })}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ----------------------------------------------------------- Final CTA */}
      <Section className="pt-0 sm:pt-0">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { href: "/donate", ev: "donate_click", t: { en: "Give", es: "Dona" }, d: { en: "Every gift funds mentors, STEM Saturdays and scholarships.", es: "Cada donación financia mentores, STEM Saturdays y becas." }, cta: { en: "Donate now", es: "Donar ahora" }, primary: true },
            { href: "/get-involved#mentor", ev: "mentor_cta_click", t: { en: "Mentor", es: "Sé mentor" }, d: { en: "Share your career with a girl who needs to see it.", es: "Comparte tu carrera con una niña que necesita verla." }, cta: { en: "Apply to mentor", es: "Aplicar como mentor" } },
            { href: "/programs#enroll", ev: "enroll_click", t: { en: "Enroll", es: "Inscríbete" }, d: { en: "Girls ages 10–17 in the Houston area.", es: "Niñas de 10 a 17 años en el área de Houston." }, cta: { en: "Enroll your daughter", es: "Inscribe a tu hija" } },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              onClick={() => trackConversion(c.ev, { location: "footer_cta" })}
              className={cn(
                "group rounded-2xl border p-7 transition-all hover:-translate-y-0.5 hover:shadow-lg",
                c.primary ? "border-transparent bg-brand-teal text-white" : "bg-card",
              )}
            >
              <h3 className="text-2xl font-semibold">{t(c.t)}</h3>
              <p className={cn("mt-2 text-sm", c.primary ? "text-white/85" : "text-muted-foreground")}>{t(c.d)}</p>
              <span className={cn("mt-6 inline-flex items-center gap-1 text-sm font-semibold group-hover:gap-2", !c.primary && "text-primary")}>
                {t(c.cta)} <ArrowRight className="size-4 transition-all" />
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}

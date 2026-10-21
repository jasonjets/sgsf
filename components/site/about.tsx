"use client";

import { Target } from "lucide-react";
import { ButtonLink } from "@/components/common/button-link";
import { useT } from "@/components/providers/language";
import { PageHero, Section, SectionHeading } from "./bits";
import { HeroBurst } from "./hero-burst";

export function About() {
  const t = useT();
  return (
    <>
      <PageHero
        eyebrow={t({ en: "About SGSF", es: "Sobre SGSF" })}
        title={t({ en: "Started in Houston in 2016, for the girls who were told STEM wasn't for them.", es: "Nació en Houston en 2016, para las niñas a quienes les dijeron que STEM no era para ellas." })}
      />
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--brand-petrol)] to-[var(--brand-petrol-deep)]">
            <HeroBurst className="absolute -right-16 -bottom-16 size-80 opacity-40" label="" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-6 text-white">
              <p className="text-lg font-semibold">Loretta Williams Gurnell</p>
              <p className="text-sm text-white/75">{t({ en: "Founder", es: "Fundadora" })}</p>
            </div>
            <p className="absolute top-5 left-5 rounded-full bg-white/15 px-3 py-1 text-xs text-white/85">{t({ en: "Photo placeholder", es: "Espacio para foto" })}</p>
          </div>
          <div>
            <SectionHeading
              eyebrow={t({ en: "Our founder", es: "Nuestra fundadora" })}
              title={t({ en: "A foundation built on one belief: every girl can be a SUPERGirl.", es: "Una fundación construida sobre una idea: toda niña puede ser una SUPERGirl." })}
            />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                {t({
                  en: "Loretta Williams Gurnell founded SUPERGirls SHINE Foundation in 2016 to expand STEM opportunities for girls ages 10–17, especially girls from underserved communities in Houston.",
                  es: "Loretta Williams Gurnell fundó SUPERGirls SHINE Foundation en 2016 para ampliar las oportunidades en STEM de niñas de 10 a 17 años, especialmente de comunidades desatendidas de Houston.",
                })}
              </p>
              <p>
                {t({
                  en: "Since then, SHINE has helped thousands of girls through mentorship with industry leaders, hands-on STEM experiences, internships, and scholarships that close the financial gap to a college degree.",
                  es: "Desde entonces, SHINE ha ayudado a miles de niñas con mentorías de líderes de la industria, experiencias prácticas de STEM, pasantías y becas que cierran la brecha económica hacia un título universitario.",
                })}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-secondary/50">
        <div className="grid gap-8 rounded-3xl bg-[var(--brand-petrol)] p-8 text-white sm:p-12 lg:grid-cols-[auto_1fr] lg:items-center">
          <span className="grid size-20 place-items-center rounded-full bg-brand-teal">
            <Target className="size-10" />
          </span>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-brand-teal uppercase">{t({ en: "Our goal", es: "Nuestra meta" })}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {t({ en: "Increase the number of girls in STEM classes, degrees and careers by 25%.", es: "Aumentar en un 25% el número de niñas en clases, carreras universitarias y empleos de STEM." })}
            </p>
            <p className="mt-3 text-white/75">
              {t({
                en: "We track it girl by girl: the classes she takes, the degree she chooses, and the career she builds.",
                es: "Lo medimos niña por niña: las clases que toma, la carrera que elige y el empleo que construye.",
              })}
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading center eyebrow={t({ en: "Team", es: "Equipo" })} title={t({ en: "The people behind SHINE", es: "Las personas detrás de SHINE" })} />
        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { r: { en: "Founder", es: "Fundadora" }, n: "Loretta Williams Gurnell" },
            { r: { en: "Program lead", es: "Coordinación de programas" }, n: t({ en: "Team member", es: "Integrante" }) },
            { r: { en: "Mentorship lead", es: "Coordinación de mentoría" }, n: t({ en: "Team member", es: "Integrante" }) },
            { r: { en: "Board of directors", es: "Junta directiva" }, n: t({ en: "Board members", es: "Miembros de la junta" }) },
          ].map((m, i) => (
            <div key={i} className="rounded-2xl border bg-card p-5 text-center">
              <div className="mx-auto grid size-20 place-items-center rounded-full bg-accent text-accent-foreground">
                <HeroBurst className="size-16" tone="light" label="" />
              </div>
              <p className="mt-4 font-semibold">{m.n}</p>
              <p className="text-sm text-muted-foreground">{t(m.r)}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <ButtonLink href="/get-involved" size="lg" className="h-11 rounded-full px-6">
            {t({ en: "Join us", es: "Únete" })}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}

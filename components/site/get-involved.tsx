"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Building2, CheckCircle2, Clock, Heart, ShieldCheck, Users } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { NativeSelect } from "@/components/common/native-select";
import { useT } from "@/components/providers/language";
import { INTERESTS } from "@/lib/demo/constants";
import { PageHero, Section, SectionHeading } from "./bits";
import { Field, inputCls } from "./field";
import { trackConversion } from "./track";

const FIELD_ES: Record<string, string> = {
  Engineering: "Ingeniería", "Computer Science": "Ciencias de la computación", Medicine: "Medicina", Robotics: "Robótica",
  "Data Science": "Ciencia de datos", "Environmental Science": "Ciencias ambientales", Chemistry: "Química", Aerospace: "Aeroespacial",
  Energy: "Energía", Cybersecurity: "Ciberseguridad", Biotech: "Biotecnología", Mathematics: "Matemáticas",
};

export function GetInvolved() {
  const t = useT();
  const [submitted, setSubmitted] = useState<string | null>(null);

  return (
    <>
      <PageHero
        eyebrow={t({ en: "Get involved", es: "Participa" })}
        title={t({ en: "Houston's STEM leaders, this is your invitation.", es: "Líderes de STEM de Houston: esta es su invitación." })}
        lead={t({
          en: "Mentor a girl, sponsor a program, volunteer at a STEM Saturday or give. Every role helps a girl see herself in STEM.",
          es: "Sé mentor de una niña, patrocina un programa, colabora en un STEM Saturday o dona. Cada rol ayuda a una niña a verse en STEM.",
        })}
      />

      <Section id="mentor">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow={t({ en: "Become a mentor", es: "Sé mentor" })}
              title={t({ en: "Ten months. One girl. A career's worth of difference.", es: "Diez meses. Una niña. Una diferencia para toda una carrera." })}
              lead={t({
                en: "40/40 mentors are working STEM professionals who meet with a mentee a couple of times a month, in person or by video, through the SHINE portal.",
                es: "Los mentores 40/40 son profesionales de STEM que se reúnen con su mentoreada un par de veces al mes, en persona o por video, a través del portal SHINE.",
              })}
            />
            <ol className="mt-8 space-y-4">
              {[
                { icon: Clock, t: { en: "Apply (5 minutes)", es: "Aplica (5 minutos)" }, d: { en: "Tell us about your work and why you want to mentor.", es: "Cuéntanos sobre tu trabajo y por qué quieres ser mentor." } },
                { icon: ShieldCheck, t: { en: "Screening & training", es: "Evaluación y capacitación" }, d: { en: "Background check plus short online training on youth safety and mentoring.", es: "Verificación de antecedentes y una breve capacitación en línea sobre seguridad juvenil y mentoría." } },
                { icon: Users, t: { en: "Get matched", es: "Recibe tu asignación" }, d: { en: "We match you by STEM field and interests, then you meet your mentee.", es: "Te asignamos según tu área de STEM e intereses, y conoces a tu mentoreada." } },
              ].map((s, i) => (
                <li key={i} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                    <s.icon className="size-4.5" />
                  </span>
                  <div>
                    <p className="font-semibold">{t(s.t)}</p>
                    <p className="text-sm text-muted-foreground">{t(s.d)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto size-12 text-success" />
                <p className="mt-4 text-xl font-semibold">{t({ en: `Thank you, ${submitted}!`, es: `¡Gracias, ${submitted}!` })}</p>
                <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                  {t({
                    en: "Your application is in the mentor pipeline (stage: Applied). Next, we'll email you a link to start your background check.",
                    es: "Tu solicitud ya está en el proceso de mentores (etapa: Solicitud). Te enviaremos un enlace para iniciar tu verificación de antecedentes.",
                  })}
                </p>
                <Button variant="outline" className="mt-6 rounded-full" onClick={() => setSubmitted(null)}>
                  {t({ en: "Submit another", es: "Enviar otra" })}
                </Button>
              </div>
            ) : (
              <form
                className="grid gap-4 sm:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  const first = String(f.get("name") ?? "").split(" ")[0] || "friend";
                  trackConversion("mentor_apply_submit", { field: String(f.get("field")) });
                  toast.success(t({ en: "Application received — you're in the mentor pipeline (Applied)", es: "Solicitud recibida: ya estás en el proceso de mentores (Solicitud)" }));
                  setSubmitted(first);
                }}
              >
                <p className="text-lg font-semibold sm:col-span-2">{t({ en: "Mentor application", es: "Solicitud de mentor" })}</p>
                <Field label={t({ en: "Full name", es: "Nombre completo" })} htmlFor="name">
                  <Input id="name" name="name" required className={inputCls} autoComplete="name" />
                </Field>
                <Field label={t({ en: "Work email", es: "Correo del trabajo" })} htmlFor="email">
                  <Input id="email" name="email" type="email" required className={inputCls} autoComplete="email" />
                </Field>
                <Field label={t({ en: "Company", es: "Empresa" })} htmlFor="company">
                  <Input id="company" name="company" required className={inputCls} autoComplete="organization" />
                </Field>
                <Field label={t({ en: "Job title", es: "Puesto" })} htmlFor="title">
                  <Input id="title" name="title" required className={inputCls} autoComplete="organization-title" />
                </Field>
                <div className="sm:col-span-2">
                  <Field label={t({ en: "STEM field", es: "Área de STEM" })} htmlFor="field">
                    <NativeSelect id="field" name="field" required defaultValue="">
                      <option value="" disabled>
                        {t({ en: "Select your field", es: "Selecciona tu área" })}
                      </option>
                      {INTERESTS.map((i) => (
                        <option key={i} value={i}>
                          {t({ en: i, es: FIELD_ES[i] ?? i })}
                        </option>
                      ))}
                    </NativeSelect>
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label={t({ en: "Why do you want to mentor?", es: "¿Por qué quieres ser mentor?" })} htmlFor="why">
                    <Textarea id="why" name="why" rows={4} className="min-h-24 bg-background" />
                  </Field>
                </div>
                <Button type="submit" size="lg" className="h-11 rounded-full sm:col-span-2">
                  {t({ en: "Submit application", es: "Enviar solicitud" })}
                </Button>
                <p className="text-xs text-muted-foreground sm:col-span-2">
                  {t({
                    en: "All mentors complete a background check and youth-safety training before being matched.",
                    es: "Todos los mentores completan una verificación de antecedentes y una capacitación de seguridad juvenil antes de ser asignados.",
                  })}
                </p>
              </form>
            )}
          </div>
        </div>
      </Section>

      <Section className="bg-secondary/50">
        <SectionHeading center eyebrow={t({ en: "More ways to help", es: "Más formas de ayudar" })} title={t({ en: "Pick your way to shine.", es: "Elige tu forma de brillar." })} />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            {
              id: "sponsor",
              icon: Building2,
              t: { en: "Sponsor a program", es: "Patrocina un programa" },
              d: { en: "Fund IMPACT, STEM Saturdays or scholarships, and get a clear impact report tied to your goals.", es: "Financia IMPACT, los STEM Saturdays o las becas, y recibe un informe de impacto claro ligado a tus objetivos." },
              cta: { en: "Talk to us", es: "Hablemos" },
              href: "mailto:hello@example.org",
              ev: "sponsor_inquiry_click",
            },
            {
              id: "volunteer",
              icon: Users,
              t: { en: "Volunteer at events", es: "Sé voluntario en eventos" },
              d: { en: "Lead a station at STEM Saturday, judge a project, or help at the SHINE Gala.", es: "Dirige una estación en un STEM Saturday, evalúa proyectos o ayuda en la Gala SHINE." },
              cta: { en: "See events", es: "Ver eventos" },
              href: "/events",
              ev: "volunteer_click",
            },
            {
              id: "give",
              icon: Heart,
              t: { en: "Give monthly", es: "Dona cada mes" },
              d: { en: "Monthly gifts let us plan a full year of mentoring. 100% goes to SGSF through Zeffy.", es: "Las donaciones mensuales nos permiten planear un año completo de mentoría. El 100% llega a SGSF por Zeffy." },
              cta: { en: "Donate", es: "Donar" },
              href: "/donate",
              ev: "donate_click",
            },
          ].map((c) => (
            <div key={c.id} id={c.id} className="flex scroll-mt-24 flex-col rounded-2xl border bg-card p-7">
              <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
                <c.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{t(c.t)}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{t(c.d)}</p>
              <Link
                href={c.href}
                onClick={() => trackConversion(c.ev, { location: "get_involved" })}
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2"
              >
                {t(c.cta)} <ArrowRight className="size-4 transition-all" />
              </Link>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

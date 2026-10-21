"use client";

import { useState } from "react";
import { CheckCircle2, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/common/native-select";
import { useT } from "@/components/providers/language";
import { cn } from "@/lib/utils";
import { PageHero, Section, SectionHeading } from "./bits";
import { Field, inputCls } from "./field";
import { HeroBurst } from "./hero-burst";
import { PROGRAMS } from "./programs-data";
import { trackConversion } from "./track";

const PANELS = [
  { bg: "bg-[var(--brand-petrol)]", tone: "dark" as const, ink: "text-white" },
  { bg: "bg-brand-teal", tone: "dark" as const, ink: "text-white" },
  { bg: "bg-[var(--brand-petrol-deep)]", tone: "dark" as const, ink: "text-white" },
  { bg: "bg-brand-sun", tone: "light" as const, ink: "text-[var(--brand-petrol-deep)]" },
  { bg: "bg-accent", tone: "light" as const, ink: "text-[var(--brand-petrol-deep)]" },
];

export function Programs() {
  const t = useT();
  return (
    <>
      <PageHero
        eyebrow={t({ en: "Programs", es: "Programas" })}
        title={t({ en: "Five ways SHINE lights the path into STEM.", es: "Cinco formas en que SHINE ilumina el camino hacia STEM." })}
        lead={t({
          en: "Every program is built for girls ages 10–17 and the young women they become, from a first robotics workshop to a first STEM job.",
          es: "Cada programa está pensado para niñas de 10 a 17 años y las jóvenes en que se convierten, desde su primer taller de robótica hasta su primer empleo en STEM.",
        })}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {PROGRAMS.map((p) => (
            <a key={p.id} href={`#${p.id}`} className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-white/90 hover:bg-white/15">
              {t(p.name)}
            </a>
          ))}
        </div>
      </PageHero>

      <div className="divide-y">
        {PROGRAMS.map((p, i) => (
          <Section key={p.id} id={p.id} className={cn(i % 2 === 1 && "bg-secondary/50")}>
            <div className={cn("grid items-center gap-10 lg:grid-cols-2", i % 2 === 1 && "lg:[&>*:first-child]:order-2")}>
              <div>
                <span className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
                  <p.icon className="size-6" />
                </span>
                <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-brand-teal uppercase">{t(p.who)}</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{t(p.name)}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t(p.long)}</p>
                <ul className="mt-6 space-y-3">
                  {p.points.map((pt, k) => (
                    <li key={k} className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-teal/15 text-brand-teal">
                        <Check className="size-3.5" />
                      </span>
                      {t(pt)}
                    </li>
                  ))}
                </ul>
                <a
                  href="#enroll"
                  onClick={() => trackConversion("enroll_click", { program: p.id })}
                  className="mt-8 inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/85"
                >
                  {t(p.cta)} →
                </a>
              </div>
              <div className={cn("relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl", PANELS[i % PANELS.length].bg)}>
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-25"
                  style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.6) 1.3px, transparent 1.5px)", backgroundSize: "20px 20px" }}
                />
                <HeroBurst className="absolute -right-[15%] -bottom-[25%] size-[85%] opacity-90" label="" tone={PANELS[i % PANELS.length].tone} />
                <div className="relative mr-auto ml-8 max-w-[60%] self-start pt-8 sm:ml-10 sm:pt-10">
                  <p.icon className={cn("size-10", PANELS[i % PANELS.length].ink)} />
                  <p className={cn("mt-4 text-2xl leading-tight font-semibold sm:text-3xl", PANELS[i % PANELS.length].ink)}>{t(p.points[0])}</p>
                </div>
              </div>
            </div>
          </Section>
        ))}
      </div>

      <EnrollForm />
    </>
  );
}

function EnrollForm() {
  const t = useT();
  const [done, setDone] = useState(false);
  return (
    <Section id="enroll" className="bg-[var(--brand-petrol-deep)] text-white">
      <div className="grid gap-10 lg:grid-cols-2">
        <SectionHeading
          light
          eyebrow={t({ en: "Enroll", es: "Inscripción" })}
          title={t({ en: "Bring your daughter into the SHINE family.", es: "Trae a tu hija a la familia SHINE." })}
          lead={t({
            en: "Tell us a little about her. Our team will follow up in English or Spanish with next steps, consent forms and program membership through Zeffy.",
            es: "Cuéntanos un poco sobre ella. Nuestro equipo te contactará en inglés o español con los próximos pasos, los formularios de consentimiento y la membresía por Zeffy.",
          })}
        />
        <div className="rounded-3xl bg-card p-6 text-card-foreground shadow-xl sm:p-8">
          {done ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto size-12 text-success" />
              <p className="mt-4 text-xl font-semibold">{t({ en: "Thank you! We'll be in touch.", es: "¡Gracias! Te contactaremos pronto." })}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {t({ en: "Watch for a text and email from SHINE with your parent portal invite.", es: "Recibirás un mensaje de texto y un correo de SHINE con tu invitación al portal para padres." })}
              </p>
            </div>
          ) : (
            <form
              className="grid gap-4 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                const grade = new FormData(e.currentTarget).get("grade");
                trackConversion("enroll_submit", { grade: String(grade) });
                toast.success(t({ en: "Enrollment request received", es: "Solicitud de inscripción recibida" }));
                setDone(true);
              }}
            >
              <Field label={t({ en: "Parent / guardian name", es: "Nombre del padre, madre o tutor" })} htmlFor="pname">
                <Input id="pname" required className={inputCls} />
              </Field>
              <Field label={t({ en: "Email", es: "Correo electrónico" })} htmlFor="pemail">
                <Input id="pemail" type="email" required className={inputCls} />
              </Field>
              <Field label={t({ en: "Mobile phone", es: "Teléfono celular" })} htmlFor="pphone">
                <Input id="pphone" type="tel" className={inputCls} />
              </Field>
              <Field label={t({ en: "Daughter's grade", es: "Grado de su hija" })} htmlFor="grade">
                <NativeSelect id="grade" name="grade" required defaultValue="">
                  <option value="" disabled>
                    {t({ en: "Select", es: "Seleccionar" })}
                  </option>
                  {[5, 6, 7, 8, 9, 10, 11, 12].map((g) => (
                    <option key={g} value={g}>
                      {t({ en: `${g}th grade`, es: `${g}.º grado` })}
                    </option>
                  ))}
                </NativeSelect>
              </Field>
              <Field label={t({ en: "Preferred language", es: "Idioma preferido" })} htmlFor="plang">
                <NativeSelect id="plang" defaultValue="en">
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </NativeSelect>
              </Field>
              <Field label={t({ en: "School", es: "Escuela" })} htmlFor="school">
                <Input id="school" className={inputCls} />
              </Field>
              <Button type="submit" size="lg" className="h-11 rounded-full sm:col-span-2">
                {t({ en: "Send enrollment request", es: "Enviar solicitud" })}
              </Button>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}

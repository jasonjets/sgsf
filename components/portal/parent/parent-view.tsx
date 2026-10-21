"use client";

import { useState } from "react";
import { CalendarDays, CheckCircle2, Clock, CreditCard, ExternalLink, FileSignature, HeartHandshake, MapPin, ShieldCheck, Ticket } from "lucide-react";
import { toast } from "sonner";
import { Sunburst } from "@/components/brand/sunburst";
import { useLang, useT } from "@/components/providers/language";
import { MessageThread } from "@/components/portal/message-thread";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { MessageThread as Thread } from "@/lib/data/types";
import { cn } from "@/lib/utils";

export interface ParentViewProps {
  parentFirst: string;
  parentFull: string;
  girl: { firstName: string; grade: number; school: string; cohort: string; programHours: number };
  mentor: { name: string; title: string; company: string } | null;
  stats: { rate8: number; streak: number; eventsAttended: number; mentorHours: number; latestMood: number | null };
  history: (boolean | null)[];
  membership: { paid: boolean; amount: number; date: string | null };
  consents: { key: string; en: string; es: string; descEn: string; descEs: string; signed: boolean; signedAt?: string }[];
  events: { id: string; name: string; date: string; location: string; audience: string }[];
  thread: Thread | null;
}

const fmt = (iso: string, lang: "en" | "es", opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }) =>
  new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { ...opts, timeZone: "America/Chicago" }).format(new Date(iso.length === 10 ? `${iso}T12:00:00Z` : iso));

export function ParentView(p: ParentViewProps) {
  const t = useT();
  const { lang } = useLang();
  const [consents, setConsents] = useState(p.consents);
  const [signing, setSigning] = useState<string | null>(null);
  const [typedName, setTypedName] = useState("");
  const [agree, setAgree] = useState(false);
  const pending = consents.filter((c) => !c.signed).length;
  const active = consents.find((c) => c.key === signing);
  const g = p.girl.firstName;

  function sign() {
    const now = new Date().toISOString().slice(0, 10);
    setConsents((cs) => cs.map((c) => (c.key === signing ? { ...c, signed: true, signedAt: now } : c)));
    setSigning(null);
    setTypedName("");
    setAgree(false);
    toast.success(t({ en: "Signed. Thank you!", es: "Firmado. ¡Gracias!" }), {
      description: t({ en: "A copy was emailed to you and saved to SGSF's records.", es: "Le enviamos una copia por correo y quedó guardada en los registros de SGSF." }),
    });
  }

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-3xl bg-primary px-5 py-6 text-primary-foreground sm:px-8 sm:py-8">
        <Sunburst className="pointer-events-none absolute -top-14 -right-14 size-64 opacity-15 sm:size-80 sm:opacity-30" showLabel={false} />
        <p className="text-xs font-semibold tracking-[0.16em] text-brand-teal uppercase">{t({ en: "Family portal", es: "Portal familiar" })}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{t({ en: `Hi ${p.parentFirst}!`, es: `¡Hola, ${p.parentFirst}!` })}</h1>
        <p className="mt-1 max-w-lg text-sm text-primary-foreground/80">
          {t({
            en: `Here's how ${g} is doing in SUPERGirls SHINE · Grade ${p.girl.grade} · ${p.girl.school}`,
            es: `Así le va a ${g} en SUPERGirls SHINE · Grado ${p.girl.grade} · ${p.girl.school}`,
          })}
        </p>
        {pending > 0 && (
          <a href="#consents" className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-sun px-4 py-2 text-sm font-semibold text-[#3b2a05]">
            <FileSignature className="size-4" />
            {t({ en: `${pending} form needs your signature`, es: `${pending} formulario necesita su firma` })}
          </a>
        )}
      </section>

      <div id="progress" className="grid scroll-mt-20 grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { icon: CheckCircle2, label: { en: "Weekly check-ins", es: "Reportes semanales" }, value: `${Math.round(p.stats.rate8 * 100)}%`, hint: { en: "answered, last 8 weeks", es: "respondidos, últimas 8 semanas" } },
          { icon: HeartHandshake, label: { en: "Time with mentor", es: "Tiempo con su mentora" }, value: `${p.stats.mentorHours} h`, hint: { en: "this fall", es: "este otoño" } },
          { icon: CalendarDays, label: { en: "Events attended", es: "Eventos asistidos" }, value: String(p.stats.eventsAttended), hint: { en: "this year", es: "este año" } },
          { icon: Clock, label: { en: "STEM hours", es: "Horas de STEM" }, value: String(p.girl.programHours), hint: { en: "workshops, camps & labs", es: "talleres, campamentos y laboratorios" } },
        ].map((k) => (
          <Card key={k.label.en} className="gap-1.5 px-4">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase">
              <k.icon className="size-3.5 text-brand-teal" /> {t(k.label)}
            </div>
            <p className="text-2xl font-semibold tabular">{k.value}</p>
            <p className="text-xs text-muted-foreground">{t(k.hint)}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5 [&>*]:min-w-0">
        <div className="space-y-5 lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-[15px] font-semibold">{t({ en: `${g}'s participation`, es: `Participación de ${g}` })}</CardTitle>
              <CardDescription>{t({ en: "Each dot is a weekly check-in (green = answered).", es: "Cada punto es un reporte semanal (verde = respondido)." })}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {p.history.map((h, i) => (
                  <span key={i} className={cn("size-4 rounded-full", h ? "bg-brand-teal" : h === false ? "bg-muted-foreground/25" : "bg-muted ring-1 ring-foreground/10")} />
                ))}
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{t({ en: "Current streak", es: "Racha actual" })}</span>
                <span className="font-semibold">{t({ en: `${p.stats.streak} weeks in a row 🔥`, es: `${p.stats.streak} semanas seguidas 🔥` })}</span>
              </div>
              {p.mentor && (
                <div className="rounded-xl bg-muted/60 p-3 text-sm">
                  <p className="text-xs font-medium text-muted-foreground uppercase">{t({ en: "Her mentor", es: "Su mentora" })}</p>
                  <p className="font-semibold">{p.mentor.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {p.mentor.title} · {p.mentor.company}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-success">
                    <ShieldCheck className="size-3.5" /> {t({ en: "Background-checked and SHINE-trained", es: "Con verificación de antecedentes y capacitación SHINE" })}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card id="consents" className="scroll-mt-20">
            <CardHeader>
              <CardTitle className="text-[15px] font-semibold">{t({ en: "Permissions & consent", es: "Permisos y consentimiento" })}</CardTitle>
              <CardDescription>
                {t({ en: "Sign electronically in under a minute. You can change these anytime.", es: "Firme electrónicamente en menos de un minuto. Puede cambiarlos en cualquier momento." })}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="divide-y">
                {consents.map((c) => (
                  <li key={c.key} className="flex items-center gap-3 py-3">
                    {c.signed ? <CheckCircle2 className="size-5 shrink-0 text-success" /> : <FileSignature className="size-5 shrink-0 text-warning" />}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{lang === "es" ? c.es : c.en}</p>
                      <p className="text-xs text-muted-foreground">{lang === "es" ? c.descEs : c.descEn}</p>
                    </div>
                    {c.signed ? (
                      <span className="shrink-0 text-right text-xs text-muted-foreground">
                        {t({ en: "Signed", es: "Firmado" })}
                        <br />
                        {c.signedAt && fmt(c.signedAt, lang, { month: "short", day: "numeric" })}
                      </span>
                    ) : (
                      <Button size="sm" onClick={() => setSigning(c.key)}>
                        {t({ en: "Review & sign", es: "Revisar y firmar" })}
                      </Button>
                    )}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card id="messages" className="scroll-mt-20">
            <CardHeader>
              <CardTitle className="text-[15px] font-semibold">{t({ en: "Mentor messages", es: "Mensajes de la mentora" })}</CardTitle>
              <CardDescription>{t({ en: `A read-only view of ${g}'s conversations with her mentor.`, es: `Vista de solo lectura de las conversaciones de ${g} con su mentora.` })}</CardDescription>
            </CardHeader>
            <CardContent>
              {p.thread && p.mentor && (
                <MessageThread
                  thread={p.thread}
                  names={{ mentor: p.mentor.name.split(" ")[0], mentee: g }}
                  viewer="parent"
                  readOnly
                  labels={{
                    staffNote: t({
                      en: "For safety, mentors can only message girls through SHINE. Parents and SGSF staff can see every message.",
                      es: "Por seguridad, las mentoras solo pueden escribir a las niñas a través de SHINE. Los padres y el personal de SGSF pueden ver todos los mensajes.",
                    }),
                    placeholder: "",
                    staff: t({ en: "SGSF staff", es: "Personal de SGSF" }),
                  }}
                />
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5 lg:col-span-2">
          <Card id="payments" className="scroll-mt-20">
            <CardHeader>
              <CardTitle className="text-[15px] font-semibold">{t({ en: "Membership & payments", es: "Membresía y pagos" })}</CardTitle>
              <CardDescription>{t({ en: "Payments are processed securely by Zeffy. SGSF pays no fees.", es: "Los pagos se procesan de forma segura con Zeffy. SGSF no paga comisiones." })}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className={cn("rounded-2xl border p-4", p.membership.paid ? "border-success/40 bg-success/5" : "border-warning/50 bg-warning/5")}>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold">{t({ en: "2026–27 Program Membership", es: "Membresía del programa 2026–27" })}</p>
                  {p.membership.paid ? (
                    <Badge className="bg-success text-white">{t({ en: "Paid", es: "Pagada" })}</Badge>
                  ) : (
                    <Badge variant="outline">{t({ en: "Due Oct 31", es: "Vence el 31 de oct." })}</Badge>
                  )}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  ${p.membership.amount}
                  {p.membership.paid && p.membership.date ? ` · ${t({ en: "paid", es: "pagada el" })} ${fmt(p.membership.date, lang)}` : ""}
                </p>
                {!p.membership.paid && (
                  <Button className="mt-3 w-full" size="lg">
                    <CreditCard /> {t({ en: "Pay with Zeffy", es: "Pagar con Zeffy" })}
                  </Button>
                )}
                <p className="mt-2 text-xs text-muted-foreground">
                  {t({ en: "Need help with the cost? Scholarships are available. Just ask.", es: "¿Necesita ayuda con el costo? Hay becas disponibles. Solo pregúntenos." })}
                </p>
              </div>
              <a href="/events" className="flex items-center gap-3 rounded-xl border p-3 text-sm transition-colors hover:bg-muted">
                <Ticket className="size-4 text-brand-teal" />
                <span className="flex-1">
                  <span className="block font-medium">{t({ en: "SHINE Gala 2026 tickets", es: "Boletos para la Gala SHINE 2026" })}</span>
                  <span className="text-xs text-muted-foreground">{t({ en: "Nov 14 · Downtown Houston · $150", es: "14 de nov. · Downtown Houston · $150" })}</span>
                </span>
                <ExternalLink className="size-3.5 text-muted-foreground" />
              </a>
              <a href="/donate" className="flex items-center gap-3 rounded-xl border p-3 text-sm transition-colors hover:bg-muted">
                <HeartHandshake className="size-4 text-brand-teal" />
                <span className="flex-1 font-medium">{t({ en: "Donate to the Scholarship Fund", es: "Donar al Fondo de Becas" })}</span>
                <ExternalLink className="size-3.5 text-muted-foreground" />
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-[15px] font-semibold">{t({ en: "Upcoming events", es: "Próximos eventos" })}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {p.events.map((e) => (
                <div key={e.id} className="flex items-center gap-3">
                  <div className="grid w-11 shrink-0 place-items-center rounded-lg bg-accent py-1 text-accent-foreground">
                    <span className="text-[10px] font-semibold uppercase">{fmt(e.date, lang, { month: "short" }).replace(".", "")}</span>
                    <span className="text-base leading-none font-semibold">{fmt(e.date, lang, { day: "numeric" })}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{e.name}</p>
                    <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                      <MapPin className="size-3" /> {e.location}
                    </p>
                  </div>
                  <Badge variant="secondary">{e.audience === "Families" ? t({ en: "Family", es: "Familiar" }) : t({ en: `For ${g}`, es: `Para ${g}` })}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-accent/50">
            <CardContent className="space-y-1 text-sm">
              <p className="font-semibold">{t({ en: "Questions?", es: "¿Preguntas?" })}</p>
              <p className="text-muted-foreground">
                {t({ en: "Reply to any SHINE email or text, and our team will get back to you within one business day. Hablamos español.", es: "Responda a cualquier correo o mensaje de SHINE y nuestro equipo le contestará en un día hábil. We speak English too." })}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={!!signing} onOpenChange={(o) => !o && setSigning(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{active ? (lang === "es" ? active.es : active.en) : ""}</DialogTitle>
            <DialogDescription>{active ? (lang === "es" ? active.descEs : active.descEn) : ""}</DialogDescription>
          </DialogHeader>
          <div className="max-h-40 overflow-y-auto rounded-lg bg-muted/60 p-3 text-xs leading-relaxed text-muted-foreground">
            {t({
              en: `I give permission for my daughter, ${g}, to attend the STEM Saturday: Space City Missions field trip on November 7, 2026, including bus transportation from Energy Institute HS to Clear Lake and back. SGSF staff and background-checked volunteers will supervise at all times. In an emergency, I authorize SGSF staff to seek medical care if I cannot be reached.`,
              es: `Doy permiso para que mi hija, ${g}, asista a la excursión STEM Saturday: Space City Missions el 7 de noviembre de 2026, incluido el transporte en autobús desde Energy Institute HS hasta Clear Lake y de regreso. El personal de SGSF y voluntarios con verificación de antecedentes supervisarán en todo momento. En caso de emergencia, autorizo al personal de SGSF a buscar atención médica si no pueden comunicarse conmigo.`,
            })}
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="sig" className="text-sm font-medium">{t({ en: "Type your full name to sign", es: "Escriba su nombre completo para firmar" })}</label>
            <Input id="sig" value={typedName} onChange={(e) => setTypedName(e.target.value)} placeholder={p.parentFull} className="h-10 font-[cursive] text-lg" />
          </div>
          <label className="flex items-start gap-2 text-sm">
            <Checkbox checked={agree} onCheckedChange={(v) => setAgree(!!v)} className="mt-0.5" />
            {t({ en: `I am ${g}'s parent or legal guardian and I agree.`, es: `Soy el padre, la madre o tutor legal de ${g} y estoy de acuerdo.` })}
          </label>
          <DialogFooter>
            <Button size="lg" disabled={typedName.trim().length < 3 || !agree} onClick={sign}>
              <FileSignature /> {t({ en: "Sign", es: "Firmar" })}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

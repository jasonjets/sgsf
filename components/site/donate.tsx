"use client";

import { useState } from "react";
import { CreditCard, Heart, Lock, Ticket } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useT } from "@/components/providers/language";
import { fmtDate, usd } from "@/lib/format";
import { cn } from "@/lib/utils";
import { PageHero, Section } from "./bits";
import { trackConversion } from "./track";
import type { SiteEvent } from "./data";

const AMOUNTS = [25, 50, 100, 250, 500];

export function Donate({ gala }: { gala: SiteEvent }) {
  const t = useT();
  const [freq, setFreq] = useState<"once" | "monthly">("monthly");
  const [amount, setAmount] = useState<number | null>(50);
  const [custom, setCustom] = useState("");
  const value = amount ?? (Number(custom) || 0);

  const openZeffy = (what: string, params: Record<string, string | number> = {}) => {
    trackConversion("donate_submit", { what, ...params });
    toast(t({ en: "On the live site this opens Zeffy's secure checkout.", es: "En el sitio real, esto abre el pago seguro de Zeffy." }), {
      description: t({ en: "Zeffy charges SGSF no platform or card fees.", es: "Zeffy no cobra comisiones de plataforma ni de tarjeta a SGSF." }),
    });
  };

  return (
    <>
      <PageHero
        eyebrow={t({ en: "Donate", es: "Donar" })}
        title={t({ en: "Your gift puts a girl in the room where STEM happens.", es: "Tu donación pone a una niña donde sucede STEM." })}
        lead={t({
          en: "Gifts fund mentors, STEM Saturdays, scholarships and internships. SGSF uses Zeffy, so 100% of your gift reaches the girls.",
          es: "Las donaciones financian mentores, STEM Saturdays, becas y pasantías. SGSF usa Zeffy, así que el 100% de tu donación llega a las niñas.",
        })}
      />
      <Section className="-mt-4">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Zeffy-style donation form (placeholder for the real embed) */}
          <div className="rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <p className="text-lg font-semibold">{t({ en: "Give to SUPERGirls SHINE", es: "Dona a SUPERGirls SHINE" })}</p>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Lock className="size-3.5" /> Zeffy
              </span>
            </div>
            <div className="mt-6 grid grid-cols-2 rounded-full bg-muted p-1 text-sm font-medium" role="radiogroup" aria-label={t({ en: "Frequency", es: "Frecuencia" })}>
              {(["once", "monthly"] as const).map((f) => (
                <button
                  key={f}
                  role="radio"
                  aria-checked={freq === f}
                  onClick={() => setFreq(f)}
                  className={cn("rounded-full py-2 transition-colors", freq === f ? "bg-background text-foreground shadow-sm" : "text-muted-foreground")}
                >
                  {f === "once" ? t({ en: "One-time", es: "Única vez" }) : t({ en: "Monthly", es: "Mensual" })}
                </button>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {AMOUNTS.map((a) => (
                <button
                  key={a}
                  onClick={() => {
                    setAmount(a);
                    setCustom("");
                  }}
                  className={cn(
                    "h-12 rounded-xl border text-base font-semibold tabular transition-colors",
                    amount === a ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary/50",
                  )}
                >
                  {usd(a)}
                </button>
              ))}
              <label className={cn("relative flex h-12 items-center rounded-xl border", amount === null && "border-primary ring-2 ring-primary/20")}>
                <span className="pl-3 text-muted-foreground">$</span>
                <input
                  inputMode="numeric"
                  placeholder={t({ en: "Other", es: "Otro" })}
                  value={custom}
                  onFocus={() => setAmount(null)}
                  onChange={(e) => setCustom(e.target.value.replace(/[^\d]/g, ""))}
                  className="w-full bg-transparent px-1 text-base font-semibold outline-none"
                  aria-label={t({ en: "Other amount", es: "Otra cantidad" })}
                />
              </label>
            </div>
            <Button
              size="lg"
              className="mt-6 h-12 w-full rounded-full bg-brand-teal text-base text-white hover:bg-brand-teal/90"
              disabled={value <= 0}
              onClick={() => openZeffy("donation", { amount: value, frequency: freq })}
            >
              <Heart className="fill-current" />
              {t({ en: "Donate", es: "Donar" })} {value > 0 ? usd(value) : ""}
              {freq === "monthly" ? t({ en: " / month", es: " / mes" }) : ""}
            </Button>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              {t({
                en: "100% goes to SGSF. Zeffy is free for nonprofits; you may leave Zeffy an optional tip at checkout. Tax receipt sent instantly.",
                es: "El 100% llega a SGSF. Zeffy es gratuito para organizaciones sin fines de lucro; puedes dejarle a Zeffy una propina opcional al pagar. Recibo de impuestos al instante.",
              })}
            </p>
            <p className="mt-2 text-center text-[11px] text-muted-foreground/70">
              {t({ en: "Prototype: the live site embeds SGSF's Zeffy form here.", es: "Prototipo: el sitio real inserta aquí el formulario de Zeffy de SGSF." })}
            </p>
          </div>

          <div className="space-y-4">
            <div id="gala" className="scroll-mt-24 overflow-hidden rounded-3xl bg-[var(--brand-petrol-deep)] p-7 text-white">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-sun px-2.5 py-0.5 text-xs font-semibold text-[var(--brand-petrol-deep)]">
                <Ticket className="size-3.5" /> {fmtDate(gala.date, "long")}
              </p>
              <p className="mt-4 text-2xl font-semibold">{gala.name}</p>
              <p className="mt-1 text-sm text-white/75">{gala.location}</p>
              <div className="mt-5 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-white/70">{t({ en: "Individual ticket", es: "Boleto individual" })}</p>
                  <p className="text-lg font-semibold">{usd(150)}</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-white/70">{t({ en: "Table of 8", es: "Mesa de 8" })}</p>
                  <p className="text-lg font-semibold">{usd(2500)}</p>
                </div>
              </div>
              <Button className="mt-5 h-11 w-full rounded-full bg-white text-[var(--brand-petrol)] hover:bg-white/90" onClick={() => openZeffy("gala_ticket")}>
                {t({ en: "Get tickets on Zeffy", es: "Comprar boletos en Zeffy" })}
              </Button>
            </div>
            <div className="rounded-3xl border bg-card p-7">
              <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
                <CreditCard className="size-5" />
              </span>
              <p className="mt-4 text-lg font-semibold">{t({ en: "2026–27 program membership", es: "Membresía del programa 2026–27" })}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {t({
                  en: "For enrolled families. Pay securely through Zeffy, or from your parent portal.",
                  es: "Para familias inscritas. Paga de forma segura con Zeffy o desde tu portal para padres.",
                })}
              </p>
              <Button variant="outline" className="mt-5 h-11 w-full rounded-full" onClick={() => openZeffy("membership")}>
                {t({ en: "Pay membership", es: "Pagar membresía" })}
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

"use client";

import Link from "next/link";
import { Sunburst } from "@/components/brand/sunburst";
import { useT } from "@/components/providers/language";
import { SITE_NAV } from "./site-header";

export function SiteFooter() {
  const t = useT();
  return (
    <footer className="relative overflow-hidden bg-[var(--brand-petrol-deep)] text-white/80">
      <Sunburst className="pointer-events-none absolute -right-24 -bottom-24 size-96 opacity-[0.07]" showLabel={false} />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-full bg-white">
              <Sunburst className="size-11" />
            </span>
            <p className="text-lg font-semibold text-white">
              SUPER<span className="text-brand-teal">Girls</span> SHINE Foundation
            </p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            {t({
              en: "Expanding STEM opportunities for Houston girls ages 10–17 through mentorship, scholarships and internships, since 2016.",
              es: "Ampliamos las oportunidades en STEM para niñas de Houston de 10 a 17 años con mentorías, becas y pasantías, desde 2016.",
            })}
          </p>
          <p className="mt-4 text-xs text-white/55">
            {t({ en: "SUPERGirls SHINE Foundation is a 501(c)(3) nonprofit. Gifts are tax-deductible as allowed by law.", es: "SUPERGirls SHINE Foundation es una organización sin fines de lucro 501(c)(3). Las donaciones son deducibles de impuestos según la ley." })}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-white uppercase">{t({ en: "Explore", es: "Explora" })}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {SITE_NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">{t(n.label)}</Link>
              </li>
            ))}
            <li><Link href="/donate" className="hover:text-white">{t({ en: "Donate", es: "Donar" })}</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-white uppercase">{t({ en: "Members", es: "Miembros" })}</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/login" className="hover:text-white">{t({ en: "Girls' portal", es: "Portal de niñas" })}</Link></li>
            <li><Link href="/login" className="hover:text-white">{t({ en: "Mentor portal", es: "Portal de mentores" })}</Link></li>
            <li><Link href="/login" className="hover:text-white">{t({ en: "Parents & guardians", es: "Padres y tutores" })}</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-white uppercase">{t({ en: "Connect", es: "Conecta" })}</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Houston, Texas</li>
            <li><a href="#" className="hover:text-white">Instagram</a> · <a href="#" className="hover:text-white">Facebook</a></li>
            <li><a href="#" className="hover:text-white">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 SUPERGirls SHINE Foundation</p>
          <p>
            {t({ en: "Donations securely processed by Zeffy — 100% goes to SGSF.", es: "Donaciones procesadas de forma segura por Zeffy: el 100% llega a SGSF." })} · {t({ en: "Site by", es: "Sitio por" })}{" "}
            <Link href="/pitch" className="font-medium text-white/70 hover:text-white">Blackshore</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

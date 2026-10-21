"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays, ClipboardCheck, CreditCard, GraduationCap, Home, MessageCircle, ShieldCheck, Sparkles, Timer, Users,
} from "lucide-react";
import { Wordmark } from "@/components/brand/sunburst";
import { LangToggle } from "@/components/common/lang-toggle";
import { RoleSwitcher, type RoleKey } from "@/components/common/role-switcher";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { SampleBadge } from "@/components/dash/sample-badge";
import { useT } from "@/components/providers/language";
import { cn } from "@/lib/utils";

type NavItem = { href: string; label: { en: string; es: string }; icon: React.ComponentType<{ className?: string }> };

const NAV: Record<Exclude<RoleKey, "admin">, NavItem[]> = {
  mentee: [
    { href: "#top", label: { en: "Home", es: "Inicio" }, icon: Home },
    { href: "#checkin", label: { en: "Check-in", es: "Reporte" }, icon: ClipboardCheck },
    { href: "#mentor", label: { en: "Mentor", es: "Mentora" }, icon: MessageCircle },
    { href: "#events", label: { en: "Events", es: "Eventos" }, icon: CalendarDays },
    { href: "#journey", label: { en: "My STEM", es: "Mi STEM" }, icon: Sparkles },
  ],
  mentor: [
    { href: "#top", label: { en: "Home", es: "Inicio" }, icon: Home },
    { href: "#mentees", label: { en: "Mentees", es: "Mentoradas" }, icon: Users },
    { href: "#log", label: { en: "Log time", es: "Registrar" }, icon: Timer },
    { href: "#messages", label: { en: "Messages", es: "Mensajes" }, icon: MessageCircle },
    { href: "#onboarding", label: { en: "Onboarding", es: "Requisitos" }, icon: ShieldCheck },
  ],
  parent: [
    { href: "#top", label: { en: "Home", es: "Inicio" }, icon: Home },
    { href: "#progress", label: { en: "Progress", es: "Progreso" }, icon: GraduationCap },
    { href: "#payments", label: { en: "Payments", es: "Pagos" }, icon: CreditCard },
    { href: "#consents", label: { en: "Consents", es: "Permisos" }, icon: ShieldCheck },
    { href: "#messages", label: { en: "Messages", es: "Mensajes" }, icon: MessageCircle },
  ],
};

export function roleFromPath(pathname: string): Exclude<RoleKey, "admin"> {
  if (pathname.startsWith("/portal/mentor")) return "mentor";
  if (pathname.startsWith("/portal/parent")) return "parent";
  return "mentee";
}

export function PortalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const role = roleFromPath(pathname);
  const t = useT();
  const nav = NAV[role];

  return (
    <div id="top" className="min-h-dvh bg-background pb-20 md:pb-0">
      <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4">
          <Link href={`/portal/${role}`} className="shrink-0" aria-label="SHINE portal home">
            <Wordmark compact className="[&_svg]:size-8" />
          </Link>
          <nav className="ml-4 hidden items-center gap-1 md:flex">
            {nav.slice(1).map((item) => (
              <a key={item.href} href={item.href} className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                {t(item.label)}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1.5">
            <SampleBadge className="hidden lg:inline-flex" />
            {role === "parent" && <LangToggle />}
            <RoleSwitcher current={role} />
            <ThemeToggle className="hidden sm:inline-flex" />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-5 sm:py-8">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 backdrop-blur md:hidden" aria-label="Portal sections">
        <ul className="mx-auto grid max-w-md grid-cols-5">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={cn("flex flex-col items-center gap-0.5 py-2 text-[10px] font-medium text-muted-foreground hover:text-foreground")}>
                <item.icon className="size-5" />
                {t(item.label)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

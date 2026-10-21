"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Heart, Menu, X } from "lucide-react";
import { Wordmark } from "@/components/brand/sunburst";
import { LangToggle } from "@/components/common/lang-toggle";
import { ButtonLink } from "@/components/common/button-link";
import { useT } from "@/components/providers/language";
import { trackConversion } from "./track";
import { cn } from "@/lib/utils";

export const SITE_NAV = [
  { href: "/programs", label: { en: "Programs", es: "Programas" } },
  { href: "/get-involved", label: { en: "Get involved", es: "Participa" } },
  { href: "/events", label: { en: "Events", es: "Eventos" } },
  { href: "/about", label: { en: "About", es: "Nosotros" } },
];

export function SiteHeader() {
  const t = useT();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="SUPERGirls SHINE Foundation home" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <nav className="ml-6 hidden items-center gap-1 lg:flex">
          {SITE_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                pathname.startsWith(item.href) ? "text-primary" : "text-foreground/75",
              )}
            >
              {t(item.label)}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 md:flex">
          <LangToggle />
          <ButtonLink href="/login" variant="ghost" size="lg">
            {t({ en: "Portal login", es: "Portal" })}
          </ButtonLink>
          <ButtonLink
            href="/donate"
            size="lg"
            className="rounded-full bg-brand-teal px-4 text-white hover:bg-brand-teal/90"
            onClick={() => trackConversion("donate_click", { location: "header" })}
          >
            <Heart className="fill-current" /> {t({ en: "Donate", es: "Donar" })}
          </ButtonLink>
        </div>
        <button
          className="ml-auto grid size-10 place-items-center rounded-full hover:bg-accent md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t bg-background px-4 pt-2 pb-5 md:hidden">
          <nav className="flex flex-col">
            {SITE_NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b py-3 text-base font-medium">
                {t(item.label)}
              </Link>
            ))}
            <Link href="/login" onClick={() => setOpen(false)} className="border-b py-3 text-base font-medium">
              {t({ en: "Portal login", es: "Portal" })}
            </Link>
          </nav>
          <div className="mt-4 flex items-center justify-between gap-3">
            <LangToggle />
            <ButtonLink
              href="/donate"
              size="lg"
              className="rounded-full bg-brand-teal px-5 text-white hover:bg-brand-teal/90"
              onClick={() => {
                setOpen(false);
                trackConversion("donate_click", { location: "mobile_menu" });
              }}
            >
              <Heart className="fill-current" /> {t({ en: "Donate", es: "Donar" })}
            </ButtonLink>
          </div>
        </div>
      )}
      {/* Narrow tablet: nav links between md and lg */}
      <nav className="hidden items-center justify-center gap-1 border-t border-border/50 py-1.5 md:flex lg:hidden">
        {SITE_NAV.map((item) => (
          <Link key={item.href} href={item.href} className="rounded-full px-3 py-1 text-sm font-medium text-foreground/75 hover:bg-accent">
            {t(item.label)}
          </Link>
        ))}
      </nav>
    </header>
  );
}

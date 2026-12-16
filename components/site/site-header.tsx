"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Heart, Menu, X } from "lucide-react";
import { Wordmark } from "@/components/brand/sunburst";
import { mainNav, site } from "@/content/site";
import { trackConversion } from "@/lib/track";
import { cn } from "@/lib/utils";

function DonateButton({ location, className, onClick }: { location: string; className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/donate"
      onClick={() => {
        trackConversion("donate_click", { location });
        onClick?.();
      }}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full bg-brand-teal px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0b6363] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
        className,
      )}
    >
      <Heart className="size-4 fill-current" aria-hidden /> Donate
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      {site.announcement && (
        <div className="bg-[var(--brand-petrol-deep)] px-4 py-2 text-center text-sm text-white/90">
          {site.announcement.text}{" "}
          <Link href={site.announcement.href} className="inline-flex items-center gap-1 font-semibold text-white underline-offset-4 hover:underline">
            {site.announcement.cta} <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      )}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center gap-4 px-4 sm:px-6">
          <Link href="/" className="shrink-0">
            <Wordmark />
          </Link>
          <nav aria-label="Main" className="ml-8 hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  isActive(item.href) ? "text-primary" : "text-foreground/80",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto hidden items-center gap-3 lg:flex">
            <Link href="/get-involved#mentor" className="rounded-full px-3 py-2 text-[15px] font-medium text-foreground/80 hover:bg-accent">
              Become a mentor
            </Link>
            <DonateButton location="header" />
          </div>
          <div className="ml-auto flex items-center gap-2 lg:hidden">
            <DonateButton location="header_mobile" className="h-9 px-4" />
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full hover:bg-accent"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Main" className="border-t bg-background px-4 pt-2 pb-6 lg:hidden">
            <ul>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="flex items-center justify-between border-b py-3.5 text-lg font-medium"
                  >
                    {item.label} <ArrowRight className="size-4 text-muted-foreground" aria-hidden />
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/get-involved#mentor" className="flex items-center justify-between border-b py-3.5 text-lg font-medium">
                  Become a mentor <ArrowRight className="size-4 text-muted-foreground" aria-hidden />
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}

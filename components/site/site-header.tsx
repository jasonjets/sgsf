"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Heart, Menu, X } from "lucide-react";
import { Wordmark } from "@/components/brand/sunburst";
import type { NavItem } from "@/content/types";
import { mainNav, site } from "@/content/site";
import { trackConversion } from "@/lib/track";
import { cn } from "@/lib/utils";

const focusRing = "focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";

function GivingButton({ location, className, onClick }: { location: string; className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/donate"
      onClick={() => {
        trackConversion("donate_click", { location });
        onClick?.();
      }}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full bg-brand-teal px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0b6363]",
        focusRing,
        className,
      )}
    >
      <Heart className="size-4 fill-current" aria-hidden /> Giving
    </Link>
  );
}

function ConnectLink({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <a href={site.connectUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackConversion("connect_click")} className={className}>
      {children ?? "Connect with us"}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Desktop dropdown: a disclosure button (click, Enter/Space, or hover) with a list of links. */
function NavDropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
          active ? "text-primary" : "text-foreground/80",
          focusRing,
        )}
      >
        {item.label}
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden />
      </button>
      <div id={id} hidden={!open} className="absolute top-full left-0 z-50 pt-2">
        <ul className="w-max max-w-80 min-w-56 rounded-2xl border bg-popover p-2 text-popover-foreground shadow-xl">
          {item.children!.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                onClick={() => setOpen(false)}
                className={cn("block rounded-xl px-3.5 py-2.5 text-[15px] font-medium hover:bg-accent hover:text-accent-foreground", focusRing)}
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => {
    const path = href.split("#")[0];
    return pathname === path || pathname.startsWith(`${path}/`);
  };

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
          <nav aria-label="Main" className="ml-6 hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {mainNav.map((item) =>
                item.children && item.children.length > 1 ? (
                  <NavDropdown key={item.href} item={item} active={isActive(item.href)} />
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.children?.[0]?.href ?? item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                        isActive(item.href) ? "text-primary" : "text-foreground/80",
                        focusRing,
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="ml-auto hidden items-center gap-2 lg:flex">
            <ConnectLink
              className={cn(
                "inline-flex h-10 items-center rounded-full border border-primary/30 px-4 text-sm font-semibold text-primary transition-colors hover:bg-accent",
                focusRing,
              )}
            />
            <GivingButton location="header" />
          </div>
          <div className="ml-auto flex items-center gap-2 lg:hidden">
            <GivingButton location="header_mobile" className="h-9 px-4" />
            <button
              type="button"
              className={cn("grid size-10 place-items-center rounded-full hover:bg-accent", focusRing)}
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
          <nav id="mobile-menu" aria-label="Main" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t bg-background px-4 pt-2 pb-6 lg:hidden">
            <ul>
              {mainNav.map((item) => (
                <li key={item.href} className="border-b">
                  {item.children && item.children.length > 1 ? (
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                        {item.label}
                        <ChevronDown className="size-5 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden />
                      </summary>
                      <ul className="pb-3 pl-3">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} onClick={() => setOpen(false)} className="block py-2.5 text-base text-foreground/80">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link
                      href={item.children?.[0]?.href ?? item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-3.5 text-lg font-medium"
                    >
                      {item.label} <ArrowRight className="size-4 text-muted-foreground" aria-hidden />
                    </Link>
                  )}
                </li>
              ))}
              <li className="border-b">
                <ConnectLink className="flex items-center justify-between py-3.5 text-lg font-medium">
                  Connect with us <ArrowRight className="size-4 text-muted-foreground" aria-hidden />
                </ConnectLink>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}

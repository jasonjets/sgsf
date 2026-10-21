"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Menu, Search } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { RoleSwitcher } from "@/components/common/role-switcher";
import { SampleBadge } from "@/components/dash/sample-badge";
import { Sunburst } from "@/components/brand/sunburst";
import { ADMIN_NAV } from "./admin-nav";
import { cn } from "@/lib/utils";

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-5 px-3 py-4">
      {ADMIN_NAV.map((section) => (
        <div key={section.group}>
          <p className="mb-1.5 px-2 text-[10px] font-semibold tracking-[0.18em] text-sidebar-foreground/50 uppercase">{section.group}</p>
          <ul className="space-y-0.5">
            {section.items.map((item) => {
              const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors",
                      active ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground shadow-[inset_3px_0_0_var(--sidebar-primary)]" : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                    )}
                  >
                    <item.icon className="size-4 shrink-0" />
                    <span className="flex-1">{item.label}</span>
                    {"badge" in item && item.badge && (
                      <span className="rounded-full bg-sidebar-primary px-1.5 text-[10px] font-semibold text-sidebar-primary-foreground">{item.badge}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Brand() {
  return (
    <Link href="/admin" className="flex items-center gap-2.5 px-5 pt-5 pb-2">
      <span className="grid size-10 place-items-center rounded-full bg-white">
        <Sunburst className="size-9" />
      </span>
      <span className="leading-tight text-sidebar-foreground">
        <span className="block text-sm font-semibold">SUPERGirls SHINE</span>
        <span className="block text-[11px] text-sidebar-foreground/60">Mission Control</span>
      </span>
    </Link>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-dvh bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col overflow-y-auto bg-sidebar lg:flex">
        <Brand />
        <NavList />
        <div className="mt-auto p-4">
          <div className="rounded-xl bg-sidebar-accent/70 p-3 text-xs text-sidebar-foreground/80">
            <p className="font-semibold text-sidebar-accent-foreground">Powered by Blackshore</p>
            <p className="mt-0.5">Retainer: hosting, integrations & monthly insights.</p>
          </div>
        </div>
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64 bg-sidebar p-0 text-sidebar-foreground">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <Brand />
          <NavList onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="lg:pl-60">
        <header className="no-print sticky top-0 z-20 flex h-14 items-center gap-2 border-b bg-background/85 px-4 backdrop-blur sm:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open navigation">
            <Menu className="size-5" />
          </Button>
          <div className="relative hidden max-w-sm flex-1 md:block">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search girls, donors, mentors…"
              className="h-9 w-full rounded-full border bg-muted/50 pr-3 pl-9 text-sm outline-none focus:border-ring focus:ring-3 focus:ring-ring/30"
            />
          </div>
          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <SampleBadge className="hidden sm:inline-flex" />
            <RoleSwitcher current="admin" />
            <ThemeToggle />
            <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
              <Bell className="size-4" />
              <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-destructive" />
            </Button>
            <Avatar className="size-8">
              <AvatarFallback className="bg-primary text-xs text-primary-foreground">LG</AvatarFallback>
            </Avatar>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:py-8">{children}</main>
      </div>
    </div>
  );
}

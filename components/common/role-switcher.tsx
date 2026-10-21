"use client";

import { useRouter } from "next/navigation";
import { ChevronDown, GraduationCap, Handshake, Shield, Users } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, DropdownMenuGroup } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export const ROLES = [
  { key: "admin", label: "Admin (Loretta)", href: "/admin", icon: Shield },
  { key: "mentee", label: "Mentee (Maya)", href: "/portal/mentee", icon: GraduationCap },
  { key: "mentor", label: "Mentor (Angela)", href: "/portal/mentor", icon: Handshake },
  { key: "parent", label: "Parent (Monique)", href: "/portal/parent", icon: Users },
] as const;

export type RoleKey = (typeof ROLES)[number]["key"];

export function RoleSwitcher({ current, className }: { current: RoleKey; className?: string }) {
  const router = useRouter();
  const active = ROLES.find((r) => r.key === current)!;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-full border border-dashed border-brand-teal/60 bg-brand-teal/10 px-3 text-xs font-medium text-foreground outline-none hover:bg-brand-teal/20",
          className,
        )}
      >
        <active.icon className="size-3.5" />
        <span className="hidden sm:inline">Demo as:</span> {active.label.split(" ")[0]}
        <ChevronDown className="size-3.5 opacity-60" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Switch demo view</DropdownMenuLabel>
          {ROLES.map((r) => (
            <DropdownMenuItem key={r.key} onClick={() => router.push(r.href)} className={cn(r.key === current && "font-semibold")}>
              <r.icon className="size-4" /> {r.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push("/")}>Public website</DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push("/pitch")}>Pitch walkthrough</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

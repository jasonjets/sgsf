import Link from "next/link";
import { ArrowRight, GraduationCap, Handshake, Mail, MessageSquareText, Shield, Users } from "lucide-react";
import { Sunburst } from "@/components/brand/sunburst";
import { SampleBadge } from "@/components/dash/sample-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata = { title: "Sign in" };

const DEMOS = [
  { href: "/admin", icon: Shield, title: "Admin", who: "Loretta Williams Gurnell", desc: "Mission control: Zeffy fundraising, engagement, campaigns, mentors and impact." },
  { href: "/portal/mentee", icon: GraduationCap, title: "Mentee", who: "Maya Johnson · 10th grade", desc: "Weekly check-in, mentor messages, event tickets and STEM opportunities." },
  { href: "/portal/mentor", icon: Handshake, title: "Mentor", who: "Angela Okafor · Process Engineer", desc: "Mentee check-in status, touchpoint logging, onboarding and safety." },
  { href: "/portal/parent", icon: Users, title: "Parent / Guardian", who: "Monique Johnson", desc: "Progress, Zeffy payments, e-sign consents and mentor visibility. English & Spanish." },
];

export default function LoginPage() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1.15fr]">
      <section className="relative hidden overflow-hidden bg-primary p-10 text-primary-foreground lg:flex lg:flex-col">
        <Sunburst className="absolute -bottom-32 -left-32 size-[560px] opacity-20" showLabel={false} />
        <Link href="/" className="relative flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-full bg-white">
            <Sunburst className="size-11" />
          </span>
          <span className="text-lg font-semibold">SUPERGirls SHINE Foundation</span>
        </Link>
        <div className="relative mt-auto max-w-md">
          <p className="text-3xl leading-tight font-semibold">One home for every SUPERGirl, mentor, family and supporter.</p>
          <p className="mt-3 text-primary-foreground/75">Expanding STEM opportunity for Houston girls since 2016.</p>
        </div>
      </section>

      <section className="flex flex-col justify-center px-4 py-10 sm:px-10">
        <div className="mx-auto w-full max-w-xl">
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <Link href="/" className="flex items-center gap-2">
              <Sunburst className="size-10" />
              <span className="font-semibold">SUPERGirls SHINE</span>
            </Link>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Sign in to SHINE</h1>
          <p className="mt-1 text-sm text-muted-foreground">We&apos;ll email you a secure sign-in link. No password needed.</p>
          <form className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-end">
            <div className="grid flex-1 gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" className="h-10" />
            </div>
            <Button type="button" size="lg" className="h-10">
              <Mail /> Email me a link
            </Button>
          </form>

          <div className="mt-8 mb-3 flex items-center gap-3">
            <p className="text-xs font-semibold tracking-[0.16em] text-brand-teal uppercase">Demo as</p>
            <span className="h-px flex-1 bg-border" />
            <SampleBadge />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {DEMOS.map((d) => (
              <Link key={d.href} href={d.href} className="group flex flex-col gap-2 rounded-2xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-brand-teal/60 hover:shadow-md">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-9 place-items-center rounded-xl bg-accent text-accent-foreground">
                    <d.icon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold">{d.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{d.who}</p>
                  </div>
                  <ArrowRight className="ml-auto size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">{d.desc}</p>
              </Link>
            ))}
          </div>
          <Link href="/checkin/ck_demo_maya" className="mt-3 flex items-center gap-3 rounded-2xl border border-dashed border-brand-teal/60 bg-brand-teal/5 p-4 text-sm transition-colors hover:bg-brand-teal/10">
            <MessageSquareText className="size-5 shrink-0 text-brand-teal" />
            <span className="flex-1">
              <span className="block font-semibold">Open a check-in link</span>
              <span className="text-xs text-muted-foreground">What a girl sees when she taps the link in her weekly text or email.</span>
            </span>
            <ArrowRight className="size-4 text-muted-foreground" />
          </Link>
        </div>
      </section>
    </div>
  );
}

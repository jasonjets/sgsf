import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Award, BarChart3, Bot, CalendarCheck, Check, ExternalLink, Globe, HandCoins, Handshake, HeartPulse,
  LayoutDashboard, Link2, Lock, Mail, Megaphone, MessageSquareText, Plug, Server, ShieldCheck, Smartphone, Sparkles, Target, Users, X,
} from "lucide-react";
import { Sunburst } from "@/components/brand/sunburst";
import { HeroBurst } from "@/components/site/hero-burst";
import { cn } from "@/lib/utils";

type Step = { href: string; title: string; show: string; icon: React.ComponentType<{ className?: string }>; newTab?: boolean; tag?: string };

const WALKTHROUGH: Step[] = [
  { href: "/", title: "The new website", show: "Replaces the link tree. Bilingual (EN/ES), Donate through Zeffy, mentor applications, enroll form, conversion tracking for Google Ad Grants.", icon: Globe },
  { href: "/admin", title: "Mission Control", show: "One screen for the whole org: Zeffy revenue, check-in response, alerts that write themselves, and a live activity feed.", icon: LayoutDashboard },
  { href: "/admin/fundraising", title: "Fundraising (Zeffy API)", show: "Revenue by campaign and type, recurring giving, donor retention vs. the ~45% benchmark, lapsed donors, CSV export.", icon: HandCoins },
  { href: "/admin/engagement", title: "Girls' engagement", show: "Weekly and monthly response rates, email vs. SMS, the girls × weeks heatmap and an at-risk list with “notify mentor.”", icon: HeartPulse },
  { href: "/checkin/ck_demo_maya", title: "Live moment: Maya checks in", show: "Open on a phone (or new tab), tap a mood, submit — then watch it land in the admin live feed seconds later.", icon: Smartphone, newTab: true, tag: "Live demo" },
  { href: "/admin/campaigns", title: "AI campaign automations", show: "Pick a campaign type, audience, cadence and tone; AI drafts email + SMS; choose auto-send or review. Sends via Constant Contact + Twilio.", icon: Mail },
  { href: "/admin/mentors", title: "Mentor pipeline", show: "Applied → Screened → Trained → Matched → Active → Closed, with background-check gates and matching suggestions.", icon: Handshake },
  { href: "/admin/consent", title: "Consent Center", show: "Parent e-consent, media release and SMS opt-in per girl. Messaging is blocked until consent is on file; under-13s flagged.", icon: ShieldCheck },
  { href: "/admin/impact", title: "Outcomes & sponsor reports", show: "Progress toward the +25% STEM goal and one-click “Return on Objective” reports for sponsors like Microsoft.", icon: Target },
  { href: "/admin/ask", title: "Ask SGSF", show: "Plain-English questions about your own data, plus board-report and grant-narrative drafts with real numbers.", icon: Sparkles, tag: "AI" },
  { href: "/portal/mentee", title: "Mentee portal", show: "Maya's check-in, streak, mentor, events with QR ticket, scholarship application and STEM journey.", icon: Award },
  { href: "/portal/mentor", title: "Mentor portal", show: "Angela's mentees, touchpoint logging, hours, onboarding checklist and staff-visible messaging.", icon: Handshake },
  { href: "/portal/parent", title: "Parent portal", show: "Participation summary, Zeffy membership payments, e-consent — available in Spanish.", icon: Users },
];

const RESEARCH = [
  {
    icon: MessageSquareText,
    stat: "82%",
    title: "Teens answer texts",
    body: "In a peer-reviewed study of 14–18-year-olds, 82% replied to an automated SMS at least once. Every source points the same way: teens respond to texts far more than email.",
    so: "Two-way SMS check-ins, piloted against email, measured in the dashboard.",
  },
  {
    icon: Mail,
    stat: "Opens only",
    title: "Reply tracking in Constant Contact's API",
    body: "Constant Contact v3 reports opens and clicks but not replies, and its API can't create or send SMS campaigns.",
    so: "SHINE check-in links capture real responses; Twilio handles texting. Constant Contact keeps doing email.",
  },
  {
    icon: Handshake,
    stat: "6",
    title: "Standards of effective mentoring",
    body: "MENTOR's Elements of Effective Practice: recruitment, screening, training, matching, monitoring & support, closure.",
    so: "A mentor pipeline with background-check and training gates, and platform-only, staff-visible messaging.",
  },
  {
    icon: ShieldCheck,
    stat: "<13",
    title: "Girls under 13 need extra care",
    body: "SHINE serves girls as young as 10. Most nonprofits are exempt from COPPA, but the FTC recommends following it anyway.",
    so: "A Consent Center: parent e-consent, media release, SMS opt-in, under-13 flags.",
  },
  {
    icon: HandCoins,
    stat: "~45%",
    title: "Average donor retention",
    body: "Roughly 45% of donors give again year to year; only ~20% of first-time donors make a second gift (vendor benchmarks, directional).",
    so: "Retention dashboard, lapsed-donor list and an automated second-gift journey.",
  },
  {
    icon: Megaphone,
    stat: "$10K/mo",
    title: "Free Google search ads",
    body: "Qualifying 501(c)(3)s can get up to $10,000/month in Google Ad Grants; the average account uses only ~$300. Conversion tracking is required.",
    so: "The site ships with conversion events; Ad Grant management is part of the retainer.",
  },
];

const RETAINER = [
  { icon: Server, t: "Hosting & uptime", d: "Fast, secure hosting on Vercel with monitoring and backups." },
  { icon: Plug, t: "Integrations upkeep", d: "Zeffy, Constant Contact and Twilio kept connected as their APIs change." },
  { icon: Bot, t: "AI automations", d: "Campaigns, sponsor reports and board drafts tuned to SHINE's voice." },
  { icon: Megaphone, t: "Google Ad Grant management", d: "Keywords, conversions and compliance to keep the $10K/mo grant working." },
  { icon: BarChart3, t: "Monthly analytics review", d: "A working session with Loretta: what moved, what to try next." },
  { icon: Sparkles, t: "Quarterly new features", d: "A roadmap we build together, shipped every quarter." },
  { icon: Lock, t: "Security & data protection", d: "Access controls, consent records and backups for girls' data." },
];

const PHASES = [
  { n: 1, t: "Foundation", items: ["Bilingual website (replaces link tree)", "Girl / mentor / parent portal", "Zeffy fundraising dashboard", "AI email automation via Constant Contact"] },
  { n: 2, t: "Engagement & safety", items: ["Two-way SMS check-ins (Twilio)", "Mentor pipeline & matching", "Consent Center & e-signatures", "Events with QR check-in"] },
  { n: 3, t: "Impact & intelligence", items: ["Outcomes & mission goal tracker", "Sponsor impact reports", "Ask SGSF AI assistant", "Scholarship review workflow"] },
];

function Kicker({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-xs font-semibold tracking-[0.22em] text-brand-teal uppercase", className)}>{children}</p>;
}

export function Pitch() {
  return (
    <div className="min-h-dvh bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[var(--brand-petrol-deep)]/95 text-white backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <span className="grid size-8 place-items-center rounded-full bg-white">
            <Sunburst className="size-7" />
          </span>
          <p className="truncate text-sm font-medium">
            <span className="hidden text-white/60 sm:inline">Blackshore <span className="text-white/40">×</span> </span>SUPERGirls SHINE
          </p>
          <nav className="ml-auto flex items-center gap-1 text-sm">
            <a href="#walkthrough" className="hidden rounded-full px-3 py-1.5 text-white/75 hover:bg-white/10 hover:text-white sm:block">Demo</a>
            <a href="#retainer" className="hidden rounded-full px-3 py-1.5 text-white/75 hover:bg-white/10 hover:text-white sm:block">Retainer</a>
            <a href="#roadmap" className="hidden rounded-full px-3 py-1.5 text-white/75 hover:bg-white/10 hover:text-white sm:block">Roadmap</a>
            <Link href="/admin" className="ml-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-teal whitespace-nowrap px-3.5 py-1.5 font-medium text-white hover:bg-brand-teal/90">
              Open demo <ArrowUpRight className="size-3.5" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[var(--brand-petrol)] px-4 text-white sm:px-6">
        <div aria-hidden className="pointer-events-none absolute -top-32 -right-32 size-[640px] rounded-full bg-brand-teal/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Kicker>Proposal · October 2026</Kicker>
            <h1 className="mt-5 text-4xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-6xl">
              A digital home for <span className="text-brand-teal">SUPERGirls SHINE</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              One platform for the website, the girls, the mentors and the money, so Loretta&rsquo;s team spends less time stitching spreadsheets and more time with girls.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#walkthrough" className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-medium text-[var(--brand-petrol)] hover:bg-white/90">
                Start the walkthrough <ArrowRight className="size-4" />
              </a>
              <Link href="/" className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 px-6 font-medium text-white hover:bg-white/10">
                See the website
              </Link>
            </div>
            <p className="mt-8 text-sm text-white/55">Proposal by Blackshore · prototype running on sample data</p>
          </div>
          <div className="mx-auto aspect-square w-full max-w-[380px]">
            <HeroBurst />
          </div>
        </div>
      </section>

      {/* Today vs tomorrow */}
      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <Kicker>Today vs. tomorrow</Kicker>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">From a link tree to a platform that runs the program.</h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <div className="rounded-3xl border bg-card p-7">
              <p className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                <Link2 className="size-3.5" /> Today
              </p>
              <ul className="mt-6 space-y-3.5">
                {[
                  "A link tree pointing to separate sites",
                  "Zeffy data lives in Zeffy; no single view of giving",
                  "Weekly emails go out, but replies are counted by hand",
                  "No way to see which girls are quietly drifting away",
                  "Mentor screening, consents and sponsor reports in scattered files",
                ].map((x) => (
                  <li key={x} className="flex gap-3 text-muted-foreground">
                    <X className="mt-0.5 size-5 shrink-0 text-destructive/70" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-[var(--brand-petrol)] p-7 text-white">
              <HeroBurst className="pointer-events-none absolute -right-20 -bottom-20 size-72 opacity-20" label="" />
              <p className="relative inline-flex items-center gap-2 rounded-full bg-brand-teal px-3 py-1 text-xs font-semibold">
                <Sparkles className="size-3.5" /> With Blackshore
              </p>
              <ul className="relative mt-6 space-y-3.5">
                {[
                  "A bilingual website and portals for girls, mentors and parents",
                  "Real-time Zeffy dashboard: revenue, donors, retention, campaigns",
                  "Check-ins by text or email, with response rates calculated automatically",
                  "At-risk alerts that reach mentors within days",
                  "AI-written campaigns, sponsor reports and board updates from live data",
                ].map((x) => (
                  <li key={x} className="flex gap-3 text-white/90">
                    <Check className="mt-0.5 size-5 shrink-0 text-brand-teal" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Walkthrough */}
      <section id="walkthrough" className="scroll-mt-14 bg-secondary/60 px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <Kicker>Demo walkthrough</Kicker>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">Thirteen stops, in order.</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Tip: open the admin Overview on the big screen, then do step 5 on a phone. The check-in appears in the live feed within seconds.
          </p>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WALKTHROUGH.map((s, i) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  target={s.newTab ? "_blank" : undefined}
                  className={cn(
                    "group flex h-full flex-col rounded-2xl border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-brand-teal/60 hover:shadow-lg",
                    s.newTab && "border-brand-teal/60 ring-2 ring-brand-teal/20",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground tabular">{String(i + 1).padStart(2, "0")}</span>
                    {s.tag && <span className="rounded-full bg-brand-teal/15 px-2.5 py-0.5 text-xs font-semibold text-brand-teal">{s.tag}</span>}
                  </div>
                  <div className="mt-5 flex items-center gap-2">
                    <s.icon className="size-5 text-brand-teal" />
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.show}</p>
                  <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs text-primary">
                    {s.href} {s.newTab ? <ExternalLink className="size-3.5" /> : <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Research */}
      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <Kicker>Why these features</Kicker>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Built on research, not guesses.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {RESEARCH.map((r) => (
              <article key={r.title} className="flex flex-col rounded-2xl border bg-card p-6">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-4xl font-semibold tracking-tight text-primary tabular">{r.stat}</p>
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                    <r.icon className="size-5" />
                  </span>
                </div>
                <h3 className="mt-3 font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
                <p className="mt-4 flex gap-2 border-t pt-4 text-sm font-medium">
                  <ArrowRight className="mt-0.5 size-4 shrink-0 text-brand-teal" /> {r.so}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Retainer */}
      <section id="retainer" className="scroll-mt-14 bg-[var(--brand-petrol-deep)] px-4 py-16 text-white sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Kicker>The retainer</Kicker>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">What Blackshore&rsquo;s retainer covers</h2>
              <p className="mt-4 text-lg text-white/75">
                Not a one-time website. A partner that keeps the platform running, connected and getting smarter every month.
              </p>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-white/80">
                <CalendarCheck className="size-4 text-brand-teal" /> Retainer tiers discussed live
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {RETAINER.map((r) => (
                <li key={r.t} className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                  <r.icon className="size-5 text-brand-teal" />
                  <p className="mt-3 font-semibold">{r.t}</p>
                  <p className="mt-1 text-sm text-white/70">{r.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="scroll-mt-14 px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <Kicker>Phased roadmap</Kicker>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">Value from phase one, more every phase.</h2>
          <ol className="relative mt-12 grid gap-6 lg:grid-cols-3">
            <div aria-hidden className="absolute top-6 right-[16%] left-[16%] hidden border-t-2 border-dashed border-brand-teal/40 lg:block" />
            {PHASES.map((p) => (
              <li key={p.n} className="relative rounded-3xl border bg-card p-7">
                <span className={cn("relative grid size-12 place-items-center rounded-full text-lg font-semibold ring-8 ring-background", p.n === 1 ? "bg-brand-teal text-white" : "bg-primary text-primary-foreground")}>
                  {p.n}
                </span>
                <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">Phase {p.n}</p>
                <h3 className="mt-1 text-xl font-semibold">{p.t}</h3>
                <ul className="mt-5 space-y-2.5">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand-teal" /> {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[var(--brand-petrol)] px-6 py-14 text-center text-white sm:px-12">
          <HeroBurst className="pointer-events-none absolute -top-28 -left-28 size-80 opacity-25" label="" />
          <HeroBurst className="pointer-events-none absolute -right-28 -bottom-28 size-80 opacity-25" label="" />
          <h2 className="relative mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">Let&rsquo;s help every SUPERGirl shine.</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/75">
            Next step: a 30-minute session to confirm priorities for Phase 1 and pick a retainer tier.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/admin" className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-medium text-[var(--brand-petrol)] hover:bg-white/90">
              Explore the dashboard <ArrowRight className="size-4" />
            </Link>
            <Link href="/" className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 px-6 font-medium hover:bg-white/10">
              Explore the website
            </Link>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">Prototype by Blackshore · All people and figures are sample data</p>
      </section>
    </div>
  );
}

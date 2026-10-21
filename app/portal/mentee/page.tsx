import { Award, Briefcase, CalendarDays, Clock, Flame, GraduationCap, MapPin, Sparkles, Ticket, TrendingUp } from "lucide-react";
import { Sunburst } from "@/components/brand/sunburst";
import { Meter } from "@/components/dash/meter";
import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CheckinForm } from "@/components/portal/checkin-form";
import { MessageThread } from "@/components/portal/message-thread";
import { PseudoQr } from "@/components/portal/pseudo-qr";
import { demoData } from "@/lib/data/seed";
import { DEMO_NOW } from "@/lib/demo/constants";
import { girlEngagement } from "@/lib/engagement";
import { fmtDate, fullName, initials } from "@/lib/format";
import { cn } from "@/lib/utils";

export const metadata = { title: "Maya's SHINE" };

const INTERNSHIPS = [
  { title: "Energy Institute Summer Internship", org: "Gulf Coast Energy", due: "2026-11-15", tag: "Engineering", fit: true },
  { title: "Robotics Camp Junior Counselor", org: "Bayou City Robotics", due: "2026-12-05", tag: "Robotics", fit: true },
  { title: "Research Shadow Day", org: "Medical Center Research Institute", due: "2027-01-10", tag: "Medicine", fit: false },
];

const GOALS = [
  { label: "Finish AP Computer Science A with a B+ or higher", done: false, progress: 0.6 },
  { label: "Apply to 2 summer internships", done: false, progress: 0.5 },
  { label: "Build a solar-powered phone charger", done: true, progress: 1 },
];

export default function MenteePortal() {
  const d = demoData();
  const maya = d.girls[0];
  const mentor = d.mentors.find((m) => m.id === maya.mentorId) ?? null;
  const thread = d.threads.find((t) => t.girlId === maya.id);
  const [eng] = girlEngagement([maya], d.checkins, d.weekStarts, d.events, d.touchpoints);
  // Streak before this week's answer, so the thank-you state can count this one.
  const past = eng.history.slice(0, -1);
  let streak = 0;
  for (let i = past.length - 1; i >= 0 && past[i]; i--) streak++;
  const today = DEMO_NOW.toISOString().slice(0, 10);
  const upcoming = d.events.filter((e) => e.date > today && (e.audience === "Girls" || e.audience === "Families" || e.audience === "Everyone"));
  const attended = d.events.filter((e) => e.attendedGirlIds.includes(maya.id));
  const thisWeek = d.weekStarts[d.weekStarts.length - 1];
  const mentorHours = Math.round(d.touchpoints.filter((t) => t.girlId === maya.id).reduce((s, t) => s + t.minutes, 0) / 60);

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-3xl bg-primary px-5 py-6 text-primary-foreground sm:px-8 sm:py-8">
        <Sunburst className="pointer-events-none absolute -top-16 -right-16 size-64 opacity-15 sm:size-80 sm:opacity-25" showLabel={false} />
        <p className="text-xs font-semibold tracking-[0.16em] text-brand-teal uppercase dark:text-primary-foreground/70">{fmtDate(DEMO_NOW, "weekday")}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Hey Maya! Ready to shine? ☀️</h1>
        <p className="mt-1 max-w-md text-sm text-primary-foreground/80">
          10th grade · {maya.school} · {maya.cohort}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium">
            <Flame className="size-4 text-brand-sun" /> {streak}-week check-in streak
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium">
            <Clock className="size-4" /> {maya.programHours} STEM hours this year
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium">
            <CalendarDays className="size-4" /> {attended.length} events attended
          </span>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <Card id="checkin" className="scroll-mt-20 ring-2 ring-brand-teal/40">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">How was your week?</CardTitle>
              <CardDescription>Week of {fmtDate(thisWeek, "short")} · takes 10 seconds · {mentor ? `${mentor.firstName} sees your answer` : "the SHINE team sees your answer"}</CardDescription>
              <CardAction>
                <div className="hidden gap-1 sm:flex" aria-label="Last 8 weeks">
                  {past.slice(-8).map((r, i) => (
                    <span key={i} className={cn("size-2.5 rounded-full", r ? "bg-brand-teal" : r === false ? "bg-muted-foreground/30" : "bg-muted")} />
                  ))}
                </div>
              </CardAction>
            </CardHeader>
            <CardContent>
              <CheckinForm token={maya.checkinToken} firstName={maya.firstName} streak={streak} mentorFirstName={mentor?.firstName} />
            </CardContent>
          </Card>

          <Card id="events" className="scroll-mt-20">
            <CardHeader>
              <CardTitle className="text-[15px] font-semibold">Your upcoming events</CardTitle>
              <CardDescription>Show your ticket at the door for check-in.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcoming.map((e, i) => (
                <div key={e.id} className={cn("flex items-center gap-4 rounded-2xl border p-3", i === 0 && "border-brand-teal/50 bg-brand-teal/5")}>
                  <div className="grid w-12 shrink-0 place-items-center rounded-xl bg-accent py-1.5 text-accent-foreground">
                    <span className="text-[10px] font-semibold uppercase">{fmtDate(e.date, "short").split(" ")[0]}</span>
                    <span className="text-lg leading-none font-semibold">{fmtDate(e.date, "short").split(" ")[1]}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{e.name}</p>
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="size-3" /> {e.location}
                    </p>
                    {i === 0 ? (
                      <Badge className="mt-1.5 bg-success text-white">
                        <Ticket /> You&apos;re registered
                      </Badge>
                    ) : (
                      <p className="mt-1.5 text-xs text-muted-foreground">
                        {e.capacity - e.registered} spots left
                      </p>
                    )}
                  </div>
                  {i === 0 ? (
                    <div className="flex flex-col items-center">
                      <PseudoQr value={`${e.id}:${maya.id}`} className="size-20 ring-1 ring-foreground/10 sm:size-24" />
                      <span className="mt-1 text-[10px] text-muted-foreground">Ticket · demo</span>
                    </div>
                  ) : (
                    <span className="shrink-0 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">RSVP</span>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="scroll-mt-20">
            <CardHeader>
              <CardTitle className="text-[15px] font-semibold">Opportunities for you</CardTitle>
              <CardDescription>Matched to your interests: {maya.interests.join(", ")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-brand-sun/25 to-brand-sun/5 p-4">
                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 size-5 shrink-0 text-amber-700 dark:text-amber-300" />
                  <div className="flex-1">
                    <p className="font-semibold">SHINE Scholarship: up to $10,000 for college</p>
                    <p className="text-sm text-muted-foreground">You&apos;ll be eligible in 11th grade (fall 2027). Get ready now:</p>
                    <ul className="mt-2 grid gap-1.5 text-sm sm:grid-cols-3">
                      {[
                        ["Keep a 3.0+ GPA", true],
                        ["Log 40 STEM hours", maya.programHours >= 40],
                        ["Start your essay ideas", false],
                      ].map(([label, ok]) => (
                        <li key={String(label)} className="flex items-center gap-2">
                          <span className={cn("grid size-4 place-items-center rounded-full text-[10px]", ok ? "bg-success text-white" : "border border-foreground/30")}>{ok ? "✓" : ""}</span>
                          {label}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <ul className="divide-y">
                {INTERNSHIPS.map((x) => (
                  <li key={x.title} className="flex items-center gap-3 py-2.5">
                    <Briefcase className="size-4 shrink-0 text-brand-teal" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{x.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {x.org} · apply by {fmtDate(x.due, "short")}
                      </p>
                    </div>
                    {x.fit && <Badge variant="secondary">Great fit</Badge>}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          {mentor && (
            <Card id="mentor" className="scroll-mt-20">
              <CardHeader>
                <CardTitle className="text-[15px] font-semibold">Your mentor</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar className="size-12">
                    <AvatarFallback className="bg-brand-teal text-white">{initials(mentor)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{fullName(mentor)}</p>
                    <p className="text-xs text-muted-foreground">
                      {mentor.title} · {mentor.company}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{mentorHours} hours together this fall</p>
                  </div>
                </div>
                {thread && <MessageThread thread={thread} names={{ mentor: mentor.firstName, mentee: "You" }} viewer="mentee" />}
              </CardContent>
            </Card>
          )}

          <Card id="journey" className="scroll-mt-20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[15px] font-semibold">
                <Sparkles className="size-4 text-brand-teal" /> My STEM journey
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="mb-1.5 text-xs font-medium text-muted-foreground uppercase">Interests</p>
                <div className="flex flex-wrap gap-1.5">
                  {maya.interests.map((i) => (
                    <Badge key={i} variant="secondary">{i}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-1.5 text-xs font-medium text-muted-foreground uppercase">STEM classes</p>
                <ul className="space-y-1">
                  {maya.stemCourses.map((c) => (
                    <li key={c} className="flex items-center gap-2">
                      <GraduationCap className="size-3.5 text-brand-teal" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-1.5 text-xs font-medium text-muted-foreground uppercase">Interest in STEM</p>
                <div className="flex items-center gap-2">
                  <TrendingUp className="size-4 text-success" />
                  <span>
                    {maya.survey.pre}/5 when you joined → <span className="font-semibold">{maya.survey.post}/5</span> now
                  </span>
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs font-medium text-muted-foreground uppercase">My goals this year</p>
                <ul className="space-y-2.5">
                  {GOALS.map((g) => (
                    <li key={g.label}>
                      <p className={cn("mb-1", g.done && "text-muted-foreground line-through")}>{g.label}</p>
                      <Meter value={g.progress} tone={g.done ? "success" : "teal"} className="h-1.5" />
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

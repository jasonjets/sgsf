import { CalendarDays, CheckCircle2, Circle, Flame, MapPin, ShieldCheck } from "lucide-react";
import { Sunburst } from "@/components/brand/sunburst";
import { ButtonLink } from "@/components/common/button-link";
import { Meter } from "@/components/dash/meter";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageThread } from "@/components/portal/message-thread";
import { moodEmoji } from "@/components/portal/moods";
import { NudgeButton } from "@/components/portal/mentor/nudge-button";
import { TouchpointLog } from "@/components/portal/mentor/touchpoint-log";
import { demoData } from "@/lib/data/seed";
import { DAY, DEMO_NOW, TRAINING_MODULES } from "@/lib/demo/constants";
import { girlEngagement } from "@/lib/engagement";
import { fmtDate, fullName, initials, pct } from "@/lib/format";
import { cn } from "@/lib/utils";

export const metadata = { title: "Mentor" };

export default function MentorPortal() {
  const d = demoData();
  const mentor = d.mentors[0];
  const mentees = d.girls.filter((g) => mentor.menteeIds.includes(g.id));
  const rows = girlEngagement(mentees, d.checkins, d.weekStarts, d.events, d.touchpoints);
  const thread = d.threads.find((t) => t.mentorId === mentor.id);
  const threadGirl = d.girls.find((g) => g.id === thread?.girlId);
  const today = DEMO_NOW.toISOString().slice(0, 10);
  const upcoming = d.events.filter((e) => e.date > today && e.audience !== "Donors").slice(0, 3);
  const expires = mentor.backgroundCheck.expiresAt!;
  const daysToExpiry = Math.round((new Date(expires).getTime() - DEMO_NOW.getTime()) / DAY);
  const checkedIn = rows.filter((r) => r.history[r.history.length - 1]).length;

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-3xl bg-primary px-5 py-6 text-primary-foreground sm:px-8 sm:py-8">
        <Sunburst className="pointer-events-none absolute -top-14 -right-14 size-64 opacity-15 sm:size-80 sm:opacity-30" showLabel={false} />
        <p className="text-xs font-semibold tracking-[0.16em] text-brand-teal uppercase">{fmtDate(DEMO_NOW, "weekday")} · 40/40 Mentorship</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Welcome back, {mentor.firstName}</h1>
        <p className="mt-1 max-w-lg text-sm text-primary-foreground/80">
          {checkedIn} of {mentees.length} mentees have checked in this week. Thank you for showing up for Houston&apos;s SUPERGirls.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-white/15 px-3 py-1.5 font-medium">{mentees.length} mentees</span>
          <span className="rounded-full bg-white/15 px-3 py-1.5 font-medium">{mentor.hoursLogged} hours this year</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 font-medium">
            <ShieldCheck className="size-4 text-brand-teal" /> Cleared to mentor
          </span>
        </div>
      </section>

      <Card id="mentees" className="scroll-mt-20">
        <CardHeader>
          <CardTitle className="text-[15px] font-semibold">Your mentees this week</CardTitle>
          <CardDescription>From their weekly check-ins (text or email). Notes are shared with you and SGSF staff.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          {rows.map((r) => {
            const answered = r.history[r.history.length - 1];
            return (
              <div key={r.girl.id} className={cn("flex flex-col gap-3 rounded-2xl border p-4", !answered && r.missRun >= 2 && "border-warning/50 bg-warning/5")}>
                <div className="flex items-center gap-3">
                  <Avatar className="size-10">
                    <AvatarFallback className="bg-accent text-accent-foreground">{initials(r.girl)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{fullName(r.girl)}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      Grade {r.girl.grade} · {r.girl.school}
                    </p>
                  </div>
                  <span className="text-3xl" title="Latest mood">{moodEmoji(r.latestMood)}</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  {answered ? (
                    <Badge className="bg-success text-white">Checked in</Badge>
                  ) : (
                    <Badge variant="outline">Not yet this week</Badge>
                  )}
                  {r.streak > 1 && (
                    <Badge variant="secondary">
                      <Flame /> {r.streak}-wk streak
                    </Badge>
                  )}
                  {r.missRun >= 2 && <Badge variant="destructive">Missed {r.missRun} in a row</Badge>}
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                    <span>Response rate (8 wks)</span>
                    <span className="font-medium text-foreground">{pct(r.rate8)}</span>
                  </div>
                  <Meter value={r.rate8} tone={r.rate8 >= 0.6 ? "teal" : "warning"} className="h-1.5" />
                </div>
                <p className="min-h-10 rounded-lg bg-muted/60 px-3 py-2 text-xs text-muted-foreground italic">
                  {r.latestNote ? `“${r.latestNote}”` : "No note this week."}
                </p>
                <div className="mt-auto flex gap-2">
                  <ButtonLink href="#messages" variant="secondary" size="sm" className="flex-1">Message</ButtonLink>
                  <NudgeButton firstName={r.girl.firstName} />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5 [&>*]:min-w-0">
        <div className="lg:col-span-3">
          <TouchpointLog
            mentorId={mentor.id}
            mentees={mentees.map((g) => ({ id: g.id, name: fullName(g) }))}
            initial={d.touchpoints.filter((t) => t.mentorId === mentor.id)}
            initialHours={mentor.hoursLogged}
            today={today}
          />
        </div>
        <div className="space-y-5 lg:col-span-2">
          <Card id="messages" className="scroll-mt-20">
            <CardHeader>
              <CardTitle className="text-[15px] font-semibold">Messages {threadGirl ? `· ${threadGirl.firstName}` : ""}</CardTitle>
            </CardHeader>
            <CardContent>
              {thread && threadGirl && (
                <MessageThread
                  thread={thread}
                  names={{ mentor: "You", mentee: threadGirl.firstName }}
                  viewer="mentor"
                  labels={{ staffNote: "All mentor messages go through SHINE and are visible to staff and parents. Never share personal phone numbers or social accounts.", placeholder: `Message ${threadGirl.firstName}…`, staff: "SGSF staff" }}
                />
              )}
            </CardContent>
          </Card>

          <Card id="onboarding" className="scroll-mt-20">
            <CardHeader>
              <CardTitle className="text-[15px] font-semibold">Onboarding & safety</CardTitle>
              <CardDescription>Based on MENTOR&apos;s Elements of Effective Practice</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                <div className="flex-1">
                  <p className="font-medium">Background check cleared</p>
                  <p className="text-xs text-muted-foreground">
                    Renews {fmtDate(expires, "long")} ({daysToExpiry} days)
                  </p>
                </div>
              </div>
              {TRAINING_MODULES.map((m, i) => {
                const done = i < mentor.trainingModulesDone;
                return (
                  <div key={m} className="flex items-start gap-2.5">
                    {done ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" /> : <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />}
                    <p className={cn(done ? "" : "text-muted-foreground")}>Training: {m}</p>
                  </div>
                );
              })}
              <div className="flex items-start gap-2.5">
                {mentor.codeOfConductSigned ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" /> : <Circle className="mt-0.5 size-4 shrink-0" />}
                <p>Code of conduct signed</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-[15px] font-semibold">Upcoming events</CardTitle>
              <CardDescription>Bring your mentees or volunteer</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcoming.map((e) => (
                <div key={e.id} className="flex items-center gap-3">
                  <CalendarDays className="size-4 shrink-0 text-brand-teal" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{e.name}</p>
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      {fmtDate(e.date, "weekday")} · <MapPin className="size-3" /> {e.location}
                    </p>
                  </div>
                  <Badge variant="outline">Volunteer</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

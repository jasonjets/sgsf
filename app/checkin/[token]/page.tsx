import Link from "next/link";
import { Lock } from "lucide-react";
import { Sunburst } from "@/components/brand/sunburst";
import { CheckinForm } from "@/components/portal/checkin-form";
import { demoData } from "@/lib/data/seed";
import { girlEngagement } from "@/lib/engagement";
import { fmtDate } from "@/lib/format";

export const metadata = { title: "Weekly check-in" };

export default async function CheckinPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const d = demoData();
  const girl = d.girls.find((g) => g.checkinToken === token);

  return (
    <div className="flex min-h-dvh flex-col items-center bg-[linear-gradient(to_bottom,var(--primary)_0px,var(--primary)_260px,var(--background)_520px)] px-4 pt-8 pb-10">
      <div className="flex flex-col items-center text-center text-primary-foreground">
        <span className="grid size-20 place-items-center rounded-full bg-white shadow-lg">
          <Sunburst className="size-[72px]" />
        </span>
        <p className="mt-3 text-xs font-semibold tracking-[0.2em] text-brand-teal uppercase">SUPERGirls SHINE</p>
      </div>

      <main className="mt-5 w-full max-w-md rounded-3xl bg-card p-5 text-card-foreground shadow-xl ring-1 ring-foreground/10 sm:p-7">
        {girl ? (
          <Checkin girl={girl} />
        ) : (
          <div className="py-6 text-center">
            <p className="text-5xl">🔗</p>
            <h1 className="mt-3 text-xl font-semibold">This check-in link has expired</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              No worries! Reply to this week&apos;s SHINE text with a number from 1 to 5, or sign in to the portal to check in.
            </p>
            <Link href="/login" className="mt-5 inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground">
              Go to the SHINE portal
            </Link>
          </div>
        )}
      </main>

      <p className="mt-6 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Lock className="size-3" /> Private: only you, your mentor and SHINE staff see your answers.
      </p>
    </div>
  );

  function Checkin({ girl }: { girl: NonNullable<typeof d.girls[number]> }) {
    const mentor = d.mentors.find((m) => m.id === girl.mentorId);
    const [eng] = girlEngagement([girl], d.checkins, d.weekStarts, d.events, d.touchpoints);
    const past = eng.history.slice(0, -1);
    let streak = 0;
    for (let i = past.length - 1; i >= 0 && past[i]; i--) streak++;
    return (
      <CheckinForm
        token={girl.checkinToken}
        firstName={girl.firstName}
        streak={streak}
        mentorFirstName={mentor?.firstName}
        size="large"
        header={
          <div className="pb-1">
            <p className="text-center text-xs text-muted-foreground">Week of {fmtDate(d.weekStarts[d.weekStarts.length - 1], "short")}</p>
            <h1 className="mt-1 text-center text-2xl font-semibold tracking-tight">Hi {girl.firstName}! How was your week?</h1>
            <p className="mt-1 text-center text-sm text-muted-foreground">Tap one. It takes 10 seconds.</p>
          </div>
        }
      />
    );
  }
}

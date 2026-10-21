import { NextResponse } from "next/server";
import { demoData } from "@/lib/data/seed";
import { publish } from "@/lib/realtime/hub";

// Receives a completed check-in from /checkin/[token] (or an SMS reply).
// Real build: persist to the database, then the realtime channel fans out.
export async function POST(req: Request) {
  const body = (await req.json()) as { token: string; mood: number; note?: string; needsHelp?: boolean };
  const girl = demoData().girls.find((g) => g.checkinToken === body.token);
  if (!girl) return NextResponse.json({ error: "Unknown check-in link" }, { status: 404 });
  const event = {
    id: `ci-${Date.now()}`,
    kind: "checkin" as const,
    at: new Date().toISOString(),
    girlId: girl.id,
    mood: body.mood,
    title: `${girl.firstName} ${girl.lastName[0]}. checked in (${body.mood}/5)`,
    detail: body.needsHelp ? "Asked for help — mentor notified" : body.note || "Weekly check-in · link",
  };
  publish(event);
  return NextResponse.json({ ok: true, event });
}

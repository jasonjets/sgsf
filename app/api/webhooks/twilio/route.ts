import { NextResponse } from "next/server";

// Inbound SMS replies ("1"–"5", free text, STOP/HELP) in the real build:
// validate X-Twilio-Signature, map the phone number to a girl with SMS
// consent, record the check-in, publish to the realtime channel.
export async function POST() {
  return new NextResponse("<Response></Response>", { headers: { "Content-Type": "text/xml" } });
}

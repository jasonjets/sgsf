import { NextResponse } from "next/server";

// Where Zeffy's payment webhook lands in the real build:
// 1. verify the shared secret  2. upsert payment/contact  3. publish to the
// realtime channel  4. trigger the "Donor Thank-you" automation.
export async function POST(req: Request) {
  const secret = req.headers.get("x-zeffy-signature");
  if (!process.env.ZEFFY_WEBHOOK_SECRET || secret !== process.env.ZEFFY_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ received: true });
}

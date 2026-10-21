import { NextResponse } from "next/server";
import { getAI } from "@/lib/integrations";
import type { SponsorReportInput } from "@/lib/integrations/ai/types";

export async function POST(req: Request) {
  const input = (await req.json()) as SponsorReportInput;
  return NextResponse.json(await getAI().sponsorReport(input));
}

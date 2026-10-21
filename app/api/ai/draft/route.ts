import { NextResponse } from "next/server";
import { getAI } from "@/lib/integrations";
import type { CampaignDraftInput } from "@/lib/integrations/ai/types";

export async function POST(req: Request) {
  const input = (await req.json()) as CampaignDraftInput;
  return NextResponse.json(await getAI().draftCampaign(input));
}

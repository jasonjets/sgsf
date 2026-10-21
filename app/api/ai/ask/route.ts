import { NextResponse } from "next/server";
import { getAI } from "@/lib/integrations";

export async function POST(req: Request) {
  const { question } = (await req.json()) as { question: string };
  return NextResponse.json(await getAI().ask(question));
}

import type { CampaignType } from "@/lib/data/types";

export interface CampaignDraftInput {
  type: CampaignType;
  channel: "email" | "sms" | "email+sms";
  audience: string;
  tone: string;
  keyPoints: string;
  language?: "en" | "es";
  variant?: number;
}

export interface CampaignDraft {
  subject: string;
  previewText: string;
  body: string;
  sms?: string;
}

export interface SponsorReportInput {
  sponsorName: string;
  program: string;
  amount: number;
  goals: { label: string; target: number; actual: number; unit: string }[];
  highlights: string[];
}

export interface SponsorReport {
  headline: string;
  narrative: string;
  nextSteps: string[];
}

export interface AskAnswer {
  answer: string;
  table?: { columns: string[]; rows: (string | number)[][] };
}

export interface AIClient {
  draftCampaign(input: CampaignDraftInput): Promise<CampaignDraft>;
  sponsorReport(input: SponsorReportInput): Promise<SponsorReport>;
  ask(question: string): Promise<AskAnswer>;
}

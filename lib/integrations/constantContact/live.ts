import type { CCEmailCampaign, CCList, ConstantContactClient } from "./types";

// Constant Contact v3 (OAuth2). Real build: store refresh tokens server-side
// and map v3 responses (contact_lists, emails, reports) into these shapes.
const BASE = "https://api.cc.email/v3";

async function cc<T>(path: string, init?: RequestInit): Promise<T> {
  const token = process.env.CONSTANT_CONTACT_ACCESS_TOKEN;
  if (!token) throw new Error("CONSTANT_CONTACT_ACCESS_TOKEN is not set");
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) throw new Error(`Constant Contact ${path} failed: ${res.status}`);
  return res.json() as Promise<T>;
}

export const liveConstantContact: ConstantContactClient = {
  async listLists() {
    const data = await cc<{ lists: { list_id: string; name: string; membership_count: number }[] }>("/contact_lists?include_membership_count=all");
    return data.lists.map<CCList>((l) => ({ id: l.list_id, name: l.name, memberCount: l.membership_count }));
  },
  async listEmailCampaigns() {
    // TODO: join /emails with /reports/summary_reports/email_campaign_summaries.
    return [] as CCEmailCampaign[];
  },
  async scheduleEmailCampaign() {
    // TODO: POST /emails, then POST /emails/activities/{id}/schedules.
    throw new Error("Not implemented in prototype");
  },
};

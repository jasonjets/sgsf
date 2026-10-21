// Constant Contact v3: lists, email campaigns and per-contact tracking.
// v3 reports sends/opens/clicks/bounces/opt-outs but has no reply tracking,
// so check-in responses are captured by SGSF's own check-in links and SMS.

export interface CCList {
  id: string;
  name: string;
  memberCount: number;
}

export interface CCEmailCampaign {
  id: string;
  name: string;
  kind: string;
  listId: string;
  sentAt: string;
  sends: number;
  opens: number;
  clicks: number;
  bounces: number;
  optOuts: number;
}

export interface CCScheduleRequest {
  name: string;
  listId: string;
  subject: string;
  previewText: string;
  html: string;
  sendAt: string;
}

export interface ConstantContactClient {
  listLists(): Promise<CCList[]>;
  listEmailCampaigns(): Promise<CCEmailCampaign[]>;
  scheduleEmailCampaign(req: CCScheduleRequest): Promise<{ campaignId: string; scheduledFor: string }>;
}

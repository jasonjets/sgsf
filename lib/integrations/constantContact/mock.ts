import { demoData } from "@/lib/data/seed";
import type { ConstantContactClient } from "./types";

export const mockConstantContact: ConstantContactClient = {
  async listLists() {
    return demoData().cc.lists;
  },
  async listEmailCampaigns() {
    return demoData().cc.campaigns;
  },
  async scheduleEmailCampaign(req) {
    return { campaignId: `cc-demo-${Date.now()}`, scheduledFor: req.sendAt };
  },
};

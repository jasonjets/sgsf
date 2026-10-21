import { demoData } from "@/lib/data/seed";
import type { ZeffyClient } from "./types";

export const mockZeffy: ZeffyClient = {
  async listPayments(params) {
    const all = demoData().zeffy.payments;
    return params?.since ? all.filter((p) => p.createdAt >= params.since!) : all;
  },
  async listContacts() {
    return demoData().zeffy.contacts;
  },
  async listCampaigns() {
    return demoData().zeffy.campaigns;
  },
};

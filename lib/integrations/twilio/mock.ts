import type { SmsMessage, TwilioClient } from "./types";

const log: SmsMessage[] = [];

export const mockTwilio: TwilioClient = {
  async sendCheckIn({ to, girlFirstName, link }) {
    const msg: SmsMessage = {
      id: `sms-${Date.now()}`,
      to,
      from: "+17135550100",
      direction: "outbound",
      body: `Hi ${girlFirstName}! ☀️ Your SHINE check-in is here. Reply 1–5 for how your week went, or tap ${link}. Reply STOP to opt out.`,
      at: new Date().toISOString(),
    };
    log.unshift(msg);
    return msg;
  },
  async recentMessages(limit = 20) {
    return log.slice(0, limit);
  },
};

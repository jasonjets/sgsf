import type { TwilioClient } from "./types";

// Real build: Twilio Messaging Service with A2P 10DLC registration, inbound
// webhook at /api/webhooks/twilio, and STOP/HELP handled by Twilio.
export const liveTwilio: TwilioClient = {
  async sendCheckIn() {
    throw new Error("Twilio live client not wired in prototype");
  },
  async recentMessages() {
    return [];
  },
};

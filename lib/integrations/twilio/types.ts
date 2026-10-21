// Two-way SMS for check-ins. Constant Contact's v3 API can't create or send
// SMS campaigns, so texting runs through Twilio (A2P 10DLC registration and
// parent opt-in required before go-live).

export interface SmsMessage {
  id: string;
  to: string;
  from: string;
  direction: "outbound" | "inbound";
  body: string;
  at: string;
}

export interface TwilioClient {
  sendCheckIn(params: { to: string; girlFirstName: string; link: string }): Promise<SmsMessage>;
  recentMessages(limit?: number): Promise<SmsMessage[]>;
}

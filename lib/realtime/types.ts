export type LiveEventKind = "donation" | "membership" | "ticket" | "checkin" | "sms";

export interface LiveEvent {
  id: string;
  kind: LiveEventKind;
  at: string;
  title: string;
  detail: string;
  amount?: number;
  girlId?: string;
  mood?: number;
}

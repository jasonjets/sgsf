// Shapes for Zeffy's read-only public API (Payments, Contacts, Campaigns).
// Field names follow Zeffy's docs as best understood; verify against
// https://www.zeffy.com/integration/api before the live build.

export type ZeffyFormType = "donation" | "membership" | "ticketing" | "peer-to-peer";

export interface ZeffyPayment {
  id: string;
  createdAt: string;
  amount: number; // USD
  /** Optional voluntary tip the donor left Zeffy; SGSF keeps 100% of `amount`. */
  zeffyTip: number;
  status: "succeeded" | "refunded";
  contactId: string;
  campaignId: string;
  formType: ZeffyFormType;
  recurring: null | "monthly" | "yearly";
  method: "card" | "ach" | "apple_pay" | "google_pay";
}

export interface ZeffyContact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  kind: "individual" | "company";
  createdAt: string;
}

export interface ZeffyCampaign {
  id: string;
  title: string;
  formType: ZeffyFormType;
  goal: number | null;
  startsAt: string;
  endsAt: string | null;
  status: "active" | "closed";
  url: string;
}

export interface ZeffyClient {
  listPayments(params?: { since?: string }): Promise<ZeffyPayment[]>;
  listContacts(): Promise<ZeffyContact[]>;
  listCampaigns(): Promise<ZeffyCampaign[]>;
}

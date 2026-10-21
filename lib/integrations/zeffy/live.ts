import type { ZeffyCampaign, ZeffyClient, ZeffyContact, ZeffyPayment } from "./types";

// Live client for Zeffy's public API (read-only, Bearer API key per org).
// Endpoint paths and pagination are to be confirmed against Zeffy's docs.
const BASE = "https://api.zeffy.com/api/v1";

async function get<T>(path: string): Promise<T> {
  const key = process.env.ZEFFY_API_KEY;
  if (!key) throw new Error("ZEFFY_API_KEY is not set");
  const res = await fetch(`${BASE}${path}`, {
    headers: { Authorization: `Bearer ${key}` },
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Zeffy ${path} failed: ${res.status}`);
  return res.json() as Promise<T>;
}

export const liveZeffy: ZeffyClient = {
  listPayments: (params) => get<ZeffyPayment[]>(`/payments${params?.since ? `?since=${encodeURIComponent(params.since)}` : ""}`),
  listContacts: () => get<ZeffyContact[]>("/contacts"),
  listCampaigns: () => get<ZeffyCampaign[]>("/campaigns"),
};

import { DEMO_NOW } from "@/lib/demo/constants";
import { monthKey } from "@/lib/format";
import type { ZeffyCampaign, ZeffyContact, ZeffyFormType, ZeffyPayment } from "@/lib/integrations/zeffy/types";

// Fundraising analytics computed from Zeffy payments/contacts/campaigns.

const ok = (ps: ZeffyPayment[]) => ps.filter((p) => p.status === "succeeded");
const isGift = (p: ZeffyPayment) => p.formType === "donation" || p.formType === "peer-to-peer";
const sum = (ps: ZeffyPayment[]) => ps.reduce((s, p) => s + p.amount, 0);
const year = (p: ZeffyPayment) => Number(p.createdAt.slice(0, 4));

export const BENCHMARK_RETENTION = 0.45;

export function summary(payments: ZeffyPayment[], now = DEMO_NOW) {
  const ps = ok(payments);
  const y = now.getUTCFullYear();
  const ytd = ps.filter((p) => year(p) === y);
  const lastYtd = ps.filter((p) => year(p) === y - 1 && p.createdAt.slice(5) <= now.toISOString().slice(5));
  const gifts = ytd.filter(isGift);
  const donors = new Set(gifts.map((p) => p.contactId));
  const recurringActive = new Map<string, number>();
  const cutoff = new Date(now.getTime() - 35 * 86400000).toISOString();
  ps.filter((p) => p.recurring === "monthly" && p.createdAt >= cutoff).forEach((p) => recurringActive.set(p.contactId, p.amount));
  const last30 = ps.filter((p) => p.createdAt >= new Date(now.getTime() - 30 * 86400000).toISOString());
  return {
    raisedYtd: sum(ytd),
    raisedLastYtd: sum(lastYtd),
    giftsYtd: sum(gifts),
    donorsYtd: donors.size,
    avgGift: gifts.length ? sum(gifts) / gifts.length : 0,
    mrr: [...recurringActive.values()].reduce((a, b) => a + b, 0),
    recurringDonors: recurringActive.size,
    last30: sum(last30),
    tipsYtd: ytd.reduce((s, p) => s + p.zeffyTip, 0),
    feesSaved: sum(ytd) * 0.029 + ytd.length * 0.3, // what a typical 2.9% + 30¢ processor would have charged
    paymentsYtd: ytd.length,
  };
}

export function monthlyByType(payments: ZeffyPayment[], months = 18, now = DEMO_NOW) {
  const keys: string[] = [];
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    keys.push(d.toISOString().slice(0, 7));
  }
  const rows = keys.map((k) => ({ month: k, donation: 0, membership: 0, ticketing: 0, "peer-to-peer": 0, total: 0 }));
  const idx = new Map(keys.map((k, i) => [k, i]));
  for (const p of ok(payments)) {
    const i = idx.get(monthKey(p.createdAt));
    if (i === undefined) continue;
    rows[i][p.formType as ZeffyFormType] += p.amount;
    rows[i].total += p.amount;
  }
  return rows;
}

export function byCampaign(payments: ZeffyPayment[], campaigns: ZeffyCampaign[]) {
  return campaigns
    .map((c) => {
      const ps = ok(payments).filter((p) => p.campaignId === c.id);
      return { ...c, raised: sum(ps), count: ps.length, donors: new Set(ps.map((p) => p.contactId)).size };
    })
    .sort((a, b) => b.raised - a.raised);
}

export function donorRetention(payments: ZeffyPayment[], now = DEMO_NOW) {
  const gifts = ok(payments).filter(isGift);
  const y = now.getUTCFullYear();
  const lastYear = new Set(gifts.filter((p) => year(p) === y - 1).map((p) => p.contactId));
  const thisYear = new Set(gifts.filter((p) => year(p) === y).map((p) => p.contactId));
  const retained = [...lastYear].filter((id) => thisYear.has(id));
  const giftsByDonor = new Map<string, ZeffyPayment[]>();
  gifts.forEach((p) => giftsByDonor.set(p.contactId, [...(giftsByDonor.get(p.contactId) ?? []), p]));
  const firstTimers = [...giftsByDonor.values()].filter((g) => g[0].createdAt < new Date(now.getTime() - 90 * 86400000).toISOString());
  const secondGift = firstTimers.filter((g) => g.length >= 2).length;
  return {
    lastYearDonors: lastYear.size,
    retainedCount: retained.length,
    rate: lastYear.size ? retained.length / lastYear.size : 0,
    newThisYear: [...thisYear].filter((id) => !lastYear.has(id)).length,
    secondGiftRate: firstTimers.length ? secondGift / firstTimers.length : 0,
    lapsedIds: [...lastYear].filter((id) => !thisYear.has(id)),
  };
}

export function lapsedDonors(payments: ZeffyPayment[], contacts: ZeffyContact[], now = DEMO_NOW) {
  const { lapsedIds } = donorRetention(payments, now);
  const byId = new Map(contacts.map((c) => [c.id, c]));
  const gifts = ok(payments).filter(isGift);
  return lapsedIds
    .map((id) => {
      const g = gifts.filter((p) => p.contactId === id);
      return { contact: byId.get(id)!, lastGift: g[g.length - 1], lifetime: sum(g) };
    })
    .filter((r) => r.contact)
    .sort((a, b) => b.lifetime - a.lifetime);
}

export function topDonors(payments: ZeffyPayment[], contacts: ZeffyContact[], limit = 8) {
  const totals = new Map<string, number>();
  ok(payments).forEach((p) => totals.set(p.contactId, (totals.get(p.contactId) ?? 0) + p.amount));
  const byId = new Map(contacts.map((c) => [c.id, c]));
  return [...totals.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id, total]) => ({ contact: byId.get(id)!, total, gifts: payments.filter((p) => p.contactId === id).length }));
}

export function newVsReturning(payments: ZeffyPayment[], months = 12, now = DEMO_NOW) {
  const seen = new Set<string>();
  const firstMonth = new Map<string, string>();
  for (const p of ok(payments)) {
    if (!seen.has(p.contactId)) {
      seen.add(p.contactId);
      firstMonth.set(p.contactId, monthKey(p.createdAt));
    }
  }
  const rows = monthlyByType(payments, months, now).map((r) => ({ month: r.month, new: 0, returning: 0 }));
  const idx = new Map(rows.map((r, i) => [r.month, i]));
  const counted = new Set<string>();
  for (const p of ok(payments)) {
    const m = monthKey(p.createdAt);
    const i = idx.get(m);
    const key = `${p.contactId}:${m}`;
    if (i === undefined || counted.has(key)) continue;
    counted.add(key);
    if (firstMonth.get(p.contactId) === m) rows[i].new++;
    else rows[i].returning++;
  }
  return rows;
}

export function contactGrowth(contacts: ZeffyContact[], months = 18, now = DEMO_NOW) {
  const rows = monthlyByType([], months, now).map((r) => ({ month: r.month, total: 0 }));
  const sorted = [...contacts].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  let running = 0;
  let j = 0;
  const base = 612; // contacts that predate the demo window
  for (const r of rows) {
    while (j < sorted.length && monthKey(sorted[j].createdAt) <= r.month) {
      running++;
      j++;
    }
    r.total = base + running;
  }
  return rows;
}

export function methodMix(payments: ZeffyPayment[]) {
  const m = new Map<string, number>();
  ok(payments).forEach((p) => m.set(p.method, (m.get(p.method) ?? 0) + 1));
  return [...m.entries()].map(([method, count]) => ({ method, count }));
}

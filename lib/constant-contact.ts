import "server-only";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { integrationTokens } from "@/lib/db/schema";
import type { FormType } from "@/lib/forms/schemas";

/**
 * Adds form submitters to SGSF's Constant Contact lists (V3 API).
 *
 * Off until CTCT_CLIENT_ID, CTCT_CLIENT_SECRET and CTCT_REFRESH_TOKEN are set,
 * plus a list ID per form (CTCT_LIST_*). Run scripts/constant-contact-connect.mjs
 * once to get the refresh token and list IDs. Never throws: a Constant Contact
 * problem is logged and the form still succeeds.
 *
 * Consent: the newsletter and IMPACT Report sign-ups are explicit opt-ins and go
 * through /contacts/sign_up_form. Other forms add the person with implicit
 * permission (they contacted or applied to SGSF), as SGSF chose in December 2026.
 */

const TOKEN_URL = "https://authz.constantcontact.com/oauth2/default/v1/token";
const API = "https://api.cc.email/v3";
const REFRESH_KEY = "constant_contact_refresh_token";

const LIST_ENV: Record<FormType, string> = {
  newsletter: "CTCT_LIST_NEWSLETTER",
  impactReport: "CTCT_LIST_IMPACT_REPORT",
  contact: "CTCT_LIST_CONTACT",
  volunteer: "CTCT_LIST_VOLUNTEER",
  mentor: "CTCT_LIST_MENTOR",
  sponsor: "CTCT_LIST_SPONSOR",
  join: "CTCT_LIST_PROGRAM_INTEREST",
};

const OPT_IN_FORMS: FormType[] = ["newsletter", "impactReport"];

let cachedAccess: { token: string; expiresAt: number } | null = null;

const clip = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim().slice(0, 50) : undefined);

function credentials() {
  const id = process.env.CTCT_CLIENT_ID;
  const secret = process.env.CTCT_CLIENT_SECRET;
  return id && secret ? { id, secret } : null;
}

async function storedRefreshToken(): Promise<string | undefined> {
  const db = getDb();
  if (!db) return undefined;
  const [row] = await db.select().from(integrationTokens).where(eq(integrationTokens.name, REFRESH_KEY)).limit(1);
  return row?.value;
}

async function saveRefreshToken(value: string) {
  const db = getDb();
  if (!db) return;
  await db
    .insert(integrationTokens)
    .values({ name: REFRESH_KEY, value })
    .onConflictDoUpdate({ target: integrationTokens.name, set: { value, updatedAt: new Date() } });
}

async function refresh(creds: { id: string; secret: string }, refreshToken: string) {
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${creds.id}:${creds.secret}`).toString("base64")}`,
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken }),
    cache: "no-store",
  });
  if (!res.ok) return null;
  return (await res.json()) as { access_token: string; expires_in?: number; refresh_token?: string };
}

async function accessToken(): Promise<string | null> {
  if (cachedAccess && cachedAccess.expiresAt > Date.now() + 60_000) return cachedAccess.token;
  const creds = credentials();
  if (!creds) return null;

  // The token saved after the last refresh wins; the env var is the starting
  // value from the setup script, and the fallback if the saved one stops working.
  const candidates = [...new Set([await storedRefreshToken().catch(() => undefined), process.env.CTCT_REFRESH_TOKEN].filter(Boolean) as string[])];
  for (const candidate of candidates) {
    const json = await refresh(creds, candidate);
    if (!json?.access_token) continue;
    if (json.refresh_token && json.refresh_token !== candidate) await saveRefreshToken(json.refresh_token).catch((e) => console.error("[constant-contact] could not save refresh token", e));
    cachedAccess = { token: json.access_token, expiresAt: Date.now() + (json.expires_in ?? 3600) * 1000 };
    return json.access_token;
  }
  console.error("[constant-contact] token refresh failed; run scripts/constant-contact-connect.mjs again");
  return null;
}

async function api(token: string, path: string, init?: { method?: string; body?: unknown }) {
  return fetch(`${API}${path}`, {
    method: init?.method ?? "GET",
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json", ...(init?.body ? { "Content-Type": "application/json" } : {}) },
    body: init?.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });
}

/** Adds the submitter to the Constant Contact list for this form. Never throws. */
export async function addToConstantContact(formType: FormType, data: Record<string, unknown> & { email: string }) {
  try {
    const listId = process.env[LIST_ENV[formType]];
    if (!listId || !credentials()) return;
    const token = await accessToken();
    if (!token) return;

    const email = data.email.trim().toLowerCase();
    const first_name = clip(data.firstName);
    const last_name = clip(data.lastName);

    if (OPT_IN_FORMS.includes(formType)) {
      const res = await api(token, "/contacts/sign_up_form", {
        method: "POST",
        body: { email_address: email, first_name, last_name, list_memberships: [listId] },
      });
      if (!res.ok) console.error(`[constant-contact] sign_up_form failed (${res.status})`, await res.text());
      return;
    }

    const created = await api(token, "/contacts", {
      method: "POST",
      body: { email_address: { address: email, permission_to_send: "implicit" }, first_name, last_name, create_source: "Contact", list_memberships: [listId] },
    });
    if (created.ok) return;
    if (created.status !== 409) {
      console.error(`[constant-contact] create contact failed (${created.status})`, await created.text());
      return;
    }

    // Already in Constant Contact: add them to this form's list without touching their permission.
    const found = await api(token, `/contacts?email=${encodeURIComponent(email)}&status=all`);
    const contactId = found.ok ? ((await found.json()) as { contacts?: { contact_id: string }[] }).contacts?.[0]?.contact_id : undefined;
    if (!contactId) {
      console.error("[constant-contact] existing contact not found for list update");
      return;
    }
    const added = await api(token, "/activities/add_list_memberships", {
      method: "POST",
      body: { source: { contact_ids: [contactId] }, list_ids: [listId] },
    });
    if (!added.ok) console.error(`[constant-contact] add to list failed (${added.status})`, await added.text());
  } catch (err) {
    console.error("[constant-contact] unexpected error", err);
  }
}

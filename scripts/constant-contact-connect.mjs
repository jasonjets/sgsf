#!/usr/bin/env node
// One-time Constant Contact setup. Someone who can sign in to SGSF's Constant
// Contact account runs this on their own computer:
//
//   node --env-file=.env.local scripts/constant-contact-connect.mjs
//
// Needs CTCT_CLIENT_ID and CTCT_CLIENT_SECRET in .env.local (from the app at
// https://app.constantcontact.com/pages/dma/portal/), with this Redirect URI
// added to that app:  http://localhost:3999/callback
//
// It opens Constant Contact's approval page, saves the refresh token into
// .env.local (never printed), and lists the account's contact lists with
// their IDs for the CTCT_LIST_* settings.

import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createServer } from "node:http";
import { execFile } from "node:child_process";

const PORT = 3999;
const REDIRECT_URI = `http://localhost:${PORT}/callback`;
const AUTH_URL = "https://authz.constantcontact.com/oauth2/default/v1/authorize";
const TOKEN_URL = "https://authz.constantcontact.com/oauth2/default/v1/token";
const API = "https://api.cc.email/v3";
const ENV_FILE = ".env.local";

const id = process.env.CTCT_CLIENT_ID;
const secret = process.env.CTCT_CLIENT_SECRET;
if (!id || !secret) {
  console.error("Add CTCT_CLIENT_ID and CTCT_CLIENT_SECRET to .env.local first, then run:\n  node --env-file=.env.local scripts/constant-contact-connect.mjs");
  process.exit(1);
}

const state = randomBytes(16).toString("hex");
const url = `${AUTH_URL}?${new URLSearchParams({ client_id: id, redirect_uri: REDIRECT_URI, response_type: "code", scope: "contact_data offline_access", state })}`;

function saveEnv(key, value) {
  let text = existsSync(ENV_FILE) ? readFileSync(ENV_FILE, "utf8") : "";
  const line = `${key}=${value}`;
  const re = new RegExp(`^${key}=.*$`, "m");
  text = re.test(text) ? text.replace(re, line) : `${text.replace(/\n?$/, "\n")}${line}\n`;
  writeFileSync(ENV_FILE, text);
}

const server = createServer(async (req, res) => {
  const u = new URL(req.url ?? "/", `http://localhost:${PORT}`);
  if (u.pathname !== "/callback") return res.writeHead(404).end();
  try {
    if (u.searchParams.get("state") !== state) throw new Error("State did not match. Start again.");
    const code = u.searchParams.get("code");
    if (!code) throw new Error(u.searchParams.get("error_description") ?? "No authorization code returned.");

    const tokenRes = await fetch(TOKEN_URL, {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: REDIRECT_URI }),
    });
    const token = await tokenRes.json();
    if (!tokenRes.ok || !token.refresh_token) throw new Error(`Token exchange failed (${tokenRes.status}): ${token.error_description ?? token.error ?? "no refresh token"}`);

    saveEnv("CTCT_REFRESH_TOKEN", token.refresh_token);

    const listsRes = await fetch(`${API}/contact_lists?limit=1000`, { headers: { Authorization: `Bearer ${token.access_token}`, Accept: "application/json" } });
    const lists = listsRes.ok ? (await listsRes.json()).lists ?? [] : [];

    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }).end("<p style='font-family:sans-serif'>Constant Contact is connected. You can close this tab and return to the terminal.</p>");
    console.log(`\nConnected. The refresh token was saved to ${ENV_FILE} as CTCT_REFRESH_TOKEN (copy it into Vercel from there).\n`);
    console.log("Your Constant Contact lists:");
    for (const l of lists) console.log(`  ${l.name}  →  ${l.list_id}`);
    console.log(`
Set one list ID per form in Vercel (Production):
  CTCT_LIST_NEWSLETTER         Dose of SHINE newsletter sign-up
  CTCT_LIST_IMPACT_REPORT      IMPACT Report sign-up
  CTCT_LIST_PROGRAM_INTEREST   Program applications (Join)
  CTCT_LIST_MENTOR             Mentor applications
  CTCT_LIST_VOLUNTEER          Volunteers
  CTCT_LIST_SPONSOR            Sponsor / partner inquiries
  CTCT_LIST_CONTACT            Contact form
A form with no list ID set is simply not sent to Constant Contact.`);
  } catch (err) {
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" }).end(String(err.message ?? err));
    console.error(`\n${err.message ?? err}`);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});

server.listen(PORT, () => {
  console.log(`Opening Constant Contact to approve access. If it doesn't open, visit:\n${url}\n`);
  execFile(process.platform === "darwin" ? "open" : process.platform === "win32" ? "explorer" : "xdg-open", [url], () => {});
});

import { listSubmissions, parseFormType } from "@/lib/db/queries";

export const dynamic = "force-dynamic";

// Spreadsheet apps execute cells starting with = + - @ as formulas; prefix them.
function cell(v: unknown) {
  let s = v === null || v === undefined ? "" : Array.isArray(v) ? v.join("; ") : typeof v === "object" ? JSON.stringify(v) : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(req: Request) {
  const type = parseFormType(new URL(req.url).searchParams.get("type") ?? undefined);
  const rows = await listSubmissions(type, 10_000);
  if (rows === null) return new Response("DATABASE_URL is not configured.", { status: 503 });

  const payloadKeys = [...new Set(rows.flatMap((r) => Object.keys(r.payload)))].sort();
  const consentKeys = [...new Set(rows.flatMap((r) => Object.keys(r.consent)))].sort();
  const header = ["received_at", "form", "name", "email", "phone", "status", ...payloadKeys, ...consentKeys.map((k) => `consent_${k}`)];
  const lines = rows.map((r) =>
    [r.createdAt.toISOString(), r.formType, r.name, r.email, r.phone, r.status, ...payloadKeys.map((k) => r.payload[k]), ...consentKeys.map((k) => r.consent[k])]
      .map(cell)
      .join(","),
  );
  const csv = [header.map(cell).join(","), ...lines].join("\r\n");
  const stamp = new Date().toISOString().slice(0, 10);

  return new Response(`﻿${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="sgsf-submissions-${type ?? "all"}-${stamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}

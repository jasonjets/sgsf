import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { Wordmark } from "@/components/brand/sunburst";
import { listSubmissions, parseFormType } from "@/lib/db/queries";
import { FORM_LABELS, FORM_TYPES } from "@/lib/forms/schemas";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Form submissions", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const fmt = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Chicago" });

function Details({ data }: { data: Record<string, unknown> }) {
  const entries = Object.entries(data).filter(([, v]) => v !== undefined && v !== null && v !== "");
  if (!entries.length) return <span className="text-muted-foreground">—</span>;
  return (
    <dl className="space-y-1">
      {entries.map(([k, v]) => (
        <div key={k} className="text-xs">
          <dt className="inline font-medium text-muted-foreground">{k}: </dt>
          <dd className="inline whitespace-pre-wrap">{Array.isArray(v) ? v.join(", ") : String(v)}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function SubmissionsPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const type = parseFormType((await searchParams).type);
  const rows = await listSubmissions(type);

  return (
    <div className="min-h-dvh bg-muted/40">
      <header className="border-b bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/">
            <Wordmark />
          </Link>
          <span className="text-sm font-medium text-muted-foreground">Admin</span>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Form submissions</h1>
            <p className="text-sm text-muted-foreground">Newest first. Contains personal information, including about minors: don’t share this page or its exports.</p>
          </div>
          <a
            href={`/admin/submissions/export${type ? `?type=${type}` : ""}`}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Download className="size-4" aria-hidden /> Export CSV
          </a>
        </div>

        <nav aria-label="Filter by form" className="mt-6 flex flex-wrap gap-2">
          {[undefined, ...FORM_TYPES].map((t) => (
            <Link
              key={t ?? "all"}
              href={t ? `/admin/submissions?type=${t}` : "/admin/submissions"}
              aria-current={t === type ? "page" : undefined}
              className={cn("rounded-full border px-3 py-1.5 text-sm", t === type ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:bg-muted")}
            >
              {t ? FORM_LABELS[t] : "All"}
            </Link>
          ))}
        </nav>

        {rows === null ? (
          <p className="mt-8 rounded-xl bg-destructive/10 p-4 text-sm text-destructive">DATABASE_URL is not configured.</p>
        ) : rows.length === 0 ? (
          <p className="mt-8 rounded-xl border bg-background p-8 text-center text-muted-foreground">No submissions yet.</p>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-xl border bg-background">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-muted/50 text-xs tracking-wide text-muted-foreground uppercase">
                <tr>
                  <th className="px-4 py-3 font-medium">Received</th>
                  <th className="px-4 py-3 font-medium">Form</th>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Contact</th>
                  <th className="px-4 py-3 font-medium">Details</th>
                  <th className="px-4 py-3 font-medium">Consent</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {rows.map((r) => (
                  <tr key={r.id} className="align-top">
                    <td className="px-4 py-3 whitespace-nowrap">{fmt.format(r.createdAt)}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{FORM_LABELS[r.formType as keyof typeof FORM_LABELS] ?? r.formType}</td>
                    <td className="px-4 py-3">{r.name ?? "—"}</td>
                    <td className="px-4 py-3">
                      <a href={`mailto:${r.email}`} className="text-primary hover:underline">
                        {r.email}
                      </a>
                      {r.phone && <div className="text-muted-foreground">{r.phone}</div>}
                    </td>
                    <td className="max-w-md px-4 py-3">
                      <Details data={r.payload} />
                    </td>
                    <td className="px-4 py-3">
                      <Details data={r.consent} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

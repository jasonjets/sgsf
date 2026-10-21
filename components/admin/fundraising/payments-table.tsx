"use client";

import { Download, Repeat, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { NativeSelect } from "@/components/common/native-select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { fmtDate, usd } from "@/lib/format";

export type PaymentRow = {
  id: string;
  date: string;
  donor: string;
  email: string;
  campaignId: string;
  campaign: string;
  type: "donation" | "membership" | "ticketing" | "peer-to-peer";
  amount: number;
  recurring: boolean;
  method: string;
  status: "succeeded" | "refunded";
};

const TYPE_LABEL: Record<PaymentRow["type"], string> = {
  donation: "Donation",
  membership: "Membership",
  ticketing: "Ticket",
  "peer-to-peer": "Peer-to-peer",
};
const METHOD_LABEL: Record<string, string> = { card: "Card", ach: "Bank (ACH)", apple_pay: "Apple Pay", google_pay: "Google Pay" };

const csvCell = (v: string | number | boolean) => {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function PaymentsTable({ rows, campaigns }: { rows: PaymentRow[]; campaigns: { id: string; title: string }[] }) {
  const [campaign, setCampaign] = useState("all");
  const [type, setType] = useState("all");
  const [q, setQ] = useState("");
  const [limit, setLimit] = useState(50);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (campaign === "all" || r.campaignId === campaign) &&
        (type === "all" || r.type === type) &&
        (!needle || r.donor.toLowerCase().includes(needle) || r.email.toLowerCase().includes(needle)),
    );
  }, [rows, campaign, type, q]);

  const total = filtered.filter((r) => r.status === "succeeded").reduce((s, r) => s + r.amount, 0);

  function exportCsv() {
    const header = ["Date", "Donor", "Email", "Campaign", "Type", "Amount", "Recurring", "Method", "Status"];
    const lines = [
      header.join(","),
      ...filtered.map((r) =>
        [r.date.slice(0, 10), r.donor, r.email, r.campaign, TYPE_LABEL[r.type], r.amount.toFixed(2), r.recurring ? "monthly" : "", METHOD_LABEL[r.method] ?? r.method, r.status]
          .map(csvCell)
          .join(","),
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sgsf-zeffy-payments-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filtered.length.toLocaleString()} payments`);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setLimit(50);
            }}
            placeholder="Search donor name or email…"
            className="h-9 w-full rounded-lg border border-input bg-background pr-3 pl-9 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
          />
        </div>
        <div className="grid grid-cols-2 gap-2 md:flex">
          <NativeSelect
            aria-label="Campaign"
            value={campaign}
            onChange={(e) => {
              setCampaign(e.target.value);
              setLimit(50);
            }}
            className="md:w-56"
          >
            <option value="all">All campaigns</option>
            {campaigns.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </NativeSelect>
          <NativeSelect
            aria-label="Type"
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setLimit(50);
            }}
            className="md:w-40"
          >
            <option value="all">All types</option>
            {Object.entries(TYPE_LABEL).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </NativeSelect>
        </div>
        <Button variant="outline" size="lg" onClick={exportCsv}>
          <Download /> Export CSV
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        {filtered.length.toLocaleString()} payments · <span className="font-semibold text-foreground">{usd(total)}</span> total
      </p>

      <div className="max-h-[560px] overflow-auto rounded-lg border">
        <Table>
          <TableHeader className="sticky top-0 z-10 bg-card">
            <TableRow className="bg-muted/40">
              <TableHead>Date</TableHead>
              <TableHead>Donor</TableHead>
              <TableHead className="hidden md:table-cell">Campaign</TableHead>
              <TableHead className="hidden sm:table-cell">Type</TableHead>
              <TableHead className="hidden lg:table-cell">Method</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.slice(0, limit).map((r) => (
              <TableRow key={r.id}>
                <TableCell className="whitespace-nowrap text-muted-foreground">{fmtDate(r.date, "short")}</TableCell>
                <TableCell>
                  <p className="max-w-[180px] truncate font-medium">{r.donor}</p>
                  <p className="max-w-[180px] truncate text-xs text-muted-foreground md:hidden">{r.campaign}</p>
                </TableCell>
                <TableCell className="hidden max-w-[220px] truncate md:table-cell">{r.campaign}</TableCell>
                <TableCell className="hidden sm:table-cell">
                  <span className="inline-flex items-center gap-1.5">
                    <Badge variant="secondary">{TYPE_LABEL[r.type]}</Badge>
                    {r.recurring && <Repeat className="size-3.5 text-brand-teal" aria-label="Monthly" />}
                  </span>
                </TableCell>
                <TableCell className="hidden text-muted-foreground lg:table-cell">{METHOD_LABEL[r.method] ?? r.method}</TableCell>
                <TableCell className="text-right font-medium tabular">
                  {r.status === "refunded" ? <span className="text-muted-foreground line-through">{usd(r.amount, { cents: true })}</span> : usd(r.amount, { cents: r.amount % 1 !== 0 })}
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                  No payments match these filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {filtered.length > limit && (
        <div className="flex justify-center">
          <Button variant="ghost" onClick={() => setLimit((l) => l + 100)}>
            Show more ({(filtered.length - limit).toLocaleString()} remaining)
          </Button>
        </div>
      )}
    </div>
  );
}

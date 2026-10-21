"use client";

import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { NativeSelect } from "@/components/common/native-select";
import { Meter } from "@/components/dash/meter";
import { fmtDate, pct } from "@/lib/format";
import type { ReportRow } from "./campaigns-view";

export function ReportsTable({ rows }: { rows: ReportRow[] }) {
  const kinds = useMemo(() => [...new Set(rows.map((r) => r.kind))], [rows]);
  const [kind, setKind] = useState("all");
  const [limit, setLimit] = useState(12);
  const shown = rows.filter((r) => kind === "all" || r.kind === kind);
  const weekly = rows.filter((r) => r.responseRate !== null && !r.inProgress);
  const avgOpen = weekly.reduce((s, r) => s + r.openRate, 0) / Math.max(1, weekly.length);
  const avgResp = weekly.reduce((s, r) => s + (r.responseRate ?? 0), 0) / Math.max(1, weekly.length);

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3 rounded-xl border border-brand-teal/30 bg-brand-teal/5 p-4 text-sm">
        <Info className="mt-0.5 size-4 shrink-0 text-brand-teal" />
        <p>
          Constant Contact can tell you who <em>opened</em> an email, but not who <em>replied</em>. SHINE&apos;s check-in links capture real responses. On the weekly
          newsletter, <strong>{pct(avgOpen)}</strong> of girls open it and <strong className="text-brand-teal">{pct(avgResp)}</strong> actually complete their
          check-in, and that&apos;s the number that shows who needs follow-up.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-[15px] font-semibold">Campaign reports</CardTitle>
          <CardDescription>From the Constant Contact reporting API, plus SHINE check-in completions</CardDescription>
          <CardAction>
            <NativeSelect value={kind} onChange={(e) => setKind(e.target.value)} className="w-52">
              <option value="all">All campaign types</option>
              {kinds.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </NativeSelect>
          </CardAction>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-4">Campaign</TableHead>
                  <TableHead>Sent</TableHead>
                  <TableHead className="text-right">Recipients</TableHead>
                  <TableHead className="w-36">Open rate</TableHead>
                  <TableHead className="text-right">Click rate</TableHead>
                  <TableHead className="w-36">Responded</TableHead>
                  <TableHead className="text-right">Bounces</TableHead>
                  <TableHead className="pr-4 text-right">Opt-outs</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {shown.slice(0, limit).map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="max-w-[280px] pl-4">
                      <p className="truncate font-medium">{r.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {r.kind} · {r.list}
                      </p>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{fmtDate(r.sentAt, "short")}</TableCell>
                    <TableCell className="text-right tabular">{r.sends.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Meter value={r.openRate} className="h-1.5" />
                        <span className="w-9 text-right text-xs tabular">{pct(r.openRate)}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right tabular">{pct(r.clickRate)}</TableCell>
                    <TableCell>
                      {r.responseRate === null ? (
                        <span className="text-xs text-muted-foreground">n/a</span>
                      ) : r.inProgress ? (
                        <span className="text-xs text-muted-foreground">In progress · {pct(r.responseRate)}</span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Meter value={r.responseRate} tone="teal" className="h-1.5" />
                          <span className="w-9 text-right text-xs font-semibold text-brand-teal tabular">{pct(r.responseRate)}</span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-right tabular">{r.bounces}</TableCell>
                    <TableCell className="pr-4 text-right tabular">{r.optOuts}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {shown.length > limit && (
            <div className="border-t px-4 pt-3 text-center">
              <Button variant="ghost" size="sm" onClick={() => setLimit((l) => l + 24)}>
                Show more ({shown.length - limit} older)
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

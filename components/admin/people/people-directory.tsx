"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { fmtDate, pct, usd } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface PeopleData {
  girls: { id: string; name: string; grade: number; school: string; program: string; mentor: string | null; score: number; rate8: number; consent: boolean; sms: boolean }[];
  mentors: { id: string; name: string; title: string; company: string; field: string; stage: string; mentees: number; hours: number }[];
  parents: { id: string; name: string; email: string; phone: string; language: "en" | "es"; girls: string }[];
  donors: { id: string; name: string; kind: string; city: string; total: number; gifts: number; last: string }[];
}

type Tab = "girls" | "mentors" | "parents" | "donors";
const LIMIT = 60;

function ScorePill({ score }: { score: number }) {
  const tone = score >= 70 ? "bg-success/15 text-success" : score >= 45 ? "bg-brand-sun/25 text-amber-800 dark:text-amber-200" : "bg-destructive/10 text-destructive";
  return <span className={cn("inline-flex min-w-9 justify-center rounded-full px-2 py-0.5 text-xs font-semibold tabular", tone)}>{score}</span>;
}

function Th({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <th className={cn("py-2 text-left text-xs font-medium text-muted-foreground", className)}>{children}</th>;
}

export function PeopleDirectory({ data }: { data: PeopleData }) {
  const [tab, setTab] = useState<Tab>("girls");
  const [q, setQ] = useState("");
  const lists = useMemo(() => {
    const match = (s: string) => !q || s.toLowerCase().includes(q.toLowerCase());
    return {
      girls: data.girls.filter((g) => match(`${g.name} ${g.school} ${g.mentor ?? ""}`)),
      mentors: data.mentors.filter((m) => match(`${m.name} ${m.company} ${m.field}`)),
      parents: data.parents.filter((p) => match(`${p.name} ${p.email} ${p.girls}`)),
      donors: data.donors.filter((d) => match(`${d.name} ${d.city}`)),
    };
  }, [data, q]);
  const count = lists[tab].length;

  return (
    <Card className="gap-3 px-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)} className="-mx-1 max-w-full overflow-x-auto px-1">
          <TabsList>
            <TabsTrigger value="girls">Girls <span className="ml-1 text-muted-foreground tabular">{data.girls.length}</span></TabsTrigger>
            <TabsTrigger value="mentors">Mentors <span className="ml-1 text-muted-foreground tabular">{data.mentors.length}</span></TabsTrigger>
            <TabsTrigger value="parents">Parents <span className="ml-1 text-muted-foreground tabular">{data.parents.length}</span></TabsTrigger>
            <TabsTrigger value="donors">Donors <span className="ml-1 text-muted-foreground tabular">{data.donors.length}</span></TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${tab}…`} className="pl-8" />
        </div>
      </div>

      <div className="-mx-4 overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          {tab === "girls" && (
            <>
              <thead>
                <tr className="border-b">
                  <Th className="pl-4">Name</Th><Th>Program</Th><Th>Mentor</Th><Th>Check-ins (8 wk)</Th><Th>Engagement</Th><Th className="pr-4">Consent</Th>
                </tr>
              </thead>
              <tbody>
                {lists.girls.slice(0, LIMIT).map((g) => (
                  <tr key={g.id} className="border-b last:border-0 hover:bg-muted/40">
                    <td className="py-2 pl-4"><p className="font-medium">{g.name}</p><p className="text-xs text-muted-foreground">Grade {g.grade} · {g.school}</p></td>
                    <td className="py-2">{g.program}</td>
                    <td className="py-2">{g.mentor ?? <span className="text-muted-foreground">{g.program === "IMPACT" ? "Group program" : "Awaiting match"}</span>}</td>
                    <td className="py-2 tabular">{g.consent ? pct(g.rate8) : "—"}</td>
                    <td className="py-2">{g.consent ? <ScorePill score={g.score} /> : <span className="text-xs text-muted-foreground">—</span>}</td>
                    <td className="py-2 pr-4">
                      {g.consent ? <Badge variant="secondary">Program{g.sms ? " + SMS" : ""}</Badge> : <Badge variant="destructive">Missing</Badge>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </>
          )}
          {tab === "mentors" && (
            <>
              <thead>
                <tr className="border-b"><Th className="pl-4">Name</Th><Th>Company</Th><Th>Field</Th><Th>Stage</Th><Th>Mentees</Th><Th className="pr-4 text-right">Hours</Th></tr>
              </thead>
              <tbody>
                {lists.mentors.slice(0, LIMIT).map((m) => (
                  <tr key={m.id} className="border-b last:border-0 hover:bg-muted/40">
                    <td className="py-2 pl-4"><p className="font-medium">{m.name}</p><p className="text-xs text-muted-foreground">{m.title}</p></td>
                    <td className="py-2">{m.company}</td>
                    <td className="py-2">{m.field}</td>
                    <td className="py-2"><Badge variant={m.stage === "Active" ? "default" : "outline"}>{m.stage}</Badge></td>
                    <td className="py-2 tabular">{m.mentees}</td>
                    <td className="py-2 pr-4 text-right tabular">{m.hours}</td>
                  </tr>
                ))}
              </tbody>
            </>
          )}
          {tab === "parents" && (
            <>
              <thead>
                <tr className="border-b"><Th className="pl-4">Name</Th><Th>Daughter(s)</Th><Th>Email</Th><Th>Phone</Th><Th className="pr-4">Language</Th></tr>
              </thead>
              <tbody>
                {lists.parents.slice(0, LIMIT).map((p) => (
                  <tr key={p.id} className="border-b last:border-0 hover:bg-muted/40">
                    <td className="py-2 pl-4 font-medium">{p.name}</td>
                    <td className="py-2">{p.girls}</td>
                    <td className="py-2 text-muted-foreground">{p.email}</td>
                    <td className="py-2 text-muted-foreground tabular">{p.phone}</td>
                    <td className="py-2 pr-4">{p.language === "es" ? <Badge variant="secondary">Español</Badge> : "English"}</td>
                  </tr>
                ))}
              </tbody>
            </>
          )}
          {tab === "donors" && (
            <>
              <thead>
                <tr className="border-b"><Th className="pl-4">Name</Th><Th>Type</Th><Th>City</Th><Th>Gifts</Th><Th>Last gift</Th><Th className="pr-4 text-right">Lifetime</Th></tr>
              </thead>
              <tbody>
                {lists.donors.slice(0, LIMIT).map((d) => (
                  <tr key={d.id} className="border-b last:border-0 hover:bg-muted/40">
                    <td className="py-2 pl-4 font-medium">{d.name}</td>
                    <td className="py-2 capitalize">{d.kind}</td>
                    <td className="py-2">{d.city}</td>
                    <td className="py-2 tabular">{d.gifts}</td>
                    <td className="py-2 text-muted-foreground">{fmtDate(d.last)}</td>
                    <td className="py-2 pr-4 text-right font-medium tabular">{usd(d.total)}</td>
                  </tr>
                ))}
              </tbody>
            </>
          )}
        </table>
      </div>
      <p className="text-xs text-muted-foreground">
        Showing {Math.min(LIMIT, count)} of {count}
        {tab === "donors" && " · synced from Zeffy contacts"}
      </p>
    </Card>
  );
}

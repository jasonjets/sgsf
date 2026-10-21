import { Baby, Camera, FileCheck2, MessageSquare } from "lucide-react";
import { KpiCard } from "@/components/dash/kpi-card";
import { PageHeader } from "@/components/dash/page-header";
import { ConsentMatrix, type ConsentRow } from "@/components/admin/consent/consent-matrix";
import { demoData } from "@/lib/data/seed";
import { fullName, pct } from "@/lib/format";

export const metadata = { title: "Consent Center" };

export default function ConsentPage() {
  const d = demoData();
  const parents = new Map(d.parents.map((p) => [p.id, p]));
  const rows: ConsentRow[] = d.girls.map((g) => {
    const p = parents.get(g.parentId)!;
    return {
      id: g.id,
      girl: fullName(g),
      grade: g.grade,
      age: g.age,
      under13: g.age < 13 || g.grade <= 7,
      program: g.consents.program,
      media: g.consents.media,
      sms: g.consents.sms,
      signedAt: g.consents.signedAt ?? null,
      parent: fullName(p),
      parentLang: p.language,
    };
  });
  const n = rows.length;
  const share = (k: "program" | "media" | "sms") => rows.filter((r) => r[k]).length / n;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Organization · Trust & safety"
        title="Consent Center"
        description="Parent e-signatures for program participation, photo/media release and text messaging. The system won't message a girl or collect her data until the right consent is on file."
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard accent label="Program consent" value={pct(share("program"))} hint={`${rows.filter((r) => !r.program).length} girls missing`} icon={FileCheck2} />
        <KpiCard label="Photo / media release" value={pct(share("media"))} hint="checked before any photo is posted" icon={Camera} />
        <KpiCard label="SMS opt-in" value={pct(share("sms"))} hint="parent opt-in required" icon={MessageSquare} />
        <KpiCard label="Under 13" value={rows.filter((r) => r.under13).length} hint="extra privacy protections" icon={Baby} />
      </div>
      <ConsentMatrix rows={rows} />
    </div>
  );
}

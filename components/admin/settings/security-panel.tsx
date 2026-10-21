import { DatabaseBackup, KeyRound, ScrollText, UserCog } from "lucide-react";
import { ChartCard } from "@/components/dash/chart-card";

const ROLES = [
  ["Founder / Admin", "Everything, including donor and payment data"],
  ["Program staff", "Girls, mentors, check-ins, events, consent"],
  ["Mentor", "Only their own mentees' check-in status and messages"],
  ["Parent", "Only their own daughter(s), consents and payments"],
  ["Girl", "Her own check-ins, events, scholarship application"],
];

const AUDIT = [
  ["3:02 PM", "Loretta G.", "Exported sponsor report (Microsoft IMPACT)"],
  ["2:40 PM", "Staff · D. Carter", "Viewed consent record · Grade 6 girl"],
  ["11:15 AM", "System", "Paused messaging for 1 girl (consent withdrawn)"],
  ["Yesterday", "Loretta G.", "Approved “SHINE Weekly” draft"],
];

export function SecurityPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <ChartCard title={<span className="inline-flex items-center gap-2"><UserCog className="size-4 text-brand-teal" /> Roles & access</span>} description="Everyone sees only what they need">
        <ul className="space-y-2 text-sm">
          {ROLES.map(([r, d]) => (
            <li key={r}>
              <p className="font-medium">{r}</p>
              <p className="text-xs text-muted-foreground">{d}</p>
            </li>
          ))}
        </ul>
      </ChartCard>
      <ChartCard title={<span className="inline-flex items-center gap-2"><ScrollText className="size-4 text-brand-teal" /> Audit log</span>} description="Every view of a girl's record and every export is logged">
        <ul className="space-y-2.5 text-sm">
          {AUDIT.map(([t, who, what]) => (
            <li key={t + what} className="flex gap-3">
              <span className="w-16 shrink-0 text-xs text-muted-foreground tabular">{t}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-muted-foreground">{who}</span>
                {what}
              </span>
            </li>
          ))}
        </ul>
      </ChartCard>
      <ChartCard title={<span className="inline-flex items-center gap-2"><DatabaseBackup className="size-4 text-brand-teal" /> Backups & keys</span>} description="Managed by Blackshore">
        <ul className="space-y-3 text-sm">
          <li className="flex gap-2"><DatabaseBackup className="mt-0.5 size-4 shrink-0 text-success" /><span>Nightly encrypted backups, 30-day point-in-time restore. Last backup 2:00 AM ✓</span></li>
          <li className="flex gap-2"><KeyRound className="mt-0.5 size-4 shrink-0 text-success" /><span>API keys stored server-side, never in the browser. Rotated every 90 days.</span></li>
          <li className="flex gap-2"><UserCog className="mt-0.5 size-4 shrink-0 text-success" /><span>Two-factor sign-in for every staff account.</span></li>
        </ul>
      </ChartCard>
    </div>
  );
}

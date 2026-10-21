"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CalendarCheck, Loader2, Mail, MessageSquareText, Pencil, RefreshCw, ShieldCheck, Sparkles, Wand2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { NativeSelect } from "@/components/common/native-select";
import { Sunburst } from "@/components/brand/sunburst";
import type { CampaignType } from "@/lib/data/types";
import type { CampaignDraft, CampaignDraftInput } from "@/lib/integrations/ai/types";
import type { CCList } from "@/lib/integrations/constantContact/types";
import { cn } from "@/lib/utils";
import { EmailPreview, SmsPreview } from "./previews";

type Channel = CampaignDraftInput["channel"];

const SEGMENTS = [
  { id: "seg-first", name: "First-time donors (Zeffy segment)" },
  { id: "seg-lapsed", name: "Gave last year, not this year (Zeffy segment)" },
  { id: "seg-zeffy", name: "Triggered by each Zeffy payment" },
  { id: "seg-seniors", name: "Grades 11–12 (portal segment)" },
];

const PRESETS: Record<CampaignType, { audience: string; cadence: string; tone: string; channel: Channel; keyPoints: string }> = {
  "Weekly Girls Newsletter": { audience: "l-girls", cadence: "Every Monday · 10:00 AM", tone: "Upbeat, encouraging", channel: "email+sms", keyPoints: "College & Scholarship Workshop on Oct 31 at TSU\nNew summer internship listings in the portal\nSTEM spotlight: a Houston engineer designing offshore wind farms" },
  "Monthly Check-in": { audience: "l-girls", cadence: "1st of each month · 10:00 AM", tone: "Warm, caring", channel: "email+sms", keyPoints: "Remind girls their mentor sees their answers" },
  "Event Promo": { audience: "l-news", cadence: "Weekly until event", tone: "Exciting, elegant", channel: "email", keyPoints: "Hear from our scholarship recipients\nMeet the mentors behind 40/40\nTables still available for sponsors" },
  "Donor Thank-you": { audience: "seg-zeffy", cadence: "Within 5 minutes of a gift", tone: "Grateful, personal", channel: "email", keyPoints: "" },
  "Second-gift Nurture": { audience: "seg-first", cadence: "Day 7 · Day 30 · Day 75 after first gift", tone: "Story-driven, warm", channel: "email", keyPoints: "" },
  "Lapsed-donor Win-back": { audience: "seg-lapsed", cadence: "Quarterly", tone: "Heartfelt, impact-focused", channel: "email", keyPoints: "" },
  "Scholarship Deadline": { audience: "seg-seniors", cadence: "14, 7 and 2 days before deadline", tone: "Motivating, clear", channel: "email+sms", keyPoints: "Deadline: December 1\nMentors can write recommendations" },
  "Mentor Digest": { audience: "l-mentors", cadence: "Every Monday · 7:00 AM", tone: "Concise, appreciative", channel: "email", keyPoints: "" },
};

const TONES = ["Upbeat, encouraging", "Warm, caring", "Exciting, elegant", "Grateful, personal", "Story-driven, warm", "Heartfelt, impact-focused", "Motivating, clear", "Concise, appreciative"];

const GIRL_TYPES: CampaignType[] = ["Weekly Girls Newsletter", "Monthly Check-in", "Scholarship Deadline"];

export function CampaignBuilder({
  lists,
  types,
  initialType,
  smsOptIn,
  programGirls,
}: {
  lists: CCList[];
  types: CampaignType[];
  initialType?: CampaignType;
  smsOptIn: number;
  programGirls: number;
}) {
  const start = initialType ?? "Weekly Girls Newsletter";
  const [type, setType] = useState<CampaignType>(start);
  const [audience, setAudience] = useState(PRESETS[start].audience);
  const [cadence, setCadence] = useState(PRESETS[start].cadence);
  const [tone, setTone] = useState(PRESETS[start].tone);
  const [channel, setChannel] = useState<Channel>(PRESETS[start].channel);
  const [keyPoints, setKeyPoints] = useState(PRESETS[start].keyPoints);
  const [language, setLanguage] = useState<"en" | "es">("en");
  const [approval, setApproval] = useState<"auto" | "review">(start === "Lapsed-donor Win-back" || start === "Event Promo" ? "review" : "auto");
  const [variant, setVariant] = useState(0);
  const [draft, setDraft] = useState<CampaignDraft | null>(null);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);

  const applyType = (t: CampaignType) => {
    const p = PRESETS[t];
    setType(t);
    setAudience(p.audience);
    setCadence(p.cadence);
    setTone(p.tone);
    setChannel(p.channel);
    setKeyPoints(p.keyPoints);
    setDraft(null);
    setVariant(0);
  };

  const generate = async (nextVariant: number) => {
    setLoading(true);
    setEditing(false);
    try {
      const audienceName = [...lists.map((l) => ({ id: l.id, name: l.name })), ...SEGMENTS].find((a) => a.id === audience)?.name ?? audience;
      const input: CampaignDraftInput = { type, channel, audience: audienceName, tone, keyPoints, language, variant: nextVariant };
      const res = await fetch("/api/ai/draft", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) });
      const data = (await res.json()) as CampaignDraft;
      setDraft(data);
      setVariant(nextVariant);
    } catch {
      toast.error("Couldn't reach the AI writer. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const schedule = () => {
    if (!draft) return;
    const parts: string[] = [];
    if (channel !== "sms") parts.push("Scheduled in Constant Contact");
    if (channel !== "email") parts.push("Queued for Twilio");
    toast.success(parts.join(" · "), {
      description: approval === "review" ? `“${draft.subject}” will wait in your review queue before each send (${cadence}).` : `“${draft.subject}” will send automatically: ${cadence}.`,
    });
  };

  const isGirlCampaign = GIRL_TYPES.includes(type);
  const smsOn = channel !== "email";
  const smsText = draft?.sms ?? (smsOn && draft ? `${draft.subject} — ${draft.previewText} Reply STOP to opt out.` : "");

  return (
    <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
      <Card className="xl:sticky xl:top-20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[15px] font-semibold">
            <Wand2 className="size-4 text-brand-teal" /> Automation builder
          </CardTitle>
          <CardDescription>Tell the AI what this campaign is for. It writes every send in SHINE&apos;s voice.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Field label="Campaign type">
            <NativeSelect value={type} onChange={(e) => applyType(e.target.value as CampaignType)}>
              {types.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </NativeSelect>
          </Field>

          <Field label="Channel">
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  ["email", "Email", Mail],
                  ["sms", "SMS", MessageSquareText],
                  ["email+sms", "Both", Sparkles],
                ] as const
              ).map(([value, label, Icon]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setChannel(value)}
                  aria-pressed={channel === value}
                  className={cn(
                    "flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-sm font-medium transition-colors",
                    channel === value ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted",
                  )}
                >
                  <Icon className="size-3.5" /> {label}
                </button>
              ))}
            </div>
            {smsOn && (
              <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-brand-teal/10 px-2.5 py-2 text-xs text-foreground">
                <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-brand-teal" />
                <span>
                  {isGirlCampaign ? (
                    <>
                      Texts go only to the <strong>{smsOptIn}</strong> of {programGirls} girls whose parent opted in to SMS. The other {programGirls - smsOptIn} get email.
                    </>
                  ) : (
                    <>Texts go only to contacts with SMS consent on file. Twilio handles STOP/HELP automatically.</>
                  )}
                </span>
              </p>
            )}
          </Field>

          <Field label="Audience">
            <NativeSelect value={audience} onChange={(e) => setAudience(e.target.value)}>
              <optgroup label="Constant Contact lists">
                {lists.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name} ({l.memberCount.toLocaleString()})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Smart segments">
                {SEGMENTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </optgroup>
            </NativeSelect>
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Cadence">
              <Input value={cadence} onChange={(e) => setCadence(e.target.value)} />
            </Field>
            <Field label="Tone">
              <NativeSelect value={tone} onChange={(e) => setTone(e.target.value)}>
                {[...new Set([tone, ...TONES])].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </NativeSelect>
            </Field>
          </div>

          <Field label="Key points to include" hint="One per line. Leave blank and the AI pulls highlights from your data.">
            <Textarea rows={4} value={keyPoints} onChange={(e) => setKeyPoints(e.target.value)} placeholder="e.g. Robotics Build Day is Saturday" />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Language">
              <Segmented value={language} onChange={setLanguage} options={[["en", "English"], ["es", "Español"]]} />
            </Field>
            <Field label="Approval">
              <Segmented value={approval} onChange={setApproval} options={[["auto", "Auto-send"], ["review", "I review"]]} />
            </Field>
          </div>

          <Button size="lg" className="w-full" onClick={() => generate(0)} disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : <Sparkles />} {draft ? "Generate fresh draft" : "Generate with AI"}
          </Button>
        </CardContent>
      </Card>

      <Card className="min-w-0">
        <CardHeader>
          <CardTitle className="text-[15px] font-semibold">Preview</CardTitle>
          <CardDescription>
            {draft ? `${type} · ${approval === "auto" ? "sends automatically" : "waits for your approval"}` : "Your AI draft appears here, with email and text previews."}
          </CardDescription>
        </CardHeader>
        <CardContent className="min-w-0">
          {!draft && !loading && (
            <div className="grid place-items-center rounded-xl border border-dashed px-6 py-16 text-center">
              <Sunburst className="size-16 opacity-80" showLabel={false} />
              <p className="mt-4 font-medium">Pick a campaign type and press Generate</p>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                The AI uses your tone, key points and this week&apos;s data (events, gala progress, mentor hours) to write the draft.
              </p>
            </div>
          )}
          {loading && (
            <div className="grid place-items-center rounded-xl border border-dashed px-6 py-16 text-center">
              <Sunburst className="size-16 animate-spin [animation-duration:3s]" showLabel={false} />
              <p className="mt-4 text-sm text-muted-foreground">Writing in SHINE&apos;s voice…</p>
            </div>
          )}
          {draft && !loading && (
            <div className="space-y-4">
              {language === "es" && (
                <p className="rounded-lg bg-brand-sun/15 px-3 py-2 text-xs text-amber-900 dark:text-amber-100">
                  Prototype preview is in English. In the live build the AI writes the Spanish version directly, for families who prefer Spanish.
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" onClick={() => generate(variant + 1)}>
                  <RefreshCw /> Regenerate
                </Button>
                <Button variant="outline" onClick={() => setEditing((e) => !e)}>
                  <Pencil /> {editing ? "Done editing" : "Edit text"}
                </Button>
                <Button className="ml-auto" onClick={schedule}>
                  {approval === "auto" ? <Zap /> : <CalendarCheck />} {approval === "auto" ? "Activate automation" : "Schedule for review"}
                </Button>
              </div>

              {editing && (
                <div className="space-y-3 rounded-xl border bg-muted/40 p-3">
                  <Field label="Subject">
                    <Input value={draft.subject} onChange={(e) => setDraft({ ...draft, subject: e.target.value })} />
                  </Field>
                  <Field label="Preview text">
                    <Input value={draft.previewText} onChange={(e) => setDraft({ ...draft, previewText: e.target.value })} />
                  </Field>
                  {channel !== "sms" && (
                    <Field label="Email body">
                      <Textarea rows={10} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} />
                    </Field>
                  )}
                  {smsOn && (
                    <Field label="Text message">
                      <Textarea rows={3} value={smsText} onChange={(e) => setDraft({ ...draft, sms: e.target.value })} />
                    </Field>
                  )}
                </div>
              )}

              <div className={cn("grid gap-4", smsOn && channel !== "sms" && "2xl:grid-cols-[minmax(0,1fr)_280px]")}>
                {channel !== "sms" && <EmailPreview subject={draft.subject} previewText={draft.previewText} body={draft.body} />}
                {smsOn && (
                  <div className="flex flex-col items-center gap-2">
                    <SmsPreview text={smsText} />
                    <p className="text-center text-xs text-muted-foreground">Girls reply 1–5 and it counts as their check-in.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-semibold text-muted-foreground uppercase">{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function Segmented<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: readonly (readonly [T, string])[] }) {
  return (
    <div className="grid grid-flow-col rounded-lg border p-0.5">
      {options.map(([v, label]) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          aria-pressed={value === v}
          className={cn("rounded-md px-2 py-1.5 text-sm font-medium transition-colors", value === v ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground")}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

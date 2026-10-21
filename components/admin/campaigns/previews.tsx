"use client";

import { ChevronLeft, Inbox, Paperclip, Reply, Star } from "lucide-react";
import { Sunburst } from "@/components/brand/sunburst";
import { cn } from "@/lib/utils";

/** Renders the plain-text draft body as an email: CTA lines become buttons, the 1–5 row becomes tap targets. */
function EmailBody({ body }: { body: string }) {
  const lines = body.split("\n");
  return (
    <div className="space-y-2 text-[13.5px] leading-relaxed text-slate-700">
      {lines.map((line, i) => {
        const t = line.trim();
        if (!t) return <div key={i} className="h-1" />;
        if (/^(\[\s*\d\s*\]\s*){3,}$/.test(t)) {
          const nums = t.match(/\d/g)!;
          return (
            <div key={i} className="flex gap-2 py-1">
              {nums.map((n) => (
                <span key={n} className="grid size-10 place-items-center rounded-full border-2 border-[#1aa6a6] text-sm font-semibold text-[#0b4a63]">
                  {n}
                </span>
              ))}
            </div>
          );
        }
        const cta = t.match(/^\[\s*(.+?)\s*\]$/);
        if (cta) {
          return (
            <div key={i} className="py-1">
              <span className="inline-block rounded-full bg-[#0b4a63] px-5 py-2 text-sm font-semibold text-white">{cta[1]}</span>
            </div>
          );
        }
        return (
          <p key={i} className={cn(t.startsWith("•") || t.startsWith("☐") || /^\d\./.test(t) ? "pl-2" : "")}>
            {line}
          </p>
        );
      })}
    </div>
  );
}

export function EmailPreview({ subject, previewText, body, fromName = "SUPERGirls SHINE" }: { subject: string; previewText: string; body: string; fromName?: string }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white text-slate-900 shadow-sm dark:border-slate-700">
      <div className="flex items-center gap-2 border-b bg-slate-50 px-3 py-2 text-xs text-slate-500">
        <Inbox className="size-3.5" /> Inbox
        <span className="ml-auto flex items-center gap-3">
          <Reply className="size-3.5" />
          <Star className="size-3.5" />
        </span>
      </div>
      <div className="border-b px-4 py-3">
        <p className="text-base font-semibold">{subject || "Subject line"}</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-full bg-[#e8f3f5]">
            <Sunburst className="size-7" showLabel={false} />
          </span>
          <div className="min-w-0 text-xs">
            <p className="font-medium text-slate-800">
              {fromName} <span className="font-normal text-slate-500">&lt;hello@supergirlsshine.org&gt;</span>
            </p>
            <p className="truncate text-slate-500">{previewText}</p>
          </div>
        </div>
      </div>
      <div className="bg-[#f7fafb] p-3 sm:p-5">
        <div className="mx-auto max-w-[560px] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center gap-2 bg-[#0b4a63] px-5 py-3 text-white">
            <span className="grid size-8 place-items-center rounded-full bg-white">
              <Sunburst className="size-7" />
            </span>
            <span className="text-sm font-semibold tracking-tight">
              SUPER<span className="text-[#5fd6d4]">Girls</span> SHINE
            </span>
          </div>
          <div className="h-1 bg-gradient-to-r from-[#1aa6a6] via-[#f5b841] to-[#1aa6a6]" />
          <div className="px-5 py-5">
            <EmailBody body={body} />
          </div>
          <div className="border-t bg-slate-50 px-5 py-3 text-[11px] text-slate-500">
            SUPERGirls SHINE Foundation · Houston, TX · <span className="underline">Unsubscribe</span> · Sent with Constant Contact
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1.5 border-t px-3 py-2 text-[11px] text-slate-500">
        <Paperclip className="size-3" /> Check-in buttons link to each girl&apos;s private SHINE check-in page
      </div>
    </div>
  );
}

/** Carrier billing segments: emoji/accents force UCS-2 (70 chars, 67 when split). */
function segments(text: string) {
  const unicode = /[^\x00-\x7F]/.test(text);
  const single = unicode ? 70 : 160;
  const multi = unicode ? 67 : 153;
  return text.length <= single ? 1 : Math.ceil(text.length / multi);
}

export function SmsPreview({ text }: { text: string }) {
  return (
    <div className="mx-auto w-[260px] rounded-[2.2rem] border-[7px] border-slate-900 bg-slate-900 shadow-xl">
      <div className="overflow-hidden rounded-[1.7rem] bg-white">
        <div className="relative flex items-center justify-center border-b bg-slate-50 px-3 pt-5 pb-2">
          <span className="absolute top-1.5 left-1/2 h-1.5 w-14 -translate-x-1/2 rounded-full bg-slate-900" />
          <ChevronLeft className="absolute left-2 size-4 text-sky-500" />
          <div className="flex flex-col items-center">
            <span className="grid size-8 place-items-center rounded-full bg-[#e8f3f5]">
              <Sunburst className="size-7" showLabel={false} />
            </span>
            <span className="mt-0.5 text-[10px] font-medium text-slate-700">SHINE · (713) 555-0100</span>
          </div>
        </div>
        <div className="flex min-h-[300px] flex-col gap-2 px-3 py-4">
          <p className="text-center text-[10px] text-slate-400">Today 10:00 AM</p>
          <div className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-slate-200 px-3 py-2 text-[12.5px] leading-snug text-slate-900">{text || "…"}</div>
          <div className="max-w-[40%] self-end rounded-2xl rounded-br-md bg-sky-500 px-3 py-2 text-[12.5px] text-white">5 🙌</div>
          <div className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-slate-200 px-3 py-2 text-[12.5px] leading-snug text-slate-900">
            Love that! ☀️ Your mentor will see your check-in. Have a great week!
          </div>
          <p className="mt-auto text-center text-[10px] text-slate-400">
            {text.length} characters · {segments(text)} SMS segment{segments(text) > 1 ? "s" : ""}
          </p>
        </div>
      </div>
    </div>
  );
}

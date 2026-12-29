import { ArrowUpRight } from "lucide-react";

/** A Zeffy donation form, with a link to open it on its own page. */
export function ZeffyForm({ url, title }: { url: string; title: string }) {
  return (
    <div className="overflow-hidden rounded-3xl border bg-card shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b px-6 py-5">
        <div>
          <p className="text-lg font-semibold">{title}</p>
          <p className="text-sm text-muted-foreground">Give below, or open the secure Zeffy form on its own page.</p>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-teal px-5 text-sm font-semibold text-white hover:bg-[#0b6363]"
        >
          Give now <ArrowUpRight className="size-4" aria-hidden />
          <span className="sr-only"> (opens Zeffy in a new tab)</span>
        </a>
      </div>
      <iframe
        title={`${title} donation form powered by Zeffy`}
        // Zeffy serves an iframe-friendly version of each form under /embed/.
        src={url.replace("/donation-form/", "/embed/donation-form/")}
        // Inside a closed drop-down, this waits to load until it is opened.
        loading="lazy"
        className="h-[660px] w-full border-0"
        allow="payment"
      />
    </div>
  );
}

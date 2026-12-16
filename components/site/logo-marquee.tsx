"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import type { Partner } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Auto-scrolling sponsor logos. The list is rendered twice and shifted by
 * half its width for a seamless loop; the copy is hidden from assistive tech.
 * Pauses on hover/focus, has a pause button (WCAG 2.2.2), and doesn't move for
 * people who prefer reduced motion: it becomes a swipeable row instead.
 */
export function LogoMarquee({
  partners,
  label,
}: {
  partners: Partner[];
  label: string;
}) {
  const [paused, setPaused] = useState(false);
  const seconds = partners.length * 4;

  const list = (copy: boolean) => (
    <ul
      aria-hidden={copy || undefined}
      className={cn(
        "flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6",
        copy ? "motion-reduce:hidden" : "motion-reduce:pr-0",
      )}
    >
      {partners.map((p) => (
        <li
          key={p.name}
          className="flex h-24 w-40 shrink-0 items-center justify-center rounded-2xl border bg-white px-4 py-4 sm:h-32 sm:w-60 sm:px-6 sm:py-5"
        >
          <Image
            src={p.logo.src}
            alt={copy ? "" : p.logo.alt}
            width={p.logo.width}
            height={p.logo.height}
            sizes="240px"
            className="max-h-full w-auto max-w-full object-contain"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <div
        role="region"
        aria-label={label}
        className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]"
      >
        <div
          className={cn(
            "flex w-max animate-[marquee_var(--marquee-duration)_linear_infinite] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none",
            paused && "[animation-play-state:paused]",
          )}
          style={{ "--marquee-duration": `${seconds}s` } as React.CSSProperties}
        >
          {list(false)}
          {list(true)}
        </div>
      </div>
      <div className="mx-auto max-w-7xl">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:hidden"
        >
          {paused ? (
            <Play className="size-3.5" aria-hidden />
          ) : (
            <Pause className="size-3.5" aria-hidden />
          )}
          {paused ? "Play" : "Pause"} logos
        </button>
      </div>
    </div>
  );
}

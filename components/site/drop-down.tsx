"use client";

import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** A button that shows or hides what's under it. Links to #id arrive with it open. */
export function DropDown({ id, label, className, buttonClassName, children }: {
  id: string;
  label: React.ReactNode;
  className?: string;
  buttonClassName?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  // Browsers open it for #id on a full page load, but not on in-site navigation.
  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === `#${id}` && ref.current) ref.current.open = true;
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [id]);

  return (
    // The browser can open it before React hydrates, so the open attribute may differ.
    <details ref={ref} suppressHydrationWarning className={cn("group", className)}>
      <summary
        className={cn(
          "flex h-12 w-fit cursor-pointer list-none items-center gap-2 rounded-full bg-brand-teal px-6 font-semibold text-white hover:bg-[#0b6363] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal [&::-webkit-details-marker]:hidden",
          buttonClassName,
        )}
      >
        {label}
        <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div id={id} className="mt-6 scroll-mt-44">
        {children}
      </div>
    </details>
  );
}

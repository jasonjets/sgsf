"use client";

import { useEffect, useRef, useState } from "react";

/** "3,100+" → { prefix: "", n: 3100, suffix: "+", grouped: true } */
function parse(value: string) {
  const m = /^(\D*)([\d,]+)(.*)$/.exec(value);
  if (!m) return null;
  const digits = m[2];
  const n = Number(digits.replace(/,/g, ""));
  if (!Number.isFinite(n)) return null;
  return { prefix: m[1], n, suffix: m[3], grouped: digits.includes(",") };
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const DURATION = 1400;

/**
 * Counts up to the whole number inside `value` the first time it scrolls into
 * view. The final value is what renders on the server, so it is also what shows
 * without JavaScript, with reduced motion, or in search results.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const parsed = parse(value);
    if (!el || !parsed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { prefix, n, suffix, grouped } = parsed;
    const render = (x: number) => `${prefix}${grouped ? x.toLocaleString("en-US") : String(x)}${suffix}`;
    setShown(render(0));

    let frame = 0;
    const run = () => {
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        setShown(render(Math.round(easeOut(t) * n)));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  // The accessible name stays the final value, so screen readers never read a
  // number that is still counting.
  return (
    <span ref={ref} className={className}>
      <span aria-hidden>{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

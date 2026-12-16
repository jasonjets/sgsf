import Image from "next/image";
import { cn } from "@/lib/utils";

const RINGS = [
  { r: 36, dot: 6.2, count: 14, offset: 0 },
  { r: 50, dot: 5.4, count: 14, offset: 0.5 },
  { r: 62, dot: 4.6, count: 14, offset: 0 },
  { r: 73, dot: 3.6, count: 14, offset: 0.5 },
];
const RAYS = 28;

/**
 * Vector recreation of the SGSF "SHINE" sunburst mark. Swap for the official
 * high-resolution logo file once SGSF supplies it (see CONTENT-TODO.md).
 */
export function Sunburst({
  className,
  label = "SHINE",
  showLabel = true,
  rays = true,
  title = "SUPERGirls SHINE Foundation",
}: {
  className?: string;
  label?: string;
  showLabel?: boolean;
  rays?: boolean;
  title?: string;
}) {
  return (
    <svg
      viewBox="-100 -100 200 200"
      className={cn("size-10", className)}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      {rays &&
        Array.from({ length: RAYS }, (_, i) => {
          const a = (i / RAYS) * Math.PI * 2;
          const w = 0.035;
          const inner = 66;
          const outer = 98;
          const p = (rad: number, ang: number) => `${(Math.cos(ang) * rad).toFixed(2)},${(Math.sin(ang) * rad).toFixed(2)}`;
          return (
            <polygon
              key={`ray-${i}`}
              points={`${p(inner, a - w)} ${p(outer, a)} ${p(inner, a + w)}`}
              fill="var(--brand-teal-bright)"
            />
          );
        })}
      {RINGS.map((ring, ri) =>
        Array.from({ length: ring.count }, (_, i) => {
          const a = ((i + ring.offset) / ring.count) * Math.PI * 2;
          return (
            <circle
              key={`d-${ri}-${i}`}
              cx={(Math.cos(a) * ring.r).toFixed(2)}
              cy={(Math.sin(a) * ring.r).toFixed(2)}
              r={ring.dot}
              fill="var(--brand-petrol)"
              className="dark:fill-[#5cc8e6]"
            />
          );
        }),
      )}
      <circle r="28" fill="var(--brand-petrol)" className="dark:fill-[#5cc8e6]" />
      {showLabel && (
        <text
          y="5.5"
          textAnchor="middle"
          fontSize="15"
          fontWeight="500"
          letterSpacing="0.5"
          fill="#fff"
          className="dark:fill-[#04212b]"
          style={{ fontFamily: "var(--font-jost), sans-serif" }}
        >
          {label}
        </text>
      )}
    </svg>
  );
}

/** SGSF's official logo (public/images/brand/sgsf-logo.png, 373×144). */
export function Wordmark({ className }: { className?: string; compact?: boolean }) {
  return (
    <Image
      src="/images/brand/sgsf-logo.png"
      alt="SUPERGirls SHINE Foundation"
      width={373}
      height={144}
      priority
      className={cn("h-14 w-auto", className)}
    />
  );
}

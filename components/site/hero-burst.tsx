import { cn } from "@/lib/utils";

const RAYS = 36;
const RINGS = [
  { r: 38, dot: 6.4, count: 14, offset: 0 },
  { r: 52, dot: 5.4, count: 14, offset: 0.5 },
  { r: 64, dot: 4.4, count: 14, offset: 0 },
  { r: 75, dot: 3.4, count: 14, offset: 0.5 },
];

/** Large animated sunburst for heroes. Rays rotate slowly, dot rings breathe;
 * both stop for prefers-reduced-motion. */
export function HeroBurst({ className, label = "SHINE", tone = "dark" }: { className?: string; label?: string; tone?: "dark" | "light" }) {
  const dot = tone === "dark" ? "#ffffff" : "var(--brand-petrol)";
  const disc = tone === "dark" ? "#ffffff" : "var(--brand-petrol)";
  const text = tone === "dark" ? "var(--brand-petrol)" : "#ffffff";
  const p = (rad: number, ang: number) => `${(Math.cos(ang) * rad).toFixed(2)},${(Math.sin(ang) * rad).toFixed(2)}`;
  return (
    <svg viewBox="-100 -100 200 200" className={cn("size-full", className)} aria-hidden>
      <defs>
        <radialGradient id="hb-glow">
          <stop offset="0%" stopColor="var(--brand-teal-bright)" stopOpacity="0.35" />
          <stop offset="70%" stopColor="var(--brand-teal-bright)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="98" fill="url(#hb-glow)" />
      <g className="motion-safe:animate-[spin_120s_linear_infinite]" style={{ transformOrigin: "0px 0px" }}>
        {Array.from({ length: RAYS }, (_, i) => {
          const a = (i / RAYS) * Math.PI * 2;
          const long = i % 2 === 0;
          const inner = 70;
          const outer = long ? 99 : 90;
          const w = long ? 0.03 : 0.022;
          return <polygon key={i} points={`${p(inner, a - w)} ${p(outer, a)} ${p(inner, a + w)}`} fill="var(--brand-teal-bright)" opacity={long ? 1 : 0.7} />;
        })}
      </g>
      {RINGS.map((ring, ri) => (
        <g
          key={ri}
          className="motion-safe:animate-pulse"
          style={{ animationDelay: `${ri * 350}ms`, animationDuration: "3.2s" }}
        >
          {Array.from({ length: ring.count }, (_, i) => {
            const a = ((i + ring.offset) / ring.count) * Math.PI * 2;
            return <circle key={i} cx={(Math.cos(a) * ring.r).toFixed(2)} cy={(Math.sin(a) * ring.r).toFixed(2)} r={ring.dot} fill={dot} opacity={1 - ri * 0.12} />;
          })}
        </g>
      ))}
      <circle r="29" fill={disc} />
      <text y="5.5" textAnchor="middle" fontSize="15" fontWeight="500" letterSpacing="0.6" fill={text} style={{ fontFamily: "var(--font-jost), sans-serif" }}>
        {label}
      </text>
    </svg>
  );
}

import { cn } from "@/lib/utils";

// Deterministic QR-looking grid for demo tickets. Not a scannable code;
// the real build renders a signed ticket QR.
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

const N = 21;

function finder(x: number, y: number) {
  const inBox = (ox: number, oy: number) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7;
  for (const [ox, oy] of [[0, 0], [N - 7, 0], [0, N - 7]]) {
    if (inBox(ox, oy)) {
      const dx = x - ox, dy = y - oy;
      const ring = dx === 0 || dy === 0 || dx === 6 || dy === 6;
      const core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
      return ring || core ? 1 : 0;
    }
  }
  return -1;
}

export function PseudoQr({ value, className }: { value: string; className?: string }) {
  let seed = hash(value);
  const next = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) / 4294967296;
  };
  const cells: [number, number][] = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const f = finder(x, y);
      const on = f === -1 ? next() < 0.5 : f === 1;
      if (on) cells.push([x, y]);
    }
  }
  return (
    <svg viewBox={`-1 -1 ${N + 2} ${N + 2}`} className={cn("size-28 rounded-md bg-white", className)} role="img" aria-label="Event ticket code (demo)" shapeRendering="crispEdges">
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#0b2733" />
      ))}
    </svg>
  );
}

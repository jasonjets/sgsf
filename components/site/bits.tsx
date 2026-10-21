import { cn } from "@/lib/utils";

export function Eyebrow({ children, className, light }: { children: React.ReactNode; className?: string; light?: boolean }) {
  return (
    <p className={cn("text-xs font-semibold tracking-[0.2em] uppercase", light ? "text-brand-teal" : "text-brand-teal", className)}>{children}</p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  center,
  light,
  className,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  lead?: React.ReactNode;
  center?: boolean;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className={cn("mt-3 text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl", light && "text-white")}>{title}</h2>
      {lead && <p className={cn("mt-4 text-base leading-relaxed text-pretty sm:text-lg", light ? "text-white/75" : "text-muted-foreground")}>{lead}</p>}
    </div>
  );
}

export function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24", className)}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

export function PageHero({ eyebrow, title, lead, children }: { eyebrow: React.ReactNode; title: React.ReactNode; lead?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-[var(--brand-petrol)] px-4 py-16 text-white sm:px-6 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.55) 1.4px, transparent 1.6px)",
          backgroundSize: "22px 22px",
          maskImage: "radial-gradient(ellipse at 85% 30%, black, transparent 60%)",
          WebkitMaskImage: "radial-gradient(ellipse at 85% 30%, black, transparent 60%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-brand-teal/25 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function SampleNote({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-[11px] tracking-wide text-muted-foreground/80", className)}>{children}</p>;
}

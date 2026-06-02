import { ReactNode } from "react";

export function SectionHero({ eyebrow, title, subtitle, children }: { eyebrow?: string; title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
        {eyebrow && <p className="text-xs uppercase tracking-[0.3em] mb-3 text-primary-foreground/80">{eyebrow}</p>}
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight max-w-3xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-base md:text-lg text-primary-foreground/85">{subtitle}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

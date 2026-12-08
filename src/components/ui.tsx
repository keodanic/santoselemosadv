import type { ReactNode } from "react";
import { PageLink } from "@/components/PageLink";

type Tone = "light" | "dark";

/** Destaque editorial em itálico champagne/brass para h1/h2. */
export function Em({ children, tone = "light" }: { children: ReactNode; tone?: Tone }) {
  return (
    <span className={`font-normal italic ${tone === "dark" ? "text-champagne" : "text-brass"}`}>
      {children}
    </span>
  );
}

export function Eyebrow({ children, tone = "light", className = "" }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={`block font-mono text-[11px] tracking-[0.16em] uppercase ${
        tone === "dark" ? "text-champagne" : "text-brass"
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  children,
  tone = "light",
  intro,
}: {
  eyebrow: string;
  children: ReactNode;
  tone?: Tone;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span className="mx-auto mb-5 block h-px w-12 bg-champagne" />
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-4 font-serif text-3xl leading-[1.15] font-medium sm:text-4xl lg:text-[44px] ${
          tone === "dark" ? "text-ink-dark" : "text-ink"
        }`}
      >
        {children}
      </h2>
      {intro && (
        <p
          className={`mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed md:text-[17px] ${
            tone === "dark" ? "text-body-dark" : "text-body"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function InnerHero({
  trilha,
  children,
  subtitulo,
}: {
  trilha: string;
  children: ReactNode;
  subtitulo?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-1/2 hidden h-64 w-64 -translate-y-1/2 items-center justify-center border border-champagne/15 font-serif text-champagne/10 lg:flex"
      >
        <span className="text-[140px] leading-none font-medium">S</span>
        <span className="-ml-4 translate-y-4 text-[140px] leading-none italic">L</span>
      </div>
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <nav aria-label="Trilha" className="font-mono text-[11px] tracking-[0.16em] text-meta-dark">
          <PageLink href="/" className="hover:text-champagne-hover">
            INÍCIO
          </PageLink>
          <span className="mx-2 text-champagne">/</span>
          <span className="text-ivory">{trilha}</span>
        </nav>
        <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.08] font-medium text-ink-dark sm:text-5xl lg:text-[56px]">
          {children}
        </h1>
        {subtitulo && (
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-body-dark md:text-[17px]">
            {subtitulo}
          </p>
        )}
      </div>
    </section>
  );
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-[2px] px-6 py-4 text-[13px] font-semibold tracking-[0.12em] transition-colors";

export const btn = {
  primary: `${base} bg-navy text-ivory hover:bg-navy-2`,
  secondary: `${base} border border-navy/30 text-navy hover:border-champagne`,
  gold: `${base} bg-champagne text-navy hover:bg-champagne-hover`,
  outlineDark: `${base} border border-champagne/50 text-ivory hover:border-champagne-hover hover:text-champagne-hover`,
};

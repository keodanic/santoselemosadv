import Image from "next/image";
import { Check } from "lucide-react";
import type { Socia } from "@/data/escritorio";

/** Foto de estúdio com proporção controlada e largura máxima para preservar a nitidez nativa. */
export function PartnerPhoto({
  socia,
  aspect = "aspect-[3/4]",
  priority = false,
  className = "",
}: {
  socia: Socia;
  aspect?: "aspect-[3/4]" | "aspect-[4/5]";
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative w-full max-w-[340px] overflow-hidden rounded-none bg-pearl ${aspect} ${className}`}>
      <Image
        src={socia.foto}
        alt={socia.fotoAlt}
        fill
        priority={priority}
        sizes="(max-width: 640px) 45vw, 340px"
        className="object-cover object-top"
      />
    </div>
  );
}

/** Moldura editorial do díptico da Hero. */
export function DiptychFrame({ socia, offset = false }: { socia: Socia; offset?: boolean }) {
  return (
    <figure
      className={`mx-auto w-full max-w-[340px] min-w-0 overflow-hidden border border-champagne/45 bg-porcelain p-2 ${
        offset ? "md:translate-y-4" : ""
      }`}
    >
      <PartnerPhoto socia={socia} priority />
      <figcaption className="flex min-w-0 flex-col gap-1 bg-porcelain px-1 pt-3 pb-1 lg:flex-row lg:items-baseline lg:justify-between">
        <span className="font-serif text-[15px] leading-snug font-medium text-ink sm:text-[16px]">
          {socia.nome}
        </span>
        <span className="font-mono text-[11px] leading-normal tracking-[0.06em] text-brass">{socia.oab}</span>
      </figcaption>
    </figure>
  );
}

/** Card resumido das sócias (Página 1). */
export function PartnerCard({ socia }: { socia: Socia }) {
  return (
    <article className="flex h-full flex-col border border-linen-border bg-porcelain p-6 sm:p-8">
      <div className="flex justify-center bg-pearl/60">
        <PartnerPhoto socia={socia} aspect="aspect-[4/5]" className="max-h-[380px] max-w-[304px]" />
      </div>
      <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-linen-border pb-4">
        <h3 className="font-serif text-2xl font-medium text-ink">{socia.nome}</h3>
        <span className="shrink-0 font-mono text-[12px] tracking-[0.08em] text-brass">{socia.oab}</span>
      </div>
      <p className="mt-4 text-[16px] leading-relaxed text-body">{socia.resumo}</p>
      <p className="mt-3 text-[16px] leading-relaxed text-body">
        Foco em Direito Previdenciário, Família, Cível e Consumidor.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {socia.tribunais.map((t) => (
          <span key={t} className="bg-pearl px-2.5 py-1 font-mono text-[11px] tracking-[0.1em] text-navy">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}

/** Perfil completo (Página 2). */
export function PartnerProfile({ socia, reverse = false }: { socia: Socia; reverse?: boolean }) {
  return (
    <article className="grid items-center gap-10 md:grid-cols-12 lg:gap-16">
      <div className={`md:col-span-5 ${reverse ? "md:order-2" : ""}`}>
        <div className="mx-auto max-w-[340px] border border-champagne/45 bg-porcelain p-2">
          <PartnerPhoto socia={socia} />
        </div>
      </div>
      <div className={`md:col-span-7 ${reverse ? "md:order-1" : ""}`}>
        <span className="font-mono text-[12px] tracking-[0.14em] text-brass">{socia.oab} • SÓCIA</span>
        <h2 className="mt-3 font-serif text-3xl font-medium text-ink sm:text-4xl">
          {socia.nome.replace(/ (\S+)$/, " ")}
          <span className="font-normal italic text-brass">{socia.nome.split(" ").pop()}</span>
        </h2>
        <span className="mt-2 block font-mono text-[12px] tracking-[0.08em] text-meta">
          {socia.nomeCompleto.toUpperCase()}
        </span>
        <div className="mt-6 space-y-4">
          {socia.bio.map((par) => (
            <p key={par} className="text-[16px] leading-relaxed text-body md:text-[17px]">
              {par}
            </p>
          ))}
        </div>
        <ul className="mt-8 grid gap-3 border-t border-linen-border pt-6 sm:grid-cols-2">
          {socia.destaques.map((d) => (
            <li key={d} className="flex gap-3 text-[16px] leading-relaxed text-body">
              <Check className="mt-1 h-4 w-4 shrink-0 text-brass" strokeWidth={1.5} />
              {d}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

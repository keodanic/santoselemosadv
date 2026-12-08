"use client";

import { Menu, Phone, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MonogramSL } from "@/components/MonogramSL";
import { PageLink } from "@/components/PageLink";
import {
  escritorio,
  linkWhatsApp,
  mensagemPadraoWhatsApp,
  navegacao,
  socias,
} from "@/data/escritorio";

export function Header() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);
  const [rotaMenu, setRotaMenu] = useState(pathname);

  // Fecha o menu mobile ao trocar de página.
  if (rotaMenu !== pathname) {
    setRotaMenu(pathname);
    setAberto(false);
  }

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [aberto]);

  const ativo = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-navy">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 font-mono text-[11px] tracking-[0.08em] text-meta-dark sm:px-8">
          <span>{socias.map((s) => s.oab).join(" • ")}</span>
          <span className="hidden text-right md:inline">
            CENTRO DE TERESINA - PI • ATENDIMENTO ONLINE PARA TODO O BRASIL
          </span>
        </div>
      </div>

      {/* Header principal */}
      <div className="border-b border-linen-border bg-porcelain/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <PageLink href="/" className="flex items-center gap-3" aria-label="Santos & Lemos Advocacia — Início">
            <MonogramSL />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-medium tracking-[0.06em] text-navy">
                SANTOS &amp; LEMOS
              </span>
              <span className="mt-1 font-mono text-[10px] tracking-[0.32em] text-brass">
                ADVOCACIA
              </span>
            </span>
          </PageLink>

          <nav aria-label="Principal" className="hidden h-full items-stretch gap-7 xl:flex">
            {navegacao.map((item) => (
              <PageLink
                key={item.href}
                href={item.href}
                aria-current={ativo(item.href) ? "page" : undefined}
                className={`flex items-center border-b-2 pt-[2px] text-[12.5px] font-semibold tracking-[0.1em] transition-colors ${
                  ativo(item.href)
                    ? "border-champagne text-navy"
                    : "border-transparent text-body hover:text-navy"
                }`}
              >
                {item.rotulo}
              </PageLink>
            ))}
          </nav>

          <div className="hidden items-center gap-5 xl:flex">
            <a
              href={`tel:+${escritorio.whatsapp.numero}`}
              className="flex items-center gap-2 font-mono text-[13px] text-navy hover:text-brass"
            >
              <Phone className="h-4 w-4 text-brass" strokeWidth={1.5} />
              {escritorio.whatsapp.formatado}
            </a>
            <a
              href={linkWhatsApp(mensagemPadraoWhatsApp)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[2px] bg-navy px-5 py-3 text-[12px] font-semibold tracking-[0.12em] text-ivory transition-colors hover:bg-navy-2"
            >
              FALAR NO WHATSAPP
            </a>
          </div>

          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-linen-border text-navy xl:hidden"
          >
            {aberto ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {aberto && (
        <div
          id="menu-mobile"
          className="h-[calc(100dvh-104px)] overflow-y-auto border-b border-linen-border bg-porcelain xl:hidden"
        >
          <nav aria-label="Menu mobile" className="mx-auto flex max-w-7xl flex-col px-5 py-4 sm:px-8">
            {navegacao.map((item) => (
              <PageLink
                key={item.href}
                href={item.href}
                aria-current={ativo(item.href) ? "page" : undefined}
                className={`flex items-center justify-between border-b border-linen-border py-4 text-[15px] font-semibold tracking-[0.1em] ${
                  ativo(item.href) ? "text-navy" : "text-body"
                }`}
              >
                {item.rotulo}
                {ativo(item.href) && <span className="h-[2px] w-6 bg-champagne" />}
              </PageLink>
            ))}
            <a
              href={`tel:+${escritorio.whatsapp.numero}`}
              className="mt-6 flex items-center gap-2 font-mono text-[15px] text-navy"
            >
              <Phone className="h-4 w-4 text-brass" strokeWidth={1.5} />
              {escritorio.whatsapp.formatado}
            </a>
            <a
              href={linkWhatsApp(mensagemPadraoWhatsApp)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 rounded-[2px] bg-navy px-5 py-4 text-center text-[13px] font-semibold tracking-[0.12em] text-ivory"
            >
              FALAR NO WHATSAPP
            </a>
            <p className="mt-6 font-mono text-[12px] leading-relaxed text-meta">
              CENTRO DE TERESINA - PI • ATENDIMENTO ONLINE PARA TODO O BRASIL
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}

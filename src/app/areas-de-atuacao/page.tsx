import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageLink } from "@/components/PageLink";
import { btn, Em, Eyebrow, InnerHero, SectionHeading } from "@/components/ui";
import { areas, faq, linkContato } from "@/data/escritorio";

export const metadata: Metadata = {
  title: "Áreas de Atuação",
  description:
    "Direito Previdenciário (INSS), Família, Cível e Consumidor: conheça as demandas atendidas pela Santos & Lemos Advocacia em Teresina e online para todo o Brasil.",
};

export default function AreasPage() {
  return (
    <>
      <InnerHero
        trilha="ÁREAS DE ATUAÇÃO"
        subtitulo="Quatro áreas que acompanham momentos decisivos: a proteção previdenciária, as relações de família, os contratos e o patrimônio, e os seus direitos como consumidor."
      >
        Soluções jurídicas para cada fase da <Em tone="dark">sua vida</Em>
      </InnerHero>

      {areas.map((a, i) => {
        const escuro = i % 2 === 1;
        return (
          <section
            key={a.id}
            id={a.id}
            className={`${escuro ? "bg-navy" : "bg-porcelain border-b border-linen-border"} py-20 lg:py-24`}
          >
            <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <span className={`font-mono text-[12px] tracking-[0.14em] ${escuro ? "text-champagne" : "text-brass"}`}>
                  {a.numero} {"//"}
                </span>
                <h2
                  className={`mt-3 font-serif text-3xl leading-[1.15] font-medium sm:text-4xl ${
                    escuro ? "text-ink-dark" : "text-ink"
                  }`}
                >
                  {a.titulo.replace(/ \(INSS\)$/, "")}
                  {a.id === "previdenciario" && <Em tone={escuro ? "dark" : "light"}> (INSS)</Em>}
                </h2>
                <p className={`mt-6 text-[16px] leading-relaxed md:text-[17px] ${escuro ? "text-body-dark" : "text-body"}`}>
                  {a.problemas}
                </p>
                <PageLink
                  href={linkContato(a.id, `Gostaria de falar sobre ${a.titulo}`)}
                  className={`${escuro ? btn.gold : btn.primary} mt-8`}
                >
                  FALAR SOBRE ESTA ÁREA <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </PageLink>
              </div>

              <div className="lg:col-span-6">
                <div
                  className={`p-7 sm:p-9 ${
                    escuro ? "border border-champagne/30 bg-navy-2" : "border border-linen-border bg-ivory"
                  }`}
                >
                  <Eyebrow tone={escuro ? "dark" : "light"}>DEMANDAS ATENDIDAS</Eyebrow>
                  <ul className="mt-6 space-y-4">
                    {a.checklist.map((item) => (
                      <li
                        key={item}
                        className={`flex gap-4 border-t pt-4 text-[16px] leading-relaxed first:border-t-0 first:pt-0 ${
                          escuro ? "border-ivory/10 text-body-dark" : "border-linen-border text-body"
                        }`}
                      >
                        <Check
                          className={`mt-1 h-4 w-4 shrink-0 ${escuro ? "text-champagne" : "text-brass"}`}
                          strokeWidth={1.5}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="border-t border-champagne/20 bg-navy py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeading tone="dark" eyebrow="PERGUNTAS FREQUENTES">
            Dúvidas comuns antes do <Em tone="dark">primeiro atendimento</Em>
          </SectionHeading>
          <div className="mt-12">
            <FaqAccordion itens={faq} />
          </div>
        </div>
      </section>
    </>
  );
}

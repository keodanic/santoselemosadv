import type { Metadata } from "next";
import { ArrowRight, HeartHandshake, Scale, ShieldCheck } from "lucide-react";
import { PageLink } from "@/components/PageLink";
import { PartnerProfile } from "@/components/Partners";
import { btn, Em, Eyebrow, InnerHero, SectionHeading } from "@/components/ui";
import { pilares, socias } from "@/data/escritorio";

export const metadata: Metadata = {
  title: "As Sócias",
  description:
    "Conheça a Dra. Jeane Santos (OAB/PI 19.674) e a Dra. Yara Lemos (OAB/PI 24.235), sócias da Santos & Lemos Advocacia em Teresina - PI.",
};

const iconesPilares = [HeartHandshake, Scale, ShieldCheck];

export default function AsSociasPage() {
  return (
    <>
      <InnerHero
        trilha="AS SÓCIAS"
        subtitulo="A Santos & Lemos Advocacia nasceu da parceria entre a Dra. Jeane Santos e a Dra. Yara Lemos: duas trajetórias complementares reunidas em um escritório no Centro de Teresina, com atendimento próximo e técnico em Direito Previdenciário, Família, Cível e Consumidor."
      >
        Duas visões unidas pelo mesmo <Em tone="dark">compromisso</Em>
      </InnerHero>

      {/* História da parceria */}
      <section className="bg-ivory pt-20 lg:pt-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="mb-5 block h-px w-12 bg-champagne" />
            <Eyebrow>A PARCERIA</Eyebrow>
          </div>
          <div className="space-y-5 lg:col-span-8">
            <p className="font-serif text-2xl leading-snug text-ink sm:text-[28px]">
              Atuação conjunta, decisões compartilhadas e um mesmo padrão de cuidado em cada caso.
            </p>
            <p className="text-[16px] leading-relaxed text-body md:text-[17px]">
              As sócias atuam lado a lado no TJPI e no TRF1, e também no TJMA, somando a experiência em
              mediação e estratégia processual da Dra. Jeane à análise documental criteriosa da Dra.
              Yara. O resultado é um atendimento em que você conversa com quem efetivamente conduz o seu
              processo.
            </p>
          </div>
        </div>
      </section>

      {/* Perfis completos */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-6xl space-y-24 px-5 sm:px-8">
          {socias.map((s, i) => (
            <PartnerProfile key={s.id} socia={s} reverse={i % 2 === 1} />
          ))}
        </div>
      </section>

      {/* 3 Pilares */}
      <section className="bg-navy py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading tone="dark" eyebrow="NOSSOS PILARES">
            O que orienta cada <Em tone="dark">atendimento</Em>
          </SectionHeading>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {pilares.map((p, i) => {
              const Icone = iconesPilares[i];
              return (
                <article key={p.titulo} className="border-t-2 border-champagne bg-navy-2 p-8">
                  <Icone className="h-6 w-6 text-champagne" strokeWidth={1.5} />
                  <h3 className="mt-6 font-serif text-2xl font-medium text-ink-dark">{p.titulo}</h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-body-dark">{p.texto}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
            <PageLink href="/areas-de-atuacao" className={btn.gold}>
              VER ÁREAS DE ATUAÇÃO <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </PageLink>
            <PageLink href="/contato" className={btn.outlineDark}>
              FALAR COM AS SÓCIAS
            </PageLink>
          </div>
        </div>
      </section>
    </>
  );
}

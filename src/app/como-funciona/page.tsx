import type { Metadata } from "next";
import { ArrowRight, Check, MapPin, Video } from "lucide-react";
import { PageLink } from "@/components/PageLink";
import { btn, Em, InnerHero, SectionHeading } from "@/components/ui";
import { escritorio, jornada } from "@/data/escritorio";

export const metadata: Metadata = {
  title: "Como Funciona",
  description:
    "Do primeiro contato ao acompanhamento do processo: veja como funciona o atendimento presencial em Teresina e online para todo o Brasil.",
};

const modalidades = [
  {
    Icone: MapPin,
    eyebrow: "PRESENCIAL",
    titulo: "No Centro de Teresina",
    texto: `Atendimento no ${escritorio.endereco.edificio}, ${escritorio.endereco.logradouro}, com horário agendado.`,
    itens: [
      "Conversa olho no olho com as sócias",
      "Entrega e conferência de documentos no escritório",
      `${escritorio.horario.completo}`,
      "Endereço central, de fácil acesso",
    ],
  },
  {
    Icone: Video,
    eyebrow: "ONLINE",
    titulo: "Para todo o Brasil",
    texto: "O mesmo cuidado e a mesma condução técnica, sem necessidade de deslocamento.",
    itens: [
      "Primeiro contato e triagem pelo WhatsApp",
      "Envio de documentos por foto ou PDF",
      "Reuniões por videochamada quando necessário",
      "Atualizações do processo em linguagem acessível",
    ],
  },
];

export default function ComoFuncionaPage() {
  return (
    <>
      <InnerHero
        trilha="COMO FUNCIONA"
        subtitulo="Um percurso simples e transparente: você sabe com quem está falando, o que está sendo feito e quais são os próximos passos."
      >
        Atendimento claro do primeiro contato à <Em tone="dark">solução</Em>
      </InnerHero>

      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="JORNADA DO CLIENTE">
            Quatro etapas, com <Em>clareza</Em> em cada uma
          </SectionHeading>
          <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {jornada.map((etapa) => (
              <li key={etapa.numero} className="border-t-2 border-champagne bg-porcelain p-7 ring-1 ring-linen-border ring-inset">
                <span className="font-mono text-[13px] tracking-[0.14em] text-brass">{etapa.numero} {"//"}</span>
                <h3 className="mt-4 font-serif text-2xl font-medium text-ink">{etapa.titulo}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-body">{etapa.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-navy py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            tone="dark"
            eyebrow="DUAS MODALIDADES"
            intro="Escolha a forma mais conveniente para você. O padrão de acolhimento é o mesmo."
          >
            Presencial em Teresina ou <Em tone="dark">online</Em> no Brasil
          </SectionHeading>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {modalidades.map(({ Icone, eyebrow, titulo, texto, itens }) => (
              <article key={eyebrow} className="border border-champagne/30 bg-navy-2 p-8 sm:p-10">
                <div className="flex items-center gap-3">
                  <Icone className="h-5 w-5 text-champagne" strokeWidth={1.5} />
                  <span className="font-mono text-[11px] tracking-[0.16em] text-champagne">{eyebrow}</span>
                </div>
                <h3 className="mt-5 font-serif text-3xl font-medium text-ink-dark">{titulo}</h3>
                <p className="mt-4 text-[16px] leading-relaxed text-body-dark">{texto}</p>
                <ul className="mt-7 space-y-3 border-t border-ivory/10 pt-6">
                  {itens.map((it) => (
                    <li key={it} className="flex gap-3 text-[16px] leading-relaxed text-body-dark">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-champagne" strokeWidth={1.5} />
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-14 flex justify-center">
            <PageLink href="/contato" className={btn.gold}>
              INICIAR MEU ATENDIMENTO <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </PageLink>
          </div>
        </div>
      </section>
    </>
  );
}

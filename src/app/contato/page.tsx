import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowRight, Building2, Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ContactConfigurator, ContactConfiguratorFallback } from "@/components/ContactConfigurator";
import { FacebookIcon, InstagramIcon } from "@/components/SocialIcons";
import { Em, Eyebrow, InnerHero } from "@/components/ui";
import { escritorio, linkWhatsApp, mensagemPadraoWhatsApp, socias } from "@/data/escritorio";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Santos & Lemos Advocacia pelo WhatsApp (86) 99506-4259 ou visite o escritório no Edifício Jesus Thomaz Tajra, Rua Rui Barbosa, 146, Centro de Teresina - PI.",
};

const card = "border border-linen-border bg-porcelain p-6 sm:p-7";
const tituloCard = "flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-brass";

export default function ContatoPage() {
  return (
    <>
      <InnerHero
        trilha="CONTATO"
        subtitulo="Preencha o configurador abaixo e a sua mensagem chegará organizada ao WhatsApp do escritório. Se preferir, visite-nos no Centro de Teresina."
      >
        Fale com a <Em tone="dark">Santos &amp; Lemos</Em>
      </InnerHero>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="mb-5 block h-px w-12 bg-champagne" />
            <Eyebrow>CONFIGURADOR DE ATENDIMENTO</Eyebrow>
            <h2 className="mt-4 mb-8 font-serif text-3xl leading-[1.15] font-medium text-ink sm:text-4xl">
              Monte a sua mensagem em <Em>poucos passos</Em>
            </h2>
            <Suspense fallback={<ContactConfiguratorFallback />}>
              <ContactConfigurator />
            </Suspense>
          </div>

          <aside className="space-y-5 lg:col-span-5" aria-label="Informações do escritório">
            <div className={`${card} border-t-2 border-t-champagne`}>
              <span className={tituloCard}>
                <Building2 className="h-4 w-4" strokeWidth={1.5} /> ENDEREÇO
              </span>
              <h3 className="mt-4 font-serif text-2xl font-medium text-ink">{escritorio.endereco.edificio}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-body">
                {escritorio.endereco.logradouro} — {escritorio.endereco.bairro}
                <br />
                {escritorio.endereco.cidade} - {escritorio.endereco.uf}, CEP {escritorio.endereco.cep}
              </p>
              <p className="mt-3 flex gap-3 text-[16px] leading-relaxed text-meta">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-brass" strokeWidth={1.5} />
                No Centro de Teresina, região de fácil acesso por transporte público e próxima aos
                principais serviços da capital.
              </p>
              <a
                href={escritorio.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-navy/30 px-5 py-3.5 text-[13px] font-semibold tracking-[0.12em] text-navy transition-colors hover:border-champagne"
              >
                ABRIR NO GOOGLE MAPS <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className={card}>
                <span className={tituloCard}>
                  <Phone className="h-4 w-4" strokeWidth={1.5} /> WHATSAPP
                </span>
                <a
                  href={linkWhatsApp(mensagemPadraoWhatsApp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block font-mono text-[18px] text-ink hover:text-brass"
                >
                  {escritorio.whatsapp.formatado}
                </a>
                <p className="mt-2 text-[16px] leading-relaxed text-meta">Mensagens e agendamentos</p>
              </div>
              <div className={card}>
                <span className={tituloCard}>
                  <Clock className="h-4 w-4" strokeWidth={1.5} /> HORÁRIO
                </span>
                <span className="mt-4 block font-mono text-[18px] text-ink">{escritorio.horario.horas}</span>
                <p className="mt-2 text-[16px] leading-relaxed text-meta">{escritorio.horario.dias}</p>
              </div>
            </div>

            <div className="border border-champagne/30 bg-navy p-6 sm:p-7">
              <span className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-champagne">
                <ShieldCheck className="h-4 w-4" strokeWidth={1.5} /> REDES &amp; REGISTROS
              </span>
              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href={escritorio.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[16px] text-body-dark hover:text-champagne-hover"
                  >
                    <InstagramIcon className="h-4 w-4 text-champagne" /> Instagram {escritorio.instagram.usuario}
                  </a>
                </li>
                <li>
                  <a
                    href={escritorio.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[16px] text-body-dark hover:text-champagne-hover"
                  >
                    <FacebookIcon className="h-4 w-4 text-champagne" /> Facebook {escritorio.facebook.usuario}
                  </a>
                </li>
              </ul>
              <div className="mt-6 border-t border-ivory/10 pt-5 font-mono text-[12px] leading-relaxed tracking-[0.08em] text-meta-dark">
                {socias.map((s) => (
                  <span key={s.id} className="block">
                    {s.nome.toUpperCase()} • {s.oab}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

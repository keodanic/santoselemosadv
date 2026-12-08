import {
  ArrowRight,
  Clock,
  FileCheck2,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Users,
  Video,
} from "lucide-react";
import { PageLink } from "@/components/PageLink";
import { DiptychFrame, PartnerCard } from "@/components/Partners";
import { btn, Em, Eyebrow, SectionHeading } from "@/components/ui";
import {
  areas,
  escritorio,
  linkContato,
  linkWhatsApp,
  mensagemPadraoWhatsApp,
  socias,
  triagem,
} from "@/data/escritorio";

const credibilidade = [
  { titulo: "2 SÓCIAS", texto: "ATUAÇÃO INTEGRADA E DEDICADA", Icone: Users },
  { titulo: "4 ÁREAS", texto: "PREVIDENCIÁRIO, FAMÍLIA, CÍVEL E CONSUMIDOR", Icone: FileCheck2 },
  { titulo: "CENTRO DE TERESINA", texto: "ED. JESUS THOMAZ TAJRA • RUA RUI BARBOSA, 146", Icone: MapPin },
  { titulo: "TODO O BRASIL", texto: "ATENDIMENTO DIGITAL COM A MESMA PROXIMIDADE", Icone: ShieldCheck },
];

export default function Home() {
  const [jeane, yara] = socias;

  return (
    <>
      {/* 2. Hero — Díptico Editorial */}
      <section className="bg-ivory">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <Eyebrow>TERESINA - PI • ATENDIMENTO PRESENCIAL E ONLINE</Eyebrow>
            <h1 className="mt-6 font-serif text-4xl leading-[1.08] font-medium text-ink sm:text-5xl lg:text-[54px]">
              Advocacia com <Em>acolhimento</Em>, técnica e firmeza na defesa dos seus direitos
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-body md:text-[17px]">
              O escritório <strong className="font-semibold text-ink">Santos &amp; Lemos Advocacia</strong>{" "}
              une a atuação das sócias Dra. Jeane Santos e Dra. Yara Lemos em{" "}
              <strong className="font-semibold text-ink">
                Direito Previdenciário, Família, Cível e Consumidor
              </strong>
              , com orientação clara do primeiro atendimento à solução do caso.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={linkWhatsApp(mensagemPadraoWhatsApp)}
                target="_blank"
                rel="noopener noreferrer"
                className={btn.primary}
              >
                INICIAR ATENDIMENTO NO WHATSAPP
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <PageLink href="/areas-de-atuacao" className={btn.secondary}>
                CONHECER AS ÁREAS
              </PageLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="mx-auto grid max-w-[700px] grid-cols-2 items-end gap-3 sm:gap-4">
              <DiptychFrame socia={jeane} />
              <DiptychFrame socia={yara} offset />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Faixa de Credibilidade */}
      <section className="bg-navy">
        <div className="mx-auto grid max-w-7xl divide-y divide-ivory/12 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {credibilidade.map(({ titulo, texto, Icone }) => (
            <div key={titulo} className="flex gap-4 py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <Icone className="mt-1 h-5 w-5 shrink-0 text-champagne" strokeWidth={1.5} />
              <div>
                <span className="block font-serif text-xl font-medium tracking-[0.04em] text-ink-dark">
                  {titulo}
                </span>
                <span className="mt-2 block font-mono text-[11px] leading-relaxed tracking-[0.1em] text-meta-dark">
                  {texto}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. As Sócias */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="LIDERANÇA E PARCERIA">
            Quem conduz o seu caso na <Em>Santos &amp; Lemos</Em>
          </SectionHeading>
          <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-2">
            {socias.map((s) => (
              <PartnerCard key={s.id} socia={s} />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <PageLink href="/as-socias" className={btn.secondary}>
              CONHECER MAIS SOBRE O ESCRITÓRIO
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </PageLink>
          </div>
        </div>
      </section>

      {/* 5. Grid das 4 Áreas */}
      <section className="bg-navy py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading tone="dark" eyebrow="ESPECIALIDADES JURÍDICAS">
            Como podemos proteger os <Em tone="dark">seus direitos</Em>
          </SectionHeading>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {areas.map((a, i) => (
              <article
                key={a.id}
                className={`flex flex-col bg-navy-2 p-7 sm:p-9 ${
                  i === 0 ? "border-t-2 border-champagne" : "border border-champagne/28"
                }`}
              >
                <span className="font-mono text-[12px] tracking-[0.14em] text-champagne">{a.numero} {"//"}</span>
                <h3 className="mt-3 font-serif text-2xl font-medium text-ink-dark sm:text-[28px]">{a.titulo}</h3>
                <p className="mt-4 text-[16px] leading-relaxed text-body-dark">{a.resumo}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {a.tags.map((t) => (
                    <span
                      key={t}
                      className="border border-ivory/12 px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-meta-dark"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <PageLink
                  href={`/areas-de-atuacao#${a.id}`}
                  className="mt-8 inline-flex items-center gap-2 self-start text-[13px] font-semibold tracking-[0.12em] text-champagne hover:text-champagne-hover"
                >
                  VER DETALHES <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </PageLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Localização & Atendimento Sem Fronteiras */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="mb-5 block h-px w-12 bg-champagne" />
            <Eyebrow>PRESENCIAL EM TERESINA</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-medium text-ink sm:text-4xl lg:text-[44px]">
              No coração jurídico do <Em>Centro de Teresina</Em>
            </h2>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-body md:text-[17px]">
              Receba atendimento presencial em um endereço de fácil acesso, próximo aos principais
              órgãos e serviços do Centro da capital.
            </p>
            <ul className="mt-8 space-y-5 border-t border-linen-border pt-6">
              <li className="flex gap-4 text-[16px] leading-relaxed text-body">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-brass" strokeWidth={1.5} />
                <span>
                  <strong className="font-semibold text-ink">{escritorio.endereco.logradouro}</strong> —{" "}
                  {escritorio.endereco.edificio}, Centro
                  <span className="block text-meta">
                    Teresina - PI • CEP {escritorio.endereco.cep}
                  </span>
                </span>
              </li>
              <li className="flex gap-4 text-[16px] leading-relaxed text-body">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-brass" strokeWidth={1.5} />
                <span>
                  <strong className="font-semibold text-ink">Seg a Sex, 09h às 17h</strong>
                  <span className="block text-meta">Agendamento prévio pelo WhatsApp</span>
                </span>
              </li>
            </ul>
            <a
              href={escritorio.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn.secondary} mt-8`}
            >
              VER NO GOOGLE MAPS <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>

          <div className="border border-champagne/30 bg-navy p-8 sm:p-10">
            <Eyebrow tone="dark">SEM FRONTEIRAS</Eyebrow>
            <h3 className="mt-4 font-serif text-3xl leading-tight font-medium text-ink-dark">
              Atendimento <span className="font-normal italic text-champagne">online</span> para todo o Brasil
            </h3>
            <p className="mt-5 text-[16px] leading-relaxed text-body-dark">
              Onde quer que você esteja, o seu caso recebe a mesma atenção e o mesmo cuidado do
              atendimento presencial.
            </p>
            <ul className="mt-8 space-y-5">
              {[
                { Icone: FileCheck2, t: "Envio seguro de documentos", d: "Fotos ou PDFs enviados diretamente pelo WhatsApp." },
                { Icone: Video, t: "Reuniões por vídeo", d: "Conversas agendadas, sem precisar se deslocar." },
                { Icone: HeartHandshake, t: "Acompanhamento transparente", d: "Atualizações claras sobre cada movimentação." },
              ].map(({ Icone, t, d }) => (
                <li key={t} className="flex gap-4 border-t border-ivory/10 pt-5 text-[16px] leading-relaxed">
                  <Icone className="mt-1 h-5 w-5 shrink-0 text-champagne" strokeWidth={1.5} />
                  <span>
                    <strong className="block font-semibold text-ink-dark">{t}</strong>
                    <span className="text-body-dark">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Triagem Rápida */}
      <section className="bg-navy py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            tone="dark"
            eyebrow="TRIAGEM RÁPIDA"
            intro="Escolha a opção mais próxima do seu caso. Você seguirá para a página de contato com o assunto já preenchido para o WhatsApp (86) 99506-4259."
          >
            Qual situação você precisa <Em tone="dark">resolver</Em>?
          </SectionHeading>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {triagem.map((item) => (
              <PageLink
                key={item.texto}
                href={linkContato(item.area, item.texto)}
                className="group flex items-start justify-between gap-4 rounded-[2px] border border-ivory/12 bg-navy-2 p-6 transition-colors hover:border-champagne"
              >
                <span className="text-[16px] leading-relaxed text-ink-dark">{item.texto}</span>
                <ArrowRight
                  className="mt-1 h-5 w-5 shrink-0 text-champagne transition-transform group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </PageLink>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

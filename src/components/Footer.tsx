import { Clock, MapPin, Phone } from "lucide-react";
import { MonogramSL } from "@/components/MonogramSL";
import { PageLink } from "@/components/PageLink";
import { InstagramIcon, FacebookIcon } from "@/components/SocialIcons";
import { areas, escritorio, navegacao, socias } from "@/data/escritorio";

const titulo = "mb-5 font-mono text-[11px] tracking-[0.16em] text-champagne";
const link = "text-[16px] leading-relaxed text-body-dark transition-colors hover:text-champagne-hover";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-body-dark">
      <div className="mx-auto grid max-w-7xl gap-12 border-t border-ivory/10 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <MonogramSL variant="dark" />
            <span className="font-serif text-lg font-medium text-ivory">{escritorio.nome}</span>
          </div>
          <p className="mt-5 text-[16px] leading-relaxed">
            Advocacia em Direito Previdenciário, Família, Cível e Consumidor, no Centro de Teresina e
            online para todo o Brasil.
          </p>
          <ul className="mt-5 space-y-1">
            {socias.map((s) => (
              <li key={s.id} className="text-[16px] leading-relaxed">
                {s.nome} <span className="font-mono text-[13px] text-meta-dark">({s.oab})</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className={titulo}>NAVEGAÇÃO</div>
          <ul className="space-y-2">
            {navegacao.map((item) => (
              <li key={item.href}>
                <PageLink href={item.href} className={link}>
                  {item.rotulo.charAt(0) + item.rotulo.slice(1).toLowerCase()}
                </PageLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className={titulo}>ÁREAS DE ATUAÇÃO</div>
          <ul className="space-y-2">
            {areas.map((a) => (
              <li key={a.id}>
                <PageLink href={`/areas-de-atuacao#${a.id}`} className={link}>
                  {a.titulo}
                </PageLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className={titulo}>ENDEREÇO &amp; CONTATO</div>
          <ul className="space-y-4">
            <li className="flex gap-3 text-[16px] leading-relaxed">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-champagne" strokeWidth={1.5} />
              <span>
                {escritorio.endereco.logradouro}, {escritorio.endereco.edificioCurto} — Centro,
                Teresina - PI
              </span>
            </li>
            <li className="flex gap-3 text-[16px] leading-relaxed">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-champagne" strokeWidth={1.5} />
              <a href={escritorio.whatsapp.url} target="_blank" rel="noopener noreferrer" className={link}>
                {escritorio.whatsapp.formatado}
              </a>
            </li>
            <li className="flex gap-3 text-[16px] leading-relaxed">
              <Clock className="mt-1 h-4 w-4 shrink-0 text-champagne" strokeWidth={1.5} />
              <span>Seg–Sex 09h–17h</span>
            </li>
            <li className="flex gap-3 text-[16px] leading-relaxed">
              <InstagramIcon className="mt-1 h-4 w-4 shrink-0 text-champagne" />
              <a href={escritorio.instagram.url} target="_blank" rel="noopener noreferrer" className={link}>
                {escritorio.instagram.usuario}
              </a>
            </li>
            <li className="flex gap-3 text-[16px] leading-relaxed">
              <FacebookIcon className="mt-1 h-4 w-4 shrink-0 text-champagne" />
              <a href={escritorio.facebook.url} target="_blank" rel="noopener noreferrer" className={link}>
                {escritorio.facebook.usuario}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between">
          <span className="font-mono text-[12px] tracking-[0.06em] text-meta-dark">
            © {escritorio.nome} • {socias.map((s) => s.oab).join(" | ")}
          </span>
          <p className="max-w-xl text-[16px] leading-relaxed text-meta-dark md:text-right">
            {escritorio.notaEtica}
          </p>
        </div>
      </div>
    </footer>
  );
}

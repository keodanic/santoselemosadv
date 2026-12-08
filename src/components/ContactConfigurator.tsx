"use client";

import { ArrowRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { escritorio, linkWhatsApp, modalidades, opcoesArea } from "@/data/escritorio";

const campo =
  "w-full rounded-[2px] border border-linen-border bg-porcelain px-4 py-3.5 text-[16px] leading-relaxed text-ink placeholder:text-meta focus:border-champagne focus:outline-none";
const rotulo = "mb-2 block font-mono text-[11px] tracking-[0.14em] text-brass";

/** Lê a área/assunto pré-selecionados da URL (Triagem Rápida e CTAs das Áreas). */
export function ContactConfigurator() {
  const params = useSearchParams();
  const area = params.get("area") ?? "";
  const assunto = params.get("assunto") ?? "";
  return <Formulario key={`${area}|${assunto}`} areaInicial={area} assuntoInicial={assunto} />;
}

function Formulario({ areaInicial, assuntoInicial }: { areaInicial: string; assuntoInicial: string }) {
  const areaValida = opcoesArea.some((o) => o.id === areaInicial) ? areaInicial : "";
  const [area, setArea] = useState(areaValida);
  const [modalidade, setModalidade] = useState<string>(modalidades[0].id);
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const [situacao, setSituacao] = useState(assuntoInicial);
  const [erro, setErro] = useState("");

  const rotuloArea = opcoesArea.find((o) => o.id === area)?.rotulo;
  const rotuloModalidade = modalidades.find((m) => m.id === modalidade)?.rotulo;

  function montarMensagem() {
    const dados = [`*Nome:* ${nome.trim()}`];
    if (cidade.trim()) dados.push(`*Cidade / Estado:* ${cidade.trim()}`);
    dados.push(`*Área:* ${rotuloArea ?? "A definir"}`, `*Modalidade:* ${rotuloModalidade}`);
    if (situacao.trim()) dados.push(`*Situação:* ${situacao.trim()}`);
    return [`Olá! Gostaria de iniciar um atendimento com a ${escritorio.nome}.`, "", ...dados].join("\n");
  }

  function enviar(e: FormEvent) {
    e.preventDefault();
    if (!nome.trim()) {
      setErro("Informe o seu nome para continuarmos.");
      return;
    }
    if (!area) {
      setErro("Selecione a área do seu atendimento.");
      return;
    }
    setErro("");
    window.open(linkWhatsApp(montarMensagem()), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={enviar} noValidate className="border border-linen-border bg-porcelain p-6 sm:p-9">
      <fieldset>
        <legend className={rotulo}>1. ÁREA DO ATENDIMENTO *</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {opcoesArea.map((o) => (
            <label
              key={o.id}
              className={`flex cursor-pointer items-center gap-3 rounded-[2px] border px-4 py-3.5 text-[16px] transition-colors ${
                area === o.id
                  ? "border-navy bg-navy text-ivory"
                  : "border-linen-border bg-ivory text-body hover:border-champagne"
              }`}
            >
              <input
                type="radio"
                name="area"
                value={o.id}
                checked={area === o.id}
                onChange={() => setArea(o.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`h-3 w-3 shrink-0 border ${area === o.id ? "border-champagne bg-champagne" : "border-meta"}`}
              />
              {o.rotulo}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className={rotulo}>2. MODALIDADE</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {modalidades.map((m) => (
            <label
              key={m.id}
              className={`flex cursor-pointer items-center gap-3 rounded-[2px] border px-4 py-3.5 text-[16px] transition-colors ${
                modalidade === m.id
                  ? "border-navy bg-navy text-ivory"
                  : "border-linen-border bg-ivory text-body hover:border-champagne"
              }`}
            >
              <input
                type="radio"
                name="modalidade"
                value={m.id}
                checked={modalidade === m.id}
                onChange={() => setModalidade(m.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`h-3 w-3 shrink-0 border ${modalidade === m.id ? "border-champagne bg-champagne" : "border-meta"}`}
              />
              {m.rotulo}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nome" className={rotulo}>
            SEU NOME *
          </label>
          <input
            id="nome"
            type="text"
            autoComplete="name"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={campo}
            placeholder="Como podemos chamar você?"
          />
        </div>
        <div>
          <label htmlFor="cidade" className={rotulo}>
            CIDADE / ESTADO
          </label>
          <input
            id="cidade"
            type="text"
            autoComplete="address-level2"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            className={campo}
            placeholder="Ex.: Teresina - PI"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="situacao" className={rotulo}>
          CONTE BREVEMENTE SUA SITUAÇÃO
        </label>
        <textarea
          id="situacao"
          rows={5}
          value={situacao}
          onChange={(e) => setSituacao(e.target.value)}
          className={`${campo} resize-y`}
          placeholder="Ex.: Meu pedido de BPC/LOAS foi negado em outubro e gostaria de saber se posso recorrer."
        />
        <p className="mt-2 text-[16px] leading-relaxed text-meta">
          Evite enviar dados sensíveis neste primeiro contato. Os documentos serão solicitados na
          sequência, de forma segura.
        </p>
      </div>

      {erro && (
        <p role="alert" className="mt-5 border-l-2 border-brass bg-pearl px-4 py-3 text-[16px] leading-relaxed text-ink">
          {erro}
        </p>
      )}

      <button
        type="submit"
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-navy px-6 py-4 text-[13px] font-semibold tracking-[0.12em] text-ivory transition-colors hover:bg-navy-2 sm:w-auto"
      >
        ENVIAR MENSAGEM NO WHATSAPP <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
      </button>
      <span className="mt-4 block font-mono text-[11px] tracking-[0.08em] text-meta">
        A MENSAGEM SERÁ ABERTA NO WHATSAPP {escritorio.whatsapp.formatado} PARA VOCÊ REVISAR E ENVIAR.
      </span>
    </form>
  );
}

export function ContactConfiguratorFallback() {
  return (
    <div className="border border-linen-border bg-porcelain p-6 sm:p-9" aria-busy="true">
      <div className="h-[520px] animate-pulse bg-pearl/60" />
    </div>
  );
}

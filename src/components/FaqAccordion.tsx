"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

type Item = { pergunta: string; resposta: string };

export function FaqAccordion({ itens }: { itens: Item[] }) {
  const [aberto, setAberto] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ivory/12 border-y border-ivory/12">
      {itens.map((item, i) => {
        const ativo = aberto === i;
        const idPainel = `faq-painel-${i}`;
        const idBotao = `faq-botao-${i}`;
        return (
          <div key={item.pergunta}>
            <h3>
              <button
                id={idBotao}
                type="button"
                aria-expanded={ativo}
                aria-controls={idPainel}
                onClick={() => setAberto(ativo ? null : i)}
                className="flex w-full items-start justify-between gap-6 py-6 text-left font-sans text-[17px] leading-relaxed font-semibold text-ink-dark transition-colors hover:text-champagne-hover"
              >
                <span>{item.pergunta}</span>
                <ChevronDown
                  className={`mt-1 h-5 w-5 shrink-0 text-champagne transition-transform ${ativo ? "rotate-180" : ""}`}
                  strokeWidth={1.5}
                />
              </button>
            </h3>
            <div
              id={idPainel}
              role="region"
              aria-labelledby={idBotao}
              hidden={!ativo}
              className="pb-7"
            >
              <p className="max-w-3xl text-[16px] leading-relaxed text-body-dark">{item.resposta}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

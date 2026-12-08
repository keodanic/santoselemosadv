"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Ao trocar de página, rola suavemente para o topo
 * (ou para a âncora, quando o link aponta para uma seção, ex.: /areas-de-atuacao#familia).
 * Um pequeno atraso garante que o novo conteúdo já esteja pintado;
 * caso contrário, a troca de altura do documento interrompe a animação.
 */
export function RouteScroll() {
  const pathname = usePathname();
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const behavior: ScrollBehavior = reduzir ? "auto" : "smooth";
      const id = window.location.hash.slice(1);
      const alvo = id ? document.getElementById(decodeURIComponent(id)) : null;
      if (alvo) {
        alvo.scrollIntoView({ behavior, block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior });
      }
    }, 30);
    return () => window.clearTimeout(timer);
  }, [pathname]);
  return null;
}

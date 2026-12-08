import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * Link interno do portal. Desativa o salto instantâneo do Next para que
 * <RouteScroll /> faça window.scrollTo({ top: 0, behavior: "smooth" }).
 */
export function PageLink(props: ComponentProps<typeof Link>) {
  return <Link scroll={false} {...props} />;
}

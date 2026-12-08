import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope, Spectral } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RouteScroll } from "@/components/RouteScroll";
import { escritorio } from "@/data/escritorio";

const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const descricao =
  "Dra. Jeane Santos (OAB/PI 19.674) e Dra. Yara Lemos (OAB/PI 24.235). Direito Previdenciário, Família, Cível e Consumidor. Atendimento presencial no Centro de Teresina e online para todo o Brasil.";

/**
 * Domínio público do site. Necessário para que WhatsApp/Facebook encontrem a capa
 * (og:image precisa ser uma URL absoluta). Defina NEXT_PUBLIC_SITE_URL no deploy.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

// O site é sempre claro: impede que o "modo escuro forçado" de navegadores móveis
// inverta as legendas e cards claros, criando faixas escuras sobre texto dourado.
export const viewport: Viewport = {
  colorScheme: "only light",
  themeColor: "#112238",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${escritorio.nome} | Teresina - PI`,
    template: `%s | ${escritorio.nome}`,
  },
  description: `${escritorio.nome} — ${descricao}`,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: escritorio.nome,
    title: `${escritorio.nome} | Teresina - PI`,
    description: descricao,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${escritorio.nome} | Teresina - PI`,
    description: descricao,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${spectral.variable} ${manrope.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory font-sans text-body">
        <RouteScroll />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

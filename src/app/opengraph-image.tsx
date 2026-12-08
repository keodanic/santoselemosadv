import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { escritorio, socias } from "@/data/escritorio";

/**
 * Capa de compartilhamento (WhatsApp, Instagram, Facebook, LinkedIn…).
 * Gerada no build a partir das fotos oficiais e dos dados centralizados.
 */
export const alt =
  "Santos & Lemos Advocacia — Dra. Jeane Santos (OAB/PI 19.674) e Dra. Yara Lemos (OAB/PI 24.235), Teresina - PI";
export const size = { width: 1200, height: 630 };
// JPEG leve: o WhatsApp ignora capas pesadas (PNG com fotos passa de 500 KB).
export const contentType = "image/jpeg";

const NAVY = "#112238";
const CHAMPAGNE = "#C4A267";
const IVORY = "#F8F6F1";
const BODY_DARK = "#CFD7E2";
const META_DARK = "#93A3B8";

const raiz = process.cwd();
const fonte = (pacote: string, arquivo: string) =>
  readFile(join(raiz, "node_modules/@fontsource", pacote, "files", arquivo));
const foto = async (caminho: string) =>
  `data:image/jpeg;base64,${(await readFile(join(raiz, "public", caminho))).toString("base64")}`;

// Recursos lidos uma única vez no carregamento do módulo: a capa fica estática no build.
const [spectral, spectralItalic, plexMono, manrope, fotoJeane, fotoYara] = await Promise.all([
  fonte("spectral", "spectral-latin-500-normal.woff"),
  fonte("spectral", "spectral-latin-400-italic.woff"),
  fonte("ibm-plex-mono", "ibm-plex-mono-latin-500-normal.woff"),
  fonte("manrope", "manrope-latin-500-normal.woff"),
  foto(socias[0].foto),
  foto(socias[1].foto),
]);

export default async function Image() {
  const jpeg = await gerarCapa();
  return new Response(Buffer.from(jpeg), { headers: { "Content-Type": contentType } });
}

/** Renderiza a capa e converte para JPEG; resultado em cache para que a rota seja estática no build. */
async function gerarCapa(): Promise<Uint8Array> {
  "use cache";
  const fotos = [
    { src: fotoJeane, nome: socias[0].nome },
    { src: fotoYara, nome: socias[1].nome },
  ];

  const png = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: NAVY }}>
        {/* Fotos das sócias (lado direito) */}
        <div style={{ position: "absolute", top: 0, right: 0, width: 600, height: 630, display: "flex" }}>
          {fotos.map((f) => (
            <div key={f.nome} style={{ width: 300, height: 630, display: "flex", position: "relative" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={f.src}
                alt=""
                width={300}
                height={630}
                style={{ width: 300, height: 630, objectFit: "cover", objectPosition: "top" }}
              />
            </div>
          ))}
          {/* Fio separador entre as fotos */}
          <div style={{ position: "absolute", left: 299, top: 0, width: 2, height: 630, background: NAVY }} />
          {/* Degradê de fusão com o painel azul */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 170,
              height: 630,
              backgroundImage: `linear-gradient(to right, ${NAVY} 0%, rgba(17,34,56,0.75) 40%, rgba(17,34,56,0) 100%)`,
            }}
          />
          {/* Legendas (acima do degradê para não perderem contraste) */}
          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: 0,
              width: 600,
              height: 170,
              display: "flex",
              alignItems: "flex-end",
              paddingBottom: 44,
              backgroundImage: "linear-gradient(to bottom, rgba(17,34,56,0), rgba(17,34,56,0.9))",
            }}
          >
            {fotos.map((f) => (
              <div key={f.nome} style={{ width: 300, display: "flex", justifyContent: "center" }}>
                <span style={{ fontFamily: "Spectral", fontSize: 24, color: IVORY }}>{f.nome}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Texto (lado esquerdo) */}
        <div
          style={{
            position: "relative",
            width: 640,
            height: 630,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 76,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 56, height: 2, background: CHAMPAGNE }} />
            <div style={{ width: 6, height: 6, background: CHAMPAGNE, borderRadius: 6 }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", marginTop: 34 }}>
            <span style={{ fontFamily: "Spectral", fontSize: 92, lineHeight: 1, color: IVORY }}>Santos &amp;</span>
            <span
              style={{
                fontFamily: "Spectral Italic",
                fontSize: 92,
                lineHeight: 1.05,
                color: CHAMPAGNE,
                marginLeft: 56,
              }}
            >
              Lemos
            </span>
          </div>

          <span
            style={{
              fontFamily: "IBM Plex Mono",
              fontSize: 22,
              letterSpacing: 7,
              color: CHAMPAGNE,
              marginTop: 30,
            }}
          >
            ADVOCACIA
          </span>

          <span style={{ fontFamily: "Manrope", fontSize: 25, color: BODY_DARK, marginTop: 16 }}>
            Previdenciário, Família, Cível e Consumidor
          </span>

          <div style={{ display: "flex", flexDirection: "column", marginTop: 34, gap: 8 }}>
            <span style={{ fontFamily: "IBM Plex Mono", fontSize: 18, letterSpacing: 1, color: META_DARK }}>
              {socias.map((s) => s.oab).join(" • ")}
            </span>
            <span style={{ fontFamily: "IBM Plex Mono", fontSize: 18, letterSpacing: 1, color: META_DARK }}>
              {`${escritorio.endereco.cidade.toUpperCase()} - ${escritorio.endereco.uf} • ONLINE PARA TODO O BRASIL`}
            </span>
          </div>
        </div>

        {/* Moldura fina champagne */}
        <div
          style={{
            position: "absolute",
            top: 18,
            left: 18,
            right: 18,
            bottom: 18,
            border: "1px solid rgba(196,162,103,0.55)",
          }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Spectral", data: spectral, style: "normal", weight: 500 },
        { name: "Spectral Italic", data: spectralItalic, style: "italic", weight: 400 },
        { name: "IBM Plex Mono", data: plexMono, style: "normal", weight: 500 },
        { name: "Manrope", data: manrope, style: "normal", weight: 500 },
      ],
    },
  );
  const jpeg = await sharp(Buffer.from(await png.arrayBuffer()))
    .jpeg({ quality: 82, progressive: true, mozjpeg: true })
    .toBuffer();
  return new Uint8Array(jpeg.buffer, jpeg.byteOffset, jpeg.byteLength);
}

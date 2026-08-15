import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/audio-cutter";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cortador de Audio Online Gratis — Recorta MP3, WAV y Más",
    template: "%s | Audio Cutter",
  },
  description:
    "Recorta y corta archivos de audio MP3, WAV, OGG, FLAC, M4A y AAC directamente en tu navegador. Elige el punto de inicio y fin con precisión, en modo copia rápida o recodificación precisa, sin subir el archivo a ningún servidor.",
  keywords: [
    "cortar audio online gratis",
    "audio cutter mp3 online",
    "recortar mp3 online",
    "trim audio online free",
    "cortar cancion online gratis",
    "editor de audio recortar",
  ],
  authors: [{ name: "Miguel Ángel Colorado Marin", url: "https://miguelacm.es" }],
  creator: "Miguel Ángel Colorado Marin",
  openGraph: {
    title: "Cortador de Audio Online Gratis — Recorta MP3, WAV y Más",
    description:
      "Corta y recorta tus archivos de audio directamente en el navegador, sin subir nada a ningún servidor. Por MACM.",
    url: SITE_URL,
    siteName: "Audio Cutter — MACM",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cortador de Audio Online Gratis — Recorta MP3, WAV y Más",
    description: "Recorta MP3, WAV y más formatos de audio al instante en tu navegador. Por MACM · miguelacm.es",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="author" href="https://miguelacm.es" />
        <meta name="author" content="Miguel Ángel Colorado Marin" />
        <meta name="copyright" content="Miguel Ángel Colorado Marin — miguelacm.es" />
      </head>
      <body className="antialiased">
        {children}
        <footer className="pb-8 text-center text-xs text-text-muted/40">
          ⚡ por{" "}
          <a
            href="https://miguelacm.es"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            MACM · miguelacm.es
          </a>
          {" · "}
          <a
            href="https://github.com/m-a-c-m/AudioCutter"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            Código abierto
          </a>
        </footer>
      </body>
    </html>
  );
}

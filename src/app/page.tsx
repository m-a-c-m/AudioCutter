import AudioCutter from "@/components/AudioCutter";
import { MdContentCut } from "react-icons/md";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/audio-cutter";
const EMBED_URL = process.env.NEXT_PUBLIC_EMBED_URL || "https://miguelacm.es/embed/audio-cutter";

export const metadata = {
  title: "Cortador de Audio Online Gratis — Recorta MP3, WAV y Más",
  description:
    "Recorta y corta archivos de audio MP3, WAV, OGG, FLAC, M4A y AAC directamente en tu navegador. Elige el punto de inicio y fin con precisión, en modo copia rápida o recodificación precisa, sin subir el archivo a ningún servidor.",
  alternates: { canonical: SITE_URL },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Cortador de Audio Online Gratis — Recorta MP3, WAV y Más",
  url: SITE_URL,
  description:
    "Recorta y corta archivos de audio MP3, WAV, OGG, FLAC, M4A y AAC directamente en tu navegador. Elige el punto de inicio y fin con precisión, en modo copia rápida o recodificación precisa, sin subir el archivo a ningún servidor.",
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Web",
  inLanguage: "es-ES",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  author: {
    "@type": "Person",
    name: "Miguel Ángel Colorado Marin",
    url: "https://miguelacm.es",
  },
  featureList: [
    "Modo copia rápida sin recodificar",
    "Modo preciso con recodificación exacta",
    "Soporta MP3, WAV, OGG, FLAC, M4A y AAC",
    "Control de inicio y fin en segundos",
    "Sin límite artificial de tamaño o duración",
    "Procesamiento con FFmpeg.wasm en el navegador",
    "Sin registro",
    "Código abierto",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <MdContentCut className="text-base" />
              Herramienta gratuita · Código abierto
            </div>
            <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">
              Cortador de Audio
            </h1>
            <p className="mb-2 text-lg text-text-muted">
              Recorta cualquier archivo de audio con precisión, directamente en tu navegador.
            </p>
            <p className="text-sm text-text-muted/60">
              Hecho por{" "}
              <a
                href="https://miguelacm.es"
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-text font-medium hover:opacity-80 transition-opacity"
              >
                MACM
              </a>{" "}
              · Sin registro · Sin anuncios · 100% en el navegador
            </p>
          </div>

          <div className="glass rounded-2xl border border-border/20 p-6 md:p-8">
            <AudioCutter />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                icon: "✂️",
                title: "Copia rápida o modo preciso",
                desc: "Corta sin recodificar para máxima velocidad, o recodifica para cortar en el punto exacto al fotograma.",
              },
              {
                icon: "🎚️",
                title: "Control preciso del punto de corte",
                desc: "Ajusta el inicio y el fin con deslizadores o escribiendo el segundo exacto.",
              },
              {
                icon: "🔒",
                title: "100% privado",
                desc: "El procesamiento ocurre con FFmpeg compilado a WebAssembly, directamente en tu navegador. Tu audio nunca se sube a ningún servidor.",
              },
            ].map((item) => (
              <div
                key={item.icon}
                className="glass rounded-xl border border-border/15 p-5"
              >
                <span className="mb-3 block text-2xl">{item.icon}</span>
                <h3 className="mb-1 font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-border/20 bg-white/3 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">
              Cómo cortar un archivo de audio
            </h2>
            <ol className="space-y-3">
              {[
                { n: 1, text: "Sube tu archivo de audio o arrástralo a la zona indicada." },
                { n: 2, text: "Ajusta el punto de inicio y de fin con los deslizadores o los campos numéricos." },
                { n: 3, text: "Elige modo copia (más rápido) o preciso (recodifica para cortar exacto)." },
                { n: 4, text: "Corta y descarga el fragmento de audio resultante." },
              ].map((step) => (
                <li key={step.n} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                    {step.n}
                  </span>
                  <p className="text-sm text-text-muted leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 space-y-4">
            <h2 className="text-lg font-semibold text-white">Preguntas frecuentes</h2>
            {[
              {
                q: "¿Qué diferencia hay entre el modo copia y el modo preciso?",
                a: "El modo copia corta sin recodificar el audio, es prácticamente instantáneo pero solo puede cortar en los puntos de sincronización (keyframes) del archivo. El modo preciso recodifica el audio para cortar exactamente en el segundo indicado, a costa de tardar algo más.",
              },
              {
                q: "¿Qué formatos de audio soporta?",
                a: "MP3, WAV, OGG, FLAC, M4A y AAC, tanto en modo copia como en modo preciso.",
              },
              {
                q: "¿Se sube mi archivo de audio a algún servidor?",
                a: "No, todo el procesamiento ocurre en tu navegador usando FFmpeg compilado a WebAssembly. El archivo nunca sale de tu dispositivo.",
              },
              {
                q: "¿Hay algún límite de duración o tamaño de archivo?",
                a: "No hay ningún límite artificial impuesto por la herramienta; el límite real es lo que tu navegador y tu dispositivo puedan procesar.",
              },
              {
                q: "¿Pierdo calidad al cortar en modo copia?",
                a: "No, el modo copia no recodifica el audio, así que mantiene exactamente la misma calidad del archivo original, bit a bit.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="rounded-xl border border-border/20 bg-white/3 p-5"
              >
                <h3 className="mb-2 font-medium text-white">{item.q}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-border/20 bg-white/3 p-6">
            <h2 className="mb-2 font-semibold text-white">
              Integra el cortador de audio en tu web
            </h2>
            <p className="mb-4 text-sm text-text-muted">
              Puedes embeber este cortador en cualquier web con un simple iframe.
            </p>
            <div className="mb-3 rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">Iframe (integración directa):</p>
              <code className="text-xs text-green-400 break-all">
                {`<iframe src="${EMBED_URL}" width="100%" height="700" style="border:none;border-radius:12px;" title="Cortador de Audio Online Gratis — Recorta MP3, WAV y Más — miguelacm.es" loading="lazy"></iframe>`}
              </code>
            </div>
            <div className="rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">
                Enlace con atribución (recomendado para backlink):
              </p>
              <code className="text-xs text-green-400 break-all">
                {`<a href="${SITE_URL}" target="_blank" rel="noopener">Cortador de audio gratis por MACM</a>`}
              </code>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

# ✂️ Audio Cutter — Cortador de audio en el navegador

**Free Audio Cutter.** Trim MP3, WAV, OGG, FLAC, M4A and AAC files directly in the browser, with a fast copy mode and a precise re-encode mode, powered by FFmpeg.wasm. No sign-up, no ads, 100% client-side.

🌐 **Demo en vivo / Live demo:** [miguelacm.es/tools/audio-cutter](https://miguelacm.es/tools/audio-cutter)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## ✨ Features

- **Copia o preciso / Copy or precise:** fast lossless copy mode or exact-cut re-encode mode
- **6 formatos / 6 formats:** MP3, WAV, OGG, FLAC, M4A, AAC
- **Control preciso / Precise control:** start/end via sliders or exact seconds
- **FFmpeg.wasm:** real audio processing running entirely client-side
- **Sin servidor / Zero server:** Everything runs in the browser — nothing is ever uploaded
- **Embebible / Embeddable:** Use it as an iframe on any website
- **Open source:** MIT license, use it freely

---

## 🚀 Quick start

```bash
git clone https://github.com/m-a-c-m/AudioCutter.git
cd AudioCutter
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables (optional)

```env
NEXT_PUBLIC_SITE_URL=https://miguelacm.es/tools/audio-cutter
NEXT_PUBLIC_EMBED_URL=https://miguelacm.es/embed/audio-cutter
```

---

## 📦 Embed on your website

### Iframe (plug & play)

```html
<iframe
  src="https://miguelacm.es/embed/audio-cutter"
  width="100%"
  height="700"
  style="border:none;border-radius:12px;"
  title="Cortador de Audio Online Gratis — Recorta MP3, WAV y Más — miguelacm.es"
  loading="lazy"
></iframe>
```

### Link with attribution (recommended for backlink)

```html
<a href="https://miguelacm.es/tools/audio-cutter" target="_blank" rel="noopener">
  Cortador de audio gratis por MACM
</a>
```

> 💡 The link option generates a real backlink that benefits the project. Recommended if your platform supports custom HTML.

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org) | 16 | React framework + SSG |
| [TypeScript](https://www.typescriptlang.org) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling |
| [react-icons](https://react-icons.github.io/react-icons/) | 5 | Icons |
| [FFmpeg.wasm](https://ffmpegwasm.netlify.app/) | 0.12 | Audio processing (WASM, in-browser) |

---

## 📄 License

MIT © [Miguel Ángel Colorado Marin (MACM)](https://miguelacm.es)

Built with ❤️ by **[MACM](https://miguelacm.es)** — Full Stack Developer & Cybersecurity Specialist from Guadalajara, Spain.

- 🌐 Portfolio: [miguelacm.es](https://miguelacm.es)
- 💼 LinkedIn: [linkedin.com/in/macm](https://www.linkedin.com/in/macm/)
- 🐙 GitHub: [github.com/m-a-c-m](https://github.com/m-a-c-m)

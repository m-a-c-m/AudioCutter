# Audio Cutter — Free Online Tool

**Audio Cutter.** Trim MP3, WAV, OGG, FLAC or M4A by exact seconds. Fast mode with no re-encode. No sign-up, no ads, 100% client-side.

🌐 **Demo en vivo / Live demo:** [miguelacm.es/tools/audio-cutter](https://miguelacm.es/tools/audio-cutter)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## ✨ Features

- **✂️ Exact trim:** Cut by seconds with start and end previews.
- **⚡ No re-encode:** Stream copy keeps the original quality and is instant.
- **🔒 100% private:** Audio is processed locally with FFmpeg.wasm.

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

```html
<iframe
  src="https://miguelacm.es/embed/audio-cutter"
  width="100%"
  height="700"
  style="border:none;border-radius:12px;"
  title="Audio Cutter — miguelacm.es"
  loading="lazy"
></iframe>
```

### Link with attribution (recommended for backlink)

```html
<a href="https://miguelacm.es/tools/audio-cutter" target="_blank" rel="noopener">
  Audio Cutter — free tool by MACM
</a>
```

> 💡 The link option generates a real backlink that benefits the project.

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org) | 16 | React framework |
| [TypeScript](https://www.typescriptlang.org) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling |
| [react-icons](https://react-icons.github.io/react-icons/) | 5 | Icons |
| `@ffmpeg/ffmpeg` | — | Core logic |
| `@ffmpeg/util` | — | Core logic |

---

## 📄 License

MIT © [Miguel Ángel Colorado Marin (MACM)](https://miguelacm.es)

Built with ❤️ by **[MACM](https://miguelacm.es)** — Full Stack Developer & Cybersecurity Specialist from Guadalajara, Spain.

- 🌐 Portfolio: [miguelacm.es](https://miguelacm.es)
- 💼 LinkedIn: [linkedin.com/in/macm](https://www.linkedin.com/in/macm/)
- 🐙 GitHub: [github.com/m-a-c-m](https://github.com/m-a-c-m)

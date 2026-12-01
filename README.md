<p align="center">
  <strong>English</strong> |
  <a href="./docs/README.id.md">Bahasa Indonesia</a> |
  <a href="./docs/README.ja.md">日本語</a> |
  <a href="./docs/README.zh.md">简体中文</a>
</p>

<div align="center">

# 🧠 Mind Orbit — Engineering & AI Portfolio

**Cross-Disciplinary Product Design, Industrial Computer Vision, ROS 2 Robotics & 3D CAD.**

[![Astro](https://img.shields.io/badge/Astro-7.4.13-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.23.4-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20ID%20%7C%20JA%20%7C%20ZH-00ffc8?style=for-the-badge)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](./LICENSE)

🌐 **[Live Demo — juhenfw.github.io](https://juhenfw.github.io)**

</div>

---

## 🎬 Visual Preview

<!-- > 💡 **Tip:** Replace `public/demo.gif` with a 5–8 second screen recording showcasing the **3D CAD rotation**, **Mind Orbit node shuffling**, and **instant 4-language switching**. -->

| Desktop View (Mind Orbit Dashboard) | Mobile View (Responsive Card Stack) |
| :---: | :---: |
| ![Desktop Preview](public/preview.gif) | ![Mobile Preview](public/preview-mobile.gif) |

---

## ✨ Why This Architecture?

Most engineering portfolios are either slow SPA templates or static text resumes. This project is engineered with **Astro v7** to deliver:

- **Zero-JS by Default, Interactive Where It Matters:** Static HTML for instant loading and SEO, hydrating only the interactive Mind Orbit canvas, modal windows, and 3D `.glb` CAD viewer.
- **Native 4-Language Routing (`EN` / `ID` / `JA` / `ZH`):** Dedicated localized routes (`/en/`, `/id/`, `/ja/`, `/zh/`) with `hreflang` SEO tags, CJK font support (`Noto Sans JP` / `Noto Sans SC`), and automatic fallback to English.
- **Interactive 3D CAD Inspection:** Embed real mechanical assemblies exported from Autodesk Inventor or Fusion 360 (`.glb`) directly inside case studies.
- **Strictly Typed Single Source of Truth:** All profile details, career timelines, case studies, and engineering logs live in TypeScript files under `src/data/`.

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    subgraph Data["🧠 Typed Data Layer (src/data/)"]
        P["portfolio.ts<br/>(Profile, UI, Nodes)"]
        C["caseStudies.ts<br/>(6 Case Studies + Metrics)"]
        L["logs.ts<br/>(Engineering Logs)"]
    end

    subgraph Assets["📦 Static Assets (public/)"]
        M["models/*.glb<br/>(3D CAD Assemblies)"]
    end

    subgraph Build["⚡ Astro v7 Static Build"]
        I["src/i18n/config.ts<br/>(EN / ID / JA / ZH)"]
    end

    P --> Build
    C --> Build
    L --> Build
    M --> Build

    Build --> EN["/en/ (English)"]
    Build --> ID["/id/ (Bahasa Indonesia)"]
    Build --> JA["/ja/ (日本語)"]
    Build --> ZH["/zh/ (简体中文)"]
```

---

## 🗺️ Quick Customization Map (Edit What → Where)

Want to fork this repository and build your own portfolio? Use this direct mapping table:

| What You Want to Change | File to Edit |
| :--- | :--- |
| **Profile, bio, skills, timeline & orbit nodes (4 languages)** | `src/data/portfolio.ts` |
| **Technical case studies, metrics, trade-offs & 3D model links** | `src/data/caseStudies.ts` |
| **Engineering logs / technical articles** | `src/data/logs.ts` |
| **Supported languages & default locale config** | `src/i18n/config.ts` |
| **3D CAD models (`.glb`)** | `public/models/` |
| **SEO `<head>`, `hreflang` tags, and global fonts** | `src/layouts/` |
| **Interactive canvas background & Mind Orbit UI** | `src/components/` |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js `>= 22.23.4`** (`node -v`)
- **npm** (included with Node.js)

### Local Development
```bash
# 1. Clone the repository
git clone https://github.com/juhenfw/juhenfw.github.io.git
cd juhenfw.github.io

# 2. Install dependencies
npm install

# 3. Start local dev server (http://localhost:4321)
npm run dev

# 4. Build and preview production output
npm run build
npm run preview
```

---

## 🛠️ Deep-Dive Tutorials (Expand to Read)

<details>
<summary><strong>📐 How to Export & Compress 3D CAD Models (.glb) for the Web</strong></summary>

1. **Export from CAD:** In **Autodesk Inventor**, **Fusion 360**, or **SolidWorks**, export your assembly as `.step`, `.obj`, or `.gltf`.
2. **Convert to `.glb`:** Import the file into **Blender**, apply materials/colors, and export as `glTF 2.0 (.glb)` with **Draco Mesh Compression** enabled.
3. **Target File Size:** Keep each `.glb` under **5–10 MB** for fast loading on mobile networks.
4. **Register in Case Study:** Place the file in `public/models/my-model.glb` and add it to `src/data/caseStudies.ts`:
   ```ts
   model3d: {
     src: '/models/my-model.glb',
     alt: '3D CAD model of my assembly',
     caption: 'Interactive 3D CAD — Drag to rotate, scroll to zoom',
   }
   ```

</details>

<details>
<summary><strong>🌐 How to Add a 5th Language (e.g., German / Korean)</strong></summary>

1. Add the new language code (e.g., `'ko'`) to `src/i18n/config.ts`.
2. Add the corresponding localized object in:
   - `src/data/portfolio.ts`
   - `src/data/caseStudies.ts`
   - `src/data/logs.ts`
3. Update the language switcher component and `hreflang` tags in your layout.
4. Run `npm run build` — Astro will automatically generate the new `/ko/` static routes.

</details>

---

## ⚡ 1-Click Deploy

Astro compiles everything into a static `dist/` folder, ready for instant deployment:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fjuhenfw%2Fjuhenfw.github.io)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/juhenfw/juhenfw.github.io)

| Platform | Build Command | Output Directory | Node.js Version |
| :--- | :--- | :--- | :--- |
| **GitHub Pages** | `npm run build` (GitHub Actions) | `dist` | `22.23.4+` |
| **Vercel / Netlify** | `npm run build` | `dist` | `22.23.4+` |
| **Cloudflare Pages** | `npm run build` | `dist` | `22.23.4+` |

---

## 📊 Performance Targets (Lighthouse)

| Performance | Accessibility | Best Practices | SEO |
| :---: | :---: | :---: | :---: |
| **95+** | **95+** | **100** | **100** |

---

## 🤝 Contributing & License

Contributions, bug reports, and forks are welcome! Distributed under the **MIT License** — feel free to use this architecture to build your own engineering portfolio. Attribution is appreciated.

<p align="center">
  Built with ⚡ and ☕ in Kyoto, Japan by <strong>Juhen Fashikha Wildan</strong>
</p>
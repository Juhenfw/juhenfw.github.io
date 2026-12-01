<p align="center">
  <a href="../README.md">English</a> |
  <strong>Bahasa Indonesia</strong> |
  <a href="./README.ja.md">日本語</a> |
  <a href="./README.zh.md">简体中文</a>
</p>

<div align="center">

# 🧠 Mind Orbit — Portofolio Engineering & AI

**Product Design Lintas Disiplin, Industrial Computer Vision, Robotika ROS 2 & CAD 3D.**

[![Astro](https://img.shields.io/badge/Astro-7.4.13-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.23.4-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20ID%20%7C%20JA%20%7C%20ZH-00ffc8?style=for-the-badge)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](../LICENSE)

🌐 **[Demo Langsung — juhenfw.github.io](https://juhenfw.github.io)**

</div>

---

## 🎬 Pratinjau Visual

<!-- > 💡 **Tips:** Ganti `public/demo.gif` dengan rekaman layar singkat (5–8 detik) yang menampilkan **rotasi model CAD 3D**, **pengacakan node Mind Orbit**, serta **perpindahan 4 bahasa secara instan**. -->

| Tampilan Desktop (Dashboard Mind Orbit) | Tampilan Mobile (Kartu Responsif) |
| :---: | :---: |
| ![Pratinjau Desktop](../public/preview.gif) | ![Pratinjau Mobile](../public/preview-mobile.gif) |

---

## ✨ Mengapa Arsitektur Ini?

Banyak portofolio rekayasa masih berupa template SPA yang berat atau CV statis biasa. Proyek ini dibangun dengan **Astro v7** untuk menghadirkan:

- **Zero-JS secara Default, Interaktif di Bagian Penting:** Menghasilkan HTML statis yang super cepat dan ramah SEO, serta hanya memuat JavaScript untuk kanvas Mind Orbit, jendela modal, dan penampil CAD 3D `.glb`.
- **Routing 4 Bahasa Native (`EN` / `ID` / `JA` / `ZH`):** Rute khusus tiap bahasa (`/en/`, `/id/`, `/ja/`, `/zh/`) lengkap dengan tag SEO `hreflang`, dukungan font CJK (`Noto Sans JP` / `Noto Sans SC`), dan *fallback* otomatis ke Bahasa Inggris.
- **Inspeksi CAD 3D Interaktif:** Menampilkan perakitan mekanik asli hasil ekspor Autodesk Inventor atau Fusion 360 (`.glb`) langsung di dalam halaman studi kasus.
- **Pusat Data Terketik (Strictly Typed):** Seluruh profil, linimasa karier, studi kasus, dan catatan teknis dikelola terpusat melalui file TypeScript di dalam `src/data/`.

---

## 🏗️ Arsitektur Sistem

```mermaid
flowchart LR
    subgraph Data["🧠 Lapisan Data (src/data/)"]
        P["portfolio.ts<br/>(Profil, UI, Node)"]
        C["caseStudies.ts<br/>(6 Studi Kasus + Metrik)"]
        L["logs.ts<br/>(Catatan Teknis)"]
    end

    subgraph Assets["📦 Aset Statis (public/)"]
        M["models/*.glb<br/>(Perakitan CAD 3D)"]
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

## 🗺️ Peta Kustomisasi Cepat (Mau Ubah Apa → Edit File Mana)

Ingin meniru repositori ini untuk membuat portofolio Anda sendiri? Gunakan tabel pemetaan berikut:

| Bagian yang Ingin Diubah | File yang Perlu Diedit |
| :--- | :--- |
| **Profil, bio, keahlian, linimasa & node orbit (4 bahasa)** | `src/data/portfolio.ts` |
| **Studi kasus teknis, metrik, trade-off & tautan model 3D** | `src/data/caseStudies.ts` |
| **Log teknis / artikel rekayasa** | `src/data/logs.ts` |
| **Daftar bahasa & konfigurasi bahasa bawaan** | `src/i18n/config.ts` |
| **File model CAD 3D (`.glb`)** | `public/models/` |
| **Metadata SEO `<head>`, tag `hreflang` & font global** | `src/layouts/` |
| **Latar kanvas interaktif & komponen UI Mind Orbit** | `src/components/` |

---

## 🚀 Instalasi & Pengembangan Lokal

### Prasyarat
- **Node.js `>= 22.23.4`** (cek dengan `node -v`)
- **npm** (sudah terpasang bersama Node.js)

### Menjalankan di Lokal
```bash
# 1. Clone repositori
git clone https://github.com/juhenfw/juhenfw.github.io.git
cd juhenfw.github.io

# 2. Pasang dependensi
npm install

# 3. Jalankan server pengembangan (http://localhost:4321)
npm run dev

# 4. Build dan pratinjau versi produksi
npm run build
npm run preview
```

---

## 🛠️ Panduan Teknis Lanjutan (Klik untuk Membuka)

<details>
<summary><strong>📐 Cara Ekspor & Kompresi Model CAD 3D (.glb) untuk Web</strong></summary>

1. **Ekspor dari CAD:** Di **Autodesk Inventor**, **Fusion 360**, atau **SolidWorks**, ekspor perakitan Anda ke format `.step`, `.obj`, atau `.gltf`.
2. **Konversi ke `.glb`:** Impor ke **Blender**, atur material/warna, lalu ekspor sebagai `glTF 2.0 (.glb)` dengan opsi **Draco Mesh Compression** aktif.
3. **Target Ukuran File:** Usahakan setiap file `.glb` di bawah **5–10 MB** agar tetap ringan saat dibuka di jaringan seluler.
4. **Daftarkan di Studi Kasus:** Simpan file ke `public/models/model-saya.glb` lalu tambahkan di `src/data/caseStudies.ts`:
   ```ts
   model3d: {
     src: '/models/model-saya.glb',
     alt: 'Model CAD 3D perakitan saya',
     caption: 'CAD 3D Interaktif — Seret untuk memutar, gulir untuk memperbesar',
   }
   ```

</details>

<details>
<summary><strong>🌐 Cara Menambah Bahasa ke-5 (mis. Jerman / Korea)</strong></summary>

1. Tambahkan kode bahasa baru (mis. `'ko'`) ke `src/i18n/config.ts`.
2. Tambahkan objek terjemahan yang sesuai di:
   - `src/data/portfolio.ts`
   - `src/data/caseStudies.ts`
   - `src/data/logs.ts`
3. Perbarui komponen pemilih bahasa dan tag `hreflang` di file layout Anda.
4. Jalankan `npm run build` — Astro otomatis menghasilkan rute statis `/ko/`.

</details>

---

## ⚡ Deploy 1-Klik

Astro mengompilasi seluruh situs ke folder statis `dist/`, siap dideploy instan:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fjuhenfw%2Fjuhenfw.github.io)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/juhenfw/juhenfw.github.io)

| Platform | Build Command | Output Directory | Versi Node.js |
| :--- | :--- | :--- | :--- |
| **GitHub Pages** | `npm run build` (GitHub Actions) | `dist` | `22.23.4+` |
| **Vercel / Netlify** | `npm run build` | `dist` | `22.23.4+` |
| **Cloudflare Pages** | `npm run build` | `dist` | `22.23.4+` |

---

## 📊 Target Performa (Lighthouse)

| Performance | Accessibility | Best Practices | SEO |
| :---: | :---: | :---: | :---: |
| **95+** | **95+** | **100** | **100** |

---

## 🤝 Kontribusi & Lisensi

Kontribusi, laporan bug, dan fork sangat diterima! Didistribusikan di bawah **Lisensi MIT** — bebas digunakan untuk membangun portofolio rekayasa Anda sendiri. Pencantuman kredit sangat dihargai.

<p align="center">
  Dibangun dengan ⚡ dan ☕ di Kyoto, Jepang oleh <strong>Juhen Fashikha Wildan</strong>
</p>
<p align="center">
  <a href="../README.md">English</a> |
  <a href="./README.id.md">Bahasa Indonesia</a> |
  <strong>日本語</strong> |
  <a href="./README.zh.md">简体中文</a>
</p>

<div align="center">

# 🧠 Mind Orbit — エンジニアリング & AI ポートフォリオ

**分野横断型プロダクト設計・産業用コンピュータビジョン・ROS 2 ロボティクス & 3D CAD**

[![Astro](https://img.shields.io/badge/Astro-7.4.13-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.23.4-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20ID%20%7C%20JA%20%7C%20ZH-00ffc8?style=for-the-badge)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](../LICENSE)

🌐 **[ライブデモ — juhenfw.github.io](https://juhenfw.github.io)**

</div>

---

## 🎬 ビジュアルプレビュー

<!-- > 💡 **ヒント:** `public/demo.gif` を **3D CAD モデルの回転**・**Mind Orbit ノード配置変更**・**4言語の即時切り替え** を収めた 5〜8 秒の画面録画に差し替えると効果的です。 -->

| デスクトップ表示（Mind Orbit ダッシュボード） | モバイル表示（レスポンシブカード） |
| :---: | :---: |
| ![デスクトッププレビュー](../public/preview.gif) | ![モバイルプレビュー](../public/preview-mobile.gif) |

---

## ✨ このアーキテクチャを採用した理由

一般的なポートフォリオの多くは重い SPA か静的な履歴書ページに留まります。本プロジェクトは **Astro v7** を採用し、以下を両立しています。

- **デフォルト Zero-JS ＆ 必要な箇所のみインタラクティブ化:** 高速表示と高 SEO を実現しつつ、Mind Orbit キャンバス・モーダル・3D `.glb` ビューアのみを軽量に動作させます。
- **4言語ネイティブルーティング（`EN` / `ID` / `JA` / `ZH`）:** 言語別パス（`/en/`, `/id/`, `/ja/`, `/zh/`）、`hreflang` SEO タグ、CJK フォント（`Noto Sans JP` / `Noto Sans SC`）、英語への自動フォールバックを標準装備。
- **インタラクティブ 3D CAD ビューア:** Autodesk Inventor や Fusion 360 から書き出した `.glb` アセンブリをケーススタディ記事内に直接埋め込み可能。
- **型安全な一元データ管理:** プロフィール・経歴・ケーススタディ・技術ノートはすべて `src/data/` 配下の TypeScript ファイルで管理します。

---

## 🏗️ システムアーキテクチャ

```mermaid
flowchart LR
    subgraph Data["🧠 型付きデータ層 (src/data/)"]
        P["portfolio.ts<br/>(プロフィール・UI・ノード)"]
        C["caseStudies.ts<br/>(6件の事例 + 成果指標)"]
        L["logs.ts<br/>(エンジニアリングログ)"]
    end

    subgraph Assets["📦 静的アセット (public/)"]
        M["models/*.glb<br/>(3D CAD アセンブリ)"]
    end

    subgraph Build["⚡ Astro v7 静的ビルド"]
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

## 🗺️ クイックカスタマイズ対応表（変更したい項目 → 編集ファイル）

本リポジトリをフォークして独自のポートフォリオを作成する際は、以下の対応表をご活用ください。

| 変更したい内容 | 編集するファイル |
| :--- | :--- |
| **プロフィール・経歴・スキル・オービットノード（4言語）** | `src/data/portfolio.ts` |
| **技術ケーススタディ・指標・トレードオフ・3D モデル指定** | `src/data/caseStudies.ts` |
| **エンジニアリングログ・技術記事** | `src/data/logs.ts` |
| **対応言語一覧・デフォルト言語設定** | `src/i18n/config.ts` |
| **3D CAD モデル（`.glb`）の配置** | `public/models/` |
| **SEO `<head>`・`hreflang` タグ・共通フォント** | `src/layouts/` |
| **背景キャンバス・Mind Orbit UI コンポーネント** | `src/components/` |

---

## 🚀 セットアップ & ローカル実行

### 必要環境
- **Node.js `>= 22.23.4`**（`node -v` で確認）
- **npm**（Node.js に同梱）

### ローカル開発手順
```bash
# 1. リポジトリをクローン
git clone https://github.com/juhenfw/juhenfw.github.io.git
cd juhenfw.github.io

# 2. 依存パッケージをインストール
npm install

# 3. 開発サーバーを起動 (http://localhost:4321)
npm run dev

# 4. 本番ビルドとプレビュー
npm run build
npm run preview
```

---

## 🛠️ 詳細チュートリアル（クリックして展開）

<details>
<summary><strong>📐 Web 用 3D CAD モデル (.glb) の書き出し・軽量化手順</strong></summary>

1. **CAD からエクスポート:** **Autodesk Inventor**、**Fusion 360**、または **SolidWorks** でアセンブリを `.step` / `.obj` / `.gltf` として書き出します。
2. **`.glb` へ変換:** **Blender** で読み込み、マテリアルを調整した上で **Draco Mesh Compression** を有効にして `glTF 2.0 (.glb)` でエクスポートします。
3. **推奨ファイルサイズ:** モバイル環境での高速表示のため、1 ファイル **5〜10 MB 以下** を目安にしてください。
4. **ケーススタディへ登録:** `public/models/my-model.glb` に配置し、`src/data/caseStudies.ts` に追記します。
   ```ts
   model3d: {
     src: '/models/my-model.glb',
     alt: 'アセンブリの 3D CAD モデル',
     caption: 'インタラクティブ 3D CAD — ドラッグで回転・スクロールで拡大縮小',
   }
   ```

</details>

<details>
<summary><strong>🌐 5つ目の言語を追加する方法（例：韓国語・ドイツ語）</strong></summary>

1. `src/i18n/config.ts` に新しい言語コード（例：`'ko'`）を追加します。
2. 以下のデータファイルに対応する翻訳オブジェクトを追加します。
   - `src/data/portfolio.ts`
   - `src/data/caseStudies.ts`
   - `src/data/logs.ts`
3. レイアウト内の言語切替 UI と `hreflang` タグを更新します。
4. `npm run build` を実行すると、`/ko/` の静的ページが自動生成されます。

</details>

---

## ⚡ ワンクリックデプロイ

Astro は `dist/` ディレクトリに純粋な静的ファイルを出力するため、即座にデプロイ可能です。

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fjuhenfw%2Fjuhenfw.github.io)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/juhenfw/juhenfw.github.io)

| プラットフォーム | ビルドコマンド | 出力ディレクトリ | Node.js バージョン |
| :--- | :--- | :--- | :--- |
| **GitHub Pages** | `npm run build`（GitHub Actions） | `dist` | `22.23.4+` |
| **Vercel / Netlify** | `npm run build` | `dist` | `22.23.4+` |
| **Cloudflare Pages** | `npm run build` | `dist` | `22.23.4+` |

---

## 📊 パフォーマンス目標（Lighthouse）

| Performance | Accessibility | Best Practices | SEO |
| :---: | :---: | :---: | :---: |
| **95+** | **95+** | **100** | **100** |

---

## 🤝 コントリビューション & ライセンス

Issue・PR・フォークを歓迎します。**MIT License** の下で公開されており、自身のエンジニアリングポートフォリオ構築に自由に活用いただけます。

<p align="center">
  Built with ⚡ and ☕ in Kyoto, Japan by <strong>Juhen Fashikha Wildan</strong>
</p>
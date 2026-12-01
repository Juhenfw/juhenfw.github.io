<p align="center">
  <a href="../README.md">English</a> |
  <a href="./README.id.md">Bahasa Indonesia</a> |
  <a href="./README.ja.md">日本語</a> |
  <strong>简体中文</strong>
</p>

<div align="center">

# 🧠 Mind Orbit — 工程与 AI 个人作品集

**跨学科产品设计、工业计算机视觉、ROS 2 机器人与 3D CAD。**

[![Astro](https://img.shields.io/badge/Astro-7.4.13-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.23.4-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20ID%20%7C%20JA%20%7C%20ZH-00ffc8?style=for-the-badge)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](../LICENSE)

🌐 **[在线演示 — juhenfw.github.io](https://juhenfw.github.io)**

</div>

---

## 🎬 视觉预览

<!-- > 💡 **提示：** 建议将 `public/demo.gif` 替换为 5–8 秒的录屏动图，直观展示 **3D CAD 旋转交互**、**Mind Orbit 节点重排** 以及 **四语言即时切换** 效果。 -->

| 桌面端视图（Mind Orbit 仪表盘） | 移动端视图（响应式卡片流） |
| :---: | :---: |
| ![桌面端预览](../public/preview.gif) | ![移动端预览](../public/preview-mobile.gif) |

---

## ✨ 为什么选择这套架构？

市面上大多数作品集要么是加载缓慢的重型 SPA，要么是缺乏交互的纯文本简历。本项目基于 **Astro v7** 构建，兼顾速度与工程表现力：

- **默认零 JS，按需交互：** 输出纯静态 HTML 保障极速首屏与优秀 SEO，仅在 Mind Orbit 画布、模态弹窗与 3D `.glb` 查看器处按需激活交互。
- **四语言原生路由（`EN` / `ID` / `JA` / `ZH`）：** 提供独立语言路径（`/en/`、`/id/`、`/ja/`、`/zh/`）、`hreflang` SEO 标签、CJK 字体支持（`Noto Sans JP` / `Noto Sans SC`）以及英文自动回退机制。
- **交互式 3D CAD 检视：** 直接在工程案例页面中嵌入由 Autodesk Inventor 或 Fusion 360 导出的 `.glb` 机械装配体。
- **强类型单一数据源：** 所有个人资料、职业履历、案例研究与工程日志均集中维护在 `src/data/` 的 TypeScript 文件中。

---

## 🏗️ 系统架构

```mermaid
flowchart LR
    subgraph Data["🧠 强类型数据层 (src/data/)"]
        P["portfolio.ts<br/>(简介、UI、节点)"]
        C["caseStudies.ts<br/>(6 个案例 + 指标)"]
        L["logs.ts<br/>(工程日志)"]
    end

    subgraph Assets["📦 静态资源 (public/)"]
        M["models/*.glb<br/>(3D CAD 装配体)"]
    end

    subgraph Build["⚡ Astro v7 静态构建"]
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

## 🗺️ 快速自定义映射表（想改什么 → 改哪个文件）

如果你想 Fork 本仓库打造同款个人网站，直接对照下表修改即可：

| 需要修改的内容 | 对应文件 |
| :--- | :--- |
| **个人资料、简介、技能、履历与轨道节点（四语言）** | `src/data/portfolio.ts` |
| **技术案例研究、核心指标、工程权衡与 3D 模型路径** | `src/data/caseStudies.ts` |
| **工程日志与技术文章** | `src/data/logs.ts` |
| **支持的语言列表与默认语言配置** | `src/i18n/config.ts` |
| **3D CAD 模型文件（`.glb`）** | `public/models/` |
| **SEO `<head>`、`hreflang` 标签与全局字体** | `src/layouts/` |
| **动态背景画布与 Mind Orbit 界面组件** | `src/components/` |

---

## 🚀 快速开始

### 环境要求
- **Node.js `>= 22.23.4`**（运行 `node -v` 检查）
- **npm**（随 Node.js 自动安装）

### 本地开发
```bash
# 1. 克隆仓库
git clone https://github.com/juhenfw/juhenfw.github.io.git
cd juhenfw.github.io

# 2. 安装依赖
npm install

# 3. 启动本地开发服务器 (http://localhost:4321)
npm run dev

# 4. 构建与预览生产版本
npm run build
npm run preview
```

---

## 🛠️ 进阶教程（点击展开）

<details>
<summary><strong>📐 如何导出并压缩适用于网页的 3D CAD 模型 (.glb)</strong></summary>

1. **从 CAD 导出：** 在 **Autodesk Inventor**、**Fusion 360** 或 **SolidWorks** 中将装配体导出为 `.step`、`.obj` 或 `.gltf`。
2. **转换为 `.glb`：** 导入 **Blender** 调整材质与配色，勾选 **Draco Mesh Compression** 后导出为 `glTF 2.0 (.glb)`。
3. **控制文件体积：** 建议单个 `.glb` 控制在 **5–10 MB 以内**，以保障移动端流畅加载。
4. **绑定到案例页面：** 将文件放入 `public/models/my-model.glb`，并在 `src/data/caseStudies.ts` 中引用：
   ```ts
   model3d: {
     src: '/models/my-model.glb',
     alt: '项目装配体 3D CAD 模型',
     caption: '交互式 3D CAD — 拖动旋转，滚轮缩放',
   }
   ```

</details>

<details>
<summary><strong>🌐 如何新增第 5 种语言（例如韩语 / 德语）</strong></summary>

1. 在 `src/i18n/config.ts` 中新增语言代码（例如 `'ko'`）。
2. 在以下数据文件中补充对应语言的翻译对象：
   - `src/data/portfolio.ts`
   - `src/data/caseStudies.ts`
   - `src/data/logs.ts`
3. 更新布局文件中的语言切换器与 `hreflang` 标签。
4. 运行 `npm run build` — Astro 将自动生成 `/ko/` 静态路由。

</details>

---

## ⚡ 一键部署

Astro 会将项目编译至纯静态目录 `dist/`，支持主流平台一键部署：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fjuhenfw%2Fjuhenfw.github.io)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/juhenfw/juhenfw.github.io)

| 平台 | 构建命令 | 输出目录 | Node.js 版本 |
| :--- | :--- | :--- | :--- |
| **GitHub Pages** | `npm run build`（GitHub Actions） | `dist` | `22.23.4+` |
| **Vercel / Netlify** | `npm run build` | `dist` | `22.23.4+` |
| **Cloudflare Pages** | `npm run build` | `dist` | `22.23.4+` |

---

## 📊 性能目标（Lighthouse）

| Performance | Accessibility | Best Practices | SEO |
| :---: | :---: | :---: | :---: |
| **95+** | **95+** | **100** | **100** |

---

## 🤝 参与贡献与开源协议

欢迎提交 Issue、Pull Request 或直接 Fork 使用。本项目基于 **MIT License** 开源，欢迎自由参考本架构搭建你的个人工程作品集。

<p align="center">
  Built with ⚡ and ☕ in Kyoto, Japan by <strong>Juhen Fashikha Wildan</strong>
</p>
import type { Lang, Localized } from '../i18n/config';
export type { Lang };

export interface MindNode {
  id: string;
  type: 'experience' | 'research' | 'skill' | 'project' | 'blog' | 'archive';
  title: string;
  date: string;
  content?: string;
  description?: string;
  link?: string;
  isCaseStudy?: boolean;
  isHidden?: boolean;
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  ui: {
    profileBtn: string;
    allBtn: string;
    researchBtn: string;
    projectsBtn: string;
    blogBtn: string;
    contactBtn: string;
    shuffleHint: string;
    tapDetail: string;
    viewCaseStudy: string;
    viewProject: string;
    visitLink: string;
    cvBtn: string;
    skillMatrixTitle: string;
    careerTitle: string;
    contactHeading: string;
    contactSub: string;
    sendBtn: string;
    dbProjectsTab: string;
    dbLogsTab: string;
  };
  profile: {
    name: string;
    role: string;
    location: string;
    bio: string;
    social: {
      github: string;
      linkedin: string;
      email: string;
      twitter: string;
      instagram: string;
      scholar: string;
      orcid: string;
    };
    skills: { name: string; level: number }[];
    timeline: { date: string; title: string; desc: string }[];
  };
  nodes: MindNode[];
}

export const portfolioData: Localized<PortfolioContent> = {
  en: {
    meta: {
      title: 'Juhen Fashikha Wildan — Product Design Engineer',
      description:
        'Product Design Engineer based in Kyoto, Japan. Cross-disciplinary engineering spanning circuit design, optical systems, mechanical CAD, and embedded/computer vision.',
    },
    ui: {
      profileBtn: 'PROFILE',
      allBtn: 'ALL',
      researchBtn: 'RESEARCH',
      projectsBtn: 'PROJECTS',
      blogBtn: 'ENG LOG',
      contactBtn: 'CONTACT',
      shuffleHint: 'CLICK TO SHUFFLE',
      tapDetail: 'Tap detail',
      viewCaseStudy: 'READ CASE STUDY →',
      viewProject: 'VIEW PROJECT ↗',
      visitLink: 'VISIT LINK ↗',
      cvBtn: 'CURRICULUM VITAE',
      skillMatrixTitle: 'DISCIPLINE MATRIX',
      careerTitle: 'CAREER TRAJECTORY',
      contactHeading: 'Send a Message',
      contactSub:
        "I'm always open to discussing hardware-software integration, optical/mechanical design, or engineering collaborations.",
      sendBtn: 'INITIATE SEND',
      dbProjectsTab: 'CASE STUDIES & RESEARCH',
      dbLogsTab: 'ENGINEERING LOGS',
    },
    profile: {
      name: 'Juhen Fashikha Wildan',
      role: 'Product Design Engineer • Kyoto, Japan',
      location: 'Kyoto, Japan',
      bio: 'Product Design Engineer based in Kyoto working across the full hardware-software stack—integrating circuit design, optical systems, mechanical CAD, and embedded computer vision to turn engineering concepts into reliable physical products.',
      social: {
        github: 'https://github.com/juhenfw',
        linkedin: 'https://linkedin.com/in/juhenfw',
        email: 'mailto:juhenwildan@gmail.com',
        twitter: 'https://x.com/juhenfw_',
        instagram: 'https://www.instagram.com/juhenfw_',
        scholar: 'https://scholar.google.com/citations?user=7VxM9hwAAAAJ&hl=id',
        orcid: 'https://orcid.org/0009-0009-9073-4625',
      },
      skills: [
        { name: 'Computer Vision & Embedded AI', level: 92 },
        { name: 'Circuit & Firmware (ESP32 / PCB)', level: 85 },
        { name: 'Optical & Illumination Systems', level: 82 },
        { name: 'Mechanical Design (Inventor / Fusion 360)', level: 80 },
      ],
      timeline: [
        {
          date: 'November 2026 - Present',
          title: 'Product Design Engineer (Kyoto, Japan)',
          desc: 'Cross-disciplinary product development integrating mechanical CAD, optical assemblies, electronic circuits, and embedded/vision software.',
        },
        {
          date: 'February - August 2025',
          title: 'Process Automation Engineer Intern',
          desc: 'Yamaha Corporation | PT. Yamaha Musical Products Indonesia — Deployed ROS 2 Follow-Me Tour Robot, YOLOv11s shop-floor washing analytics, and multi-CCTV robot alerting.',
        },
        {
          date: 'June 2025',
          title: 'Published Paper in IJRA (Scopus Q4)',
          desc: 'Multi-microcontroller system for Mecanum robots with gripper-shooter mechanisms.',
        },
        {
          date: 'September 2024 - January 2025',
          title: 'Computer Vision Engineer Intern',
          desc: 'PT. Adhikara Wiyasa Gani — Industrial QR code detection pipeline (Huateng Vision, MindVision SDK) optimized to 95% reliability across 700+ test samples.',
        },
        {
          date: 'February 2024 - July 2024',
          title: 'Robotics & AI Lab Assistant',
          desc: 'Airlangga University (UNAIR) — Hardware prototyping support and embedded systems mentoring.',
        },
      ],
    },
    nodes: [
      {
        id: 'cs-pianica',
        type: 'project',
        title: 'Case Study: Component & Completeness Inspection',
        date: '2026',
        isCaseStudy: true,
        description:
          'EfficientDet-based inspection pipeline achieving 97% classification precision at 0.55–0.56s per package—well under the 2.0s production line limit.',
        link: '/en/projects/pianica-inspection',
      },
      {
        id: 'cs-follow-robot',
        type: 'project',
        title: 'Case Study: Follow-Me Tour Robot (ROS 2)',
        date: '2025',
        isCaseStudy: true,
        description:
          'Dual-mode ROS 2 robot across two Raspberry Pi nodes fusing LiDAR, Ultrasonic, and UWB via Kalman filtering for real-time obstacle avoidance.',
        link: '/en/projects/follow-me-robot',
      },
      {
        id: 'cs-washing-analytics',
        type: 'project',
        title: 'Case Study: Material Washing Analytics',
        date: '2025',
        isCaseStudy: true,
        description:
          'Productionized YOLOv11s RTSP pipeline with spatial-temporal tracking, fault-tolerant watchdog, and SQL logging for unattended shop-floor QC.',
        link: '/en/projects/material-washing-analytics',
      },
      {
        id: 'cs-industrial-qr',
        type: 'project',
        title: 'Case Study: Industrial QR Vision Pipeline',
        date: '2025',
        isCaseStudy: true,
        description:
          'Huateng Vision & MindVision SDK pipeline with real-time Tkinter tuning achieving 95% reliability across 24 optical configurations (700+ samples).',
        link: '/en/projects/industrial-qr-pipeline',
      },
      {
        id: 'cs-coaxial-light',
        type: 'project',
        title: 'Case Study: Coaxial Light & Vision Hardware',
        date: '2025',
        isCaseStudy: true,
        description:
          'Custom 3D inspection workspaces, coaxial illumination modules, and camera holders engineered in Inventor & Fusion 360 to eliminate optical glare.',
        link: '/en/projects/coaxial-light-housing',
      },
      {
        id: 'cs-rhodamine-sensor',
        type: 'project',
        title: 'Case Study: Rhodamine B Optical-Fluid Sensor',
        date: '2025',
        isCaseStudy: true,
        description:
          'End-to-end UV-Vis spectrophotometer alternative spanning 3D optical chamber CAD, EasyEDA/Proteus PCB design, and real-time MCU analysis.',
        link: '/en/projects/rhodamine-b-sensor',
      },
      {
        id: 'exp-kyoto',
        type: 'experience',
        title: 'Product Design Engineer',
        content:
          'Kyoto, Japan - Cross-disciplinary product engineering spanning electronic circuits, optical design, mechanical CAD, and embedded/computer vision systems.',
        date: 'Nov 2026 - Present',
      },
      {
        id: 'exp-yamaha',
        type: 'experience',
        title: 'Process Automation Engineer Intern',
        content:
          'PT. Yamaha Musical Products Indonesia - Built ROS 2 Follow-Me robotics, YOLOv11s washing analytics, and multi-CCTV YOLOv8 alerting for manufacturing.',
        date: 'Feb 2025 - Aug 2025',
      },
      {
        id: 'res-ijra',
        type: 'research',
        title: 'Multi-microcontroller System for Mecanum Robots',
        content:
          'Published in IJRA (2025, Scopus Q4 & Sinta 2). Distributed multi-MCU architecture for Mecanum mobile robots with gripper-shooter actuation.',
        link: 'http://doi.org/10.11591/ijra.v14i2.pp181-190',
        date: 'June 2025',
      },
      {
        id: 'res-jatm',
        type: 'research',
        title: 'AI & IoT in Agricultural Equipment (Review)',
        content:
          'Published in JATM (1,022+ full-article views). Comprehensive review on integrating AI and IoT telemetry in modern agricultural equipment.',
        link: 'https://doi.org/10.20473/jatm.v2i2.51440',
        date: 'November 2023',
      },
      {
        id: 'log-multi-esp32',
        type: 'blog',
        title: 'Eng Log: Multi-MCU Mecanum Architecture',
        date: '2025',
        description:
          'Notes from our IJRA (2025) paper on decoupling drive kinematics and gripper-shooter actuation across multiple microcontrollers.',
        link: '/en/logs/multi-esp32-architecture',
      },
      {
        id: 'sys-archive',
        type: 'archive',
        title: 'View All Index',
        date: 'Index',
        description: 'Access complete engineering archive.',
        link: '#',
      },
    ],
  },
  ja: {
    meta: {
      title: 'Juhen Fashikha Wildan — プロダクトデザインエンジニア (京都)',
      description:
        '京都在住のプロダクトデザインエンジニア。回路設計・光学系・機構設計（CAD）・組込み/コンピュータビジョンを横断するハードウェア・ソフトウェア統合開発。',
    },
    ui: {
      profileBtn: 'プロフィール',
      allBtn: 'すべて',
      researchBtn: '研究論文',
      projectsBtn: 'プロジェクト',
      blogBtn: '技術ノート',
      contactBtn: 'お問い合わせ',
      shuffleHint: 'クリックで配置変更',
      tapDetail: '詳細を見る',
      viewCaseStudy: 'ケーススタディを読む →',
      viewProject: 'プロジェクトを見る ↗',
      visitLink: 'リンクを開く ↗',
      cvBtn: '履歴書 / CV (PDF)',
      skillMatrixTitle: '専門領域マトリクス',
      careerTitle: '経歴・タイムライン',
      contactHeading: 'メッセージを送る',
      contactSub:
        'ハードウェア・ソフトウェア統合、光学・機構設計、技術的なコラボレーションについてお気軽にご連絡ください。',
      sendBtn: '送信する',
      dbProjectsTab: 'ケーススタディ・研究',
      dbLogsTab: 'エンジニアリングログ',
    },
    profile: {
      name: 'Juhen Fashikha Wildan',
      role: 'Product Design Engineer • 京都市',
      location: '京都市・日本',
      bio: '京都在住のプロダクトデザインエンジニア。電子回路、光学設計、機械CAD、組込みシステム・コンピュータビジョンを横断し、構想から実用的な製品へと落とし込むハード・ソフト一貫開発に従事しています。',
      social: {
        github: 'https://github.com/juhenfw',
        linkedin: 'https://linkedin.com/in/juhenfw',
        email: 'mailto:juhenwildan@gmail.com',
        twitter: 'https://x.com/juhenfw_',
        instagram: 'https://www.instagram.com/juhenfw_',
        scholar: 'https://scholar.google.com/citations?user=7VxM9hwAAAAJ&hl=id',
        orcid: 'https://orcid.org/0009-0009-9073-4625',
      },
      skills: [
        { name: 'コンピュータビジョン・組込みAI', level: 92 },
        { name: '電子回路・ファームウェア (ESP32 / PCB)', level: 85 },
        { name: '光学・照明システム設計', level: 82 },
        { name: '機械設計 (Inventor / Fusion 360)', level: 80 },
      ],
      timeline: [
        {
          date: '2026年11月 - 現在',
          title: 'プロダクトデザインエンジニア（京都市）',
          desc: '機械CAD・光学ユニット・電子回路・組込み/画像処理ソフトウェアを統合した分野横断型の製品設計開発。',
        },
        {
          date: '2025年2月 - 2025年8月',
          title: 'プロセスオートメーションエンジニア インターン',
          desc: 'ヤマハ株式会社 (PT. Yamaha Musical Products Indonesia) — ROS 2自律追従ロボット、YOLOv11s洗浄工程解析、マルチCCTVロボット監視アラートを開発。',
        },
        {
          date: '2025年6月',
          title: '学術論文掲載 (IJRA / Scopus Q4)',
          desc: 'グリッパー・シューター機構を備えたメカナムホイールロボット用マルチマイコン制御システム。',
        },
        {
          date: '2024年9月 - 2025年1月',
          title: 'コンピュータビジョンエンジニア インターン',
          desc: 'PT. Adhikara Wiyasa Gani — 産業用カメラによるQRコード検出パイプラインを700件超の検証で信頼性95%へ最適化。',
        },
        {
          date: '2024年2月 - 2024年7月',
          title: 'ロボティクス・AI研究室 ティーチングアシスタント',
          desc: 'アイルランガ大学 (UNAIR) — ハードウェア試作および組込みシステム実装の指導サポート。',
        },
      ],
    },
    nodes: [
      {
        id: 'cs-pianica',
        type: 'project',
        title: '事例: 自動部品検出・欠品検査システム',
        date: '2026',
        isCaseStudy: true,
        description:
          'EfficientDetを用いた高速生産ライン向け検査システム。適合率97%、1パッケージ0.55〜0.56秒（上限2.0秒未満）を達成。',
        link: '/ja/projects/pianica-inspection',
      },
      {
        id: 'cs-follow-robot',
        type: 'project',
        title: '事例: 作業者追従型ツアーロボット (ROS 2)',
        date: '2025',
        isCaseStudy: true,
        description:
          'Raspberry Pi 2台構成のデュアルモードROS 2制御。LiDAR・超音波・UWBのカルマンフィルタ融合で静的・動的障害物を回避。',
        link: '/ja/projects/follow-me-robot',
      },
      {
        id: 'cs-washing-analytics',
        type: 'project',
        title: '事例: 洗浄工程リアルタイム監視・浸漬時間解析',
        date: '2025',
        isCaseStudy: true,
        description:
          'YOLOv11sとマルチスレッドRTSP処理・ウォッチドッグ・SQL自動記録により、現場承認を得た無人品質管理パイプラインを構築。',
        link: '/ja/projects/material-washing-analytics',
      },
      {
        id: 'cs-industrial-qr',
        type: 'project',
        title: '事例: 産業用QR検出＆光学パラメータ最適化',
        date: '2025',
        isCaseStudy: true,
        description:
          'Huateng VisionカメラとMindVision SDKによる従来型CVパイプライン。24条件・700サンプル超の実験で検出信頼性95%を達成。',
        link: '/ja/projects/industrial-qr-pipeline',
      },
      {
        id: 'cs-coaxial-light',
        type: 'project',
        title: '事例: 産業用ビジョン治具・同軸照明設計',
        date: '2025',
        isCaseStudy: true,
        description:
          'Autodesk Inventor / Fusion 360で設計した同軸照明モジュールとカメラホルダにより、正反射ノイズを除去しOpenCV精度を最適化。',
        link: '/ja/projects/coaxial-light-housing',
      },
      {
        id: 'cs-rhodamine-sensor',
        type: 'project',
        title: '事例: ローダミンB 光流体濃度分析プロトタイプ',
        date: '2025',
        isCaseStudy: true,
        description:
          'UV-Vis代替を目指し、3D光学チャンバ・EasyEDA/Proteus PCB設計・マイコン計測制御までを一貫開発した化学濃度センサ。',
        link: '/ja/projects/rhodamine-b-sensor',
      },
      {
        id: 'exp-kyoto',
        type: 'experience',
        title: 'プロダクトデザインエンジニア',
        content:
          '京都市・日本 - 電子回路・光学系・機械CAD・組込み/画像処理を統合する分野横断型の製品設計開発に従事。',
        date: '2026年11月 - 現在',
      },
      {
        id: 'exp-yamaha',
        type: 'experience',
        title: 'プロセスオートメーション インターン',
        content:
          'PT. Yamaha Musical Products Indonesia - ROS 2追従ロボット、YOLOv11s洗浄解析、マルチCCTVロボット監視システムを開発。',
        date: '2025年2月 - 8月',
      },
      {
        id: 'res-ijra',
        type: 'research',
        title: 'メカナムロボット用マルチマイコンシステム',
        content:
          'IJRA誌掲載 (2025 / Scopus Q4・Sinta 2)。グリッパー・シューター機構を備えた移動ロボット向け分散型マルチMCU制御アーキテクチャ。',
        link: 'http://doi.org/10.11591/ijra.v14i2.pp181-190',
        date: '2025年6月',
      },
      {
        id: 'res-jatm',
        type: 'research',
        title: 'スマート農業におけるAI・IoT統合レビュー',
        content:
          'JATM誌掲載（全文閲覧1,022回超）。農業機械におけるAIとIoTテレメトリ統合に関する総説論文。',
        link: 'https://doi.org/10.20473/jatm.v2i2.51440',
        date: '2023年11月',
      },
      {
        id: 'log-multi-esp32',
        type: 'blog',
        title: '技術ノート: マルチマイコン制御アーキテクチャ',
        date: '2025',
        description:
          'IJRA (2025) 掲載論文に基づく、メカナム全方位駆動とグリッパー・シューター機構の分散制御・フェイルセーフ設計ノート。',
        link: '/ja/logs/multi-esp32-architecture',
      },
      {
        id: 'sys-archive',
        type: 'archive',
        title: '全データ一覧',
        date: 'Index',
        description: 'すべてのプロジェクト・論文・技術ノートを表示。',
        link: '#',
      },
    ],
  },
  id: {
    meta: {
      title: 'Juhen Fashikha Wildan — Product Design Engineer',
      description:
        'Product Design Engineer berbasis di Kyoto, Jepang. Rekayasa lintas disiplin yang mencakup desain rangkaian elektronik, sistem optik, CAD mekanik, serta sistem tertanam dan computer vision.',
    },
    ui: {
      profileBtn: 'PROFIL',
      allBtn: 'SEMUA',
      researchBtn: 'RISET',
      projectsBtn: 'PROYEK',
      blogBtn: 'LOG TEKNIS',
      contactBtn: 'KONTAK',
      shuffleHint: 'KLIK UNTUK ACAK',
      tapDetail: 'Lihat detail',
      viewCaseStudy: 'BACA STUDI KASUS →',
      viewProject: 'LIHAT PROYEK ↗',
      visitLink: 'BUKA TAUTAN ↗',
      cvBtn: 'CURRICULUM VITAE',
      skillMatrixTitle: 'MATRIKS KEAHLIAN',
      careerTitle: 'REKAM JEJAK KARIER',
      contactHeading: 'Kirim Pesan',
      contactSub:
        'Saya selalu terbuka untuk berdiskusi mengenai integrasi hardware-software, desain optik/mekanik, maupun kolaborasi rekayasa.',
      sendBtn: 'KIRIM PESAN',
      dbProjectsTab: 'STUDI KASUS & RISET',
      dbLogsTab: 'CATATAN TEKNIS',
    },
    profile: {
      name: 'Juhen Fashikha Wildan',
      role: 'Product Design Engineer • Kyoto, Jepang',
      location: 'Kyoto, Jepang',
      bio: 'Product Design Engineer berbasis di Kyoto yang bekerja di seluruh lapisan hardware hingga software—mengintegrasikan desain rangkaian elektronik, sistem optik, CAD mekanik, dan embedded computer vision untuk mengubah konsep rekayasa menjadi produk fisik yang andal.',
      social: {
        github: 'https://github.com/juhenfw',
        linkedin: 'https://linkedin.com/in/juhenfw',
        email: 'mailto:juhenwildan@gmail.com',
        twitter: 'https://x.com/juhenfw_',
        instagram: 'https://www.instagram.com/juhenfw_',
        scholar: 'https://scholar.google.com/citations?user=7VxM9hwAAAAJ&hl=id',
        orcid: 'https://orcid.org/0009-0009-9073-4625',
      },
      skills: [
        { name: 'Computer Vision & Embedded AI', level: 92 },
        { name: 'Rangkaian Elektronik & Firmware (ESP32 / PCB)', level: 85 },
        { name: 'Sistem Optik & Pencahayaan', level: 82 },
        { name: 'Desain Mekanik (Inventor / Fusion 360)', level: 80 },
      ],
      timeline: [
        {
          date: 'November 2026 - Sekarang',
          title: 'Product Design Engineer (Kyoto, Jepang)',
          desc: 'Pengembangan produk lintas disiplin yang mengintegrasikan CAD mekanik, perakitan optik, rangkaian elektronik, serta perangkat lunak embedded dan computer vision.',
        },
        {
          date: 'Februari - Agustus 2025',
          title: 'Magang Process Automation Engineer',
          desc: 'Yamaha Corporation | PT. Yamaha Musical Products Indonesia — Mengembangkan ROS 2 Follow-Me Tour Robot, analitik pencucian material berbasis YOLOv11s, dan sistem peringatan robot multi-CCTV.',
        },
        {
          date: 'Juni 2025',
          title: 'Publikasi Jurnal di IJRA (Scopus Q4)',
          desc: 'Sistem multi-mikrokontroler untuk robot Mecanum dengan mekanisme gripper-shooter.',
        },
        {
          date: 'September 2024 - Januari 2025',
          title: 'Magang Computer Vision Engineer',
          desc: 'PT. Adhikara Wiyasa Gani — Pipeline deteksi kode QR industri (Huateng Vision, MindVision SDK) yang dioptimalkan hingga reliabilitas 95% pada 700+ sampel uji.',
        },
        {
          date: 'Februari 2024 - Juli 2024',
          title: 'Asisten Lab Robotika & AI',
          desc: 'Universitas Airlangga (UNAIR) — Dukungan purwarupa hardware dan pendampingan sistem tertanam.',
        },
      ],
    },
    nodes: [
      {
        id: 'cs-pianica',
        type: 'project',
        title: 'Studi Kasus: Inspeksi Komponen & Kelengkapan',
        date: '2026',
        isCaseStudy: true,
        description:
          'Pipeline inspeksi berbasis EfficientDet dengan presisi klasifikasi 97% dalam 0,55–0,56 detik per kemasan—jauh di bawah batas lini produksi 2,0 detik.',
        link: '/id/projects/pianica-inspection',
      },
      {
        id: 'cs-follow-robot',
        type: 'project',
        title: 'Studi Kasus: Follow-Me Tour Robot (ROS 2)',
        date: '2025',
        isCaseStudy: true,
        description:
          'Robot ROS 2 mode ganda pada dua node Raspberry Pi yang memadukan LiDAR, Ultrasonik, dan UWB melalui filter Kalman untuk penghindaran rintangan real-time.',
        link: '/id/projects/follow-me-robot',
      },
      {
        id: 'cs-washing-analytics',
        type: 'project',
        title: 'Studi Kasus: Analitik Pencucian Material',
        date: '2025',
        isCaseStudy: true,
        description:
          'Pipeline RTSP berbasis YOLOv11s siap produksi dengan pelacakan spasial-temporal, watchdog tahan gangguan, dan pencatatan SQL untuk kontrol kualitas otomatis di lini pabrik.',
        link: '/id/projects/material-washing-analytics',
      },
      {
        id: 'cs-industrial-qr',
        type: 'project',
        title: 'Studi Kasus: Pipeline Visi QR Industri',
        date: '2025',
        isCaseStudy: true,
        description:
          'Pipeline Huateng Vision & MindVision SDK dengan kalibrasi Tkinter real-time yang mencapai reliabilitas 95% pada 24 konfigurasi optik (700+ sampel).',
        link: '/id/projects/industrial-qr-pipeline',
      },
      {
        id: 'cs-coaxial-light',
        type: 'project',
        title: 'Studi Kasus: Pencahayaan Koaksial & Hardware Visi',
        date: '2025',
        isCaseStudy: true,
        description:
          'Ruang kerja inspeksi 3D kustom, modul pencahayaan koaksial, dan dudukan kamera yang dirancang di Inventor & Fusion 360 untuk menghilangkan pantulan cahaya.',
        link: '/id/projects/coaxial-light-housing',
      },
      {
        id: 'cs-rhodamine-sensor',
        type: 'project',
        title: 'Studi Kasus: Sensor Optik-Fluida Rhodamine B',
        date: '2025',
        isCaseStudy: true,
        description:
          'Alternatif spektrofotometer UV-Vis menyeluruh mencakup CAD ruang optik 3D, desain PCB EasyEDA/Proteus, dan analisis mikrokontroler real-time.',
        link: '/id/projects/rhodamine-b-sensor',
      },
      {
        id: 'exp-kyoto',
        type: 'experience',
        title: 'Product Design Engineer',
        content:
          'Kyoto, Jepang - Rekayasa produk lintas disiplin mencakup rangkaian elektronik, desain optik, CAD mekanik, serta sistem embedded dan computer vision.',
        date: 'Nov 2026 - Sekarang',
      },
      {
        id: 'exp-yamaha',
        type: 'experience',
        title: 'Magang Process Automation Engineer',
        content:
          'PT. Yamaha Musical Products Indonesia - Membangun robotika Follow-Me berbasis ROS 2, analitik pencucian YOLOv11s, dan sistem peringatan multi-CCTV YOLOv8 untuk manufaktur.',
        date: 'Feb 2025 - Agu 2025',
      },
      {
        id: 'res-ijra',
        type: 'research',
        title: 'Sistem Multi-Mikrokontroler untuk Robot Mecanum',
        content:
          'Dipublikasikan di IJRA (2025, Scopus Q4 & Sinta 2). Arsitektur multi-MCU terdistribusi untuk robot mobile Mecanum dengan aktuasi gripper-shooter.',
        link: 'http://doi.org/10.11591/ijra.v14i2.pp181-190',
        date: 'Juni 2025',
      },
      {
        id: 'res-jatm',
        type: 'research',
        title: 'AI & IoT pada Peralatan Pertanian (Tinjauan)',
        content:
          'Dipublikasikan di JATM (1.022+ pembacaan artikel penuh). Tinjauan komprehensif mengenai integrasi AI dan telemetri IoT pada peralatan pertanian modern.',
        link: 'https://doi.org/10.20473/jatm.v2i2.51440',
        date: 'November 2023',
      },
      {
        id: 'log-multi-esp32',
        type: 'blog',
        title: 'Log Teknis: Arsitektur Multi-MCU Mecanum',
        date: '2025',
        description:
          'Catatan dari makalah IJRA (2025) mengenai pemisahan kinematika penggerak dan aktuasi gripper-shooter pada beberapa mikrokontroler.',
        link: '/id/logs/multi-esp32-architecture',
      },
      {
        id: 'sys-archive',
        type: 'archive',
        title: 'Lihat Semua Indeks',
        date: 'Indeks',
        description: 'Akses arsip rekayasa lengkap.',
        link: '#',
      },
    ],
  },
  zh: {
    meta: {
      title: 'Juhen Fashikha Wildan — 产品设计工程师 (京都)',
      description:
        '常驻日本京都的产品设计工程师。跨学科工程实践涵盖电路设计、光学系统、机械 CAD 以及嵌入式与计算机视觉。',
    },
    ui: {
      profileBtn: '个人简介',
      allBtn: '全部',
      researchBtn: '学术研究',
      projectsBtn: '项目案例',
      blogBtn: '工程日志',
      contactBtn: '联系我',
      shuffleHint: '点击随机重排',
      tapDetail: '查看详情',
      viewCaseStudy: '阅读案例研究 →',
      viewProject: '查看项目 ↗',
      visitLink: '访问链接 ↗',
      cvBtn: '个人简历 / CV',
      skillMatrixTitle: '专业领域矩阵',
      careerTitle: '职业履历',
      contactHeading: '发送消息',
      contactSub:
        '欢迎随时就软硬件集成、光学与机械设计或工程合作与我交流。',
      sendBtn: '发送消息',
      dbProjectsTab: '案例研究与研究论文',
      dbLogsTab: '工程日志',
    },
    profile: {
      name: 'Juhen Fashikha Wildan',
      role: '产品设计工程师 • 日本京都',
      location: '日本京都',
      bio: '常驻日本京都的产品设计工程师，深耕全栈软硬件开发——融合电路设计、光学系统、机械 CAD 与嵌入式计算机视觉，将工程构想转化为可靠落地的实体产品。',
      social: {
        github: 'https://github.com/juhenfw',
        linkedin: 'https://linkedin.com/in/juhenfw',
        email: 'mailto:juhenwildan@gmail.com',
        twitter: 'https://x.com/juhenfw_',
        instagram: 'https://www.instagram.com/juhenfw_',
        scholar: 'https://scholar.google.com/citations?user=7VxM9hwAAAAJ&hl=id',
        orcid: 'https://orcid.org/0009-0009-9073-4625',
      },
      skills: [
        { name: '计算机视觉与嵌入式 AI', level: 92 },
        { name: '电路与固件开发 (ESP32 / PCB)', level: 85 },
        { name: '光学与照明系统设计', level: 82 },
        { name: '机械结构设计 (Inventor / Fusion 360)', level: 80 },
      ],
      timeline: [
        {
          date: '2026年11月 - 至今',
          title: '产品设计工程师（日本京都）',
          desc: '跨学科产品研发，整合机械 CAD、光学模组、电子电路以及嵌入式/视觉软件。',
        },
        {
          date: '2025年2月 - 2025年8月',
          title: '工艺自动化工程师实习生',
          desc: '雅马哈株式会社 | PT. Yamaha Musical Products Indonesia — 部署了 ROS 2 跟随导览机器人、基于 YOLOv11s 的车间清洗分析系统及多路 CCTV 机器人告警系统。',
        },
        {
          date: '2025年6月',
          title: '于 IJRA 期刊发表论文 (Scopus Q4)',
          desc: '面向带夹持发射机构麦克纳姆轮机器人的多微控制器系统。',
        },
        {
          date: '2024年9月 - 2025年1月',
          title: '计算机视觉工程师实习生',
          desc: 'PT. Adhikara Wiyasa Gani — 工业二维码检测流水线（Huateng Vision / MindVision SDK），经 700+ 样本验证将可靠性优化至 95%。',
        },
        {
          date: '2024年2月 - 2024年7月',
          title: '机器人与人工智能实验室助教',
          desc: '艾尔朗加大学 (UNAIR) — 负责硬件原型制作支持与嵌入式系统辅导。',
        },
      ],
    },
    nodes: [
      {
        id: 'cs-pianica',
        type: 'project',
        title: '案例研究：零部件与完整性自动检测',
        date: '2026',
        isCaseStudy: true,
        description:
          '基于 EfficientDet 的检测流水线，分类精确率达 97%，单件耗时 0.55–0.56 秒，远低于 2.0 秒的产线节拍上限。',
        link: '/zh/projects/pianica-inspection',
      },
      {
        id: 'cs-follow-robot',
        type: 'project',
        title: '案例研究：跟随导览机器人 (ROS 2)',
        date: '2025',
        isCaseStudy: true,
        description:
          '基于双 Raspberry Pi 节点的双模式 ROS 2 机器人，通过卡尔曼滤波融合激光雷达、超声波与 UWB 数据实现实时避障。',
        link: '/zh/projects/follow-me-robot',
      },
      {
        id: 'cs-washing-analytics',
        type: 'project',
        title: '案例研究：物料清洗实时分析系统',
        date: '2025',
        isCaseStudy: true,
        description:
          '面向产线的 YOLOv11s RTSP 视觉流水线，集成时空追踪、容错看门狗与 SQL 自动记录，实现无人值守车间质检。',
        link: '/zh/projects/material-washing-analytics',
      },
      {
        id: 'cs-industrial-qr',
        type: 'project',
        title: '案例研究：工业二维码视觉检测流水线',
        date: '2025',
        isCaseStudy: true,
        description:
          '基于 Huateng Vision 与 MindVision SDK 并搭配 Tkinter 实时调参界面，在 24 种光学配置（700+ 样本）下实现 95% 检测可靠性。',
        link: '/zh/projects/industrial-qr-pipeline',
      },
      {
        id: 'cs-coaxial-light',
        type: 'project',
        title: '案例研究：同轴照明与视觉硬件治具',
        date: '2025',
        isCaseStudy: true,
        description:
          '使用 Inventor 与 Fusion 360 定制 3D 检测工位、同轴照明模组与相机支架，有效消除光学反光干扰。',
        link: '/zh/projects/coaxial-light-housing',
      },
      {
        id: 'cs-rhodamine-sensor',
        type: 'project',
        title: '案例研究：罗丹明 B 光流体浓度传感器',
        date: '2025',
        isCaseStudy: true,
        description:
          '端到端紫外-可见分光光度计替代方案，涵盖 3D 光学腔体 CAD、EasyEDA/Proteus PCB 设计及微控制器实时分析。',
        link: '/zh/projects/rhodamine-b-sensor',
      },
      {
        id: 'exp-kyoto',
        type: 'experience',
        title: '产品设计工程师',
        content:
          '日本京都 - 跨学科产品工程研发，涵盖电子电路、光学设计、机械 CAD 以及嵌入式/计算机视觉系统。',
        date: '2026年11月 - 至今',
      },
      {
        id: 'exp-yamaha',
        type: 'experience',
        title: '工艺自动化工程师实习生',
        content:
          'PT. Yamaha Musical Products Indonesia - 构建面向制造车间的 ROS 2 跟随机器人、YOLOv11s 清洗分析及多路 CCTV YOLOv8 告警系统。',
        date: '2025年2月 - 2025年8月',
      },
      {
        id: 'res-ijra',
        type: 'research',
        title: '麦克纳姆轮机器人多微控制器系统',
        content:
          '发表于 IJRA 期刊（2025 年，Scopus Q4 & Sinta 2）。面向带夹持发射机构麦克纳姆轮移动机器人的分布式多 MCU 控制架构。',
        link: 'http://doi.org/10.11591/ijra.v14i2.pp181-190',
        date: '2025年6月',
      },
      {
        id: 'res-jatm',
        type: 'research',
        title: '农业装备中的 AI 与物联网集成（综述）',
        content:
          '发表于 JATM 期刊（全文阅读量 1,022+ 次）。全面综述人工智能与物联网遥测技术在现代农业装备中的集成应用。',
        link: 'https://doi.org/10.20473/jatm.v2i2.51440',
        date: '2023年11月',
      },
      {
        id: 'log-multi-esp32',
        type: 'blog',
        title: '工程日志：多 MCU 麦克纳姆控制架构',
        date: '2025',
        description:
          '基于 IJRA (2025) 论文的工程笔记，记录如何通过多微控制器解耦底盘运动学与夹持发射机构控制。',
        link: '/zh/logs/multi-esp32-architecture',
      },
      {
        id: 'sys-archive',
        type: 'archive',
        title: '查看全部索引',
        date: '索引',
        description: '访问完整工程档案库。',
        link: '#',
      },
    ],
  },
};
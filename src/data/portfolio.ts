export type Lang = 'en' | 'ja';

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

export const portfolioData: Record<Lang, PortfolioContent> = {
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
};
import type { Lang } from './portfolio';

export interface CaseStudyContent {
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  metrics: { value: string; label: string }[];
  techStack: string[];
  model3d?: {
    src: string;
    alt: string;
    caption: string;
  };
  sections: {
    problem: string[];
    architecture: string[];
    tradeoffs: { decision: string; optionA: string; chosen: string; rationale: string }[];
    results: string[];
  };
}

export interface CaseStudyEntry {
  slug: string;
  en: CaseStudyContent;
  ja: CaseStudyContent;
  id?: CaseStudyContent;
  zh?: CaseStudyContent;
}

export const caseStudies: CaseStudyEntry[] = [
  {
    slug: 'pianica-inspection',
    en: {
      title: 'Automated Component Detection & Completeness Inspection',
      subtitle:
        'EfficientDet-based industrial vision system built to verify component completeness and detect defects on a high-speed musical instrument production line.',
      date: '2026',
      readTime: '5 min read',
      metrics: [
        { value: '97%', label: 'Classification Precision' },
        { value: '0.55–0.56 s', label: 'Latency per Package' },
        { value: '< 2.0 s', label: 'Line Tact-Time Limit' },
      ],
      techStack: ['Python', 'PyTorch', 'EfficientDet', 'OpenCV', 'Custom Annotation Workflow'],
      sections: {
        problem: [
          'Manual completeness and defect inspection on musical instrument packaging lines created bottlenecks and inconsistent pass/fail decisions across shifts.',
          'To integrate into a live high-speed production line without slowing throughput, the inspection system had to complete inference well within a strict 2.0-second per-package operational limit.',
        ],
        architecture: [
          'Integrated operational feedback from production-line stakeholders directly into a custom data collection and annotation workflow, enforcing dataset validation before model training.',
          'Engineered and optimized an EfficientDet-based detection and completeness classification pipeline tailored to verify every required component per package in real time.',
        ],
        tradeoffs: [
          {
            decision: 'Model Architecture',
            optionA: 'Heavy two-stage detector (Faster R-CNN)',
            chosen: 'EfficientDet',
            rationale: 'Balanced multi-component classification accuracy with a sub-second latency budget far below the 2.0 s line ceiling.',
          },
          {
            decision: 'Accuracy Strategy',
            optionA: 'Larger model & heavy post-processing',
            chosen: 'Stakeholder-guided dataset validation',
            rationale: 'Eliminating label noise and edge-case ambiguity upstream yielded higher field precision without adding inference overhead.',
          },
        ],
        results: [
          'Achieved 97% classification precision across production validation batches.',
          'Delivered 0.55–0.56 s real-time latency per package—nearly 4x faster than the 2.0 s operational ceiling.',
        ],
      },
    },
    ja: {
      title: '自動部品検出・同梱物欠品検査システム',
      subtitle:
        '大手楽器メーカーの高速生産ライン向けに構築した、EfficientDetベースの部品検出・同梱物完全性検査システム（卒業研究）。',
      date: '2026',
      readTime: '約5分',
      metrics: [
        { value: '97%', label: '分類適合率 (Precision)' },
        { value: '0.55–0.56秒', label: '1パッケージ処理時間' },
        { value: '2.0秒未満', label: 'ライン許容タクト要件' },
      ],
      techStack: ['Python', 'PyTorch', 'EfficientDet', 'OpenCV', 'カスタムデータ検証設計'],
      sections: {
        problem: [
          '楽器製造の梱包工程における目視での欠品・外観検査は、作業負荷が高くシフト間での判定ばらつきが課題となっていました。',
          '高速な生産ラインへそのまま統合するためには、1パッケージあたり2.0秒以内という厳格な運用タクト制限を確実に下回るリアルタイム処理が必要でした。',
        ],
        architecture: [
          '現場ステークホルダーの運用知見をデータ収集およびアノテーション工程に組み込み、学習前の厳格なデータ品質検証フローを構築しました。',
          'EfficientDetをベースにした部品検出・完全性分類パイプラインを最適化し、各パッケージの欠品および不良をリアルタイムに判定するアーキテクチャを設計しました。',
        ],
        tradeoffs: [
          {
            decision: '検出モデル選定',
            optionA: '重量級の2段階検出器 (Faster R-CNN)',
            chosen: 'EfficientDet',
            rationale: '複数部品の検出精度と2.0秒未満の厳しいタクトタイム要件を余裕をもって両立するため。',
          },
          {
            decision: '高精度化アプローチ',
            optionA: 'モデル大型化・複雑な後処理',
            chosen: '現場知見に基づく事前データ品質検証',
            rationale: '推論時間を増やさずに誤検出の根本原因（ラベル揺れ・境界ケース）を学習前に排除できたため。',
          },
        ],
        results: [
          '検証評価において分類適合率97%を達成。',
          '1パッケージあたり0.55〜0.56秒の処理時間を実現し、2.0秒の運用上限に対して約3.5倍以上の余裕を確保しました。',
        ],
      },
    },
    id: {
      title: 'Deteksi Komponen Otomatis & Inspeksi Kelengkapan',
      subtitle:
        'Sistem visi industri berbasis EfficientDet untuk memverifikasi kelengkapan komponen dan mendeteksi cacat pada lini produksi alat musik berkecepatan tinggi.',
      date: '2026',
      readTime: '5 menit baca',
      metrics: [
        { value: '97%', label: 'Presisi Klasifikasi' },
        { value: '0,55–0,56 dtk', label: 'Latensi per Kemasan' },
        { value: '< 2,0 dtk', label: 'Batas Tact-Time Lini' },
      ],
      techStack: ['Python', 'PyTorch', 'EfficientDet', 'OpenCV', 'Alur Anotasi Kustom'],
      sections: {
        problem: [
          'Inspeksi kelengkapan dan cacat secara manual pada lini pengemasan alat musik menimbulkan hambatan alur kerja serta keputusan lulus/gagal yang tidak konsisten antar-shift.',
          'Agar dapat terintegrasi ke lini produksi berkecepatan tinggi tanpa menghambat throughput, sistem inspeksi harus menyelesaikan inferensi jauh di bawah batas operasional ketat 2,0 detik per kemasan.',
        ],
        architecture: [
          'Mengintegrasikan masukan operasional dari pemangku kepentingan lini produksi langsung ke alur pengumpulan data dan anotasi kustom, dengan validasi dataset ketat sebelum pelatihan model.',
          'Merancang dan mengoptimalkan pipeline deteksi serta klasifikasi kelengkapan berbasis EfficientDet untuk memverifikasi setiap komponen wajib per kemasan secara real-time.',
        ],
        tradeoffs: [
          {
            decision: 'Arsitektur Model',
            optionA: 'Detektor dua tahap berukuran berat (Faster R-CNN)',
            chosen: 'EfficientDet',
            rationale: 'Menyeimbangkan akurasi klasifikasi multi-komponen dengan anggaran latensi sub-detik yang jauh di bawah batas lini 2,0 detik.',
          },
          {
            decision: 'Strategi Akurasi',
            optionA: 'Model lebih besar & post-processing berat',
            chosen: 'Validasi dataset berbasis arahan pemangku kepentingan',
            rationale: 'Menghilangkan noise label dan ambiguitas kasus tepi sejak hulu menghasilkan presisi lapangan lebih tinggi tanpa menambah beban inferensi.',
          },
        ],
        results: [
          'Mencapai presisi klasifikasi 97% pada seluruh batch validasi produksi.',
          'Menghasilkan latensi real-time 0,55–0,56 detik per kemasan—hampir 4× lebih cepat dari batas operasional 2,0 detik.',
        ],
      },
    },
    zh: {
      title: '自动化零部件检测与完整性检验系统',
      subtitle:
        '面向高速乐器生产线的基于 EfficientDet 的工业视觉系统，用于核验零部件完整性并检测缺陷。',
      date: '2026',
      readTime: '约 5 分钟阅读',
      metrics: [
        { value: '97%', label: '分类精确率' },
        { value: '0.55–0.56 秒', label: '单件处理延迟' },
        { value: '< 2.0 秒', label: '产线节拍上限' },
      ],
      techStack: ['Python', 'PyTorch', 'EfficientDet', 'OpenCV', '定制标注验证流程'],
      sections: {
        problem: [
          '乐器包装线上的纯人工完整性与缺陷检验容易造成产能瓶颈，且不同班次之间的合格/不合格判定标准难以保持一致。',
          '为了在不降低产线节拍的前提下接入实时高速生产线，检测系统必须在严苛的单件 2.0 秒运行上限内完成推理。',
        ],
        architecture: [
          '将产线相关方的现场运行反馈直接融入定制化的数据采集与标注流程，并在模型训练前执行严格的数据集质量校验。',
          '设计并优化了基于 EfficientDet 的检测与完整性分类流水线，实时核验每个包装中所有必需零部件的齐全状态。',
        ],
        tradeoffs: [
          {
            decision: '模型架构选型',
            optionA: '重型两阶段检测器 (Faster R-CNN)',
            chosen: 'EfficientDet',
            rationale: '在多零部件分类精度与亚秒级推理延迟之间取得平衡，远低于 2.0 秒的产线节拍上限。',
          },
          {
            decision: '精度提升策略',
            optionA: '更大规模模型与复杂后处理',
            chosen: '以现场需求为导向的数据集预验证',
            rationale: '在训练上游消除标注噪声与边界案例歧义，在不增加推理开销的前提下获得了更高的现场精确率。',
          },
        ],
        results: [
          '在产线验证批次中实现 97% 的分类精确率。',
          '单件实时处理延迟仅 0.55–0.56 秒，接近 2.0 秒运行上限的 4 倍速度余量。',
        ],
      },
    },
  },
  {
    slug: 'follow-me-robot',
    en: {
      title: 'Follow-Me Tour Robot (Dual-Node ROS 2)',
      subtitle:
        'Dual-mode ROS 2 autonomous person-following robot deployed at PT. Yamaha Musical Products Indonesia with Kalman-filtered LiDAR, Ultrasonic, and UWB sensor fusion.',
      date: '2025',
      readTime: '5 min read',
      metrics: [
        { value: 'ROS 2', label: 'Dual-Mode Control Stack' },
        { value: '2× RPi', label: 'Distributed Compute Nodes' },
        { value: '3-Sensor', label: 'LiDAR + Ultrasonic + UWB' },
      ],
      techStack: ['ROS 2', 'Raspberry Pi (Dual Node)', 'Kalman Filter', 'LiDAR', 'Ultrasonic', 'UWB', 'C++ / Python'],
      model3d: {
        src: '/models/follow-me-robot.glb',
        alt: '3D CAD model of the Follow-Me Tour Robot',
        caption: 'Interactive 3D CAD Assembly — Drag to rotate, scroll to zoom',
      },
      sections: {
        problem: [
          'Factory tour operations required a mobile platform capable of tracking a designated guide through active aisles while safely navigating around both static fixtures and moving personnel.',
          'Single-modality tracking degrades in crowded factory environments—UWB alone lacks obstacle geometry, while LiDAR alone struggles to maintain target identity when bystanders cross paths.',
        ],
        architecture: [
          'Deployed a dual-mode ROS 2 control stack across two Raspberry Pi nodes, supporting seamless switching between manual PS3 controller teleoperation and autonomous person-following.',
          'Implemented Kalman-filter state estimation fusing Ultra-Wideband (UWB) target ranging with LiDAR and ultrasonic obstacle detection for smooth real-time avoidance of static and dynamic obstacles.',
        ],
        tradeoffs: [
          {
            decision: 'Target & Obstacle Sensing',
            optionA: 'LiDAR-only or camera-only tracking',
            chosen: 'UWB + LiDAR + Ultrasonic fusion (Kalman Filter)',
            rationale: 'UWB locks onto the guide reliably despite occlusions, while LiDAR and ultrasonic layers handle 360° and close-range obstacle safety.',
          },
          {
            decision: 'Compute & Control Topology',
            optionA: 'Single-board monolith',
            chosen: 'Dual Raspberry Pi ROS 2 nodes + PS3 override',
            rationale: 'Distributing perception and motion control reduced compute contention, while instant PS3 teleop provided a safe manual fallback during live tours.',
          },
        ],
        results: [
          'Successfully deployed for on-site factory tour operation at PT. Yamaha Musical Products Indonesia.',
          'Demonstrated real-time autonomous person-following with smooth avoidance of both static structures and dynamic pedestrian obstacles.',
        ],
      },
    },
    ja: {
      title: '作業者追従型ツアーロボット (デュアルノード ROS 2)',
      subtitle:
        'PT. Yamaha Musical Products Indonesiaにて構築した、LiDAR・超音波・UWBのカルマンフィルタ融合によるデュアルモードROS 2自律追従ロボット。',
      date: '2025',
      readTime: '約5分',
      metrics: [
        { value: 'ROS 2', label: 'デュアルモード制御' },
        { value: 'RPi × 2台', label: '分散コンピュート構成' },
        { value: '3種センサ融合', label: 'LiDAR + 超音波 + UWB' },
      ],
      techStack: ['ROS 2', 'Raspberry Pi (2ノード)', 'カルマンフィルタ', 'LiDAR', '超音波センサ', 'UWB', 'C++ / Python'],
      model3d: {
        src: '/models/follow-me-robot.glb',
        alt: '作業者追従ツアーロボット 3D CADモデル',
        caption: 'インタラクティブ3D CADアセンブリ — ドラッグで回転・スクロールで拡大縮小',
      },
      sections: {
        problem: [
          '工場見学ツアー運用において、稼働中の通路を移動する案内者を追従しながら、設備や他の作業者などの静的・動的障害物を安全に回避できる移動ロボットが求められていました。',
          '単一センサでは現場環境に弱く、UWBだけでは障害物形状を把握できず、LiDARだけでは第三者が横切った際に追従対象を見失う課題がありました。',
        ],
        architecture: [
          '2台のRaspberry Piノード上にROS 2制御スタックを分散配置し、PS3コントローラによる手動操縦と自律人物追従を切り替えられるデュアルモード構成を構築しました。',
          'UWBによる対象位置推定とLiDAR・超音波センサの障害物情報をカルマンフィルタで統合し、静的・動的障害物をリアルタイムに回避しながら追従する制御を実装しました。',
        ],
        tradeoffs: [
          {
            decision: 'センシング構成',
            optionA: 'LiDAR単独またはカメラ単独追従',
            chosen: 'UWB + LiDAR + 超音波のカルマンフィルタ融合',
            rationale: '人混みや遮蔽下でもUWBで案内者を確実に識別しつつ、LiDARと超音波で近距離を含む全方位の安全性を確保するため。',
          },
          {
            decision: '制御・計算構成',
            optionA: '単一ボードへの集約処理',
            chosen: 'Raspberry Pi 2台分散 + PS3手動オーバーライド',
            rationale: '認識処理と駆動制御の負荷を分散し、実地ツアー時に即座に手動介入できる安全性を担保するため。',
          },
        ],
        results: [
          'PT. Yamaha Musical Products Indonesiaにおけるオンサイト工場ツアー用途での実稼働を実現。',
          '静的設備および動的な歩行者が混在する環境下でのリアルタイム追従・障害物回避を実証しました。',
        ],
      },
    },
    id: {
      title: 'Follow-Me Tour Robot (Dual-Node ROS 2)',
      subtitle:
        'Robot pengikut manusia otonom ROS 2 mode ganda yang diterapkan di PT. Yamaha Musical Products Indonesia dengan fusi sensor LiDAR, Ultrasonik, dan UWB berbasis filter Kalman.',
      date: '2025',
      readTime: '5 menit baca',
      metrics: [
        { value: 'ROS 2', label: 'Stack Kontrol Mode Ganda' },
        { value: '2× RPi', label: 'Node Komputasi Terdistribusi' },
        { value: '3-Sensor', label: 'LiDAR + Ultrasonik + UWB' },
      ],
      techStack: ['ROS 2', 'Raspberry Pi (Dual Node)', 'Kalman Filter', 'LiDAR', 'Ultrasonik', 'UWB', 'C++ / Python'],
      model3d: {
        src: '/models/follow-me-robot.glb',
        alt: 'Model CAD 3D dari Follow-Me Tour Robot',
        caption: 'Perakitan CAD 3D Interaktif — Seret untuk memutar, gulir untuk memperbesar',
      },
      sections: {
        problem: [
          'Operasional tur pabrik membutuhkan platform mobile yang mampu mengikuti pemandu di lorong aktif sambil bermanuver aman menghindari perlengkapan statis maupun pekerja yang melintas.',
          'Pelacakan dengan satu jenis sensor saja rentan gagal di lingkungan pabrik yang ramai—UWB saja tidak mengenali geometri rintangan, sedangkan LiDAR saja kesulitan mempertahankan identitas target saat orang lain melintas.',
        ],
        architecture: [
          'Menerapkan stack kontrol ROS 2 mode ganda di dua node Raspberry Pi, mendukung perpindahan mulus antara kendali manual joystick PS3 dan mode mengikuti manusia secara otonom.',
          'Mengimplementasikan estimasi status berbasis filter Kalman yang menggabungkan pengukuran jarak target Ultra-Wideband (UWB) dengan deteksi rintangan LiDAR dan ultrasonik untuk penghindaran rintangan statis maupun dinamis secara real-time.',
        ],
        tradeoffs: [
          {
            decision: 'Penginderaan Target & Rintangan',
            optionA: 'Pelacakan hanya dengan LiDAR atau kamera',
            chosen: 'Fusi UWB + LiDAR + Ultrasonik (Kalman Filter)',
            rationale: 'UWB mengunci posisi pemandu secara andal meski terhalang, sementara lapisan LiDAR dan ultrasonik menjaga keamanan rintangan 360° dan jarak dekat.',
          },
          {
            decision: 'Topologi Komputasi & Kontrol',
            optionA: 'Monolit pada satu papan komputasi',
            chosen: 'Dual node Raspberry Pi ROS 2 + override PS3',
            rationale: 'Memisahkan pemrosesan persepsi dan kontrol gerak mengurangi perebutan sumber daya komputasi, sementara kendali PS3 instan memberi cadangan manual yang aman saat tur berlangsung.',
          },
        ],
        results: [
          'Berhasil diterapkan untuk operasional tur pabrik langsung di PT. Yamaha Musical Products Indonesia.',
          'Membuktikan kemampuan mengikuti manusia secara otonom real-time dengan penghindaran mulus terhadap struktur statis maupun pejalan kaki dinamis.',
        ],
      },
    },
    zh: {
      title: '跟随导览机器人 (双节点 ROS 2)',
      subtitle:
        '部署于 PT. Yamaha Musical Products Indonesia 的双模式 ROS 2 自主人员跟随机器人，采用卡尔曼滤波融合激光雷达、超声波与 UWB 传感器数据。',
      date: '2025',
      readTime: '约 5 分钟阅读',
      metrics: [
        { value: 'ROS 2', label: '双模式控制栈' },
        { value: '2× RPi', label: '分布式计算节点' },
        { value: '三传感器融合', label: 'LiDAR + 超声波 + UWB' },
      ],
      techStack: ['ROS 2', 'Raspberry Pi (双节点)', '卡尔曼滤波', 'LiDAR', '超声波传感器', 'UWB', 'C++ / Python'],
      model3d: {
        src: '/models/follow-me-robot.glb',
        alt: '跟随导览机器人 3D CAD 模型',
        caption: '交互式 3D CAD 装配体 — 拖动旋转，滚轮缩放',
      },
      sections: {
        problem: [
          '工厂参观导览需要一台能够在运行中的车间通道内追踪指定讲解员，同时安全绕过固定设备与走动人员的移动机器人平台。',
          '单一传感器追踪在人员密集的工厂环境中表现不佳——仅靠 UWB 缺乏障碍物几何信息，而仅靠激光雷达在旁人穿行时容易丢失目标身份。',
        ],
        architecture: [
          '在两台 Raspberry Pi 节点上部署了双模式 ROS 2 控制栈，支持在 PS3 手柄人工遥控与自主人员跟随之间无缝切换。',
          '实现了基于卡尔曼滤波的状态估计，将超宽带 (UWB) 目标测距与激光雷达、超声波障碍物检测相融合，实现面向静态与动态障碍物的平滑实时避障。',
        ],
        tradeoffs: [
          {
            decision: '目标与障碍物感知方案',
            optionA: '纯激光雷达或纯视觉追踪',
            chosen: 'UWB + LiDAR + 超声波融合（卡尔曼滤波）',
            rationale: 'UWB 在存在遮挡时依然能可靠锁定讲解员，而激光雷达与超声波层则保障 360° 及近距离障碍物避让安全。',
          },
          {
            decision: '计算与控制拓扑',
            optionA: '单板集中式架构',
            chosen: '双 Raspberry Pi ROS 2 节点 + PS3 人工接管',
            rationale: '将感知与运动控制分离有效降低了算力竞争，同时实时 PS3 手柄接管为现场导览提供了安全的人工兜底机制。',
          },
        ],
        results: [
          '成功部署于 PT. Yamaha Musical Products Indonesia 的现场工厂导览任务。',
          '验证了在静态设施与动态行人共存环境下的实时自主人员跟随与平滑避障能力。',
        ],
      },
    },
  },
  {
    slug: 'coaxial-light-housing',
    en: {
      title: 'Industrial Vision Hardware & Coaxial Light Housing',
      subtitle:
        'Custom 3D mechanical enclosures, coaxial illumination modules, and camera mounts engineered in Autodesk Inventor & Fusion 360 to eliminate optical glare in automated inspection.',
      date: '2025',
      readTime: '4 min read',
      metrics: [
        { value: '3D CAD', label: 'Inventor & Fusion 360' },
        { value: 'Coaxial', label: 'Anti-Glare Optical Path' },
        { value: 'OpenCV', label: 'Downstream Vision Target' },
      ],
      techStack: ['Autodesk Inventor', 'Fusion 360', 'Coaxial Illumination', 'Camera Mounting Fixtures', 'OpenCV', '3D Prototyping'],
      model3d: {
        src: '/models/coaxial-light.glb',
        alt: '3D CAD model of the Coaxial Light Housing',
        caption: 'Interactive 3D CAD Housing — Exported from Autodesk Inventor (.glb)',
      },
      sections: {
        problem: [
          'Automated OpenCV inspection pipelines frequently fail on shiny or flat industrial surfaces due to uncontrolled specular reflections and inconsistent camera-to-part geometry.',
          'Standard mounting hardware and off-the-shelf lighting lacked the mechanical compactness and optical alignment required to fit inside tight inspection workspaces.',
        ],
        architecture: [
          'Modeled complete 3D automated inspection workspaces in Autodesk Inventor and Fusion 360 to verify focal distances, field-of-view clearance, and fixture ergonomics prior to fabrication.',
          'Designed custom mechanical housings for coaxial light modules and rigid camera holders that align illumination along the optical axis, suppressing reflection artifacts before frames reach OpenCV.',
        ],
        tradeoffs: [
          {
            decision: 'Reflection Mitigation',
            optionA: 'Software thresholding & glare masking',
            chosen: 'Custom coaxial light housing geometry',
            rationale: 'Fixing optical contrast mechanically prevents information loss from saturated pixels that software filters cannot recover.',
          },
          {
            decision: 'Workspace Validation',
            optionA: 'Trial-and-error physical brackets',
            chosen: 'Full 3D CAD workspace & holder assembly',
            rationale: 'Validating focal height and lighting angles in Inventor/Fusion 360 minimized fabrication rework and locked camera repeatability.',
          },
        ],
        results: [
          'Eliminated disruptive surface reflections across reflective inspection targets.',
          'Improved feature stability and detection accuracy in downstream OpenCV pipelines through repeatable optical and mechanical alignment.',
        ],
      },
    },
    ja: {
      title: '産業用マシンビジョン治具・同軸照明ハウジング設計',
      subtitle:
        'Autodesk Inventor / Fusion 360を用いて、光沢面の反射ノイズを除去しOpenCV検出精度を最適化するために設計した同軸照明モジュールおよびカメラ固定治具。',
      date: '2025',
      readTime: '約4分',
      metrics: [
        { value: '3D CAD', label: 'Inventor / Fusion 360' },
        { value: '同軸照明', label: '正反射ノイズ抑制設計' },
        { value: 'OpenCV', label: '画像処理精度の最適化' },
      ],
      techStack: ['Autodesk Inventor', 'Fusion 360', '同軸落射照明', 'カメラ固定治具', 'OpenCV', '試作機構設計'],
      model3d: {
        src: '/models/coaxial-light.glb',
        alt: '同軸照明ハウジング 3D CADモデル',
        caption: 'インタラクティブ3D CADモデル — Autodesk Inventorよりエクスポート (.glb)',
      },
      sections: {
        problem: [
          '光沢のある産業用ワークに対するOpenCV検査では、正反射（ハレーション）やカメラ・照明位置の微小なズレが検出精度を大きく低下させる要因となっていました。',
          '限られた検査スペースに収まりつつ光軸と焦点距離を再現性よく維持できる専用治具と照明ハウジングが必要でした。',
        ],
        architecture: [
          'Autodesk InventorとFusion 360を用いて自動検査システム全体の3Dワークスペースをモデリングし、焦点高さ・視野角・作業クリアランスを製作前に検証しました。',
          'カメラ光軸と照明光を一致させるカスタム同軸照明モジュール筐体および高剛性カメラホルダを設計し、撮像段階で反射ノイズを徹底的に抑制しました。',
        ],
        tradeoffs: [
          {
            decision: '反射・白飛び対策',
            optionA: '画像処理ソフト側の閾値調整',
            chosen: 'カスタム同軸照明ハウジングによる光学制御',
            rationale: '画素飽和で失われた特徴情報は後処理で復元できないため、光学ハードウェア側でのコントラスト改善が不可欠だったため。',
          },
          {
            decision: '機構検証プロセス',
            optionA: '現物合わせでのブラケット試作',
            chosen: '3D CADによる検査空間一括モデリング',
            rationale: '治具の干渉や焦点距離を事前に確定することで、手戻りを防ぎ撮像条件の再現性を確保するため。',
          },
        ],
        results: [
          '光沢検査対象における光学反射ノイズを効果的に排除。',
          '安定した撮像条件を機械的に固定したことで、後段のOpenCV検出アルゴリズムの認識精度を向上させました。',
        ],
      },
    },
    id: {
      title: 'Hardware Visi Industri & Housing Pencahayaan Koaksial',
      subtitle:
        'Enklosur mekanik 3D kustom, modul pencahayaan koaksial, dan dudukan kamera yang dirancang di Autodesk Inventor & Fusion 360 untuk menghilangkan silau optik pada inspeksi otomatis.',
      date: '2025',
      readTime: '4 menit baca',
      metrics: [
        { value: 'CAD 3D', label: 'Inventor & Fusion 360' },
        { value: 'Koaksial', label: 'Jalur Optik Anti-Silau' },
        { value: 'OpenCV', label: 'Target Visi Hilir' },
      ],
      techStack: ['Autodesk Inventor', 'Fusion 360', 'Pencahayaan Koaksial', 'Fixture Dudukan Kamera', 'OpenCV', 'Purwarupa 3D'],
      model3d: {
        src: '/models/coaxial-light.glb',
        alt: 'Model CAD 3D dari Housing Pencahayaan Koaksial',
        caption: 'Housing CAD 3D Interaktif — Diekspor dari Autodesk Inventor (.glb)',
      },
      sections: {
        problem: [
          'Pipeline inspeksi OpenCV otomatis sering gagal pada permukaan industri yang mengilap atau datar akibat pantulan spekular tak terkendali dan geometri kamera-ke-objek yang tidak konsisten.',
          'Perangkat dudukan standar dan lampu siap pakai tidak memiliki kekompakan mekanik maupun keselarasan optik yang dibutuhkan di ruang kerja inspeksi yang sempit.',
        ],
        architecture: [
          'Memodelkan ruang kerja inspeksi otomatis 3D secara utuh di Autodesk Inventor dan Fusion 360 untuk memverifikasi jarak fokus, ruang bebas bidang pandang (FOV), dan ergonomi fixture sebelum fabrikasi.',
          'Merancang housing mekanik kustom untuk modul lampu koaksial serta dudukan kamera kaku yang menyelaraskan pencahayaan searah sumbu optik, meredam artefak pantulan sebelum citra masuk ke OpenCV.',
        ],
        tradeoffs: [
          {
            decision: 'Mitigasi Pantulan Cahaya',
            optionA: 'Thresholding perangkat lunak & glare masking',
            chosen: 'Geometri housing pencahayaan koaksial kustom',
            rationale: 'Memperbaiki kontras optik secara mekanis mencegah hilangnya informasi akibat piksel jenuh yang tidak bisa dipulihkan oleh filter software.',
          },
          {
            decision: 'Validasi Ruang Kerja',
            optionA: 'Uji coba bracket fisik secara trial-and-error',
            chosen: 'Perakitan CAD 3D ruang kerja & dudukan menyeluruh',
            rationale: 'Memvalidasi tinggi fokus dan sudut pencahayaan di Inventor/Fusion 360 meminimalkan pengerjaan ulang fabrikasi dan mengunci konsistensi posisi kamera.',
          },
        ],
        results: [
          'Menghilangkan pantulan permukaan yang mengganggu pada target inspeksi reflektif.',
          'Meningkatkan stabilitas fitur dan akurasi deteksi pada pipeline OpenCV hilir melalui keselarasan optik dan mekanik yang konsisten.',
        ],
      },
    },
    zh: {
      title: '工业视觉硬件治具与同轴照明外壳设计',
      subtitle:
        '使用 Autodesk Inventor 与 Fusion 360 定制开发的 3D 机械外壳、同轴照明模组与相机支架，用于消除自动化检测中的光学眩光。',
      date: '2025',
      readTime: '约 4 分钟阅读',
      metrics: [
        { value: '3D CAD', label: 'Inventor 与 Fusion 360' },
        { value: '同轴照明', label: '抗眩光光路设计' },
        { value: 'OpenCV', label: '下游视觉检测目标' },
      ],
      techStack: ['Autodesk Inventor', 'Fusion 360', '同轴照明', '相机安装治具', 'OpenCV', '3D 原型设计'],
      model3d: {
        src: '/models/coaxial-light.glb',
        alt: '同轴照明外壳 3D CAD 模型',
        caption: '交互式 3D CAD 外壳模型 — 由 Autodesk Inventor 导出 (.glb)',
      },
      sections: {
        problem: [
          '在面对反光或平整的工业工件表面时，自动化 OpenCV 检测流水线常因不受控的镜面反射以及相机与工件间几何位置不一致而失效。',
          '标准安装件与市售通用光源在结构紧凑度与光轴对准精度上均无法满足狭小检测工位的需求。',
        ],
        architecture: [
          '在 Autodesk Inventor 和 Fusion 360 中对完整的 3D 自动检测工位进行建模，在加工制造前预先验证工作焦距、视场角净空以及治具人机工程学。',
          '为同轴光源模组与高刚性相机支架设计了定制机械外壳，使照明光线与相机光轴精准重合，在图像进入 OpenCV 之前即从源头抑制反光伪影。',
        ],
        tradeoffs: [
          {
            decision: '反光抑制方案',
            optionA: '软件阈值分割与眩光掩膜处理',
            chosen: '定制同轴照明外壳光学结构',
            rationale: '通过光学与机械手段提升成像对比度，可避免像素过曝导致的信息丢失——这是后期软件滤波无法恢复的。',
          },
          {
            decision: '工位验证流程',
            optionA: '实物支架反复试错调整',
            chosen: '全工位与支架 3D CAD 装配验证',
            rationale: '在 Inventor/Fusion 360 中提前锁定焦距高度与照明角度，大幅减少加工返工并确保相机定位的可重复性。',
          },
        ],
        results: [
          '有效消除了高反光检测目标表面的干扰性反射。',
          '凭借可重复的光学与机械对准精度，显著提升了下游 OpenCV 检测流水线的特征稳定性与识别准确率。',
        ],
      },
    },
  },
  {
    slug: 'rhodamine-b-sensor',
    en: {
      title: 'Optical-Fluid Analysis Prototype for Rhodamine B',
      subtitle:
        'End-to-end portable chemical concentration detector engineered as a functional UV-Vis spectrophotometer alternative—covering 3D optical chamber CAD, custom PCB design, and embedded firmware.',
      date: '2025',
      readTime: '5 min read',
      metrics: [
        { value: 'UV-Vis Alt', label: 'Functional Chemical Sensing' },
        { value: 'End-to-End', label: '3D CAD + PCB + Firmware' },
        { value: 'Real-Time', label: 'MCU Concentration Analysis' },
      ],
      techStack: ['EasyEDA', 'Proteus Simulation', '3D Optical Chamber CAD', 'Microcontroller C++', 'Optical-Fluid Sensing'],
      model3d: {
        src: '/models/Optical-Fluid.glb',
        alt: '3D CAD model of Analysis Prototype for Rhodamine B',
        caption: 'Interactive 3D CAD Assembly — Drag to rotate, scroll to zoom',
      },
      sections: {
        problem: [
          'Quantifying Rhodamine B dye concentration normally relies on costly, benchtop UV-Vis spectrophotometers that are impractical for compact or field-deployable testing.',
          'Building a low-cost optical-fluid analyzer requires tight coordination across three disciplines: light-tight mechanical geometry, low-noise analog/digital PCB electronics, and stable embedded readout firmware.',
        ],
        architecture: [
          'Managed the full hardware-software lifecycle from scratch: modeled a custom 3D optical chamber to hold the fluid sample and align the optical emitter-detector path while blocking ambient light.',
          'Simulated circuits in Proteus and laid out a custom PCB in EasyEDA, paired with microcontroller firmware performing real-time sensor acquisition and chemical concentration analysis.',
        ],
        tradeoffs: [
          {
            decision: 'Electronics Integration',
            optionA: 'Breadboard / jumper-wire prototype',
            chosen: 'Simulated schematic (Proteus) + custom PCB (EasyEDA)',
            rationale: 'Minimized parasitic noise and mechanical contact drift in low-level optical sensor measurements.',
          },
          {
            decision: 'Optical Housing',
            optionA: 'Open test jig',
            chosen: 'Custom 3D-modeled light-tight chamber',
            rationale: 'Locked emitter-sample-detector alignment and shielded the photodetector from ambient lighting shifts.',
          },
        ],
        results: [
          'Delivered a functional, self-contained UV-Vis alternative prototype capable of real-time Rhodamine B concentration sensing.',
          'Validated complete cross-disciplinary integration across mechanical CAD, PCB simulation/layout, and embedded data acquisition.',
        ],
      },
    },
    ja: {
      title: 'ローダミンB検出用 光流体濃度分析プロトタイプ',
      subtitle:
        'UV-Vis分光光度計の代替を目指して開発した化学濃度検出システム。3D光学チャンバ設計・EasyEDA/ProteusによるPCB設計・マイコン計測制御までを一貫構築。',
      date: '2025',
      readTime: '約5分',
      metrics: [
        { value: 'UV-Vis代替', label: '機能的化学濃度計測' },
        { value: '一貫開発', label: '3D機構 + PCB + ファーム' },
        { value: 'リアルタイム', label: 'マイコンデータ取得・解析' },
      ],
      techStack: ['EasyEDA', 'Proteus回路シミュレーション', '3D光学チャンバCAD', '組込みC++', '光流体センシング'],
      model3d: {
        src: '/models/Optical-Fluid.glb',
        alt: '作業者追従ツアーロボット 3D CADモデル',
        caption: 'インタラクティブ3D CADアセンブリ — ドラッグで回転・スクロールで拡大縮小',
      },
      sections: {
        problem: [
          'ローダミンBなどの化学物質濃度測定には高価かつ大型の卓上UV-Vis分光光度計が必要となり、小型・簡易計測への展開が困難でした。',
          '実用的な光学式流体センサを実現するには、遮光性の高い機構設計、低ノイズな電子回路・PCB、安定したマイコン計測処理を一体で設計する必要があります。',
        ],
        architecture: [
          'ハードウェアからソフトウェアまでの全ライフサイクルを担当。外乱光を遮断しつつ発光・受光素子の光軸を正確に保持する3D光学チャンバを設計しました。',
          'Proteusでの事前回路シミュレーションを経てEasyEDAで専用PCBをレイアウトし、リアルタイムのセンサデータ取得と濃度解析を行うマイコンファームウェアを実装しました。',
        ],
        tradeoffs: [
          {
            decision: '電子回路実装',
            optionA: 'ブレッドボード・ジャンパ配線試作',
            chosen: 'Proteus検証＋EasyEDAカスタムPCB',
            rationale: '微弱な光センサ信号に対するノイズ混入や接触不良による測定ドリフトを抑えるため。',
          },
          {
            decision: '光学測定部構造',
            optionA: '開放型テスト治具',
            chosen: '専用3Dモデリング遮光チャンバ',
            rationale: '環境光の干渉を防ぎ、サンプル・発光部・受光部の幾何学的位置関係を一定に保つため。',
          },
        ],
        results: [
          'リアルタイムにローダミンBの濃度変化を計測できる、UV-Vis代替の機能プロトタイプを完成させました。',
          '3D機構設計・回路シミュレーション・PCB設計・組込みソフトを単独で統合できるエンドツーエンド開発力を実証しました。',
        ],
      },
    },
  },
{
    slug: 'material-washing-analytics',
    en: {
      title: 'Material Washing Analytics (Production Shop Floor)',
      subtitle:
        'Productionized YOLOv11s computer-vision and spatial-temporal tracking pipeline deployed at PT. Yamaha Musical Products Indonesia to automate dipping-duration QC.',
      date: '2025',
      readTime: '5 min read',
      metrics: [
        { value: 'YOLOv11s', label: 'Real-Time Detection' },
        { value: 'RTSP + SQL', label: 'Unattended 24/7 Logging' },
        { value: 'Sign-Off', label: 'Shop-Floor Production' },
      ],
      techStack: ['Python (Multi-threading)', 'YOLOv11s', 'OpenCV', 'RTSP CCTV', 'SQL', 'Watchdog Process'],
      sections: {
        problem: [
          'Quality control and dipping-duration monitoring during material washing relied entirely on manual observation, making compliance audits labor-intensive and prone to human error.',
          'Any automated replacement had to run continuously and unattended on live factory CCTV feeds without crashing when network streams hiccuped.',
        ],
        architecture: [
          'Trained and productionized a YOLOv11s detection pipeline on a custom-labeled dataset tailored to the washing station environment.',
          'Architected a multi-threaded Python backend ingesting live RTSP CCTV streams with spatial-temporal tracking to compute dipping durations in real time, backed by a fault-tolerant watchdog process and automated SQL logging.',
        ],
        tradeoffs: [
          {
            decision: 'Stream Ingestion & Processing',
            optionA: 'Single-threaded frame loop',
            chosen: 'Multi-threaded RTSP backend + Watchdog',
            rationale: 'Decoupling frame capture from inference prevented buffer lag, while the watchdog automatically recovered dropped streams for unattended shop-floor operation.',
          },
          {
            decision: 'Duration Measurement',
            optionA: 'Simple per-frame presence count',
            chosen: 'Spatial-temporal tracking + SQL logging',
            rationale: 'Tracking object persistence across zone boundaries yielded accurate dipping durations and auditable historical records for quality teams.',
          },
        ],
        results: [
          'Replaced a fully manual shop-floor QC workflow and earned stakeholder sign-off for operational deployment.',
          'Delivered continuous, unattended real-time dipping-duration monitoring with automated SQL traceability.',
        ],
      },
    },
    ja: {
      title: '洗浄工程リアルタイム監視・浸漬時間解析システム',
      subtitle:
        'PT. Yamaha Musical Products Indonesiaの製造現場にて本稼働承認を得た、YOLOv11sと時空間トラッキングによる自動品質管理・浸漬時間計測パイプライン。',
      date: '2025',
      readTime: '約5分',
      metrics: [
        { value: 'YOLOv11s', label: 'リアルタイム物体検出' },
        { value: 'RTSP + SQL', label: '無人連続稼働・自動記録' },
        { value: '現場承認済', label: '製造ライン実運用移行' },
      ],
      techStack: ['Python (マルチスレッド)', 'YOLOv11s', 'OpenCV', 'RTSP CCTV', 'SQL', 'ウォッチドッグ制御'],
      sections: {
        problem: [
          '洗浄工程における品質管理および浸漬時間の監視はすべて手作業に依存しており、人的負荷と計測ばらつきが課題となっていました。',
          '現場導入に向けては、既存の監視カメラ映像からリアルタイムに浸漬時間を算出し、通信瞬断時でも停止しない無人連続稼働の信頼性が求められました。',
        ],
        architecture: [
          '独自アノテーションデータセットで学習したYOLOv11sモデルを構築し、洗浄エリアの対象物を高精度に検出するコンピュータビジョンパイプラインを実運用化しました。',
          'ライブRTSP映像を処理するマルチスレッドPythonバックエンドに時空間トラッキングを実装して浸漬時間をリアルタイム算出し、耐障害ウォッチドッグプロセスとSQL自動ロギングで無人稼働を支えました。',
        ],
        tradeoffs: [
          {
            decision: '映像取得・推論構造',
            optionA: 'シングルスレッド逐次処理',
            chosen: 'マルチスレッドRTSP処理＋ウォッチドッグ',
            rationale: 'フレーム取得と推論を分離して遅延蓄積を防ぎ、ストリーム断線時の自動復旧により現場での無人運用を実現するため。',
          },
          {
            decision: '浸漬時間の計測手法',
            optionA: '単フレームごとの有無カウント',
            chosen: '時空間トラッキング＋SQL自動記録',
            rationale: 'エリア滞在を時系列で追跡することで正確な浸漬時間を算出し、品質監査に使える履歴データを自動蓄積するため。',
          },
        ],
        results: [
          '完全手動だった品質管理ワークフローを自動化し、現場ステークホルダーから製造ライン実運用の承認を獲得しました。',
          'ウォッチドッグとSQL自動記録により、継続的かつ無人での浸漬時間モニタリングを実現しました。',
        ],
      },
    },
  },
  {
    slug: 'industrial-qr-pipeline',
    en: {
      title: 'Industrial QR Code Detection & Optical Optimization',
      subtitle:
        'Classical machine-vision pipeline using Huateng Vision cameras and MindVision SDK, systematically optimized across 24 optical configurations and 700+ controlled test samples.',
      date: '2025',
      readTime: '4 min read',
      metrics: [
        { value: '95%', label: 'Detection Reliability' },
        { value: '700+', label: 'Controlled Test Samples' },
        { value: '24 Configs', label: 'Focal & Size Matrix' },
      ],
      techStack: ['Python', 'OpenCV', 'MindVision SDK', 'Huateng Vision Camera', 'Tkinter GUI', "Otsu's Thresholding"],
      sections: {
        problem: [
          'Industrial QR code reading degrades sharply when tag sizes shrink or lighting conditions vary across stations, especially when camera exposure and focal height are tuned by guesswork.',
          'During my internship at PT. Adhikara Wiyasa Gani, we needed both a practical operator tuning interface and empirical proof of reliable operating envelopes.',
        ],
        architecture: [
          'Prototyped an industrial-grade QR detection pipeline integrating Huateng Vision cameras via MindVision SDK with OpenCV preprocessing.',
          'Built a custom Tkinter GUI giving operators real-time control over Region of Interest (ROI), camera exposure, and Otsu thresholding, then executed a 24-configuration DOE study (5–20 cm focal heights, 0.5–3.0 cm QR sizes, 30 samples per test case).',
        ],
        tradeoffs: [
          {
            decision: 'Detection Approach',
            optionA: 'Heavy deep-learning barcode/QR detector',
            chosen: "Traditional CV (ROI + Exposure + Otsu's Thresholding)",
            rationale: 'Classical OpenCV preprocessing paired with industrial camera hardware controls delivered deterministic low-latency decoding without GPU dependency.',
          },
          {
            decision: 'Parameter Calibration',
            optionA: 'Ad-hoc visual tuning under single lighting',
            chosen: '24-configuration matrix across 700+ samples',
            rationale: 'Data-driven testing across focal heights and QR dimensions quantified exact reliability boundaries under varied lighting.',
          },
        ],
        results: [
          'Achieved 95% detection reliability through iterative, data-driven parameter optimization across 700+ controlled test samples.',
          'Validated robust real-time QR decoding across varied ambient lighting conditions via live GUI parameter tuning.',
        ],
      },
    },
    ja: {
      title: '産業用QRコード検出パイプライン＆光学パラメータ最適化',
      subtitle:
        'Huateng Vision産業用カメラとMindVision SDKを用いた従来型画像処理パイプライン。24条件・700サンプル以上の体系的実験により95%の検出信頼性を達成。',
      date: '2025',
      readTime: '約4分',
      metrics: [
        { value: '95%', label: '検出信頼性' },
        { value: '700件超', label: '統制検証サンプル数' },
        { value: '24条件', label: '焦点高さ×サイズ実験' },
      ],
      techStack: ['Python', 'OpenCV', 'MindVision SDK', 'Huateng Visionカメラ', 'Tkinter GUI', '大津の二値化'],
      sections: {
        problem: [
          '産業現場のQRコード読み取りでは、コード寸法の縮小や照明環境の変化に対して、露出や焦点距離の勘に頼った調整では安定した認識率を維持できませんでした。',
          'PT. Adhikara Wiyasa Ganiでのインターンシップにおいて、現場で即座に光学条件を調整できるGUIと、データに基づく安定稼働条件の定量検証が求められました。',
        ],
        architecture: [
          'MindVision SDKを介してHuateng Vision産業用カメラとOpenCVを統合した、産業グレードのQRコード検出パイプラインを試作しました。',
          'ROI・露出・大津の二値化をリアルタイム制御できるTkinter製GUIを構築した上で、焦点高さ5〜20cm・QRサイズ0.5〜3.0cmの計24条件（各30サンプル）にわたる体系的最適化実験を実施しました。',
        ],
        tradeoffs: [
          {
            decision: '認識アルゴリズム選定',
            optionA: 'GPU依存の深層学習ベース検出',
            chosen: '従来型CV（ROI・露出制御・大津の二値化）',
            rationale: '産業用カメラの光学設定と軽量なOpenCV前処理を組み合わせることで、GPU不要かつ安定した低遅延処理を実現するため。',
          },
          {
            decision: 'パラメータ最適化手法',
            optionA: '単一照明下での手動チューニング',
            chosen: '24構成・700サンプル超の定量実験設計',
            rationale: '焦点距離とQR寸法ごとの認識限界をデータで裏付け、多様な照明下での再現性を確保するため。',
          },
        ],
        results: [
          '700サンプル以上の統制データ分析に基づく反復チューニングにより、95%の検出信頼性を達成しました。',
          '多様な照明条件下での実機検証を通じ、リアルタイムに最適条件へ調整可能な産業用プロトタイプを確立しました。',
        ],
      },
    },
  },
];
import type { Lang } from './portfolio';

export interface EngineeringLogContent {
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  tags: string[];
  sections: { heading: string; paragraphs: string[] }[];
}

export interface EngineeringLogEntry {
  slug: string;
  en: EngineeringLogContent;
  ja: EngineeringLogContent;
  id?: EngineeringLogContent;
  zh?: EngineeringLogContent;
}

export const engineeringLogs: EngineeringLogEntry[] = [
  {
    slug: 'multi-esp32-architecture',
    en: {
      title: 'Multi-Microcontroller Architecture for Mecanum Robots',
      subtitle:
        'Engineering notes based on our peer-reviewed IJRA (2025, Scopus Q4) paper on coordinating multi-MCU control loops across omnidirectional drive and gripper-shooter mechanisms.',
      date: '2025',
      readTime: '3 min read',
      tags: ['Multi-MCU', 'ESP32 / Arduino', 'Mecanum Kinematics', 'Scopus Q4 (IJRA 2025)'],
      sections: [
        {
          heading: 'Why Decouple Drive Kinematics from Mechanism Actuation',
          paragraphs: [
            'In competition and industrial Mecanum robots equipped with gripper-shooter mechanisms, running 4-wheel omnidirectional velocity loops alongside actuator timing and wireless telemetry on a single microcontroller creates interrupt contention and timing jitter.',
            'Splitting responsibilities across dedicated microcontrollers isolates deterministic wheel control from bursty gripper/shooter sequencing and makes fault isolation significantly faster during field tuning.',
          ],
        },
        {
          heading: 'Inter-MCU Communication & Fault Tolerance',
          paragraphs: [
            'Between nodes inside the same chassis, fixed-format framed packets over hardware serial/SPI prevent parsing stalls while keeping command latency predictable across rapid directional changes.',
            'Adding strict command watchdogs on actuator nodes ensures motors and shooter mechanisms transition safely to neutral if an upstream packet drops.',
          ],
        },
        {
          heading: 'Published Reference',
          paragraphs: [
            'Co-Author (2nd Author): "Multi-microcontroller system for Mecanum robots with gripper-shooter mechanisms" — IAES International Journal of Robotics and Automation (IJRA), 2025 (Indexed in Scopus Q4 & Sinta 2).',
          ],
        },
      ],
    },
    ja: {
      title: 'メカナムロボット向けマルチマイコン制御アーキテクチャ',
      subtitle:
        '査読付き国際論文（IJRA 2025 / Scopus Q4掲載）に基づく、全方位駆動とグリッパー・シューター機構を協調制御するマルチマイコン設計ノート。',
      date: '2025',
      readTime: '約3分',
      tags: ['マルチマイコン', 'ESP32 / Arduino', 'メカナム運動学', 'Scopus Q4 (IJRA 2025)'],
      sections: [
        {
          heading: '駆動系と機構系を複数マイコンへ分離する理由',
          paragraphs: [
            'グリッパーやシューター機構を備えたメカナムホイールロボットでは、4輪全方位の速度制御・アクチュエータ制御・無線通信を単一マイコンに集約すると割り込み競合や制御周期のジッタが発生しやすくなります。',
            '役割ごとに専用マイコンへ処理を分散することで、リアルタイム性が必須の足回り制御を機構動作の負荷から切り離し、現場調整時の切り分けも容易になります。',
          ],
        },
        {
          heading: 'マイコン間通信とフェイルセーフ設計',
          paragraphs: [
            '筐体内のノード間通信では固定長フレームを用いたハードウェアシリアル／SPI通信を採用することで、急激な方向転換時でもコマンド遅延を一定に保てます。',
            'さらに駆動・機構側ノードにウォッチドッグタイムアウトを実装し、上位からの通信途絶時に安全停止へ遷移する構成としています。',
          ],
        },
        {
          heading: '掲載論文情報',
          paragraphs: [
            '共著（第2著者）："Multi-microcontroller system for Mecanum robots with gripper-shooter mechanisms" — IAES International Journal of Robotics and Automation (IJRA), 2025（Scopus Q4 / Sinta 2 採録）。',
          ],
        },
      ],
    },
    id: {
      title: 'Arsitektur Multi-Mikrokontroler untuk Robot Mecanum',
      subtitle:
        'Catatan teknis berdasarkan makalah peer-reviewed kami di IJRA (2025, Scopus Q4) mengenai koordinasi loop kontrol multi-MCU antara penggerak omnidirectional dan mekanisme gripper-shooter.',
      date: '2025',
      readTime: '3 menit baca',
      tags: ['Multi-MCU', 'ESP32 / Arduino', 'Kinematika Mecanum', 'Scopus Q4 (IJRA 2025)'],
      sections: [
        {
          heading: 'Mengapa Memisahkan Kinematika Penggerak dari Aktuasi Mekanisme',
          paragraphs: [
            'Pada robot Mecanum kompetisi maupun industri yang dilengkapi mekanisme gripper-shooter, menjalankan loop kecepatan omnidirectional 4 roda bersamaan dengan pengaturan waktu aktuator dan telemetri nirkabel pada satu mikrokontroler menimbulkan konflik interupsi dan jitter waktu.',
            'Memisahkan tanggung jawab ke beberapa mikrokontroler khusus mengisolasi kontrol roda yang deterministik dari urutan kerja gripper/shooter yang bersifat bursty, sekaligus mempercepat isolasi gangguan saat kalibrasi di lapangan.',
          ],
        },
        {
          heading: 'Komunikasi Antar-MCU & Toleransi Gangguan',
          paragraphs: [
            'Antar-node di dalam sasis yang sama, paket berbingkai dengan format tetap melalui serial hardware/SPI mencegah hambatan parsing sekaligus menjaga latensi perintah tetap terprediksi saat terjadi perubahan arah secara cepat.',
            'Penambahan watchdog perintah yang ketat pada node aktuator memastikan motor dan mekanisme shooter beralih secara aman ke kondisi netral jika paket dari upstream terputus.',
          ],
        },
        {
          heading: 'Referensi Publikasi',
          paragraphs: [
            'Penulis Kedua (Co-Author): "Multi-microcontroller system for Mecanum robots with gripper-shooter mechanisms" — IAES International Journal of Robotics and Automation (IJRA), 2025 (Terindeks di Scopus Q4 & Sinta 2).',
          ],
        },
      ],
    },
    zh: {
      title: '面向麦克纳姆轮机器人的多微控制器架构',
      subtitle:
        '基于我们在 IJRA（2025 年，Scopus Q4）发表的同行评审论文的工程笔记，探讨如何通过多 MCU 协同控制全向移动底盘与夹持发射机构。',
      date: '2025',
      readTime: '约 3 分钟阅读',
      tags: ['多 MCU 架构', 'ESP32 / Arduino', '麦克纳姆运动学', 'Scopus Q4 (IJRA 2025)'],
      sections: [
        {
          heading: '为何将底盘运动学与机构执行器解耦',
          paragraphs: [
            '在配备夹持发射机构的竞赛及工业级麦克纳姆轮机器人中，若将四轮全向速度控制环、执行器时序控制与无线遥测全部运行在单颗微控制器上，极易引发中断竞争与控制周期抖动。',
            '将任务拆分至专用微控制器后，可将要求确定性的车轮运动控制与突发性的夹持/发射时序相互隔离，并显著加快现场调试时的故障定位速度。',
          ],
        },
        {
          heading: 'MCU 间通信与容错设计',
          paragraphs: [
            '在机箱内部各节点之间，通过硬件串口/SPI 传输固定格式的帧数据包，既能避免解析阻塞，也能在快速变向时保持可预测的指令延迟。',
            '在执行器节点上引入严格的指令看门狗机制，可在上游数据包丢失时确保电机与发射机构安全切换至空档停止状态。',
          ],
        },
        {
          heading: '发表论文参考',
          paragraphs: [
            '合著者（第二作者）："Multi-microcontroller system for Mecanum robots with gripper-shooter mechanisms" — IAES International Journal of Robotics and Automation (IJRA), 2025（被 Scopus Q4 与 Sinta 2 收录）。',
          ],
        },
      ],
    },
  },
];
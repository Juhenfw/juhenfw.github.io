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
  },
];
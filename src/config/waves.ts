import { EnemyType } from './enemies';

export type DifficultyId = 'normal' | 'hero' | 'inferno';

export interface DifficultyConfig {
  id: DifficultyId;
  name: string;
  subtitle: string;
  hpMul: number;
  speedMul: number;
  goldMul: number;
  techMul: number;
  startGoldBonus: number;
  color: string;
}

export const DIFFICULTIES: Record<DifficultyId, DifficultyConfig> = {
  normal: {
    id: 'normal',
    name: '普通模式',
    subtitle: '轻松怀旧 · 熟悉防线',
    hpMul: 1.0,
    speedMul: 1.0,
    goldMul: 1.15,
    techMul: 1.0,
    startGoldBonus: 200,
    color: '#4ade80',
  },
  hero: {
    id: 'hero',
    name: '英雄模式',
    subtitle: '经典逆战 · 均衡挑战',
    hpMul: 1.48,
    speedMul: 1.06,
    goldMul: 1.0,
    techMul: 1.6,
    startGoldBonus: 0,
    color: '#fb923c',
  },
  inferno: {
    id: 'inferno',
    name: '炼狱模式',
    subtitle: '极限博弈 · 高额科技点',
    hpMul: 2.2,
    speedMul: 1.14,
    goldMul: 0.95,
    techMul: 2.5,
    startGoldBonus: 300,
    color: '#f43f5e',
  },
};

export interface SpawnGroup {
  type: EnemyType;
  count: number;
  interval: number; // 秒
  lane: 'left' | 'right' | 'both' | 'air' | 'sideLeft' | 'sideRight' | 'sideBoth';
  delay: number; // 相对本波开始的延迟秒数
}

export interface WaveConfig {
  wave: number;
  prepTime: number;
  bonusGold: number;
  banner?: string;
  dangerBanner?: boolean;
  groups: SpawnGroup[];
}

export const TOTAL_WAVES = 15;

export const WAVES: WaveConfig[] = [
  {
    wave: 1,
    prepTime: 18,
    bonusGold: 300,
    banner: '第 1 波：赛博格先遣队 — 铺减速卡钱，步枪补漏！',
    groups: [
      { type: 'cyborg', count: 8, interval: 1.15, lane: 'left', delay: 0.2 },
      { type: 'cyborg', count: 6, interval: 1.25, lane: 'right', delay: 4.5 },
    ],
  },
  {
    wave: 2,
    prepTime: 15,
    bonusGold: 340,
    groups: [
      { type: 'cyborg', count: 10, interval: 0.95, lane: 'both', delay: 0.2 },
      { type: 'hound', count: 6, interval: 0.85, lane: 'left', delay: 5.5 },
    ],
  },
  {
    wave: 3,
    prepTime: 15,
    bonusGold: 380,
    groups: [
      { type: 'hound', count: 10, interval: 0.72, lane: 'both', delay: 0.2 },
      { type: 'cyborg', count: 14, interval: 0.85, lane: 'both', delay: 3.5 },
    ],
  },
  {
    wave: 4,
    prepTime: 16,
    bonusGold: 440,
    banner: '第 4 波：盾剑赛博格与侧门出怪！快部署 88 磁暴塔堵路！',
    groups: [
      { type: 'cyborg', count: 14, interval: 0.78, lane: 'both', delay: 0.2 },
      { type: 'heavy', count: 4, interval: 2.6, lane: 'both', delay: 2.8 },
      { type: 'hound', count: 6, interval: 1.1, lane: 'sideBoth', delay: 4.5 },
    ],
  },
  {
    wave: 5,
    prepTime: 20,
    bonusGold: 520,
    banner: '⚠ 空袭警报！空间站飞碟来袭 — 在二楼防空平台架设防空导弹！',
    dangerBanner: true,
    groups: [
      { type: 'cyborg', count: 14, interval: 0.8, lane: 'both', delay: 0.2 },
      { type: 'fighter', count: 6, interval: 1.65, lane: 'air', delay: 3.5 },
      { type: 'heavy', count: 4, interval: 2.4, lane: 'both', delay: 6.5 },
    ],
  },
  {
    wave: 6,
    prepTime: 15,
    bonusGold: 560,
    groups: [
      { type: 'hound', count: 14, interval: 0.58, lane: 'sideBoth', delay: 0.2 },
      { type: 'heavy', count: 6, interval: 2.0, lane: 'both', delay: 3.0 },
      { type: 'fighter', count: 8, interval: 1.35, lane: 'air', delay: 5.0 },
    ],
  },
  {
    wave: 7,
    prepTime: 18,
    bonusGold: 640,
    banner: '⚠ 警告：自爆苦工从主门与侧门突袭！用死神猎手点杀或风墙吹退！',
    dangerBanner: true,
    groups: [
      { type: 'cyborg', count: 16, interval: 0.65, lane: 'both', delay: 0.2 },
      { type: 'bomber', count: 6, interval: 2.2, lane: 'sideBoth', delay: 2.5 },
      { type: 'fighter', count: 7, interval: 1.4, lane: 'air', delay: 6.0 },
    ],
  },
  {
    wave: 8,
    prepTime: 16,
    bonusGold: 700,
    banner: '第 8 波：大铁锤重装登场 — 注意照看 88 堵路塔血量！',
    groups: [
      { type: 'heavy', count: 8, interval: 1.7, lane: 'both', delay: 0.2 },
      { type: 'hammer', count: 4, interval: 3.4, lane: 'both', delay: 3.5 },
      { type: 'bomber', count: 6, interval: 2.0, lane: 'both', delay: 8.5 },
    ],
  },
  {
    wave: 9,
    prepTime: 18,
    bonusGold: 780,
    banner: '⚠ 重型攻击飞舰逼近 — 部署量子防御塔拦截反击炮弹！',
    dangerBanner: true,
    groups: [
      { type: 'fighter', count: 10, interval: 1.1, lane: 'air', delay: 0.2 },
      { type: 'gunship', count: 3, interval: 4.5, lane: 'air', delay: 3.2 },
      { type: 'hound', count: 16, interval: 0.52, lane: 'both', delay: 1.0 },
      { type: 'heavy', count: 8, interval: 1.6, lane: 'both', delay: 5.5 },
    ],
  },
  {
    wave: 10,
    prepTime: 17,
    bonusGold: 860,
    banner: '第 10 波：电磁干扰兵混编 — 量子护盾可免疫瘫痪！',
    groups: [
      { type: 'cyborg', count: 22, interval: 0.5, lane: 'both', delay: 0.2 },
      { type: 'emp', count: 6, interval: 2.5, lane: 'both', delay: 2.0 },
      { type: 'hammer', count: 6, interval: 2.6, lane: 'both', delay: 4.5 },
      { type: 'gunship', count: 3, interval: 4.2, lane: 'air', delay: 6.5 },
    ],
  },
  {
    wave: 11,
    prepTime: 16,
    bonusGold: 950,
    groups: [
      { type: 'hound', count: 24, interval: 0.42, lane: 'both', delay: 0.2 },
      { type: 'bomber', count: 10, interval: 1.5, lane: 'both', delay: 2.0 },
      { type: 'fighter', count: 14, interval: 0.9, lane: 'air', delay: 3.5 },
      { type: 'hammer', count: 6, interval: 2.4, lane: 'both', delay: 6.0 },
    ],
  },
  {
    wave: 12,
    prepTime: 16,
    bonusGold: 1050,
    banner: '第 12 波：双门狂潮 — 经济充足，速升 4 级分支进化！',
    groups: [
      { type: 'heavy', count: 14, interval: 1.15, lane: 'both', delay: 0.2 },
      { type: 'emp', count: 8, interval: 2.0, lane: 'both', delay: 2.5 },
      { type: 'gunship', count: 5, interval: 3.4, lane: 'air', delay: 3.0 },
      { type: 'bomber', count: 10, interval: 1.35, lane: 'both', delay: 7.0 },
    ],
  },
  {
    wave: 13,
    prepTime: 16,
    bonusGold: 1150,
    groups: [
      { type: 'cyborg', count: 28, interval: 0.4, lane: 'both', delay: 0.2 },
      { type: 'hammer', count: 10, interval: 1.9, lane: 'both', delay: 2.0 },
      { type: 'fighter', count: 16, interval: 0.78, lane: 'air', delay: 1.5 },
      { type: 'gunship', count: 5, interval: 3.0, lane: 'air', delay: 6.0 },
      { type: 'emp', count: 8, interval: 1.9, lane: 'both', delay: 8.0 },
    ],
  },
  {
    wave: 14,
    prepTime: 18,
    bonusGold: 1350,
    banner: '第 14 波：总攻前夜！守住这波即可迎战最终 BOSS！',
    dangerBanner: true,
    groups: [
      { type: 'hound', count: 26, interval: 0.36, lane: 'both', delay: 0.2 },
      { type: 'bomber', count: 14, interval: 1.1, lane: 'both', delay: 1.5 },
      { type: 'hammer', count: 12, interval: 1.65, lane: 'both', delay: 3.0 },
      { type: 'emp', count: 8, interval: 1.8, lane: 'both', delay: 5.0 },
      { type: 'gunship', count: 6, interval: 2.6, lane: 'air', delay: 3.5 },
    ],
  },
  {
    wave: 15,
    prepTime: 22,
    bonusGold: 1500,
    banner: '☠ 最终决战：《重装赛博领主》降临！集火胸口蓄力弱点！',
    dangerBanner: true,
    groups: [
      { type: 'boss', count: 1, interval: 1.0, lane: 'air', delay: 1.0 },
      { type: 'cyborg', count: 16, interval: 1.4, lane: 'both', delay: 4.0 },
      { type: 'fighter', count: 8, interval: 2.6, lane: 'air', delay: 10.0 },
      { type: 'bomber', count: 6, interval: 3.6, lane: 'both', delay: 16.0 },
    ],
  },
];

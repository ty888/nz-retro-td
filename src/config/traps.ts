export type TrapId =
  | 'aegis88'
  | 'titan98'
  | 'crynet'
  | 'flamer'
  | 'sentry'
  | 'skysam'
  | 'wallLaser'
  | 'windTox'
  | 'plasmaCeil'
  | 'qRepair';

export type SurfaceType = 'ground' | 'wall' | 'ceiling';

export type BranchKey = 'A' | 'B';

export interface TrapBranchDef {
  key: BranchKey;
  name: string;
  shortTag: string;
  color: string;
  desc: string;
}

export interface TrapConfig {
  id: TrapId;
  name: string;
  shortName: string;
  code: string;
  surface: SurfaceType;
  slotsCost: number;
  cost: number;
  upgradeCosts: [number, number, number];
  maxHp: number;
  range: number;
  fireRate: number;
  damage: number;
  blocksGround: boolean;
  canTargetAir: boolean;
  canTargetGround: boolean;
  color: string;
  accentColor: string;
  iconText: string;
  description: string;
  branches: [TrapBranchDef, TrapBranchDef];
}

export const TRAP_ORDER: TrapId[] = [
  'aegis88',
  'titan98',
  'crynet',
  'flamer',
  'sentry',
  'skysam',
  'wallLaser',
  'windTox',
  'plasmaCeil',
  'qRepair',
];

export const DEFAULT_LOADOUT: TrapId[] = [
  'aegis88',
  'titan98',
  'crynet',
  'skysam',
  'wallLaser',
  'qRepair',
];

export const TRAPS: Record<TrapId, TrapConfig> = {
  aegis88: {
    id: 'aegis88',
    name: '自修复磁暴塔',
    shortName: '88自修',
    code: '88-AEGIS',
    surface: 'ground',
    slotsCost: 2,
    cost: 1200,
    upgradeCosts: [900, 1400, 2200],
    maxHp: 1200,
    range: 4.8,
    fireRate: 1.0,
    damage: 34,
    blocksGround: true,
    canTargetAir: false,
    canTargetGround: true,
    color: '#38bdf8',
    accentColor: '#bae6fd',
    iconText: '88',
    description: '老版经典堵门神塔：厚血抗伤 + 持续自修复 + 近身磁暴电弧',
    branches: [
      {
        key: 'A',
        name: '磁暴阵列',
        shortTag: '阵列',
        color: '#38bdf8',
        desc: '经典原版分支！相邻 88 自动能量连线，电击伤害 +45%、自修效率 +40%',
      },
      {
        key: 'B',
        name: '泰坦壁垒',
        shortTag: '壁垒',
        color: '#facc15',
        desc: '护盾与血量大幅提升，减伤 35% 并反弹近战拆塔伤害',
      },
    ],
  },
  titan98: {
    id: 'titan98',
    name: '破坏者（大炮/98）',
    shortName: '98大炮',
    code: '98-CANNON',
    surface: 'ground',
    slotsCost: 2,
    cost: 1500,
    upgradeCosts: [1100, 1700, 2600],
    maxHp: 400,
    range: 21,
    fireRate: 0.72,
    damage: 102,
    blocksGround: false,
    canTargetAir: false,
    canTargetGround: true,
    color: '#f97316',
    accentColor: '#fed7aa',
    iconText: '98',
    description: '老版地面主力大炮：超远群伤炮击（近身 4.8m 内存在盲区）',
    branches: [
      {
        key: 'A',
        name: '歼灭者',
        shortTag: '歼灭',
        color: '#fb923c',
        desc: '经典原版分支！每次齐射 3 枚高爆炮弹，大范围轰炸怪海',
      },
      {
        key: 'B',
        name: '天启激光',
        shortTag: '天启',
        color: '#c084fc',
        desc: '彻底消除近身盲区！切换持续紫光锁定，越打越痛',
      },
    ],
  },
  crynet: {
    id: 'crynet',
    name: '减速陷阱',
    shortName: '减速',
    code: 'SLOW-PAD',
    surface: 'ground',
    slotsCost: 1,
    cost: 400,
    upgradeCosts: [500, 850, 1400],
    maxHp: 260,
    range: 2.35,
    fireRate: 2.5,
    damage: 6,
    blocksGround: false,
    canTargetAir: false,
    canTargetGround: true,
    color: '#22d3ee',
    accentColor: '#a5f3fc',
    iconText: '减',
    description: '降低移速 45% + 赏金印记（死亡额外 +25% 金币，经典卡钱神器）',
    branches: [
      {
        key: 'A',
        name: '弱化陷阱',
        shortTag: '弱化',
        color: '#a855f7',
        desc: '经典原版分支！弱化敌人承伤 +30%，赏金加成提升至 +45%',
      },
      {
        key: 'B',
        name: '冰霜速冻',
        shortTag: '冰冻',
        color: '#67e8f9',
        desc: '周期释放寒冰脉冲，短暂冻结经过的地面怪物',
      },
    ],
  },
  flamer: {
    id: 'flamer',
    name: '火焰发射器',
    shortName: '喷火器',
    code: 'FLAMER',
    surface: 'ground',
    slotsCost: 1,
    cost: 600,
    upgradeCosts: [550, 900, 1450],
    maxHp: 320,
    range: 7.5,
    fireRate: 2.4,
    damage: 28,
    blocksGround: false,
    canTargetAir: false,
    canTargetGround: true,
    color: '#ef4444',
    accentColor: '#fdba74',
    iconText: '火',
    description: '老版清怪神器：前方扇形持续喷射烈焰 AOE 并附带灼烧伤害',
    branches: [
      {
        key: 'A',
        name: '烈焰喷射',
        shortTag: '烈焰',
        color: '#f97316',
        desc: '射程扩展至 10m，火焰扇面更宽，清小怪与疾行犬极快',
      },
      {
        key: 'B',
        name: '地狱熔岩',
        shortTag: '熔岩',
        color: '#dc2626',
        desc: '高额持续灼烧 DPS 翻倍，持续融化重装盾兵与大铁锤',
      },
    ],
  },
  sentry: {
    id: 'sentry',
    name: '机枪哨兵',
    shortName: '机关枪',
    code: 'SENTRY-MG',
    surface: 'ground',
    slotsCost: 1,
    cost: 350,
    upgradeCosts: [420, 720, 1150],
    maxHp: 280,
    range: 15.5,
    fireRate: 4.2,
    damage: 14,
    blocksGround: false,
    canTargetAir: true,
    canTargetGround: true,
    color: '#94a3b8',
    accentColor: '#fde047',
    iconText: '枪',
    description: '老版最便宜高射速过渡塔，地面与低空目标通吃',
    branches: [
      {
        key: 'A',
        name: '加特林哨兵',
        shortTag: '加特林',
        color: '#facc15',
        desc: '六管旋转加速扫射，射速翻倍疯狂压制小怪潮',
      },
      {
        key: 'B',
        name: '穿甲狙击塔',
        shortTag: '狙击',
        color: '#38bdf8',
        desc: '超远 26m 射程高单发穿甲弹，专克精英与飞碟',
      },
    ],
  },
  skysam: {
    id: 'skysam',
    name: '防空导弹',
    shortName: '防空炮',
    code: 'SKY-SAM',
    surface: 'ground',
    slotsCost: 1,
    cost: 800,
    upgradeCosts: [700, 1150, 1800],
    maxHp: 260,
    range: 38,
    fireRate: 0.92,
    damage: 92,
    blocksGround: false,
    canTargetAir: true,
    canTargetGround: false,
    color: '#65a30d',
    accentColor: '#facc15',
    iconText: '空',
    description: '老版对空专武，架在二楼/高台打飞碟与战舰，需旁边放维修站保护',
    branches: [
      {
        key: 'A',
        name: '蜂群追踪弹',
        shortTag: '蜂群',
        color: '#fb923c',
        desc: '每次齐射 4 枚迷你追踪导弹，横扫成群飞碟',
      },
      {
        key: 'B',
        name: '穿甲重防空',
        shortTag: '穿甲',
        color: '#facc15',
        desc: '超重型破甲飞弹，对飞舰造成 2.8 倍爆发伤害',
      },
    ],
  },
  wallLaser: {
    id: 'wallLaser',
    name: '激光发射器',
    shortName: '电墙',
    code: 'W-LASER',
    surface: 'wall',
    slotsCost: 1,
    cost: 700,
    upgradeCosts: [650, 1050, 1650],
    maxHp: 300,
    range: 10.5,
    fireRate: 1.8,
    damage: 36,
    blocksGround: false,
    canTargetAir: false,
    canTargetGround: true,
    color: '#f43f5e',
    accentColor: '#fda4af',
    iconText: '电',
    description: '初代墙面主力；走廊两侧正对放置自动触发「交叉共振 +40% 伤害」',
    branches: [
      {
        key: 'A',
        name: '穿透灼烧墙',
        shortTag: '穿透',
        color: '#fb7185',
        desc: '粗壮高能光束贯穿整条走廊，伤害提升 35%',
      },
      {
        key: 'B',
        name: '连锁电弧网',
        shortTag: '电弧',
        color: '#c084fc',
        desc: '命中后向周围地面目标弹射高压电弧',
      },
    ],
  },
  windTox: {
    id: 'windTox',
    name: '狂风陷阱',
    shortName: '风墙',
    code: 'WIND-TOX',
    surface: 'wall',
    slotsCost: 1,
    cost: 800,
    upgradeCosts: [680, 1100, 1750],
    maxHp: 300,
    range: 9.8,
    fireRate: 0.48,
    damage: 18,
    blocksGround: false,
    canTargetAir: false,
    canTargetGround: true,
    color: '#2dd4bf',
    accentColor: '#5eead4',
    iconText: '风',
    description: '强力吹飞并击退地面怪，将自爆苦工阻截在电墙杀伤区内',
    branches: [
      {
        key: 'A',
        name: '毒煞风盾',
        shortTag: '毒煞',
        color: '#4ade80',
        desc: '吹风附加剧毒雾气，造成持续高额毒素伤害',
      },
      {
        key: 'B',
        name: '飓风压制',
        shortTag: '飓风',
        color: '#22d3ee',
        desc: '击退力度 +65%，连大铁锤重装也会被吹退',
      },
    ],
  },
  plasmaCeil: {
    id: 'plasmaCeil',
    name: '聚能炮',
    shortName: '聚能炮',
    code: 'PLASMA-C',
    surface: 'ceiling',
    slotsCost: 2,
    cost: 1400,
    upgradeCosts: [1050, 1650, 2500],
    maxHp: 360,
    range: 21,
    fireRate: 0.85,
    damage: 112,
    blocksGround: false,
    canTargetAir: true,
    canTargetGround: true,
    color: '#6366f1',
    accentColor: '#c7d2fe',
    iconText: '聚',
    description: '天花板重型大炮，俯瞰轰击地面重甲并兼顾对空补刀',
    branches: [
      {
        key: 'A',
        name: '多管连发炮',
        shortTag: '连发',
        color: '#38bdf8',
        desc: '射速翻倍并附加小范围电浆溅射，强力压制怪海',
      },
      {
        key: 'B',
        name: '轨道破甲炮',
        shortTag: '破甲',
        color: '#e879f9',
        desc: '极高单发穿甲伤害，对重装/BOSS 造成额外 50% 破甲伤',
      },
    ],
  },
  qRepair: {
    id: 'qRepair',
    name: '维修站',
    shortName: '维修站',
    code: 'REPAIR-S',
    surface: 'ground',
    slotsCost: 1,
    cost: 700,
    upgradeCosts: [600, 1000, 1650],
    maxHp: 440,
    range: 10.5,
    fireRate: 1.5,
    damage: 0,
    blocksGround: false,
    canTargetAir: false,
    canTargetGround: false,
    color: '#4ade80',
    accentColor: '#86efac',
    iconText: '修',
    description: '老版必备后勤维修站！自动治疗周围陷阱，保 88 与防空炮生命线',
    branches: [
      {
        key: 'A',
        name: '聚能维修站',
        shortTag: '聚能修',
        color: '#4ade80',
        desc: '治疗范围扩大至 15.5m，每秒维修量翻倍',
      },
      {
        key: 'B',
        name: '量子防御塔',
        shortTag: '量子塔',
        color: '#22d3ee',
        desc: '经典进阶分支！拦截飞舰/BOSS炮弹 + 周围减伤30%并免疫 EMP',
      },
    ],
  },
};

export function getTrapLevelMultipliers(level: number): { hpMul: number; dmgMul: number; rateMul: number } {
  switch (level) {
    case 2:
      return { hpMul: 1.38, dmgMul: 1.42, rateMul: 1.08 };
    case 3:
      return { hpMul: 1.85, dmgMul: 1.98, rateMul: 1.18 };
    case 4:
      return { hpMul: 2.55, dmgMul: 2.8, rateMul: 1.32 };
    default:
      return { hpMul: 1.0, dmgMul: 1.0, rateMul: 1.0 };
  }
}

export const SURFACE_LABELS: Record<SurfaceType, string> = {
  ground: '地面',
  wall: '墙面',
  ceiling: '顶棚',
};

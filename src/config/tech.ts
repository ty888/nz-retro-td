import { DifficultyId } from './waves';

export type TechId = 'startGold' | 'slotCap' | 'refundRate' | 'weaponDmg' | 'ultCharge';

export interface TechDef {
  id: TechId;
  name: string;
  desc: string;
  maxLevel: number;
  costs: number[];
  valueText: (lv: number) => string;
}

export const TECH_DEFS: TechDef[] = [
  {
    id: 'startGold',
    name: '启动资金',
    desc: '开局额外携带的金币数量',
    maxLevel: 5,
    costs: [3, 5, 8, 12, 16],
    valueText: (lv) => `+${lv * 300}G`,
  },
  {
    id: 'slotCap',
    name: '陷阱扩容',
    desc: '提升单局可部署的陷阱格上限（基础 50 格）',
    maxLevel: 5,
    costs: [4, 7, 10, 14, 18],
    valueText: (lv) => `${50 + lv * 2} 格`,
  },
  {
    id: 'refundRate',
    name: '资金回流',
    desc: '拆除陷阱返还造价比例（满级 100% 无损回收）',
    maxLevel: 2,
    costs: [6, 12],
    valueText: (lv) => `${80 + lv * 10}%`,
  },
  {
    id: 'weaponDmg',
    name: '武器精炼',
    desc: '脉冲猎手步枪与龙息霰弹伤害提升',
    maxLevel: 5,
    costs: [3, 6, 9, 13, 17],
    valueText: (lv) => `+${lv * 12}%`,
  },
  {
    id: 'ultCharge',
    name: '狂热蓄能',
    desc: '击杀怪物时 V 键狂热超载能量充能效率',
    maxLevel: 4,
    costs: [4, 7, 11, 15],
    valueText: (lv) => `+${lv * 15}%`,
  },
];

export interface SaveData {
  techPoints: number;
  techLevels: Record<TechId, number>;
  bestWave: number;
  wins: Record<DifficultyId, number>;
}

const SAVE_KEY = 'nz_retro_td_save_v1';

export function createDefaultSave(): SaveData {
  return {
    techPoints: 6, // 赠送初始科技点方便体验
    techLevels: {
      startGold: 0,
      slotCap: 0,
      refundRate: 0,
      weaponDmg: 0,
      ultCharge: 0,
    },
    bestWave: 0,
    wins: { normal: 0, hero: 0, inferno: 0 },
  };
}

export function loadSaveData(): SaveData {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createDefaultSave();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const def = createDefaultSave();
    return {
      techPoints: typeof parsed.techPoints === 'number' ? parsed.techPoints : def.techPoints,
      techLevels: {
        startGold: parsed.techLevels?.startGold ?? 0,
        slotCap: parsed.techLevels?.slotCap ?? 0,
        refundRate: parsed.techLevels?.refundRate ?? 0,
        weaponDmg: parsed.techLevels?.weaponDmg ?? 0,
        ultCharge: parsed.techLevels?.ultCharge ?? 0,
      },
      bestWave: typeof parsed.bestWave === 'number' ? parsed.bestWave : 0,
      wins: {
        normal: parsed.wins?.normal ?? 0,
        hero: parsed.wins?.hero ?? 0,
        inferno: parsed.wins?.inferno ?? 0,
      },
    };
  } catch {
    return createDefaultSave();
  }
}

export function persistSaveData(data: SaveData): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    // 忽略存储异常
  }
}

export function getTechBonuses(save: SaveData) {
  return {
    startGold: 2200 + save.techLevels.startGold * 300,
    slotCap: 50 + save.techLevels.slotCap * 2,
    refundRate: 0.8 + save.techLevels.refundRate * 0.1,
    weaponDmgMul: 1 + save.techLevels.weaponDmg * 0.12,
    ultChargeMul: 1 + save.techLevels.ultCharge * 0.15,
  };
}

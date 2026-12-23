export type MapId = 'spaceStation' | 'allianceTower' | 'roseManor' | 'ancientTomb';

export interface MapConfig {
  id: MapId;
  name: string;
  englishName: string;
  yearTag: string;
  radarTitle: string;
  description: string;
  features: string[];
  accentColor: string;
  hasSidePortals: boolean;
  startGoldBonus: number;
  hpMul: number;
  speedMul: number;
  goldMul: number;
  techMul: number;
  // 场景氛围配色
  clearColor: number;
  fogColor: number;
  fogDensity: number;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  dirColor: number;
  dirIntensity: number;
  fillColor: number;
  fillIntensity: number;
}

export const MAP_ORDER: MapId[] = ['spaceStation', 'allianceTower', 'roseManor', 'ancientTomb'];

export const MAPS: Record<MapId, MapConfig> = {
  spaceStation: {
    id: 'spaceStation',
    name: '空间站',
    englishName: 'SPACE STATION',
    yearTag: '2014 经典',
    radarTitle: 'SPACE STATION // 空间站',
    description: '单人 5 口（3 地 + 2 空）：左右正门绕双独立中台 90° 内折 + 中路透明玻璃直道汇入双立柱主防区 + 两侧二楼防空平台。',
    features: ['双翼绕中台', '玻璃中路', '二楼防空台', '双高空飞碟'],
    accentColor: '#38bdf8',
    hasSidePortals: true,
    startGoldBonus: 0,
    hpMul: 1.0,
    speedMul: 1.0,
    goldMul: 1.0,
    techMul: 1.0,
    clearColor: 0x050b18,
    fogColor: 0x0c1930,
    fogDensity: 0.0042,
    hemiSky: 0xf0f9ff,
    hemiGround: 0x3b4d6b,
    hemiIntensity: 1.35,
    dirColor: 0xffffff,
    dirIntensity: 1.45,
    fillColor: 0x93c5fd,
    fillIntensity: 0.55,
  },
  allianceTower: {
    id: 'allianceTower',
    name: '联盟大厦',
    englishName: 'ALLIANCE TOWER',
    yearTag: '2013 首图',
    radarTitle: 'ALLIANCE TOWER // 联盟大厦',
    description: '单人 4 口（3 地 + 1 空）：正门大拱门 + 东西外廊 90° 折弯三路一口袋合流 + 中央监控大台俯瞰左右夹道电墙。',
    features: ['大拱门三路', '中央监控台', '夹道电墙', '开局 +200G'],
    accentColor: '#22d3ee',
    hasSidePortals: false,
    startGoldBonus: 200,
    hpMul: 0.95,
    speedMul: 1.0,
    goldMul: 1.0,
    techMul: 1.0,
    clearColor: 0x07101f,
    fogColor: 0x0d1b33,
    fogDensity: 0.0052,
    hemiSky: 0xbfdbfe,
    hemiGround: 0x1e293b,
    hemiIntensity: 1.15,
    dirColor: 0xe0f2fe,
    dirIntensity: 1.35,
    fillColor: 0x38bdf8,
    fillIntensity: 0.55,
  },
  roseManor: {
    id: 'roseManor',
    name: '蔷薇庄园',
    englishName: 'ROSE MANOR',
    yearTag: '2014 人气',
    radarTitle: 'ROSE MANOR // 蔷薇庄园',
    description: '单人 5 口（4 地 + 1 空）：一楼喷泉对称双正门绕花墙 → 东西双翼宽石阶上二楼 → W9 二楼上层门阶口合流二楼核心。',
    features: ['喷泉双正门', '双翼石阶', '二楼正殿核心', '科技点 ×1.2'],
    accentColor: '#fb7185',
    hasSidePortals: true,
    startGoldBonus: 100,
    hpMul: 1.08,
    speedMul: 1.02,
    goldMul: 1.08,
    techMul: 1.2,
    clearColor: 0x090c1c,
    fogColor: 0x141328,
    fogDensity: 0.0058,
    hemiSky: 0xc7d2fe,
    hemiGround: 0x3b232a,
    hemiIntensity: 1.08,
    dirColor: 0xfde68a,
    dirIntensity: 1.18,
    fillColor: 0xf43f5e,
    fillIntensity: 0.38,
  },
  ancientTomb: {
    id: 'ancientTomb',
    name: '古墓魔影',
    englishName: 'ANCIENT TOMB',
    yearTag: '2014 地宫',
    radarTitle: 'ANCIENT TOMB // 古墓魔影',
    description: '单人 6 口（4 地 + 2 空）：核心回归底层一楼！双 L 墓道绕中央石砌大高台，W9 二楼侧门下楼梯四路总合流。',
    features: ['底层一楼核心', '中央大高台', '二楼下楼梯', '金币 +15% · 科技 ×1.3'],
    accentColor: '#34d399',
    hasSidePortals: true,
    startGoldBonus: 150,
    hpMul: 1.12,
    speedMul: 1.06,
    goldMul: 1.15,
    techMul: 1.3,
    clearColor: 0x060f0d,
    fogColor: 0x0a1c17,
    fogDensity: 0.0068,
    hemiSky: 0xa7f3d0,
    hemiGround: 0x292524,
    hemiIntensity: 1.0,
    dirColor: 0xfef3c7,
    dirIntensity: 1.2,
    fillColor: 0x10b981,
    fillIntensity: 0.45,
  },
};

import * as THREE from 'three';
import { MapId } from '../config/maps';

export type PathKey =
  | 'left'
  | 'right'
  | 'center'
  | 'sideLeft'
  | 'sideRight'
  | 'upperLeft'
  | 'upperRight'
  | 'air'
  | 'airLeft'
  | 'airRight'
  | 'boss';

export interface SolidBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  minY: number;
  maxY: number;
}

export interface WalkableSlab {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  y: number;
}

export interface RampDef {
  minX: number;
  maxX: number;
  zStart: number;
  zEnd: number;
  yStart: number;
  yEnd: number;
}

export interface BlockDef {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  role: 'wall' | 'platform' | 'pillar' | 'trim' | 'glass' | 'balcony' | 'fountain';
}

export interface PortalDef {
  pos: THREE.Vector3;
  rotY: number;
  scale: number;
  kind: 'main' | 'side' | 'upper';
}

export interface MapBlueprint {
  id: MapId;
  corePos: THREE.Vector3;
  playerSpawn: THREE.Vector3;
  portals: PortalDef[];
  airPortalXs: number[];
  paths: Record<PathKey, THREE.Vector3[]>;
  radarPaths: THREE.Vector3[][];
  radarAirPaths?: THREE.Vector3[][];
  blocks: BlockDef[];
  walkables: WalkableSlab[];
  ramps: RampDef[];
  solids: SolidBox[];
  groundSlots: Array<{ x: number; y: number; z: number; lane: 'left' | 'right' | 'center' }>;
  wallSlots: Array<{ x: number; y: number; z: number; nx: number; lane: 'left' | 'right' | 'center'; pairKey?: string }>;
  ceilingSlots: Array<{ x: number; y: number; z: number; lane: 'left' | 'right' | 'center' }>;
  trussZs: number[];
}

const P = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/**
 * 1. 空间站（单人精简版 · 5 出怪口：3 地 + 2 空 · 一楼后方核心）
 * - 左/右正门绕过双独立中台 -> 90° 内折穿过对置电墙窄廊 -> 核心前双立柱主防区合流
 * - 中路半透明玻璃直道直扑核心前广场（W4 开启，BOSS 主路线）
 * - 东西二楼宽阔防空平台（南坡 2 秒可达）拦截双线高空飞碟
 */
function buildSpaceStationBlueprint(): MapBlueprint {
  const leftPath = [P(-14.2, 0, -25.5), P(-14.2, 0, 11), P(-5.2, 0, 11), P(-4.5, 0, 18), P(0, 0, 24)];
  const rightPath = [P(14.2, 0, -25.5), P(14.2, 0, 11), P(5.2, 0, 11), P(4.5, 0, 18), P(0, 0, 24)];
  const centerPath = [P(0, 0, -25.5), P(0, 0, 24)];
  const airL = [P(-10, 8.2, -28.5), P(-10, 8.2, 16), P(0, 8.2, 24)];
  const airR = [P(10, 8.2, -28.5), P(10, 8.2, 16), P(0, 8.2, 24)];

  const groundSlots: MapBlueprint['groundSlots'] = [];
  // 左右外廊地面位
  for (const z of [-16, -12, -8, -4, 0, 4, 8]) {
    groundSlots.push({ x: -14.2, y: 0.02, z, lane: 'left' });
    groundSlots.push({ x: 14.2, y: 0.02, z, lane: 'right' });
  }
  // 90° 内折汇聚带
  for (const x of [-14.2, -10.8, -7.4]) {
    groundSlots.push({ x, y: 0.02, z: 11, lane: 'left' });
    groundSlots.push({ x: -x, y: 0.02, z: 11, lane: 'right' });
  }
  // 中路透明玻璃直道
  for (const z of [-15, -11, -7, -3, 1, 5, 9]) {
    groundSlots.push({ x: -3.0, y: 0.06, z, lane: 'center' });
    groundSlots.push({ x: 3.0, y: 0.06, z, lane: 'center' });
  }
  // 单人主防区：核心前双立柱广场（三路合流）
  for (const z of [14, 17, 20]) {
    for (const x of [-3.6, 0, 3.6]) {
      groundSlots.push({ x, y: 0.02, z, lane: 'center' });
    }
  }
  // 左右独立中台顶面（y = 4.22，高台狙击/炮位）
  for (const z of [-11, -7, -3, 1, 5]) {
    groundSlots.push({ x: -8.8, y: 4.22, z, lane: 'left' });
    groundSlots.push({ x: 8.8, y: 4.22, z, lane: 'right' });
  }
  // 东西二楼宽阔防空平台（y = 4.22）
  for (const z of [-14, -10.5, -7, -3.5, 0, 3.5, 7, 10.5]) {
    groundSlots.push({ x: -20.4, y: 4.22, z, lane: 'left' });
    groundSlots.push({ x: 20.4, y: 4.22, z, lane: 'right' });
  }

  const wallSlots: MapBlueprint['wallSlots'] = [];
  // 外廊对置共振墙（中台外壁 x = ±11.2 <-> 二楼平台下隔墙 x = ±16.9）
  for (const z of [-12, -5, 2]) {
    wallSlots.push({ x: -11.2, y: 2.05, z, nx: -1, lane: 'left', pairKey: `SS_L_${z}` });
    wallSlots.push({ x: -16.9, y: 2.05, z, nx: 1, lane: 'left', pairKey: `SS_L_${z}` });
    wallSlots.push({ x: 11.2, y: 2.05, z, nx: 1, lane: 'right', pairKey: `SS_R_${z}` });
    wallSlots.push({ x: 16.9, y: 2.05, z, nx: -1, lane: 'right', pairKey: `SS_R_${z}` });
  }
  // 中路玻璃通道对置共振墙（中台内壁 x = ±6.4）
  for (const z of [-10, -3, 4]) {
    wallSlots.push({ x: -6.4, y: 2.05, z, nx: 1, lane: 'center', pairKey: `SS_C_${z}` });
    wallSlots.push({ x: 6.4, y: 2.05, z, nx: -1, lane: 'center', pairKey: `SS_C_${z}` });
  }

  const ceilingSlots: MapBlueprint['ceilingSlots'] = [];
  for (const z of [-12, -2, 8, 16]) {
    for (const x of [-12, 0, 12]) {
      ceilingSlots.push({ x, y: 10.2, z, lane: x < -4 ? 'left' : x > 4 ? 'right' : 'center' });
    }
  }

  return {
    id: 'spaceStation',
    corePos: P(0, 0, 24),
    playerSpawn: P(0, 0, 18.5),
    portals: [
      { pos: P(-14.2, 0, -26.5), rotY: 0, scale: 0.94, kind: 'main' },
      { pos: P(0, 0, -26.5), rotY: 0, scale: 1.0, kind: 'main' },
      { pos: P(14.2, 0, -26.5), rotY: 0, scale: 0.94, kind: 'main' },
    ],
    airPortalXs: [-10, 10],
    paths: {
      left: leftPath,
      right: rightPath,
      center: centerPath,
      sideLeft: leftPath,
      sideRight: rightPath,
      upperLeft: leftPath,
      upperRight: rightPath,
      air: [P(-10, 8.2, -28.5), P(-10, 8.2, 16), P(0, 8.2, 24)],
      airLeft: airL,
      airRight: airR,
      boss: centerPath,
    },
    radarPaths: [leftPath, rightPath, centerPath],
    radarAirPaths: [airL, airR],
    blocks: [
      // 中路半透明玻璃直道
      { x: 0, y: 0.04, z: -3, w: 11.4, h: 0.08, d: 38, role: 'glass' },
      // 左右两座独立中台（强迫外廊 90° 内折，顶面 y=4.2）
      { x: -8.8, y: 2.1, z: -4, w: 4.6, h: 4.2, d: 22, role: 'platform' },
      { x: -8.8, y: 4.12, z: -4, w: 4.8, h: 0.24, d: 22.2, role: 'trim' },
      { x: 8.8, y: 2.1, z: -4, w: 4.6, h: 4.2, d: 22, role: 'platform' },
      { x: 8.8, y: 4.12, z: -4, w: 4.8, h: 0.24, d: 22.2, role: 'trim' },
      // 核心前双立柱
      { x: -7.2, y: 2.75, z: 17.5, w: 1.8, h: 5.5, d: 1.8, role: 'pillar' },
      { x: 7.2, y: 2.75, z: 17.5, w: 1.8, h: 5.5, d: 1.8, role: 'pillar' },
      // 东西二楼宽阔防空平台
      { x: -20.4, y: 3.92, z: -3, w: 6.0, h: 0.56, d: 30, role: 'balcony' },
      { x: 20.4, y: 3.92, z: -3, w: 6.0, h: 0.56, d: 30, role: 'balcony' },
      // 平台下外隔墙
      { x: -17.4, y: 2.0, z: -3, w: 0.8, h: 4.0, d: 30, role: 'wall' },
      { x: 17.4, y: 2.0, z: -3, w: 0.8, h: 4.0, d: 30, role: 'wall' },
    ],
    walkables: [
      { minX: -23.4, maxX: -17.4, minZ: -18, maxZ: 12, y: 4.2 },
      { minX: 17.4, maxX: 23.4, minZ: -18, maxZ: 12, y: 4.2 },
    ],
    ramps: [
      { minX: -23.2, maxX: -17.6, zStart: 12, zEnd: 18, yStart: 4.2, yEnd: 0 },
      { minX: 17.6, maxX: 23.2, zStart: 12, zEnd: 18, yStart: 4.2, yEnd: 0 },
    ],
    solids: [
      { minX: -11.1, maxX: -6.5, minZ: -15, maxZ: 7, minY: 0, maxY: 4.2 },
      { minX: 6.5, maxX: 11.1, minZ: -15, maxZ: 7, minY: 0, maxY: 4.2 },
      { minX: -17.8, maxX: -17.0, minZ: -18, maxZ: 12, minY: 0, maxY: 4.0 },
      { minX: 17.0, maxX: 17.8, minZ: -18, maxZ: 12, minY: 0, maxY: 4.0 },
      { minX: -8.1, maxX: -6.3, minZ: 16.6, maxZ: 18.4, minY: 0, maxY: 5.5 },
      { minX: 6.3, maxX: 8.1, minZ: 16.6, maxZ: 18.4, minY: 0, maxY: 5.5 },
    ],
    groundSlots,
    wallSlots,
    ceilingSlots,
    trussZs: [-12, -2, 8, 16],
  };
}

/**
 * 2. 联盟大厦（单人精简版 · 4 出怪口：3 地 + 1 空 · 一楼后方核心）
 * - 正门大拱门（W1）+ 东西外廊 90° 折弯（W4）三路一口袋汇入中央十字交汇广场
 * - 后方矗立中央监控大台（2F，带南北坡），迫使地面怪分走两侧狭窄电墙夹道
 * - 单线中央高空航道直越中央大台，站在大台俯瞰三路+夹道+防空
 */
function buildAllianceTowerBlueprint(): MapBlueprint {
  const leftPath = [P(0, 0, -25.5), P(0, 0, -10), P(-9.8, 0, -6), P(-9.8, 0, 15.5), P(-4.5, 0, 20.5), P(0, 0, 24)];
  const rightPath = [P(0, 0, -25.5), P(0, 0, -10), P(9.8, 0, -6), P(9.8, 0, 15.5), P(4.5, 0, 20.5), P(0, 0, 24)];
  const sideLeft = [P(-21.2, 0, -18), P(-17.8, 0, -18), P(-17.8, 0, -10), P(-4, 0, -10), P(-9.8, 0, -6), P(-9.8, 0, 15.5), P(-4.5, 0, 20.5), P(0, 0, 24)];
  const sideRight = [P(21.2, 0, -18), P(17.8, 0, -18), P(17.8, 0, -10), P(4, 0, -10), P(9.8, 0, -6), P(9.8, 0, 15.5), P(4.5, 0, 20.5), P(0, 0, 24)];
  const airPath = [P(0, 8.4, -28.5), P(0, 8.4, 24)];

  const groundSlots: MapBlueprint['groundSlots'] = [];
  // 前厅拱门后中央十字交汇广场（单人主防区）
  for (const z of [-13, -10, -7]) {
    for (const x of [-6, -3, 0, 3, 6]) {
      if (z === -7 && x === 0) continue; // 为中央大台北坡入口留空间
      groundSlots.push({ x, y: 0.02, z, lane: x < -1 ? 'left' : x > 1 ? 'right' : 'center' });
    }
  }
  // 左右夹道地面位
  for (const z of [0, 3.5, 7, 10.5, 14]) {
    groundSlots.push({ x: -9.8, y: 0.02, z, lane: 'left' });
    groundSlots.push({ x: 9.8, y: 0.02, z, lane: 'right' });
  }
  // 核心前缓冲广场
  for (const x of [-4.5, 0, 4.5]) {
    groundSlots.push({ x, y: 0.02, z: 19.5, lane: 'center' });
  }
  // 中央监控大台顶面（y = 4.22，满编 98 + 防空）
  for (const z of [1.5, 5, 8.5, 11.5]) {
    groundSlots.push({ x: -3.2, y: 4.22, z, lane: 'center' });
    groundSlots.push({ x: 3.2, y: 4.22, z, lane: 'center' });
  }
  // 东西观景副台顶面（y = 4.22）
  for (const z of [1.5, 5, 8.5, 11.5]) {
    groundSlots.push({ x: -19.6, y: 4.22, z, lane: 'left' });
    groundSlots.push({ x: 19.6, y: 4.22, z, lane: 'right' });
  }

  const wallSlots: MapBlueprint['wallSlots'] = [];
  // 左右夹道对置共振电墙（中央大台外壁 x = ±5.7 <-> 夹道外隔墙 x = ±13.9）
  for (const z of [1, 6.5, 12]) {
    wallSlots.push({ x: -5.7, y: 2.05, z, nx: -1, lane: 'left', pairKey: `AT_L_${z}` });
    wallSlots.push({ x: -13.9, y: 2.05, z, nx: 1, lane: 'left', pairKey: `AT_L_${z}` });
    wallSlots.push({ x: 5.7, y: 2.05, z, nx: 1, lane: 'right', pairKey: `AT_R_${z}` });
    wallSlots.push({ x: 13.9, y: 2.05, z, nx: -1, lane: 'right', pairKey: `AT_R_${z}` });
  }

  const ceilingSlots: MapBlueprint['ceilingSlots'] = [];
  for (const z of [-10, 6.5, 16]) {
    for (const x of [-10, 0, 10]) {
      ceilingSlots.push({ x, y: 10.2, z, lane: x < -2 ? 'left' : x > 2 ? 'right' : 'center' });
    }
  }

  return {
    id: 'allianceTower',
    corePos: P(0, 0, 24),
    playerSpawn: P(0, 4.2, 6.5),
    portals: [
      { pos: P(0, 0, -26.5), rotY: 0, scale: 1.04, kind: 'main' },
      { pos: P(-22.4, 0, -18), rotY: Math.PI / 2, scale: 0.78, kind: 'side' },
      { pos: P(22.4, 0, -18), rotY: -Math.PI / 2, scale: 0.78, kind: 'side' },
    ],
    airPortalXs: [0],
    paths: {
      left: leftPath,
      right: rightPath,
      center: leftPath,
      sideLeft,
      sideRight,
      upperLeft: sideLeft,
      upperRight: sideRight,
      air: airPath,
      airLeft: airPath,
      airRight: airPath,
      boss: leftPath,
    },
    radarPaths: [leftPath, rightPath, sideLeft, sideRight],
    radarAirPaths: [airPath],
    blocks: [
      // 前厅大拱门左右隔墙 + 顶部横梁
      { x: -11.5, y: 2.1, z: -17, w: 11.0, h: 4.2, d: 1.4, role: 'wall' },
      { x: 11.5, y: 2.1, z: -17, w: 11.0, h: 4.2, d: 1.4, role: 'wall' },
      { x: 0, y: 4.9, z: -17, w: 12.6, h: 1.2, d: 1.6, role: 'trim' },
      // 中央监控大台（2F）
      { x: 0, y: 2.1, z: 6.5, w: 11.2, h: 4.2, d: 14.0, role: 'platform' },
      { x: 0, y: 4.12, z: 6.5, w: 11.4, h: 0.24, d: 14.2, role: 'trim' },
      // 两侧夹道外隔墙
      { x: -14.8, y: 2.1, z: 6.5, w: 1.6, h: 4.2, d: 14.0, role: 'wall' },
      { x: 14.8, y: 2.1, z: 6.5, w: 1.6, h: 4.2, d: 14.0, role: 'wall' },
      // 东西观景副台（2F）
      { x: -19.6, y: 2.1, z: 6.5, w: 7.4, h: 4.2, d: 14.0, role: 'balcony' },
      { x: 19.6, y: 2.1, z: 6.5, w: 7.4, h: 4.2, d: 14.0, role: 'balcony' },
    ],
    walkables: [
      { minX: -5.6, maxX: 5.6, minZ: -0.5, maxZ: 13.5, y: 4.2 },
      { minX: -23.3, maxX: -15.9, minZ: -0.5, maxZ: 13.5, y: 4.2 },
      { minX: 15.9, maxX: 23.3, minZ: -0.5, maxZ: 13.5, y: 4.2 },
    ],
    ramps: [
      // 中央大台北坡 & 南坡
      { minX: -2.8, maxX: 2.8, zStart: -5.5, zEnd: -0.5, yStart: 0, yEnd: 4.2 },
      { minX: -2.8, maxX: 2.8, zStart: 13.5, zEnd: 18.5, yStart: 4.2, yEnd: 0 },
      // 东西观景副台南坡
      { minX: -22.2, maxX: -17.0, zStart: 13.5, zEnd: 18.5, yStart: 4.2, yEnd: 0 },
      { minX: 17.0, maxX: 22.2, zStart: 13.5, zEnd: 18.5, yStart: 4.2, yEnd: 0 },
    ],
    solids: [
      { minX: -17.0, maxX: -6.0, minZ: -17.7, maxZ: -16.3, minY: 0, maxY: 4.2 },
      { minX: 6.0, maxX: 17.0, minZ: -17.7, maxZ: -16.3, minY: 0, maxY: 4.2 },
      { minX: -15.6, maxX: -14.0, minZ: -0.5, maxZ: 13.5, minY: 0, maxY: 4.2 },
      { minX: 14.0, maxX: 15.6, minZ: -0.5, maxZ: 13.5, minY: 0, maxY: 4.2 },
    ],
    groundSlots,
    wallSlots,
    ceilingSlots,
    trussZs: [-10, 6.5, 16],
  };
}

/**
 * 3. 蔷薇庄园（单人精简版 · 5 出怪口：4 地 + 1 空 · 二楼正殿核心）
 * - 一楼对称双正门绕中庭蔷薇喷泉与内庭花墙 -> 沿东西双翼宽石阶爬升上二楼
 * - W9 开启二楼左右上层门，直接与双石阶顶端汇入同一条二楼正殿回廊
 * - 中庭单线高空飞碟（W7 起）越过喷泉直扑二楼正殿核心
 */
function buildRoseManorBlueprint(): MapBlueprint {
  const leftPath = [P(-11.5, 0, -25.5), P(-11.5, 0, -10), P(-14.5, 0, -2), P(-14.5, 4.2, 8), P(-14.5, 4.2, 14.5), P(-8.5, 4.2, 19.5), P(0, 4.2, 24)];
  const rightPath = [P(11.5, 0, -25.5), P(11.5, 0, -10), P(14.5, 0, -2), P(14.5, 4.2, 8), P(14.5, 4.2, 14.5), P(8.5, 4.2, 19.5), P(0, 4.2, 24)];
  const upperLeft = [P(-21.2, 4.2, 12.5), P(-14.5, 4.2, 14.5), P(-8.5, 4.2, 19.5), P(0, 4.2, 24)];
  const upperRight = [P(21.2, 4.2, 12.5), P(14.5, 4.2, 14.5), P(8.5, 4.2, 19.5), P(0, 4.2, 24)];
  const airPath = [P(0, 10.6, -28.5), P(0, 10.6, 24)];

  const groundSlots: MapBlueprint['groundSlots'] = [];
  // 一楼左右正门堵门区
  for (const z of [-21, -17.5, -14, -10.5]) {
    groundSlots.push({ x: -11.5, y: 0.02, z, lane: 'left' });
    groundSlots.push({ x: 11.5, y: 0.02, z, lane: 'right' });
  }
  // 一楼石阶前缓冲带
  for (const x of [-14.5, -10.5]) {
    groundSlots.push({ x, y: 0.02, z: -5.5, lane: 'left' });
    groundSlots.push({ x: -x, y: 0.02, z: -5.5, lane: 'right' });
  }
  // 二楼双石阶顶口（单人主防区两翼）
  for (const z of [11, 14.5]) {
    groundSlots.push({ x: -14.5, y: 4.22, z, lane: 'left' });
    groundSlots.push({ x: 14.5, y: 4.22, z, lane: 'right' });
  }
  // 二楼正殿主防区（y = 4.22）
  for (const x of [-11, -7.2, -3.6, 0, 3.6, 7.2, 11]) {
    groundSlots.push({ x, y: 4.22, z: 17.5, lane: x < -2 ? 'left' : x > 2 ? 'right' : 'center' });
  }
  for (const x of [-7.2, -3.6, 0, 3.6, 7.2]) {
    groundSlots.push({ x, y: 4.22, z: 20.5, lane: 'center' });
  }

  const wallSlots: MapBlueprint['wallSlots'] = [];
  // 一楼外侧墙面与二楼廊桥外墙
  for (const z of [-18, -12]) {
    wallSlots.push({ x: -23.1, y: 2.05, z, nx: 1, lane: 'left' });
    wallSlots.push({ x: 23.1, y: 2.05, z, nx: -1, lane: 'right' });
  }
  for (const z of [18, 22]) {
    wallSlots.push({ x: -23.1, y: 6.25, z, nx: 1, lane: 'left' });
    wallSlots.push({ x: 23.1, y: 6.25, z, nx: -1, lane: 'right' });
  }

  const ceilingSlots: MapBlueprint['ceilingSlots'] = [];
  for (const z of [-12, 12, 19]) {
    for (const x of [-11, 0, 11]) {
      ceilingSlots.push({ x, y: 10.6, z, lane: x < -2 ? 'left' : x > 2 ? 'right' : 'center' });
    }
  }

  return {
    id: 'roseManor',
    corePos: P(0, 4.2, 24),
    playerSpawn: P(0, 4.2, 18),
    portals: [
      { pos: P(-11.5, 0, -26.5), rotY: 0, scale: 0.96, kind: 'main' },
      { pos: P(11.5, 0, -26.5), rotY: 0, scale: 0.96, kind: 'main' },
      { pos: P(-22.4, 4.2, 12.5), rotY: Math.PI / 2, scale: 0.72, kind: 'upper' },
      { pos: P(22.4, 4.2, 12.5), rotY: -Math.PI / 2, scale: 0.72, kind: 'upper' },
    ],
    airPortalXs: [0],
    paths: {
      left: leftPath,
      right: rightPath,
      center: leftPath,
      sideLeft: upperLeft,
      sideRight: upperRight,
      upperLeft,
      upperRight,
      air: airPath,
      airLeft: airPath,
      airRight: airPath,
      boss: leftPath,
    },
    radarPaths: [leftPath, rightPath, upperLeft, upperRight],
    radarAirPaths: [airPath],
    blocks: [
      // 一楼中庭蔷薇喷泉
      { x: 0, y: 0.7, z: -14.5, w: 7.2, h: 1.4, d: 7.2, role: 'fountain' },
      // 一楼内庭花墙（分流左右）
      { x: 0, y: 1.6, z: -5.5, w: 15.0, h: 3.2, d: 2.0, role: 'wall' },
      // 二楼 U 型左右廊桥
      { x: -17.5, y: 2.1, z: 12.0, w: 12.0, h: 4.2, d: 8.0, role: 'platform' },
      { x: 17.5, y: 2.1, z: 12.0, w: 12.0, h: 4.2, d: 8.0, role: 'platform' },
      { x: -17.5, y: 4.12, z: 8.1, w: 12.2, h: 0.24, d: 0.4, role: 'trim' },
      { x: 17.5, y: 4.12, z: 8.1, w: 12.2, h: 0.24, d: 0.4, role: 'trim' },
      // 二楼南侧古堡正殿主平台
      { x: 0, y: 2.1, z: 21.5, w: 47.0, h: 4.2, d: 15.0, role: 'platform' },
      { x: 0, y: 4.12, z: 14.1, w: 23.4, h: 0.24, d: 0.4, role: 'trim' },
    ],
    walkables: [
      { minX: -23.5, maxX: -11.5, minZ: 8, maxZ: 16, y: 4.2 },
      { minX: 11.5, maxX: 23.5, minZ: 8, maxZ: 16, y: 4.2 },
      { minX: -23.5, maxX: 23.5, minZ: 14, maxZ: 29, y: 4.2 },
    ],
    ramps: [
      { minX: -17.5, maxX: -11.5, zStart: -2, zEnd: 8, yStart: 0, yEnd: 4.2 },
      { minX: 11.5, maxX: 17.5, zStart: -2, zEnd: 8, yStart: 0, yEnd: 4.2 },
    ],
    solids: [
      { minX: -3.6, maxX: 3.6, minZ: -18.1, maxZ: -10.9, minY: 0, maxY: 2.2 },
      { minX: -7.5, maxX: 7.5, minZ: -6.5, maxZ: -4.5, minY: 0, maxY: 3.2 },
    ],
    groundSlots,
    wallSlots,
    ceilingSlots,
    trussZs: [-12, 12, 19],
  };
}

/**
 * 4. 古墓魔影（单人精简版 · 6 出怪口：4 地 + 2 空 · 纠偏为一楼正后方底层核心！）
 * - 一楼左右主墓门走 L 型拐角墓道，绕过正中巨型石砌中央大高台（2F，满编 98 + 防空）
 * - W9 开启二楼左右侧门，沿石阶下楼梯切入底层「楼梯下总交汇区」，四路合流扑向一楼核心
 * - W7 起双空怪飞越中央大高台直扑底层核心
 */
function buildAncientTombBlueprint(): MapBlueprint {
  const leftPath = [P(-15.5, 0, -25.5), P(-15.5, 0, -15), P(-12.2, 0, -11), P(-12.2, 0, 16.5), P(-5.5, 0, 20.5), P(0, 0, 24)];
  const rightPath = [P(15.5, 0, -25.5), P(15.5, 0, -15), P(12.2, 0, -11), P(12.2, 0, 16.5), P(5.5, 0, 20.5), P(0, 0, 24)];
  const upperLeft = [P(-21.2, 4.2, 3.5), P(-19.5, 4.2, 8.0), P(-19.5, 0, 15.5), P(-12.2, 0, 16.5), P(-5.5, 0, 20.5), P(0, 0, 24)];
  const upperRight = [P(21.2, 4.2, 3.5), P(19.5, 4.2, 8.0), P(19.5, 0, 15.5), P(12.2, 0, 16.5), P(5.5, 0, 20.5), P(0, 0, 24)];
  const airL = [P(-7, 9.2, -28.5), P(-7, 9.2, 16), P(0, 9.2, 24)];
  const airR = [P(7, 9.2, -28.5), P(7, 9.2, 16), P(0, 9.2, 24)];

  const groundSlots: MapBlueprint['groundSlots'] = [];
  // 一楼北侧拐角墓道（堵门/喷火绞肉）
  for (const z of [-22, -19, -16]) {
    groundSlots.push({ x: -15.5, y: 0.02, z, lane: 'left' });
    groundSlots.push({ x: 15.5, y: 0.02, z, lane: 'right' });
  }
  // 绕台主墓道（左右对称，中央高台与侧廊之间）
  for (const z of [-7, -3.5, 0, 3.5, 7, 10.5, 13.5]) {
    groundSlots.push({ x: -12.2, y: 0.02, z, lane: 'left' });
    groundSlots.push({ x: 12.2, y: 0.02, z, lane: 'right' });
  }
  // 单人主防区：底层楼梯下四路总交汇带
  for (const x of [-12.2, -8.8, -5.4, 5.4, 8.8, 12.2]) {
    groundSlots.push({ x, y: 0.02, z: 16.5, lane: x < 0 ? 'left' : 'right' });
  }
  for (const x of [-5.5, 0, 5.5]) {
    groundSlots.push({ x, y: 0.02, z: 19.5, lane: 'center' });
  }
  // 中央巨型石砌大高台（2F，y = 4.22，满编 98 歼灭者 + 防空位）
  for (const z of [-7.5, -4, -0.5, 3]) {
    for (const x of [-4.5, 0, 4.5]) {
      groundSlots.push({ x, y: 4.22, z, lane: x < -2 ? 'left' : x > 2 ? 'right' : 'center' });
    }
  }
  // 左右二楼侧廊（y = 4.22）
  for (const z of [1, 5.5]) {
    groundSlots.push({ x: -19.5, y: 4.22, z, lane: 'left' });
    groundSlots.push({ x: 19.5, y: 4.22, z, lane: 'right' });
  }

  const wallSlots: MapBlueprint['wallSlots'] = [];
  // 中央高台外壁 x = ±7.9 <-> 二楼侧廊内壁 x = ±16.4（对置共振电墙）
  for (const z of [0.5, 5]) {
    wallSlots.push({ x: -7.9, y: 2.05, z, nx: -1, lane: 'left', pairKey: `TB_L_${z}` });
    wallSlots.push({ x: -16.4, y: 2.05, z, nx: 1, lane: 'left', pairKey: `TB_L_${z}` });
    wallSlots.push({ x: 7.9, y: 2.05, z, nx: 1, lane: 'right', pairKey: `TB_R_${z}` });
    wallSlots.push({ x: 16.4, y: 2.05, z, nx: -1, lane: 'right', pairKey: `TB_R_${z}` });
  }

  const ceilingSlots: MapBlueprint['ceilingSlots'] = [];
  // 底层楼梯下主防区与核心前直道（专铺死亡射线轰黑金刚）
  for (const z of [-12, 16, 20]) {
    for (const x of [-9, 0, 9]) {
      ceilingSlots.push({ x, y: 10.6, z, lane: x < -2 ? 'left' : x > 2 ? 'right' : 'center' });
    }
  }

  return {
    id: 'ancientTomb',
    corePos: P(0, 0, 24),
    playerSpawn: P(0, 4.2, 4.5),
    portals: [
      { pos: P(-15.5, 0, -26.5), rotY: 0, scale: 0.96, kind: 'main' },
      { pos: P(15.5, 0, -26.5), rotY: 0, scale: 0.96, kind: 'main' },
      { pos: P(-22.4, 4.2, 3.5), rotY: Math.PI / 2, scale: 0.72, kind: 'upper' },
      { pos: P(22.4, 4.2, 3.5), rotY: -Math.PI / 2, scale: 0.72, kind: 'upper' },
    ],
    airPortalXs: [-7, 7],
    paths: {
      left: leftPath,
      right: rightPath,
      center: leftPath,
      sideLeft: upperLeft,
      sideRight: upperRight,
      upperLeft,
      upperRight,
      air: airL,
      airLeft: airL,
      airRight: airR,
      boss: leftPath,
    },
    radarPaths: [leftPath, rightPath, upperLeft, upperRight],
    radarAirPaths: [airL, airR],
    blocks: [
      // 一楼北侧 L 型拐角隔墙
      { x: -9.5, y: 2.1, z: -18.5, w: 1.8, h: 4.2, d: 11.0, role: 'wall' },
      { x: 9.5, y: 2.1, z: -18.5, w: 1.8, h: 4.2, d: 11.0, role: 'wall' },
      // 中央巨型石砌大高台（2F）
      { x: 0, y: 2.1, z: -2.0, w: 15.6, h: 4.2, d: 17.0, role: 'platform' },
      { x: 0, y: 4.12, z: -2.0, w: 15.8, h: 0.24, d: 17.2, role: 'trim' },
      // 左右二楼侧廊台
      { x: -20.0, y: 2.1, z: 3.5, w: 7.0, h: 4.2, d: 9.0, role: 'platform' },
      { x: 20.0, y: 2.1, z: 3.5, w: 7.0, h: 4.2, d: 9.0, role: 'platform' },
      { x: -20.0, y: 4.12, z: 3.5, w: 7.2, h: 0.24, d: 9.2, role: 'trim' },
      { x: 20.0, y: 4.12, z: 3.5, w: 7.2, h: 0.24, d: 9.2, role: 'trim' },
    ],
    walkables: [
      { minX: -7.8, maxX: 7.8, minZ: -10.5, maxZ: 6.5, y: 4.2 },
      { minX: -23.5, maxX: -16.5, minZ: -1, maxZ: 8, y: 4.2 },
      { minX: 16.5, maxX: 23.5, minZ: -1, maxZ: 8, y: 4.2 },
    ],
    ramps: [
      // 中央大高台南侧玩家坡
      { minX: -2.6, maxX: 2.6, zStart: 6.5, zEnd: 12.0, yStart: 4.2, yEnd: 0 },
      // 左右二楼下楼梯石阶（怪物俯冲直插底层总合流带）
      { minX: -22.5, maxX: -17.0, zStart: 8.0, zEnd: 15.5, yStart: 4.2, yEnd: 0 },
      { minX: 17.0, maxX: 22.5, zStart: 8.0, zEnd: 15.5, yStart: 4.2, yEnd: 0 },
    ],
    solids: [
      { minX: -10.4, maxX: -8.6, minZ: -24, maxZ: -13, minY: 0, maxY: 4.2 },
      { minX: 8.6, maxX: 10.4, minZ: -24, maxZ: -13, minY: 0, maxY: 4.2 },
    ],
    groundSlots,
    wallSlots,
    ceilingSlots,
    trussZs: [-12, 16, 20],
  };
}

const BLUEPRINT_CACHE: Partial<Record<MapId, MapBlueprint>> = {};

export function getMapBlueprint(mapId: MapId): MapBlueprint {
  if (!BLUEPRINT_CACHE[mapId]) {
    switch (mapId) {
      case 'spaceStation':
        BLUEPRINT_CACHE[mapId] = buildSpaceStationBlueprint();
        break;
      case 'allianceTower':
        BLUEPRINT_CACHE[mapId] = buildAllianceTowerBlueprint();
        break;
      case 'roseManor':
        BLUEPRINT_CACHE[mapId] = buildRoseManorBlueprint();
        break;
      case 'ancientTomb':
        BLUEPRINT_CACHE[mapId] = buildAncientTombBlueprint();
        break;
    }
  }
  return BLUEPRINT_CACHE[mapId]!;
}

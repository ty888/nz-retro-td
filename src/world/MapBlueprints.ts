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

/** 1. 空间站（经典“品”字三路立体双层 + 玻璃中路 + 两侧二楼防空平台） */
function buildSpaceStationBlueprint(): MapBlueprint {
  const leftPath = [P(-15, 0, -25), P(-15, 0, 14), P(-6, 0, 21), P(0, 0, 24)];
  const rightPath = [P(15, 0, -25), P(15, 0, 14), P(6, 0, 21), P(0, 0, 24)];
  const centerPath = [P(0, 0, -25), P(0, 0, 24)];
  const airL = [P(-9, 8.2, -28.5), P(-9, 8.2, 16), P(0, 8.2, 24)];
  const airR = [P(9, 8.2, -28.5), P(9, 8.2, 16), P(0, 8.2, 24)];

  const groundSlots: MapBlueprint['groundSlots'] = [];
  for (const z of [-16, -13, -10, -7, -4, -1, 2, 5, 8, 11, 14]) {
    groundSlots.push({ x: -15, y: 0.02, z, lane: 'left' });
    groundSlots.push({ x: -12, y: 0.02, z, lane: 'left' });
    groundSlots.push({ x: 12, y: 0.02, z, lane: 'right' });
    groundSlots.push({ x: 15, y: 0.02, z, lane: 'right' });
    groundSlots.push({ x: -2.2, y: 0.02, z, lane: 'center' });
    groundSlots.push({ x: 2.2, y: 0.02, z, lane: 'center' });
  }
  for (const x of [-6, -3, 0, 3, 6]) {
    groundSlots.push({ x, y: 0.02, z: 18, lane: 'center' });
  }
  // 两侧二楼宽阔防空平台
  for (const z of [-12, -9, -6, -3, 0, 3, 6, 9, 12]) {
    groundSlots.push({ x: -20.4, y: 4.22, z, lane: 'left' });
    groundSlots.push({ x: 20.4, y: 4.22, z, lane: 'right' });
  }

  const wallSlots: MapBlueprint['wallSlots'] = [];
  for (const z of [-13, -7, -1, 5, 11]) {
    wallSlots.push({ x: -6.9, y: 2.05, z, nx: -1, lane: 'left', pairKey: `L_${z}` });
    wallSlots.push({ x: -17.1, y: 2.05, z, nx: 1, lane: 'left', pairKey: `L_${z}` });
    wallSlots.push({ x: 6.9, y: 2.05, z, nx: 1, lane: 'right', pairKey: `R_${z}` });
    wallSlots.push({ x: 17.1, y: 2.05, z, nx: -1, lane: 'right', pairKey: `R_${z}` });
  }

  const ceilingSlots: MapBlueprint['ceilingSlots'] = [];
  for (const z of [-14, -4, 6, 15]) {
    for (const x of [-12, -3, 3, 12]) {
      ceilingSlots.push({ x, y: 10.2, z, lane: x < -4 ? 'left' : x > 4 ? 'right' : 'center' });
    }
  }

  return {
    id: 'spaceStation',
    corePos: P(0, 0, 24),
    playerSpawn: P(0, 0, 17),
    portals: [
      { pos: P(-15, 0, -26.2), rotY: 0, scale: 0.92, kind: 'main' },
      { pos: P(0, 0, -26.2), rotY: 0, scale: 1.0, kind: 'main' },
      { pos: P(15, 0, -26.2), rotY: 0, scale: 0.92, kind: 'main' },
    ],
    airPortalXs: [-9, 9],
    paths: {
      left: leftPath,
      right: rightPath,
      center: centerPath,
      sideLeft: leftPath,
      sideRight: rightPath,
      upperLeft: leftPath,
      upperRight: rightPath,
      air: [P(0, 8.2, -28.5), P(0, 8.2, 24)],
      airLeft: airL,
      airRight: airR,
      boss: centerPath,
    },
    radarPaths: [leftPath, rightPath, centerPath, airL, airR],
    blocks: [
      // 分隔中路玻璃道与左右侧道的两道长隔墙
      { x: -6.2, y: 2.1, z: -2, w: 1.2, h: 4.2, d: 34, role: 'wall' },
      { x: 6.2, y: 2.1, z: -2, w: 1.2, h: 4.2, d: 34, role: 'wall' },
      // 中路半透明玻璃地板
      { x: 0, y: 0.04, z: -1, w: 10.6, h: 0.08, d: 42, role: 'glass' },
      // 两侧二楼防空平台
      { x: -20.5, y: 3.92, z: -1, w: 6.0, h: 0.56, d: 30, role: 'balcony' },
      { x: 20.5, y: 3.92, z: -1, w: 6.0, h: 0.56, d: 30, role: 'balcony' },
      // 平台下外隔墙
      { x: -17.5, y: 2.0, z: -1, w: 0.8, h: 4.0, d: 30, role: 'wall' },
      { x: 17.5, y: 2.0, z: -1, w: 0.8, h: 4.0, d: 30, role: 'wall' },
    ],
    walkables: [
      { minX: -23.5, maxX: -17.5, minZ: -16, maxZ: 14, y: 4.2 },
      { minX: 17.5, maxX: 23.5, minZ: -16, maxZ: 14, y: 4.2 },
    ],
    ramps: [
      { minX: -23.2, maxX: -17.6, zStart: 14, zEnd: 20, yStart: 4.2, yEnd: 0 },
      { minX: 17.6, maxX: 23.2, zStart: 14, zEnd: 20, yStart: 4.2, yEnd: 0 },
    ],
    solids: [
      { minX: -6.8, maxX: -5.6, minZ: -19, maxZ: 15, minY: 0, maxY: 4.2 },
      { minX: 5.6, maxX: 6.8, minZ: -19, maxZ: 15, minY: 0, maxY: 4.2 },
      { minX: -17.9, maxX: -17.1, minZ: -16, maxZ: 14, minY: 0, maxY: 4.0 },
      { minX: 17.1, maxX: 17.9, minZ: -16, maxZ: 14, minY: 0, maxY: 4.0 },
    ],
    groundSlots,
    wallSlots,
    ceilingSlots,
    trussZs: [-14, -4, 6, 15],
  };
}

/** 2. 联盟大厦（经典“回”字 S 型 90° 折角大厅 + 中央“工”字狙击高台） */
function buildAllianceTowerBlueprint(): MapBlueprint {
  // 独特折角路径：外道南下 -> z=-10 向内90°拐弯 -> x=±8 内廊南下 -> z=11 绕开柱子汇入核心
  const leftPath = [P(-18, 0, -25), P(-18, 0, -10), P(-9, 0, -10), P(-9, 0, 12), P(-4, 0, 20), P(0, 0, 24)];
  const rightPath = [P(18, 0, -25), P(18, 0, -10), P(9, 0, -10), P(9, 0, 12), P(4, 0, 20), P(0, 0, 24)];
  const airPath = [P(0, 8.2, -28.5), P(0, 8.2, 24)];

  const groundSlots: MapBlueprint['groundSlots'] = [];
  // 北段外道
  for (const z of [-20, -17, -14, -10]) {
    groundSlots.push({ x: -18, y: 0.02, z, lane: 'left' });
    groundSlots.push({ x: 18, y: 0.02, z, lane: 'right' });
  }
  // 90° 拐角横廊
  for (const x of [-15, -12]) {
    groundSlots.push({ x, y: 0.02, z: -10, lane: 'left' });
    groundSlots.push({ x: -x, y: 0.02, z: -10, lane: 'right' });
  }
  // 南段内廊
  for (const z of [-7, -4, -1, 2, 5, 8, 11]) {
    groundSlots.push({ x: -9, y: 0.02, z, lane: 'left' });
    groundSlots.push({ x: -12, y: 0.02, z, lane: 'left' });
    groundSlots.push({ x: 9, y: 0.02, z, lane: 'right' });
    groundSlots.push({ x: 12, y: 0.02, z, lane: 'right' });
  }
  // 核心前广场
  for (const x of [-6, -3, 0, 3, 6]) {
    groundSlots.push({ x, y: 0.02, z: 18, lane: 'center' });
  }
  // 中央监控大高台（俯瞰双路拐角）
  for (const z of [-3, 0, 3, 6]) {
    groundSlots.push({ x: -2.4, y: 4.02, z, lane: 'center' });
    groundSlots.push({ x: 2.4, y: 4.02, z, lane: 'center' });
  }

  const wallSlots: MapBlueprint['wallSlots'] = [];
  for (const z of [-19, -13]) {
    wallSlots.push({ x: -23.1, y: 2.05, z, nx: 1, lane: 'left' });
    wallSlots.push({ x: 23.1, y: 2.05, z, nx: -1, lane: 'right' });
  }
  for (const z of [-5, 1, 7]) {
    wallSlots.push({ x: -5.4, y: 2.05, z, nx: -1, lane: 'left', pairKey: `AL_${z}` });
    wallSlots.push({ x: -14.8, y: 2.05, z, nx: 1, lane: 'left', pairKey: `AL_${z}` });
    wallSlots.push({ x: 5.4, y: 2.05, z, nx: 1, lane: 'right', pairKey: `AR_${z}` });
    wallSlots.push({ x: 14.8, y: 2.05, z, nx: -1, lane: 'right', pairKey: `AR_${z}` });
  }

  const ceilingSlots: MapBlueprint['ceilingSlots'] = [];
  for (const z of [-12, -2, 8]) {
    for (const x of [-15, -9, 9, 15]) {
      ceilingSlots.push({ x, y: 10.2, z, lane: x < 0 ? 'left' : 'right' });
    }
  }

  return {
    id: 'allianceTower',
    corePos: P(0, 0, 24),
    playerSpawn: P(0, 4.0, 4),
    portals: [
      { pos: P(-18, 0, -26.2), rotY: 0, scale: 1.0, kind: 'main' },
      { pos: P(18, 0, -26.2), rotY: 0, scale: 1.0, kind: 'main' },
    ],
    airPortalXs: [0],
    paths: {
      left: leftPath,
      right: rightPath,
      center: leftPath,
      sideLeft: leftPath,
      sideRight: rightPath,
      upperLeft: leftPath,
      upperRight: rightPath,
      air: airPath,
      airLeft: airPath,
      airRight: airPath,
      boss: leftPath,
    },
    radarPaths: [leftPath, rightPath, airPath],
    blocks: [
      // 强制怪物折角的南北两道大型挡墙
      { x: -12, y: 2.1, z: -20, w: 1.2, h: 4.2, d: 13, role: 'wall' },
      { x: 12, y: 2.1, z: -20, w: 1.2, h: 4.2, d: 13, role: 'wall' },
      { x: -19.2, y: 2.1, z: 2, w: 8.6, h: 4.2, d: 14, role: 'wall' },
      { x: 19.2, y: 2.1, z: 2, w: 8.6, h: 4.2, d: 14, role: 'wall' },
      // 中央“工”字监控大高台
      { x: 0, y: 2.0, z: 1.5, w: 10.6, h: 4.0, d: 15, role: 'platform' },
      { x: 0, y: 3.9, z: 1.5, w: 10.8, h: 0.25, d: 15.2, role: 'trim' },
    ],
    walkables: [{ minX: -5.3, maxX: 5.3, minZ: -6, maxZ: 9, y: 4.0 }],
    ramps: [
      { minX: -2.8, maxX: 2.8, zStart: 9, zEnd: 15, yStart: 4.0, yEnd: 0 },
      { minX: -2.8, maxX: 2.8, zStart: -12, zEnd: -6, yStart: 0, yEnd: 4.0 },
    ],
    solids: [
      { minX: -12.6, maxX: -11.4, minZ: -26.5, maxZ: -13.5, minY: 0, maxY: 4.2 },
      { minX: 11.4, maxX: 12.6, minZ: -26.5, maxZ: -13.5, minY: 0, maxY: 4.2 },
      { minX: -23.5, maxX: -14.9, minZ: -5, maxZ: 9, minY: 0, maxY: 4.2 },
      { minX: 14.9, maxX: 23.5, minZ: -5, maxZ: 9, minY: 0, maxY: 4.2 },
    ],
    groundSlots,
    wallSlots,
    ceilingSlots,
    trussZs: [-12, -2, 8],
  };
}

/** 3. 蔷薇庄园（真正上下两层错层古堡：一楼花园喷泉 -> 东西双石阶斜坡 -> 二楼核心 + 上层侧门） */
function buildRoseManorBlueprint(): MapBlueprint {
  const leftPath = [P(0, 0, -26), P(0, 0, -14), P(-11, 0, -6), P(-11, 0, 2), P(-11, 4.2, 10), P(-8, 4.2, 19), P(0, 4.2, 24)];
  const rightPath = [P(0, 0, -26), P(0, 0, -14), P(11, 0, -6), P(11, 0, 2), P(11, 4.2, 10), P(8, 4.2, 19), P(0, 4.2, 24)];
  const sideLeft = [P(-21, 0, -12), P(-11, 0, -6), P(-11, 0, 2), P(-11, 4.2, 10), P(-8, 4.2, 19), P(0, 4.2, 24)];
  const sideRight = [P(21, 0, -12), P(11, 0, -6), P(11, 0, 2), P(11, 4.2, 10), P(8, 4.2, 19), P(0, 4.2, 24)];
  const upperLeft = [P(-21.5, 4.2, 15), P(-8, 4.2, 19), P(0, 4.2, 24)];
  const upperRight = [P(21.5, 4.2, 15), P(8, 4.2, 19), P(0, 4.2, 24)];
  const airPath = [P(0, 10.5, -28.5), P(0, 10.5, 24)];

  const groundSlots: MapBlueprint['groundSlots'] = [];
  // 一楼前庭花园（堵门区）
  for (const x of [-4.5, 0, 4.5]) {
    groundSlots.push({ x, y: 0.02, z: -20, lane: 'center' });
    groundSlots.push({ x, y: 0.02, z: -17, lane: 'center' });
  }
  for (const z of [-6, -3, 0]) {
    groundSlots.push({ x: -11, y: 0.02, z, lane: 'left' });
    groundSlots.push({ x: -14.5, y: 0.02, z, lane: 'left' });
    groundSlots.push({ x: 11, y: 0.02, z, lane: 'right' });
    groundSlots.push({ x: 14.5, y: 0.02, z, lane: 'right' });
  }
  // 二楼古堡主阵地（y = 4.2）
  for (const x of [-12, -8, -4, 0, 4, 8, 12]) {
    groundSlots.push({ x, y: 4.22, z: 14, lane: x < -2 ? 'left' : x > 2 ? 'right' : 'center' });
  }
  for (const x of [-8, -4, 0, 4, 8]) {
    groundSlots.push({ x, y: 4.22, z: 18.5, lane: 'center' });
  }

  const wallSlots: MapBlueprint['wallSlots'] = [];
  for (const z of [-5, -1]) {
    wallSlots.push({ x: -6.2, y: 2.05, z, nx: -1, lane: 'left' });
    wallSlots.push({ x: 6.2, y: 2.05, z, nx: 1, lane: 'right' });
  }
  wallSlots.push({ x: -23.1, y: 6.2, z: 19, nx: 1, lane: 'left' });
  wallSlots.push({ x: 23.1, y: 6.2, z: 19, nx: -1, lane: 'right' });

  const ceilingSlots: MapBlueprint['ceilingSlots'] = [];
  for (const z of [-10, 12]) {
    for (const x of [-11, 0, 11]) {
      ceilingSlots.push({ x, y: 10.6, z, lane: x < 0 ? 'left' : x > 0 ? 'right' : 'center' });
    }
  }

  return {
    id: 'roseManor',
    corePos: P(0, 4.2, 24),
    playerSpawn: P(0, 4.2, 16),
    portals: [
      { pos: P(0, 0, -26.8), rotY: 0, scale: 1.05, kind: 'main' },
      { pos: P(-22.2, 0, -12), rotY: Math.PI / 2, scale: 0.72, kind: 'side' },
      { pos: P(22.2, 0, -12), rotY: -Math.PI / 2, scale: 0.72, kind: 'side' },
      { pos: P(-22.5, 4.2, 15), rotY: Math.PI / 2, scale: 0.65, kind: 'upper' },
      { pos: P(22.5, 4.2, 15), rotY: -Math.PI / 2, scale: 0.65, kind: 'upper' },
    ],
    airPortalXs: [0],
    paths: {
      left: leftPath,
      right: rightPath,
      center: leftPath,
      sideLeft,
      sideRight,
      upperLeft,
      upperRight,
      air: airPath,
      airLeft: airPath,
      airRight: airPath,
      boss: leftPath,
    },
    radarPaths: [leftPath, rightPath, sideLeft, sideRight, upperLeft, upperRight],
    blocks: [
      // 一楼中央蔷薇喷泉雕塑台
      { x: 0, y: 0.65, z: -6, w: 6.5, h: 1.3, d: 6.5, role: 'fountain' },
      // 二楼南半区整座古堡平台（y = 0 -> 4.2）
      { x: 0, y: 2.1, z: 19.5, w: 47, h: 4.2, d: 19, role: 'platform' },
      { x: 0, y: 4.1, z: 10.1, w: 47.2, h: 0.25, d: 0.4, role: 'trim' },
    ],
    walkables: [{ minX: -23.5, maxX: 23.5, minZ: 10, maxZ: 29, y: 4.2 }],
    ramps: [
      { minX: -14.2, maxX: -7.8, zStart: 2, zEnd: 10, yStart: 0, yEnd: 4.2 },
      { minX: 7.8, maxX: 14.2, zStart: 2, zEnd: 10, yStart: 0, yEnd: 4.2 },
    ],
    solids: [{ minX: -3.25, maxX: 3.25, minZ: -9.25, maxZ: -2.75, minY: 0, maxY: 2.0 }],
    groundSlots,
    wallSlots,
    ceilingSlots,
    trussZs: [-10, 12],
  };
}

/** 4. 古墓魔影（真正地下 L 型狭长墓道 + 中央巨型石坡 -> 二楼中央十字交叉口大殿） */
function buildAncientTombBlueprint(): MapBlueprint {
  const leftPath = [P(-16, 0, -25), P(-16, 0, -14), P(0, 0, -10), P(0, 4.2, -1), P(0, 4.2, 6), P(0, 4.2, 24)];
  const rightPath = [P(16, 0, -25), P(16, 0, -14), P(0, 0, -10), P(0, 4.2, -1), P(0, 4.2, 6), P(0, 4.2, 24)];
  const upperLeft = [P(-22, 4.2, 6), P(0, 4.2, 6), P(0, 4.2, 24)];
  const upperRight = [P(22, 4.2, 6), P(0, 4.2, 6), P(0, 4.2, 24)];
  const airPath = [P(0, 10.6, -28.5), P(0, 10.6, 24)];

  const groundSlots: MapBlueprint['groundSlots'] = [];
  // 一楼双狭长墓道（堵门与火墙/喷火器绞肉）
  for (const z of [-21, -18, -15]) {
    groundSlots.push({ x: -16, y: 0.02, z, lane: 'left' });
    groundSlots.push({ x: 16, y: 0.02, z, lane: 'right' });
  }
  for (const x of [-12, -8, -4, 4, 8, 12]) {
    groundSlots.push({ x, y: 0.02, z: -12, lane: x < 0 ? 'left' : 'right' });
  }
  // 二楼十字交叉口大殿（核心防线！）
  for (const x of [-14, -10, -6, -3, 0, 3, 6, 10, 14]) {
    groundSlots.push({ x, y: 4.22, z: 6, lane: x < -2 ? 'left' : x > 2 ? 'right' : 'center' });
  }
  for (const z of [2, 10, 14, 18]) {
    groundSlots.push({ x: -3.2, y: 4.22, z, lane: 'center' });
    groundSlots.push({ x: 0, y: 4.22, z, lane: 'center' });
    groundSlots.push({ x: 3.2, y: 4.22, z, lane: 'center' });
  }

  const wallSlots: MapBlueprint['wallSlots'] = [];
  for (const z of [11, 16]) {
    wallSlots.push({ x: -7.2, y: 6.2, z, nx: 1, lane: 'center', pairKey: `T_${z}` });
    wallSlots.push({ x: 7.2, y: 6.2, z, nx: -1, lane: 'center', pairKey: `T_${z}` });
  }

  const ceilingSlots: MapBlueprint['ceilingSlots'] = [];
  for (const z of [-12, 6, 15]) {
    for (const x of [-8, 0, 8]) {
      ceilingSlots.push({ x, y: 10.6, z, lane: x < 0 ? 'left' : x > 0 ? 'right' : 'center' });
    }
  }

  return {
    id: 'ancientTomb',
    corePos: P(0, 4.2, 24),
    playerSpawn: P(0, 4.2, 12),
    portals: [
      { pos: P(-16, 0, -26.2), rotY: 0, scale: 0.92, kind: 'main' },
      { pos: P(16, 0, -26.2), rotY: 0, scale: 0.92, kind: 'main' },
      { pos: P(-22.8, 4.2, 6), rotY: Math.PI / 2, scale: 0.72, kind: 'upper' },
      { pos: P(22.8, 4.2, 6), rotY: -Math.PI / 2, scale: 0.72, kind: 'upper' },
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
    blocks: [
      // 一楼中央分隔墓柱
      { x: 0, y: 2.0, z: -20, w: 12, h: 4.0, d: 8, role: 'wall' },
      // 二楼南半区整座陵墓大殿（y = 0 -> 4.2）
      { x: 0, y: 2.1, z: 14, w: 47, h: 4.2, d: 30, role: 'platform' },
      // 二楼十字口两侧符文重墙（可装相对电墙绞肉）
      { x: -12, y: 6.3, z: 14, w: 8.5, h: 4.2, d: 10, role: 'wall' },
      { x: 12, y: 6.3, z: 14, w: 8.5, h: 4.2, d: 10, role: 'wall' },
    ],
    walkables: [{ minX: -23.5, maxX: 23.5, minZ: -1, maxZ: 29, y: 4.2 }],
    ramps: [{ minX: -4.8, maxX: 4.8, zStart: -9, zEnd: -1, yStart: 0, yEnd: 4.2 }],
    solids: [
      { minX: -6, maxX: 6, minZ: -24, maxZ: -16, minY: 0, maxY: 4.0 },
      { minX: -16.25, maxX: -7.75, minZ: 9, maxZ: 19, minY: 4.2, maxY: 8.4 },
      { minX: 7.75, maxX: 16.25, minZ: 9, maxZ: 19, minY: 4.2, maxY: 8.4 },
    ],
    groundSlots,
    wallSlots,
    ceilingSlots,
    trussZs: [-12, 6, 15],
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

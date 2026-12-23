import * as THREE from 'three';
import { MapBlueprint } from './MapBlueprints';

export const CELL = 3.0;
export const HALL_HALF_X = 24;
export const HALL_HALF_Z = 30;
export const PLATFORM_Y = 4.2;
export const TRUSS_BOTTOM_Y = 10.2;
export const AIR_LANE_Y = 8.2;

export function getFloorHeightAt(x: number, z: number, currentY: number, bp: MapBlueprint): number {
  let maxY = 0;

  // 检查斜坡高度（平滑插值）
  for (const r of bp.ramps) {
    if (x >= r.minX && x <= r.maxX) {
      const zMin = Math.min(r.zStart, r.zEnd);
      const zMax = Math.max(r.zStart, r.zEnd);
      if (z >= zMin && z <= zMax) {
        const t = (z - r.zStart) / Math.max(0.001, r.zEnd - r.zStart);
        const h = r.yStart + t * (r.yEnd - r.yStart);
        if (h > maxY) maxY = h;
      }
    }
  }

  // 检查高台/二楼平层
  for (const w of bp.walkables) {
    if (x >= w.minX && x <= w.maxX && z >= w.minZ && z <= w.maxZ) {
      // 允许从斜坡自然升到二楼，或在二楼范围行走
      if (currentY >= w.y - 1.9 || maxY >= w.y - 1.9) {
        if (w.y > maxY) maxY = w.y;
      }
    }
  }

  return maxY;
}

export function clampPlayerToBlueprint(pos: THREE.Vector3, prevPos: THREE.Vector3, bp: MapBlueprint): void {
  const margin = 1.0;
  pos.x = THREE.MathUtils.clamp(pos.x, -HALL_HALF_X + margin, HALL_HALF_X - margin);
  pos.z = THREE.MathUtils.clamp(pos.z, -HALL_HALF_Z + margin, HALL_HALF_Z - margin);

  const r = 0.6;
  for (const box of bp.solids) {
    if (pos.y + 1.6 <= box.minY || pos.y >= box.maxY) continue;
    if (
      pos.x > box.minX - r &&
      pos.x < box.maxX + r &&
      pos.z > box.minZ - r &&
      pos.z < box.maxZ + r
    ) {
      const pushLeft = Math.abs(pos.x - (box.minX - r));
      const pushRight = Math.abs(box.maxX + r - pos.x);
      const pushBack = Math.abs(pos.z - (box.minZ - r));
      const pushFront = Math.abs(box.maxZ + r - pos.z);
      const minPush = Math.min(pushLeft, pushRight, pushBack, pushFront);
      if (minPush === pushLeft) pos.x = box.minX - r;
      else if (minPush === pushRight) pos.x = box.maxX + r;
      else if (minPush === pushBack) pos.z = box.minZ - r;
      else pos.z = box.maxZ + r;
    }
  }

  // 若在较低楼层横向冲向二楼实心边缘（非斜坡口），温柔推回
  for (const w of bp.walkables) {
    const inside = pos.x >= w.minX && pos.x <= w.maxX && pos.z >= w.minZ && pos.z <= w.maxZ;
    if (inside && prevPos.y < w.y - 1.6) {
      const onRamp = bp.ramps.some(
        (rm) => pos.x >= rm.minX && pos.x <= rm.maxX && pos.z >= Math.min(rm.zStart, rm.zEnd) - 0.5 && pos.z <= Math.max(rm.zStart, rm.zEnd) + 0.5
      );
      if (!onRamp) {
        pos.x = prevPos.x;
        pos.z = prevPos.z;
      }
    }
  }
}

export function samplePathAtDistance(
  path: THREE.Vector3[],
  dist: number,
  out: THREE.Vector3
): { done: boolean; tangent: THREE.Vector3 } {
  const clamped = Math.max(0, dist);
  let acc = 0;
  const tangent = new THREE.Vector3(0, 0, 1);
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1];
    const b = path[i];
    const segLen = a.distanceTo(b);
    if (segLen <= 0.0001) continue;
    tangent.subVectors(b, a).divideScalar(segLen);
    if (acc + segLen >= clamped) {
      const t = (clamped - acc) / segLen;
      out.lerpVectors(a, b, t);
      return { done: false, tangent };
    }
    acc += segLen;
  }
  out.copy(path[path.length - 1]);
  return { done: true, tangent };
}

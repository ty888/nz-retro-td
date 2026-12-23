import * as THREE from 'three';
import { SurfaceType, TrapId, TRAPS, SURFACE_LABELS } from '../config/traps';
import { GameState } from '../core/GameState';
import { PixelTextures } from '../core/PixelTextures';
import { MapBlueprint } from './MapBlueprints';

export interface BuildSlot {
  id: string;
  surface: SurfaceType;
  position: THREE.Vector3;
  normal: THREE.Vector3;
  lane: 'left' | 'right' | 'center';
  pairSlotId?: string;
  occupiedTrapUid: string | null;
  hitMesh: THREE.Mesh;
  visualMesh: THREE.Mesh;
}

export class SlotManager {
  readonly slots: BuildSlot[] = [];
  readonly slotMap = new Map<string, BuildSlot>();
  readonly group = new THREE.Group();
  private hitMeshesBySurface: Record<SurfaceType, THREE.Mesh[]> = {
    ground: [],
    wall: [],
    ceiling: [],
  };
  private allHitMeshes: THREE.Mesh[] = [];
  private visualMats: Record<SurfaceType, THREE.MeshBasicMaterial>;

  constructor(textures: PixelTextures, blueprint: MapBlueprint) {
    this.visualMats = {
      ground: new THREE.MeshBasicMaterial({
        map: textures.slotBorderGround,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      }),
      wall: new THREE.MeshBasicMaterial({
        map: textures.slotBorderWall,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      ceiling: new THREE.MeshBasicMaterial({
        map: textures.slotBorderCeiling,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    };
    this.rebuildForBlueprint(blueprint);
  }

  private addSlot(
    id: string,
    surface: SurfaceType,
    pos: THREE.Vector3,
    normal: THREE.Vector3,
    lane: 'left' | 'right' | 'center',
    pairSlotId?: string
  ): void {
    const planeGeo = new THREE.PlaneGeometry(2.92, 2.92);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide });
    const hitMesh = new THREE.Mesh(planeGeo, hitMat);
    hitMesh.position.copy(pos);

    const visualGeo = new THREE.PlaneGeometry(2.68, 2.68);
    const visualMesh = new THREE.Mesh(visualGeo, this.visualMats[surface]);
    visualMesh.position.copy(pos).addScaledVector(normal, 0.04);

    if (surface === 'ground') {
      hitMesh.rotation.x = -Math.PI / 2;
      visualMesh.rotation.x = -Math.PI / 2;
    } else if (surface === 'ceiling') {
      hitMesh.rotation.x = Math.PI / 2;
      visualMesh.rotation.x = Math.PI / 2;
    } else {
      hitMesh.rotation.y = normal.x > 0 ? Math.PI / 2 : -Math.PI / 2;
      visualMesh.rotation.y = hitMesh.rotation.y;
    }

    hitMesh.userData.slotId = id;
    this.group.add(hitMesh, visualMesh);

    const slot: BuildSlot = {
      id,
      surface,
      position: pos.clone(),
      normal: normal.clone(),
      lane,
      pairSlotId,
      occupiedTrapUid: null,
      hitMesh,
      visualMesh,
    };

    this.slots.push(slot);
    this.slotMap.set(id, slot);
    this.allHitMeshes.push(hitMesh);
    this.hitMeshesBySurface[surface].push(hitMesh);
  }

  rebuildForBlueprint(bp: MapBlueprint): void {
    // 清理旧槽位
    while (this.group.children.length > 0) {
      const ch = this.group.children[0] as THREE.Mesh;
      this.group.remove(ch);
      ch.geometry?.dispose();
    }
    this.slots.length = 0;
    this.slotMap.clear();
    this.allHitMeshes.length = 0;
    this.hitMeshesBySurface.ground.length = 0;
    this.hitMeshesBySurface.wall.length = 0;
    this.hitMeshesBySurface.ceiling.length = 0;

    // 地面槽位
    bp.groundSlots.forEach((s, i) => {
      this.addSlot(`g_${bp.id}_${i}`, 'ground', new THREE.Vector3(s.x, s.y, s.z), new THREE.Vector3(0, 1, 0), s.lane);
    });

    // 墙面槽位（自动配对共振）
    const pairBuckets = new Map<string, string[]>();
    bp.wallSlots.forEach((s, i) => {
      const id = `w_${bp.id}_${i}`;
      this.addSlot(id, 'wall', new THREE.Vector3(s.x, s.y, s.z), new THREE.Vector3(s.nx, 0, 0), s.lane);
      if (s.pairKey) {
        const arr = pairBuckets.get(s.pairKey) ?? [];
        arr.push(id);
        pairBuckets.set(s.pairKey, arr);
      }
    });
    for (const ids of pairBuckets.values()) {
      if (ids.length === 2) {
        const a = this.slotMap.get(ids[0]);
        const b = this.slotMap.get(ids[1]);
        if (a && b) {
          a.pairSlotId = b.id;
          b.pairSlotId = a.id;
        }
      }
    }

    // 顶棚槽位
    bp.ceilingSlots.forEach((s, i) => {
      this.addSlot(`c_${bp.id}_${i}`, 'ceiling', new THREE.Vector3(s.x, s.y, s.z), new THREE.Vector3(0, -1, 0), s.lane);
    });
  }

  getHitMeshesForFilter(surfaceFilter: SurfaceType | null): THREE.Mesh[] {
    if (!surfaceFilter) return this.allHitMeshes;
    return this.hitMeshesBySurface[surfaceFilter];
  }

  updateSlotVisibility(highlightSurface: SurfaceType | null, buildActive: boolean): void {
    const surfaces: SurfaceType[] = ['ground', 'wall', 'ceiling'];
    for (const s of surfaces) {
      if (!buildActive) {
        this.visualMats[s].opacity = s === 'ground' ? 0.14 : 0.18;
      } else if (highlightSurface === s) {
        this.visualMats[s].opacity = 0.85;
      } else {
        this.visualMats[s].opacity = 0.1;
      }
    }
    for (const slot of this.slots) {
      slot.visualMesh.visible = !slot.occupiedTrapUid;
    }
  }

  checkCanPlace(slot: BuildSlot, trapId: TrapId, state: GameState): { ok: boolean; reason: string } {
    const cfg = TRAPS[trapId];
    if (slot.occupiedTrapUid) {
      return { ok: false, reason: '该槽位已有陷阱（右键或 X 拆除）' };
    }
    if (slot.surface !== cfg.surface) {
      return { ok: false, reason: `${cfg.shortName} 只能安装在【${SURFACE_LABELS[cfg.surface]}】槽位` };
    }
    if (state.usedSlots + cfg.slotsCost > state.maxSlots) {
      return { ok: false, reason: `陷阱格已满（需要 ${cfg.slotsCost} 格）` };
    }
    if (state.gold < cfg.cost) {
      return { ok: false, reason: `金币不足（需要 ${cfg.cost}G）` };
    }
    return { ok: true, reason: `左键建造 ${cfg.shortName} (${cfg.cost}G · ${cfg.slotsCost}格)` };
  }

  resetAll(): void {
    for (const s of this.slots) {
      s.occupiedTrapUid = null;
      s.visualMesh.visible = true;
    }
  }
}

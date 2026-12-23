import * as THREE from 'three';
import { BranchKey, getTrapLevelMultipliers, TrapId, TRAPS } from '../config/traps';
import { AudioEngine } from '../core/AudioEngine';
import { GameState } from '../core/GameState';
import { PixelTextures } from '../core/PixelTextures';
import { BuildSlot, SlotManager } from '../world/SlotManager';
import { EffectsSystem } from './EffectsSystem';
import { EnemyInstance } from './EnemySystem';
import { buildTrapModel, BuiltTrapVisual } from './TrapModels';

export interface TrapInstance {
  uid: string;
  trapId: TrapId;
  slot: BuildSlot;
  position: THREE.Vector3;
  hp: number;
  maxHp: number;
  cooldown: number;
  empTimer: number;
  shieldedByQuantum: boolean;
  immuneToEmp: boolean;
  resonant: boolean;
  arrayLinked: boolean;
  resonanceBeam?: THREE.Mesh;
  visual: BuiltTrapVisual;
  totalSpent: number;
  // 天启激光持续锁定增伤
  focusTargetUid?: string;
  focusStacks: number;
}

let nextUid = 1;

export class TrapSystem {
  readonly group = new THREE.Group();
  readonly traps: TrapInstance[] = [];
  private textures: PixelTextures;
  private slotManager: SlotManager;
  private effects: EffectsSystem;
  private audio: AudioEngine;
  private resonanceBeams = new Map<string, THREE.Mesh>();

  constructor(textures: PixelTextures, slotManager: SlotManager, effects: EffectsSystem, audio: AudioEngine) {
    this.textures = textures;
    this.slotManager = slotManager;
    this.effects = effects;
    this.audio = audio;
  }

  placeTrap(slot: BuildSlot, trapId: TrapId, state: GameState): TrapInstance | null {
    const check = this.slotManager.checkCanPlace(slot, trapId, state);
    if (!check.ok) return null;

    const cfg = TRAPS[trapId];
    const level = state.trapLevels[trapId];
    const branch = state.trapBranches[trapId];
    const mul = getTrapLevelMultipliers(level);

    let maxHp = Math.round(cfg.maxHp * mul.hpMul);
    if (trapId === 'aegis88' && branch === 'B') maxHp = Math.round(maxHp * 1.9);

    const visual = buildTrapModel(trapId, level, branch, this.textures, slot.normal.x);
    visual.root.position.copy(slot.position);
    this.group.add(visual.root);

    const uid = `trap_${nextUid++}`;
    const inst: TrapInstance = {
      uid,
      trapId,
      slot,
      position: slot.position.clone(),
      hp: maxHp,
      maxHp,
      cooldown: 0.25,
      empTimer: 0,
      shieldedByQuantum: false,
      immuneToEmp: false,
      resonant: false,
      arrayLinked: false,
      visual,
      totalSpent: cfg.cost,
      focusStacks: 0,
    };

    slot.occupiedTrapUid = uid;
    slot.visualMesh.visible = false;
    this.traps.push(inst);

    state.gold -= cfg.cost;
    state.usedSlots += cfg.slotsCost;

    this.audio.playBuild();
    this.effects.spawnParticles(slot.position.clone().addScaledVector(slot.normal, 0.5), cfg.color, 10, 4.5, 6);
    this.refreshLaserResonance(state);
    return inst;
  }

  sellTrapBySlot(slot: BuildSlot, state: GameState): number {
    if (!slot.occupiedTrapUid) return 0;
    const idx = this.traps.findIndex((t) => t.uid === slot.occupiedTrapUid);
    if (idx === -1) return 0;
    return this.removeTrapAtIndex(idx, state, true);
  }

  removeTrapAtIndex(idx: number, state: GameState, refund: boolean): number {
    const t = this.traps[idx];
    if (!t) return 0;
    const cfg = TRAPS[t.trapId];
    t.slot.occupiedTrapUid = null;
    t.slot.visualMesh.visible = true;
    this.group.remove(t.visual.root);
    state.usedSlots = Math.max(0, state.usedSlots - cfg.slotsCost);

    let returned = 0;
    if (refund) {
      returned = Math.round(t.totalSpent * state.refundRate);
      state.gold += returned;
      this.audio.playSell();
      this.effects.spawnFloater(t.position.clone().add(new THREE.Vector3(0, 1.4, 0)), `+${returned}G`, 'gold');
    } else {
      this.audio.playExplosion(true);
      this.effects.spawnParticles(t.position.clone().add(new THREE.Vector3(0, 0.8, 0)), '#fb923c', 18, 6.5, 10, 1.2);
    }

    this.traps.splice(idx, 1);
    this.refreshLaserResonance(state);
    return returned;
  }

  damageTrap(trap: TrapInstance, rawDmg: number, state: GameState): boolean {
    if (trap.hp <= 0) return false;
    let dmg = rawDmg;
    const branch = state.trapBranches[trap.trapId];
    if (trap.trapId === 'aegis88' && branch === 'B') dmg *= 0.65; // 泰坦壁垒减伤
    if (trap.shieldedByQuantum) dmg *= 0.7;
    trap.hp -= dmg;
    if (trap.hp <= 0) {
      const idx = this.traps.indexOf(trap);
      if (idx !== -1) this.removeTrapAtIndex(idx, state, false);
      return true;
    }
    return false;
  }

  repairTrap(trap: TrapInstance, amount: number): number {
    if (trap.hp >= trap.maxHp) return 0;
    const before = trap.hp;
    trap.hp = Math.min(trap.maxHp, trap.hp + amount);
    return trap.hp - before;
  }

  upgradeTrapType(trapId: TrapId, state: GameState): boolean {
    const curLv = state.trapLevels[trapId];
    if (curLv >= 4) return false;
    const cfg = TRAPS[trapId];
    const cost = cfg.upgradeCosts[curLv - 1];
    if (state.gold < cost) return false;

    state.gold -= cost;
    const newLv = curLv + 1;
    state.trapLevels[trapId] = newLv;
    this.audio.playUpgrade();

    this.rebuildVisualsForType(trapId, state);

    if (newLv === 4) {
      state.pendingBranch = { trapId };
    }
    return true;
  }

  selectBranch(trapId: TrapId, branch: BranchKey, state: GameState): void {
    state.trapBranches[trapId] = branch;
    state.pendingBranch = null;
    this.audio.playUpgrade();
    this.rebuildVisualsForType(trapId, state);
  }

  private rebuildVisualsForType(trapId: TrapId, state: GameState): void {
    const cfg = TRAPS[trapId];
    const lv = state.trapLevels[trapId];
    const branch = state.trapBranches[trapId];
    const mul = getTrapLevelMultipliers(lv);

    for (const t of this.traps) {
      if (t.trapId !== trapId) continue;
      const ratio = t.hp / Math.max(1, t.maxHp);
      let newMax = Math.round(cfg.maxHp * mul.hpMul);
      if (trapId === 'aegis88' && branch === 'B') newMax = Math.round(newMax * 1.9);
      t.maxHp = newMax;
      t.hp = Math.min(newMax, Math.max(1, Math.round(newMax * ratio + (newMax - t.hp) * 0.25)));

      this.group.remove(t.visual.root);
      t.visual = buildTrapModel(trapId, lv, branch, this.textures, t.slot.normal.x);
      t.visual.root.position.copy(t.position);
      this.group.add(t.visual.root);
      this.effects.spawnParticles(t.position.clone().addScaledVector(t.slot.normal, 0.8), cfg.accentColor, 10, 4, 4);
    }
    this.refreshLaserResonance(state);
  }

  private refreshLaserResonance(state?: GameState): void {
    for (const mesh of this.resonanceBeams.values()) {
      this.group.remove(mesh);
      (mesh.material as THREE.Material).dispose();
    }
    this.resonanceBeams.clear();

    for (const t of this.traps) {
      t.resonant = false;
      t.arrayLinked = false;
    }

    const checked = new Set<string>();
    // 1. 电墙对置共振
    for (const t of this.traps) {
      if (t.trapId !== 'wallLaser' || !t.slot.pairSlotId) continue;
      const pairKey = [t.slot.id, t.slot.pairSlotId].sort().join('|');
      if (checked.has(pairKey)) continue;
      checked.add(pairKey);

      const other = this.traps.find((o) => o.slot.id === t.slot.pairSlotId && o.trapId === 'wallLaser');
      if (!other) continue;

      t.resonant = true;
      other.resonant = true;

      const dist = t.position.distanceTo(other.position);
      const geo = new THREE.CylinderGeometry(0.06, 0.06, dist, 8);
      const mat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.48 });
      const beam = new THREE.Mesh(geo, mat);
      beam.position.copy(t.position).lerp(other.position, 0.5);
      beam.rotation.z = Math.PI / 2;
      this.group.add(beam);
      this.resonanceBeams.set(pairKey, beam);
    }

    // 2. 经典 88 磁暴阵列（4 级分支 A）相邻自动能量连线！
    if (state?.trapBranches.aegis88 === 'A') {
      const aegises = this.traps.filter((t) => t.trapId === 'aegis88');
      for (let i = 0; i < aegises.length; i++) {
        for (let j = i + 1; j < aegises.length; j++) {
          const a = aegises[i];
          const b = aegises[j];
          const dist = a.position.distanceTo(b.position);
          if (dist <= 6.8 && Math.abs(a.position.y - b.position.y) < 0.8) {
            a.arrayLinked = true;
            b.arrayLinked = true;
            const key = `arr_${a.uid}_${b.uid}`;
            const dir = new THREE.Vector3().subVectors(b.position, a.position);
            const geo = new THREE.CylinderGeometry(0.075, 0.075, dist, 8);
            const mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 });
            const beam = new THREE.Mesh(geo, mat);
            beam.position.copy(a.position).lerp(b.position, 0.5).add(new THREE.Vector3(0, 1.45, 0));
            beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
            this.group.add(beam);
            this.resonanceBeams.set(key, beam);
          }
        }
      }
    }
  }

  update(
    dt: number,
    elapsed: number,
    state: GameState,
    enemies: EnemyInstance[],
    camera: THREE.Camera,
    applyDamageToEnemy: (e: EnemyInstance, dmg: number, trapId: TrapId, isCrit?: boolean) => void
  ): void {
    // 先重置量子光环标记
    for (const t of this.traps) {
      t.shieldedByQuantum = false;
      t.immuneToEmp = false;
    }

    // 第一遍：维修站（4级分支A聚能维修 / B量子防御塔护盾与拦截）
    for (const t of this.traps) {
      if (t.trapId !== 'qRepair' || t.empTimer > 0) continue;
      const lv = state.trapLevels.qRepair;
      const branch = state.trapBranches.qRepair;
      const range = branch === 'A' ? 15.5 : 10.5;
      const healRate = (18 + lv * 12) * (branch === 'A' ? 2.0 : 1.0);

      for (const other of this.traps) {
        if (other.position.distanceTo(t.position) <= range) {
          if (branch === 'B') {
            other.shieldedByQuantum = true;
            other.immuneToEmp = true;
          }
          if (other.hp < other.maxHp) {
            this.repairTrap(other, healRate * dt);
          }
        }
      }

      // 拦截飞舰/BOSS 远程弹道（量子分支范围更大）
      const interceptRange = branch === 'B' ? 14 : 6;
      for (let i = this.effects.projectiles.length - 1; i >= 0; i--) {
        const p = this.effects.projectiles[i];
        if (!p.isEnemy) continue;
        if (p.pos.distanceTo(t.position) <= interceptRange) {
          this.effects.spawnBeam(t.position.clone().add(new THREE.Vector3(0, 1.3, 0)), p.pos, '#22d3ee', 0.08, 0.14);
          this.effects.spawnParticles(p.pos, '#67e8f9', 6, 3.5, 4);
          this.effects.removeProjectile(i);
        }
      }
    }

    const ultRateBoost = state.ultActive ? 1.65 : 1.0;

    // 第二遍：各陷阱行为与动画
    for (const t of this.traps) {
      const cfg = TRAPS[t.trapId];
      const lv = state.trapLevels[t.trapId];
      const branch = state.trapBranches[t.trapId];
      const mul = getTrapLevelMultipliers(lv);

      // 血条朝向摄像机
      if (t.hp < t.maxHp) {
        t.visual.hpBarBg.visible = true;
        t.visual.hpBarFill.visible = true;
        t.visual.hpBarBg.lookAt(camera.position);
        t.visual.hpBarFill.lookAt(camera.position);
        const ratio = Math.max(0.01, t.hp / t.maxHp);
        t.visual.hpBarFill.scale.x = ratio;
        (t.visual.hpBarFill.material as THREE.MeshBasicMaterial).color.setHex(
          ratio > 0.5 ? 0x4ade80 : ratio > 0.25 ? 0xfacc15 : 0xf43f5e
        );
      } else {
        t.visual.hpBarBg.visible = false;
        t.visual.hpBarFill.visible = false;
      }

      // EMP 干扰状态
      if (t.empTimer > 0) {
        t.empTimer = Math.max(0, t.empTimer - dt);
        t.visual.empIcon.visible = true;
        t.visual.empIcon.rotation.y += dt * 5;
        continue;
      } else {
        t.visual.empIcon.visible = false;
      }

      // 88 自修复
      if (t.trapId === 'aegis88') {
        const selfHeal = (14 + lv * 10) * (branch === 'B' ? 2.0 : t.arrayLinked ? 1.4 : 1.0);
        if (t.hp < t.maxHp) this.repairTrap(t, selfHeal * dt);
        if (t.visual.shieldMesh) {
          t.visual.shieldMesh.visible = t.hp > t.maxHp * 0.15;
        }
      }

      // 风墙风扇、减速圆盘与量子宝石自转
      if (t.trapId === 'windTox' && t.visual.turret) {
        t.visual.turret.rotation.x += dt * 9;
      } else if (t.trapId === 'crynet' && t.visual.turret) {
        t.visual.turret.rotation.z += dt * 1.4;
      } else if (t.trapId === 'aegis88' && t.visual.turret) {
        t.visual.turret.rotation.y += dt * 1.8;
      } else if (t.trapId === 'qRepair' && t.visual.turret) {
        t.visual.turret.rotation.y += dt * 2.1;
        t.visual.turret.position.y = 1.32 + Math.sin(elapsed * 3) * 0.12;
      }

      t.cooldown -= dt * ultRateBoost;
      if (t.cooldown > 0) continue;

      const baseDmg = cfg.damage * mul.dmgMul;
      const fireDelay = 1 / Math.max(0.1, cfg.fireRate * mul.rateMul);

      switch (t.trapId) {
        case 'aegis88': {
          const range = t.arrayLinked ? 6.8 : cfg.range;
          const hits = enemies.filter((e) => !e.cfg.isAir && e.position.distanceTo(t.position) <= range);
          if (hits.length > 0) {
            t.cooldown = fireDelay;
            this.audio.playTesla();
            const dmg = baseDmg * (t.arrayLinked ? 1.45 : 1.0);
            const maxTargets = t.arrayLinked ? 5 : 3;
            for (const e of hits.slice(0, maxTargets)) {
              this.effects.spawnBeam(
                t.position.clone().add(new THREE.Vector3(0, 1.45, 0)),
                e.position.clone().add(new THREE.Vector3(0, 1.0, 0)),
                branch === 'B' ? '#facc15' : '#38bdf8',
                0.09,
                0.15
              );
              applyDamageToEnemy(e, dmg, 'aegis88');
            }
          }
          break;
        }

        case 'flamer': {
          const range = branch === 'A' ? 10.2 : cfg.range;
          const hits = enemies.filter(
            (e) => !e.cfg.isAir && e.position.distanceTo(t.position) <= range && Math.abs(e.position.y - t.position.y) < 2.2
          );
          if (hits.length > 0) {
            t.cooldown = fireDelay;
            hits.sort((a, b) => a.position.distanceTo(t.position) - b.position.distanceTo(t.position));
            const lead = hits[0];
            t.visual.turret?.lookAt(lead.position.x, t.position.y + 0.85, lead.position.z);
            this.audio.playFlame();
            const muzzle = t.position.clone().add(new THREE.Vector3(0, 0.9, 0));
            this.effects.spawnBeam(muzzle, lead.position.clone().add(new THREE.Vector3(0, 0.9, 0)), '#f97316', 0.24, 0.16);
            this.effects.spawnParticles(lead.position.clone().add(new THREE.Vector3(0, 0.8, 0)), '#fb923c', 6, 4.5, -1.5, 1.1);
            for (const e of hits.slice(0, 5)) {
              applyDamageToEnemy(e, baseDmg, 'flamer');
              e.poisonTimer = Math.max(e.poisonTimer, 2.6);
              e.poisonDps = Math.max(e.poisonDps, (branch === 'B' ? 38 : 16) * mul.dmgMul);
            }
          }
          break;
        }

        case 'sentry': {
          const range = branch === 'B' ? 26 : cfg.range;
          let best: EnemyInstance | null = null;
          let bestProg = -1;
          for (const e of enemies) {
            const d = e.position.distanceTo(t.position);
            if (d <= range && e.pathProgress > bestProg) {
              bestProg = e.pathProgress;
              best = e;
            }
          }
          if (best) {
            t.cooldown = branch === 'A' ? fireDelay * 0.5 : branch === 'B' ? fireDelay * 2.1 : fireDelay;
            t.visual.turret?.lookAt(best.position.x, best.position.y + 0.8, best.position.z);
            this.audio.playSentryShot();
            const muzzle = t.position.clone().add(new THREE.Vector3(0, 1.05, 0));
            const dmg = baseDmg * (branch === 'B' ? 3.2 : branch === 'A' ? 0.88 : 1.0);
            this.effects.spawnBeam(muzzle, best.position.clone().add(new THREE.Vector3(0, 0.9, 0)), branch === 'B' ? '#38bdf8' : '#fde047', branch === 'B' ? 0.08 : 0.04, 0.065);
            applyDamageToEnemy(best, dmg, 'sentry', branch === 'B');
          }
          break;
        }

        case 'crynet': {
          const range = cfg.range;
          const hits = enemies.filter((e) => !e.cfg.isAir && Math.hypot(e.position.x - t.position.x, e.position.z - t.position.z) <= range);
          if (hits.length > 0) {
            t.cooldown = fireDelay;
            const bountyBonus = branch === 'A' ? 0.45 : 0.25;
            for (const e of hits) {
              e.slowTimer = Math.max(e.slowTimer, 1.2);
              e.bountyBonus = Math.max(e.bountyBonus, bountyBonus);
              if (branch === 'A') e.weakenTimer = Math.max(e.weakenTimer, 2.0);
              if (branch === 'B' && Math.random() < 0.22) {
                e.freezeTimer = Math.max(e.freezeTimer, 1.1);
                this.effects.spawnParticles(e.position, '#67e8f9', 5, 3, 2);
              }
              applyDamageToEnemy(e, baseDmg, 'crynet');
            }
          }
          break;
        }

        case 'titan98': {
          const isApocalypse = branch === 'B'; // 4级分支 B: 天启激光
          const isAnnihilator = branch === 'A'; // 4级分支 A: 歼灭者三连发炮弹
          const range = isAnnihilator ? 25 : cfg.range;
          const minRange = isApocalypse ? 0 : 4.8;
          let best: EnemyInstance | null = null;
          let bestProg = -1;
          for (const e of enemies) {
            if (e.cfg.isAir) continue;
            const d = e.position.distanceTo(t.position);
            if (d <= range && d >= minRange && e.pathProgress > bestProg) {
              bestProg = e.pathProgress;
              best = e;
            }
          }
          if (best) {
            t.visual.turret?.lookAt(best.position.x, t.position.y + 1.2, best.position.z);
            const muzzle = t.position.clone().add(new THREE.Vector3(0, 1.32, 0));
            if (isApocalypse) {
              t.cooldown = 0.25;
              if (t.focusTargetUid === best.uid) t.focusStacks = Math.min(10, t.focusStacks + 1);
              else {
                t.focusTargetUid = best.uid;
                t.focusStacks = 1;
              }
              const laserDmg = baseDmg * 0.44 * (1 + t.focusStacks * 0.14);
              this.effects.spawnBeam(muzzle, best.position.clone().add(new THREE.Vector3(0, 1.0, 0)), '#c084fc', 0.16, 0.18);
              this.audio.playLaser();
              applyDamageToEnemy(best, laserDmg, 'titan98', t.focusStacks >= 6);
            } else {
              t.cooldown = fireDelay;
              this.audio.playCannon();
              const splash = isAnnihilator ? 4.6 : 3.8;
              const volley = isAnnihilator ? [-2.4, 0, 2.4] : [0];
              const dmg = baseDmg * (isAnnihilator ? 0.78 : 1.0);
              for (const offset of volley) {
                const impactPos = best.position.clone().add(new THREE.Vector3(offset, 0, offset * 0.3));
                this.effects.spawnProjectile({
                  from: muzzle,
                  to: impactPos,
                  speed: 35,
                  color: isAnnihilator ? '#fb923c' : '#e879f9',
                  scale: isAnnihilator ? 1.15 : 1.25,
                  onHit: () => {
                    this.audio.playExplosion(false);
                    this.effects.spawnParticles(impactPos, '#fb923c', 10, 6, 8);
                    for (const e of enemies) {
                      if (!e.cfg.isAir && e.position.distanceTo(impactPos) <= splash) {
                        applyDamageToEnemy(e, dmg, 'titan98');
                      }
                    }
                  },
                });
              }
            }
          } else {
            t.focusStacks = 0;
          }
          break;
        }

        case 'skysam': {
          const airTargets = enemies.filter((e) => e.cfg.isAir && e.position.distanceTo(t.position) <= cfg.range);
          if (airTargets.length > 0) {
            t.cooldown = fireDelay;
            airTargets.sort((a, b) => b.pathProgress - a.pathProgress);
            const primary = airTargets[0];
            t.visual.turret?.lookAt(primary.position);
            this.audio.playMissile();

            const count = branch === 'A' ? 4 : 1;
            for (let k = 0; k < count; k++) {
              const target = airTargets[k % airTargets.length];
              const isHeavy = branch === 'B';
              const dmg = baseDmg * (branch === 'A' ? 0.55 : isHeavy ? (target.cfg.isHeavy ? 2.8 : 1.75) : 1.0);
              const targetPos = target.position.clone();
              this.effects.spawnProjectile({
                from: t.position.clone().add(new THREE.Vector3((k - 1.5) * 0.22, 1.35, 0)),
                to: targetPos,
                speed: 44,
                color: isHeavy ? '#facc15' : '#fb923c',
                scale: isHeavy ? 1.5 : 1.0,
                onHit: () => {
                  this.effects.spawnParticles(target.position, '#fb923c', 10, 5, 3);
                  if (target.hp > 0) applyDamageToEnemy(target, dmg, 'skysam', isHeavy);
                },
              });
            }
          }
          break;
        }

        case 'wallLaser': {
          const hits = enemies.filter(
            (e) =>
              !e.cfg.isAir &&
              Math.abs(e.position.y - t.position.y) <= 3.0 &&
              Math.abs(e.position.z - t.position.z) <= 2.3 &&
              Math.abs(e.position.x - t.position.x) <= cfg.range &&
              Math.sign(e.position.x - t.position.x) === Math.sign(t.slot.normal.x)
          );
          if (hits.length > 0) {
            t.cooldown = fireDelay;
            const resMul = t.resonant ? 1.4 : 1.0;
            const dmg = baseDmg * resMul * (branch === 'A' ? 1.35 : 1.0);
            this.audio.playLaser();
            const endPt = t.position.clone().addScaledVector(t.slot.normal, 9.0);
            this.effects.spawnBeam(t.position, endPt, branch === 'B' ? '#c084fc' : '#f43f5e', branch === 'A' ? 0.16 : 0.1, 0.16);
            for (const e of hits) {
              applyDamageToEnemy(e, dmg, 'wallLaser');
              if (branch === 'B') {
                // 连锁电弧
                let jumps = 0;
                for (const other of enemies) {
                  if (other.uid !== e.uid && !other.cfg.isAir && other.position.distanceTo(e.position) <= 5.5 && jumps < 2) {
                    jumps++;
                    this.effects.spawnBeam(e.position.clone().add(new THREE.Vector3(0, 1, 0)), other.position.clone().add(new THREE.Vector3(0, 1, 0)), '#c084fc', 0.06, 0.12);
                    applyDamageToEnemy(other, dmg * 0.55, 'wallLaser');
                  }
                }
              }
            }
          }
          break;
        }

        case 'windTox': {
          const hits = enemies.filter(
            (e) =>
              !e.cfg.isAir &&
              e.cfg.type !== 'boss' &&
              Math.abs(e.position.y - t.position.y) <= 3.0 &&
              Math.abs(e.position.z - t.position.z) <= 3.1 &&
              Math.abs(e.position.x - t.position.x) <= cfg.range &&
              Math.sign(e.position.x - t.position.x) === Math.sign(t.slot.normal.x)
          );
          if (hits.length > 0) {
            t.cooldown = fireDelay;
            this.audio.playWind();
            const push = (branch === 'B' ? 5.6 : 3.4) + lv * 0.35;
            const color = branch === 'A' ? '#4ade80' : '#2dd4bf';
            this.effects.spawnParticles(t.position.clone().addScaledVector(t.slot.normal, 1.5), color, 12, 5.5, -1, 1.15);
            for (const e of hits) {
              if (e.cfg.isHeavy && branch !== 'B') {
                e.pathProgress = Math.max(0, e.pathProgress - push * 0.35);
              } else {
                e.pathProgress = Math.max(0, e.pathProgress - push);
              }
              if (branch === 'A') {
                e.poisonTimer = Math.max(e.poisonTimer, 4.0);
                e.poisonDps = Math.max(e.poisonDps, 26 * mul.dmgMul);
              }
              applyDamageToEnemy(e, baseDmg, 'windTox');
            }
          }
          break;
        }

        case 'plasmaCeil': {
          let best: EnemyInstance | null = null;
          let bestProg = -1;
          for (const e of enemies) {
            const d = e.position.distanceTo(t.position);
            if (d <= cfg.range && e.pathProgress > bestProg) {
              bestProg = e.pathProgress;
              best = e;
            }
          }
          if (best) {
            t.cooldown = branch === 'A' ? fireDelay * 0.5 : fireDelay;
            t.visual.turret?.lookAt(best.position);
            const muzzle = t.position.clone().add(new THREE.Vector3(0, -1.2, 0));
            const dmg = baseDmg * (branch === 'B' ? (best.cfg.isHeavy ? 2.1 : 1.45) : 0.9);
            const impactPos = best.position.clone();
            this.effects.spawnBeam(muzzle, impactPos, branch === 'B' ? '#e879f9' : '#38bdf8', branch === 'B' ? 0.18 : 0.11, 0.16);
            this.audio.playLaser();
            if (branch === 'A') {
              for (const e of enemies) {
                if (e.position.distanceTo(impactPos) <= 3.6) applyDamageToEnemy(e, dmg, 'plasmaCeil');
              }
            } else {
              applyDamageToEnemy(best, dmg, 'plasmaCeil', best.cfg.isHeavy);
            }
          }
          break;
        }
      }
    }
  }

  clear(): void {
    for (const t of this.traps) {
      this.group.remove(t.visual.root);
    }
    this.traps.length = 0;
    for (const mesh of this.resonanceBeams.values()) {
      this.group.remove(mesh);
      (mesh.material as THREE.Material).dispose();
    }
    this.resonanceBeams.clear();
  }
}

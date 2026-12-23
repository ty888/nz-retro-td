import * as THREE from 'three';
import { ENEMIES, EnemyConfig, EnemyType } from '../config/enemies';
import { AudioEngine } from '../core/AudioEngine';
import { GameState } from '../core/GameState';
import { PixelTextures } from '../core/PixelTextures';
import { PathKey } from '../world/MapBlueprints';
import { samplePathAtDistance } from '../world/MapLayout';
import { MapBuilder } from '../world/MapBuilder';
import { EffectsSystem } from './EffectsSystem';
import { buildEnemyModel, BuiltEnemyVisual } from './EnemyModels';
import { TrapInstance, TrapSystem } from './TrapSystem';

export interface EnemyInstance {
  uid: string;
  type: EnemyType;
  cfg: EnemyConfig;
  hp: number;
  maxHp: number;
  path: THREE.Vector3[];
  pathProgress: number;
  position: THREE.Vector3;
  visual: BuiltEnemyVisual;
  animTime: number;
  attackCooldown: number;
  hitFlashTimer: number;

  // 状态效果
  slowTimer: number;
  freezeTimer: number;
  weakenTimer: number;
  bountyBonus: number;
  poisonTimer: number;
  poisonDps: number;

  // 自爆怪倒计时
  bomberPrimed: boolean;
  bomberTimer: number;

  // EMP 冷却
  empCooldown: number;

  // BOSS 专属状态
  bossSlamTimer: number;
  bossSlamWarning: boolean;
  bossSlamPos: THREE.Vector3;
  bossSummonTimer: number;
  bossChargeTimer: number;
  bossCharging: boolean;
  bossChargeDmgTaken: number;
  bossStunTimer: number;
}

let nextEnemyUid = 1;
const _samplePos = new THREE.Vector3();

export class EnemySystem {
  readonly group = new THREE.Group();
  readonly enemies: EnemyInstance[] = [];
  private textures: PixelTextures;
  private effects: EffectsSystem;
  private audio: AudioEngine;
  private mapBuilder: MapBuilder;

  constructor(textures: PixelTextures, effects: EffectsSystem, audio: AudioEngine, mapBuilder: MapBuilder) {
    this.textures = textures;
    this.effects = effects;
    this.audio = audio;
    this.mapBuilder = mapBuilder;
  }

  setMapBuilder(mb: MapBuilder): void {
    this.mapBuilder = mb;
  }

  spawnEnemy(type: EnemyType, lane: PathKey, hpMul: number): EnemyInstance {
    const cfg = ENEMIES[type];
    const bp = this.mapBuilder.blueprint;
    const path = type === 'boss' ? bp.paths.boss : (bp.paths[lane] ?? bp.paths.left);
    const visual = buildEnemyModel(type, this.textures);
    const maxHp = Math.round(cfg.maxHp * hpMul);
    const startPos = path[0].clone();
    visual.root.position.copy(startPos);
    this.group.add(visual.root);

    const inst: EnemyInstance = {
      uid: `en_${nextEnemyUid++}`,
      type,
      cfg,
      hp: maxHp,
      maxHp,
      path,
      pathProgress: 0,
      position: startPos,
      visual,
      animTime: Math.random() * 6,
      attackCooldown: 0.4,
      hitFlashTimer: 0,
      slowTimer: 0,
      freezeTimer: 0,
      weakenTimer: 0,
      bountyBonus: 0,
      poisonTimer: 0,
      poisonDps: 0,
      bomberPrimed: false,
      bomberTimer: 0,
      empCooldown: 3.5,
      bossSlamTimer: 9.0,
      bossSlamWarning: false,
      bossSlamPos: new THREE.Vector3(),
      bossSummonTimer: 16.0,
      bossChargeTimer: 22.0,
      bossCharging: false,
      bossChargeDmgTaken: 0,
      bossStunTimer: 0,
    };

    // 将怪物根对象与 hitbox 标记绑定，方便玩家武器射线识别
    visual.root.traverse((obj) => {
      obj.userData.enemyUid = inst.uid;
    });

    this.enemies.push(inst);
    return inst;
  }

  getActiveBoss(): EnemyInstance | null {
    return this.enemies.find((e) => e.type === 'boss') ?? null;
  }

  removeEnemy(e: EnemyInstance): void {
    const idx = this.enemies.indexOf(e);
    if (idx !== -1) this.enemies.splice(idx, 1);
    this.group.remove(e.visual.root);
    if (e.type === 'boss') {
      this.mapBuilder.setBossDangerRing(false);
    }
  }

  update(
    dt: number,
    state: GameState,
    camera: THREE.Camera,
    trapSystem: TrapSystem,
    playerPos: THREE.Vector3,
    speedMul: number,
    hpMul: number,
    onDamageCore: (dmg: number) => void,
    onDamagePlayer: (dmg: number) => void,
    onEnemyKilledByDot: (e: EnemyInstance) => void,
    onBanner: (text: string, danger?: boolean) => void
  ): void {
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (!e || e.hp <= 0) continue;

      // 状态倒计时
      if (e.slowTimer > 0) e.slowTimer -= dt;
      if (e.freezeTimer > 0) e.freezeTimer -= dt;
      if (e.weakenTimer > 0) e.weakenTimer -= dt;
      if (e.bossStunTimer > 0) e.bossStunTimer -= dt;

      // 毒雾持续伤害
      if (e.poisonTimer > 0) {
        e.poisonTimer -= dt;
        e.hp -= e.poisonDps * dt;
        if (Math.random() < dt * 4) {
          this.effects.spawnParticles(e.position.clone().add(new THREE.Vector3(0, 1.0, 0)), '#4ade80', 1, 1.5, -1, 0.7);
        }
        if (e.hp <= 0) {
          onEnemyKilledByDot(e);
          continue;
        }
      }

      // 受击闪烁
      if (e.hitFlashTimer > 0) {
        e.hitFlashTimer -= dt;
        e.visual.baseMat.emissive.setHex(0xffffff);
        e.visual.baseMat.emissiveIntensity = 0.85;
      } else {
        e.visual.baseMat.emissive.setHex(e.freezeTimer > 0 ? 0x22d3ee : 0x000000);
        e.visual.baseMat.emissiveIntensity = e.freezeTimer > 0 ? 0.5 : 0;
      }

      // 头顶血条更新
      e.visual.hpBg.lookAt(camera.position);
      e.visual.hpFill.lookAt(camera.position);
      const ratio = Math.max(0.01, e.hp / e.maxHp);
      e.visual.hpFill.scale.x = ratio;

      // === 自爆怪逻辑 ===
      if (e.type === 'bomber') {
        const nearTrap = trapSystem.traps.find((t) => t.slot.surface !== 'ceiling' && t.position.distanceTo(e.position) <= 3.4);
        const nearPlayer = !state.isDead && playerPos.distanceTo(e.position) <= 3.2;
        if ((nearTrap || nearPlayer) && !e.bomberPrimed) {
          e.bomberPrimed = true;
          e.bomberTimer = 0.65;
          this.audio.playAlert();
        }
        if (e.bomberPrimed) {
          e.bomberTimer -= dt;
          e.visual.accentMat.color.setHex(Math.floor(e.bomberTimer * 18) % 2 === 0 ? 0xffffff : 0xf43f5e);
          if (e.bomberTimer <= 0) {
            this.audio.playExplosion(true);
            this.effects.spawnParticles(e.position.clone().add(new THREE.Vector3(0, 1.0, 0)), '#f97316', 24, 9, 10, 1.4);
            // 轰炸周围陷阱
            for (const t of [...trapSystem.traps]) {
              if (t.position.distanceTo(e.position) <= 5.2) {
                trapSystem.damageTrap(t, e.cfg.trapDamage, state);
              }
            }
            if (!state.isDead && playerPos.distanceTo(e.position) <= 5.5) {
              onDamagePlayer(32);
            }
            this.removeEnemy(e);
            continue;
          }
          continue;
        }
      }

      // === EMP 干扰兵逻辑 ===
      if (e.type === 'emp') {
        e.empCooldown -= dt;
        if (e.empCooldown <= 0) {
          e.empCooldown = 6.2;
          this.effects.spawnParticles(e.position.clone().add(new THREE.Vector3(0, 1.4, 0)), '#38bdf8', 14, 7, 1);
          for (const t of trapSystem.traps) {
            if (!t.immuneToEmp && t.position.distanceTo(e.position) <= 7.5) {
              t.empTimer = Math.max(t.empTimer, 2.5);
            }
          }
        }
      }

      // === 太空攻击战舰优先反击防空导弹 ===
      if (e.type === 'gunship') {
        e.attackCooldown -= dt;
        if (e.attackCooldown <= 0) {
          const targetTrap = trapSystem.traps.find(
            (t) => t.trapId === 'skysam' && t.position.distanceTo(e.position) <= 28
          );
          if (targetTrap) {
            e.attackCooldown = 1 / Math.max(0.1, e.cfg.attackRate);
            const targetPos = targetTrap.position.clone();
            this.effects.spawnProjectile({
              from: e.position.clone(),
              to: targetPos,
              speed: 14,
              color: '#fb7185',
              isEnemy: true,
              damage: e.cfg.trapDamage,
              scale: 1.4,
            });
          }
        }
      }

      // === 最终 BOSS 技能 ===
      if (e.type === 'boss') {
        if (e.bossStunTimer > 0) {
          e.visual.weakSpot?.scale.setScalar(1.3);
          continue;
        }
        // 胸口弱点蓄力
        if (e.bossCharging) {
          e.bossChargeTimer -= dt;
          const pulse = 1.2 + Math.sin(e.bossChargeTimer * 18) * 0.35;
          e.visual.weakSpot?.scale.setScalar(pulse);
          if (e.bossChargeDmgTaken >= 950) {
            e.bossCharging = false;
            e.bossStunTimer = 4.5;
            e.bossChargeTimer = 24.0;
            onBanner('✓ 成功打断 BOSS 蓄力！BOSS 进入眩晕易伤状态！');
            this.audio.playUpgrade();
          } else if (e.bossChargeTimer <= 0) {
            e.bossCharging = false;
            e.bossChargeTimer = 24.0;
            onDamageCore(18);
            onBanner('✗ 未能打断！BOSS 能量光束重创基地核心 (-18 HP)！', true);
            this.effects.spawnBeam(
              e.position.clone().add(new THREE.Vector3(0, 3, 0)),
              this.mapBuilder.blueprint.corePos.clone().add(new THREE.Vector3(0, 3.5, 0)),
              '#f43f5e',
              0.45,
              0.5
            );
          }
        } else {
          e.bossChargeTimer -= dt;
          if (e.bossChargeTimer <= 0) {
            e.bossCharging = true;
            e.bossChargeTimer = 6.0;
            e.bossChargeDmgTaken = 0;
            onBanner('⚠ BOSS 胸口核心蓄力中！快用步枪集火发光弱点打断！', true);
            this.audio.playAlert();
          }
        }

        // 震荡重锤（红圈预警）
        if (e.bossSlamWarning) {
          e.bossSlamTimer -= dt;
          const p = 1 - Math.max(0, e.bossSlamTimer / 2.2);
          this.mapBuilder.setBossDangerRing(true, e.bossSlamPos, p);
          if (e.bossSlamTimer <= 0) {
            e.bossSlamWarning = false;
            this.mapBuilder.setBossDangerRing(false);
            this.audio.playExplosion(true);
            this.effects.spawnParticles(e.bossSlamPos, '#f43f5e', 28, 10, 12, 1.5);
            for (const t of [...trapSystem.traps]) {
              if (t.slot.surface === 'ground' && t.position.distanceTo(e.bossSlamPos) <= 6.0) {
                trapSystem.damageTrap(t, 460, state);
              }
            }
            if (!state.isDead && playerPos.distanceTo(e.bossSlamPos) <= 6.0) {
              onDamagePlayer(35);
            }
            e.bossSlamTimer = 10.5;
          }
        } else {
          e.bossSlamTimer -= dt;
          if (e.bossSlamTimer <= 0) {
            const targetTrap = trapSystem.traps.find((t) => t.slot.surface === 'ground' && t.position.distanceTo(e.position) <= 10);
            if (targetTrap) {
              e.bossSlamWarning = true;
              e.bossSlamTimer = 2.2;
              e.bossSlamPos.copy(targetTrap.position);
              this.audio.playAlert();
            } else {
              e.bossSlamTimer = 3.0;
            }
          }
        }

        // 召唤护卫战机
        e.bossSummonTimer -= dt;
        if (e.bossSummonTimer <= 0) {
          e.bossSummonTimer = 20.0;
          this.spawnEnemy('fighter', 'air', hpMul * 0.85);
          this.spawnEnemy('fighter', 'air', hpMul * 0.85);
        }
      }

      // === 堵路检测（88 自修塔拦截地面怪） ===
      let blocker: TrapInstance | null = null;
      if (!e.cfg.isAir) {
        let bestDist = Infinity;
        for (const t of trapSystem.traps) {
          if (t.trapId !== 'aegis88') continue;
          if (Math.abs(t.position.y - e.position.y) > 2.2) continue;
          const d = t.position.distanceTo(e.position);
          if (d <= e.cfg.radius + 1.95 && d < bestDist) {
            bestDist = d;
            blocker = t;
          }
        }
      }

      if (blocker) {
        e.attackCooldown -= dt * (e.slowTimer > 0 ? 0.65 : 1.0);
        if (e.attackCooldown <= 0) {
          e.attackCooldown = 1 / Math.max(0.2, e.cfg.attackRate);
          trapSystem.damageTrap(blocker, e.cfg.trapDamage, state);
          this.effects.spawnParticles(blocker.position.clone().add(new THREE.Vector3(0, 1.2, 0)), '#facc15', 5, 3, 6);
          // 泰坦壁垒反伤（4级分支 B）
          if (state.trapBranches.aegis88 === 'B') {
            e.hp -= 28;
            if (e.hp <= 0) {
              onEnemyKilledByDot(e);
              continue;
            }
          }
        }
        continue;
      }

      // === 沿着航点推进 ===
      if (e.freezeTimer <= 0) {
        const slowFactor = e.slowTimer > 0 ? 0.55 : 1.0;
        e.pathProgress += e.cfg.speed * speedMul * slowFactor * dt;
      }

      const sample = samplePathAtDistance(e.path, e.pathProgress, _samplePos);
      e.position.copy(_samplePos);
      e.visual.root.position.copy(e.position);

      // 朝向移动方向
      const yaw = Math.atan2(sample.tangent.x, sample.tangent.z);
      e.visual.root.rotation.y = yaw;

      // 行走摆动动画
      if (e.visual.legs.length > 0 && e.freezeTimer <= 0) {
        e.animTime += dt * e.cfg.speed * 2.2;
        e.visual.legs.forEach((leg, idx) => {
          leg.rotation.x = Math.sin(e.animTime + (idx % 2 === 0 ? 0 : Math.PI)) * 0.45;
        });
      } else if (e.cfg.isAir) {
        e.animTime += dt * 4;
        e.visual.root.position.y += Math.sin(e.animTime) * 0.25;
      }

      if (sample.done) {
        onDamageCore(e.cfg.coreDamage);
        this.removeEnemy(e);
      }
    }
  }

  clear(): void {
    for (const e of this.enemies) {
      this.group.remove(e.visual.root);
    }
    this.enemies.length = 0;
    this.mapBuilder.setBossDangerRing(false);
  }
}

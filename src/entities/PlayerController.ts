import * as THREE from 'three';
import { AudioEngine } from '../core/AudioEngine';
import { GameState, WeaponId } from '../core/GameState';
import { InputManager } from '../core/InputManager';
import { PixelTextures } from '../core/PixelTextures';
import { MapBlueprint } from '../world/MapBlueprints';
import { clampPlayerToBlueprint, getFloorHeightAt } from '../world/MapLayout';
import { EffectsSystem } from './EffectsSystem';
import { EnemyInstance } from './EnemySystem';
import { TrapInstance } from './TrapSystem';

export class PlayerController {
  readonly position = new THREE.Vector3();
  private velocityY = 0;
  private onGround = true;
  private yaw = 0; // 0 表示朝 -Z（迎击红门方向）
  private pitch = 0;
  private fireCooldown = 0;
  private bobTime = 0;
  private recoil = 0;

  // 第一人称武器视图模型
  readonly viewModelGroup = new THREE.Group();
  private gunMeshes: Record<WeaponId, THREE.Group>;
  private muzzleLight: THREE.Sprite;
  private muzzleTimer = 0;

  private audio: AudioEngine;
  private effects: EffectsSystem;
  private raycaster = new THREE.Raycaster();

  constructor(camera: THREE.PerspectiveCamera, audio: AudioEngine, effects: EffectsSystem, textures: PixelTextures) {
    this.audio = audio;
    this.effects = effects;

    this.gunMeshes = {
      1: this.buildRifleMesh(),
      2: this.buildShotgunMesh(),
      3: this.buildToolMesh(),
    };
    this.viewModelGroup.add(this.gunMeshes[1], this.gunMeshes[2], this.gunMeshes[3]);
    this.viewModelGroup.position.set(0.4, -0.32, -0.66);

    this.muzzleLight = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: textures.glowParticle,
        color: 0xfde047,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.muzzleLight.scale.set(0.46, 0.46, 1);
    this.muzzleLight.position.set(0, 0.05, -0.82);
    this.muzzleLight.visible = false;
    this.viewModelGroup.add(this.muzzleLight);

    camera.add(this.viewModelGroup);
    this.reset();
  }

  private buildRifleMesh(): THREE.Group {
    // 经典老逆战《死神猎手》：暗夜黑+钛钢灰修长连狙 + 幽绿发光导能翼片 + 高倍狙击镜 + 前端战术刃
    const g = new THREE.Group();
    const metalDark = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.34, metalness: 0.78 });
    const steel = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.26, metalness: 0.86 });
    const reaperGreen = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 1.65,
      roughness: 0.16,
    });

    const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.18, 0.92), metalDark);
    const shroud = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.56), steel);
    shroud.position.set(0, 0.06, -0.2);

    // 修长连狙枪管 + 消焰器
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.036, 0.85, 14), steel);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.035, -0.74);
    const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.038, 0.16, 12), metalDark);
    muzzle.rotation.x = Math.PI / 2;
    muzzle.position.set(0, 0.035, -1.16);

    // 侧翼幽绿能量导轨与展开翼片
    for (const sx of [-0.08, 0.08]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.034, 0.62), reaperGreen);
      strip.position.set(sx, 0.02, -0.2);
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.02, 0.32), reaperGreen);
      fin.position.set(sx * 1.35, 0.08, -0.26);
      fin.rotation.z = sx > 0 ? -0.35 : 0.35;
      g.add(strip, fin);
    }

    // 枪口下方死神镰刃装饰
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.09, 0.34), reaperGreen);
    blade.position.set(0, -0.055, -0.9);
    blade.rotation.x = -0.18;

    // 高倍狙击瞄准镜（带幽绿镜片）
    const scopeBody = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.04, 0.38, 16), metalDark);
    scopeBody.rotation.x = Math.PI / 2;
    scopeBody.position.set(0, 0.165, -0.05);
    const scopeLens = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.02, 16), reaperGreen);
    scopeLens.rotation.x = Math.PI / 2;
    scopeLens.position.set(0, 0.165, -0.24);

    const mag = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.24, 0.13), steel);
    mag.position.set(0, -0.17, -0.06);
    mag.rotation.x = 0.22;

    g.add(receiver, shroud, barrel, muzzle, blade, scopeBody, scopeLens, mag);
    return g;
  }

  private buildShotgunMesh(): THREE.Group {
    // 经典老逆战《飓风之龙》：土豪金+赤红金属烤漆 + 缠绕枪身机械龙头与金色龙脊 + 龙焰双管
    const g = new THREE.Group();
    const crimson = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.35, metalness: 0.62 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.22, metalness: 0.92 });
    const darkSteel = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.4, metalness: 0.72 });
    const fire = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xea580c,
      emissiveIntensity: 1.75,
      roughness: 0.15,
    });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.8), crimson);
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.74), gold);
    spine.position.set(0, 0.13, -0.1);

    // 双联重型金色枪管
    for (const bx of [-0.048, 0.048]) {
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.048, 0.68, 14), gold);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(bx, 0.045, -0.62);
      g.add(barrel);
    }

    // 缠绕枪口前方的机械龙头（龙颌 + 龙角 + 赤红发光龙眼）
    const dragonHead = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.28), gold);
    dragonHead.position.set(0, 0.07, -0.78);
    const dragonJaw = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.07, 0.24), crimson);
    dragonJaw.position.set(0, -0.05, -0.82);
    dragonJaw.rotation.x = 0.28;
    for (const sx of [-0.085, 0.085]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.2, 6), gold);
      horn.position.set(sx, 0.2, -0.64);
      horn.rotation.x = -0.65;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), fire);
      eye.position.set(sx * 1.15, 0.1, -0.84);
      g.add(horn, eye);
    }

    // 龙鳞金色护板与下置弹鼓
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 14), darkSteel);
    drum.rotation.z = Math.PI / 2;
    drum.position.set(0, -0.14, -0.12);
    const fireCore = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.3, 12), fire);
    fireCore.rotation.x = Math.PI / 2;
    fireCore.position.set(0, -0.06, -0.45);

    g.add(body, spine, dragonHead, dragonJaw, drum, fireCore);
    return g;
  }

  private buildToolMesh(): THREE.Group {
    // 经典老逆战塔防装置枪：航天白+科技蓝遥控器主体 + 倾斜蓝色全息小屏 + 绿色扫描透镜
    const g = new THREE.Group();
    const whiteBody = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.32, metalness: 0.38 });
    const blueTrim = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.55 });
    const holoScreen = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 });
    const greenCore = new THREE.MeshStandardMaterial({
      color: 0x4ade80,
      emissive: 0x22c55e,
      emissiveIntensity: 1.5,
      roughness: 0.15,
    });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.52), whiteBody);
    const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.12, 0.4), blueTrim);
    sideL.position.set(-0.1, 0, -0.04);
    const sideR = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.12, 0.4), blueTrim);
    sideR.position.set(0.1, 0, -0.04);

    // 标志性倾斜全息小屏幕
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.13), holoScreen);
    screen.position.set(0, 0.16, -0.02);
    screen.rotation.x = -0.55;

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.1, 0.02, 10, 20),
      blueTrim
    );
    ring.position.set(0, 0.01, -0.34);

    const core = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 12), greenCore);
    core.position.set(0, 0.01, -0.36);

    g.add(body, sideL, sideR, screen, ring, core);
    return g;
  }

  reset(spawnPos?: THREE.Vector3): void {
    if (spawnPos) {
      this.position.copy(spawnPos);
    } else {
      this.position.set(0, 0, 17);
    }
    this.velocityY = 0;
    this.onGround = true;
    this.yaw = 0;
    this.pitch = 0.02;
    this.fireCooldown = 0;
    this.recoil = 0;
  }

  setWeaponVisible(weapon: WeaponId, visible: boolean): void {
    this.viewModelGroup.visible = visible;
    this.gunMeshes[1].visible = weapon === 1;
    this.gunMeshes[2].visible = weapon === 2;
    this.gunMeshes[3].visible = weapon === 3;
  }

  updateFps(
    dt: number,
    input: InputManager,
    camera: THREE.PerspectiveCamera,
    state: GameState,
    blueprint: MapBlueprint
  ): void {
    if (input.isPointerLocked && !state.isDead) {
      const { dx, dy } = input.consumeMouseDelta();
      const sens = 0.0022;
      this.yaw -= dx * sens;
      this.pitch = THREE.MathUtils.clamp(this.pitch - dy * sens, -1.35, 1.35);
    } else {
      input.consumeMouseDelta();
    }

    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

    const prevPos = this.position.clone();
    const move = new THREE.Vector3();
    if (!state.isDead) {
      if (input.keys.has('KeyW')) move.add(forward);
      if (input.keys.has('KeyS')) move.sub(forward);
      if (input.keys.has('KeyD')) move.add(right);
      if (input.keys.has('KeyA')) move.sub(right);
    }

    const speed = state.ultActive ? 12.2 : 9.8;
    if (move.lengthSq() > 0.01) {
      move.normalize().multiplyScalar(speed * dt);
      this.position.add(move);
      this.bobTime += dt * 11;
    }

    // 跳跃与重力
    if (!state.isDead && input.keys.has('Space') && this.onGround) {
      this.velocityY = 8.4;
      this.onGround = false;
    }
    this.velocityY -= 21 * dt;
    this.position.y += this.velocityY * dt;

    clampPlayerToBlueprint(this.position, prevPos, blueprint);
    const groundY = getFloorHeightAt(this.position.x, this.position.z, prevPos.y, blueprint);
    if (this.position.y <= groundY) {
      this.position.y = groundY;
      this.velocityY = 0;
      this.onGround = true;
    }

    // 同步相机位置与视角
    camera.position.set(this.position.x, this.position.y + 1.85, this.position.z);
    camera.rotation.order = 'YXZ';
    camera.rotation.y = this.yaw;
    camera.rotation.x = this.pitch;
    camera.rotation.z = 0;

    // 武器晃动与后坐力
    this.recoil = THREE.MathUtils.lerp(this.recoil, 0, Math.min(1, dt * 14));
    const bobX = Math.sin(this.bobTime) * 0.015;
    const bobY = Math.abs(Math.cos(this.bobTime)) * 0.015;
    this.viewModelGroup.position.set(0.42 + bobX, -0.34 - bobY + this.recoil * 0.06, -0.68 + this.recoil * 0.14);
    this.viewModelGroup.rotation.x = this.recoil * 0.12;

    if (this.muzzleTimer > 0) {
      this.muzzleTimer -= dt;
      this.muzzleLight.visible = true;
    } else {
      this.muzzleLight.visible = false;
    }

    if (this.fireCooldown > 0) this.fireCooldown -= dt;
  }

  tryFireWeapon(
    camera: THREE.PerspectiveCamera,
    state: GameState,
    enemies: EnemyInstance[],
    traps: TrapInstance[],
    onHitEnemy: (e: EnemyInstance, dmg: number, isCrit: boolean, hitWeakSpot: boolean) => void,
    onRepairTrap: (t: TrapInstance, heal: number) => void
  ): boolean {
    if (this.fireCooldown > 0 || state.isDead) return false;

    const rateMul = state.ultActive ? 1.9 : 1.0;
    const dmgMul = state.weaponDmgMul * (state.ultActive ? 1.35 : 1.0);

    // 收集敌人射线目标
    const enemyMeshes: THREE.Object3D[] = [];
    for (const e of enemies) enemyMeshes.push(e.visual.root);

    const muzzleWorld = new THREE.Vector3(0.28, -0.22, -0.9).applyMatrix4(camera.matrixWorld);

    if (state.activeWeapon === 1) {
      // 脉冲猎手步枪（致敬死神猎手：穿透最多 3 名敌人 + 爆头双倍）
      this.fireCooldown = 0.145 / rateMul;
      this.recoil = 0.5;
      this.muzzleTimer = 0.045;
      this.audio.playRifleShot();

      this.raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
      const hits = this.raycaster.intersectObjects(enemyMeshes, true);
      const endPt = this.raycaster.ray.origin.clone().addScaledVector(this.raycaster.ray.direction, 65);

      const hitSet = new Set<string>();
      let pierceCount = 0;
      for (const h of hits) {
        const uid = h.object.userData.enemyUid as string | undefined;
        if (!uid || hitSet.has(uid)) continue;
        const enemy = enemies.find((e) => e.uid === uid);
        if (!enemy || enemy.hp <= 0) continue;

        hitSet.add(uid);
        pierceCount++;
        const isHead = !!h.object.userData.isHead;
        const isWeak = !!h.object.userData.isWeakSpot;
        const crit = isHead || isWeak;
        const dmg = 42 * dmgMul * (crit ? 2.0 : 1.0);
        onHitEnemy(enemy, dmg, crit, isWeak);
        this.effects.spawnParticles(h.point, crit ? '#facc15' : '#34d399', 5, 4, 5);
        if (pierceCount >= 3) {
          endPt.copy(h.point);
          break;
        }
      }
      this.effects.spawnBeam(muzzleWorld, endPt, state.ultActive ? '#facc15' : '#10b981', 0.048, 0.085);
      return true;
    }

    if (state.activeWeapon === 2) {
      // 龙息等离子霰弹（致敬飓风之龙：7弹丸高爆发+击退）
      this.fireCooldown = 0.58 / rateMul;
      this.recoil = 1.1;
      this.muzzleTimer = 0.075;
      this.audio.playShotgunShot();

      for (let i = 0; i < 7; i++) {
        const spread = new THREE.Vector2((Math.random() - 0.5) * 0.14, (Math.random() - 0.5) * 0.11);
        this.raycaster.setFromCamera(spread, camera);
        const hits = this.raycaster.intersectObjects(enemyMeshes, true);
        const endPt = this.raycaster.ray.origin.clone().addScaledVector(this.raycaster.ray.direction, 22);
        if (hits.length > 0 && hits[0].distance <= 22) {
          const h = hits[0];
          endPt.copy(h.point);
          const uid = h.object.userData.enemyUid as string | undefined;
          const enemy = enemies.find((e) => e.uid === uid);
          if (enemy && enemy.hp > 0) {
            const isCrit = !!h.object.userData.isHead || !!h.object.userData.isWeakSpot;
            const dmg = 26 * dmgMul * (isCrit ? 1.65 : 1.0);
            onHitEnemy(enemy, dmg, isCrit, !!h.object.userData.isWeakSpot);
            if (!enemy.cfg.isAir && enemy.type !== 'boss') {
              enemy.pathProgress = Math.max(0, enemy.pathProgress - (enemy.cfg.isHeavy ? 0.35 : 0.9));
            }
            this.effects.spawnParticles(h.point, '#fb923c', 4, 4, 5);
          }
        }
        this.effects.spawnBeam(muzzleWorld, endPt, '#fb923c', 0.035, 0.09);
      }
      return true;
    }

    if (state.activeWeapon === 3) {
      // 纳米修理枪（对着残血陷阱按左键手动抢修回血）
      this.fireCooldown = 0.14;
      this.raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
      const trapRoots = traps.map((t) => t.visual.root);
      const hits = this.raycaster.intersectObjects(trapRoots, true);
      if (hits.length > 0 && hits[0].distance <= 14) {
        const hitObj = hits[0].object;
        const target = traps.find((t) => {
          let p: THREE.Object3D | null = hitObj;
          while (p) {
            if (p === t.visual.root) return true;
            p = p.parent;
          }
          return false;
        });
        if (target && target.hp < target.maxHp) {
          onRepairTrap(target, 26);
          this.effects.spawnBeam(muzzleWorld, hits[0].point, '#4ade80', 0.06, 0.12);
          this.audio.playRepairHum();
          return true;
        }
      }
    }

    return false;
  }
}

import * as THREE from 'three';
import { PixelTextures } from '../core/PixelTextures';

interface Particle {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  gravity: number;
  scale0: number;
}

interface Beam {
  mesh: THREE.Mesh;
  outerMesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  outerMat: THREE.MeshBasicMaterial;
  life: number;
  maxLife: number;
}

interface Projectile {
  mesh: THREE.Mesh;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  isEnemy: boolean;
  damage: number;
  splashRadius: number;
  targetPos?: THREE.Vector3;
  onHit?: () => void;
}

export type FloaterKind = 'normal' | 'crit' | 'gold' | 'heal';

interface Floater {
  el: HTMLDivElement;
  worldPos: THREE.Vector3;
  life: number;
  maxLife: number;
  vy: number;
}

const _tmpVec = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);

export class EffectsSystem {
  readonly group = new THREE.Group();
  private textures: PixelTextures;
  private particles: Particle[] = [];
  private beams: Beam[] = [];
  readonly projectiles: Projectile[] = [];
  private floaters: Floater[] = [];
  private floaterLayer: HTMLElement;

  private beamGeo = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true);
  private projGeo = new THREE.SphereGeometry(0.24, 12, 10);

  constructor(floaterLayer: HTMLElement, textures: PixelTextures) {
    this.floaterLayer = floaterLayer;
    this.textures = textures;
  }

  spawnParticles(
    pos: THREE.Vector3,
    colorHex: string | number,
    count: number,
    speed = 5.5,
    gravity = 9.0,
    scale = 1.0
  ): void {
    if (this.particles.length > 260) return;
    const c = new THREE.Color(colorHex);
    for (let i = 0; i < count; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.textures.glowParticle,
        color: c,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.copy(pos);
      const s = scale * (0.48 + Math.random() * 0.62);
      sprite.scale.set(s, s, 1);
      this.group.add(sprite);
      const theta = Math.random() * Math.PI * 2;
      const spd = speed * (0.35 + Math.random() * 0.85);
      this.particles.push({
        sprite,
        mat,
        vel: new THREE.Vector3(
          Math.cos(theta) * spd,
          (Math.random() * 0.85 + 0.25) * speed * 0.78,
          Math.sin(theta) * spd
        ),
        life: 0,
        maxLife: 0.28 + Math.random() * 0.3,
        gravity,
        scale0: s,
      });
    }
  }

  spawnBeam(
    from: THREE.Vector3,
    to: THREE.Vector3,
    colorHex: string | number,
    thickness = 0.075,
    duration = 0.12
  ): void {
    if (this.beams.length > 60) return;
    const dir = _tmpVec.subVectors(to, from);
    const len = dir.length();
    if (len < 0.05) return;

    const mid = from.clone().addScaledVector(dir, 0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(_up, dir.clone().normalize());

    // 内核高亮白芯 + 外层霓虹光晕
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(this.beamGeo, mat);
    mesh.position.copy(mid);
    mesh.scale.set(thickness * 0.55, len, thickness * 0.55);
    mesh.quaternion.copy(quat);
    this.group.add(mesh);

    const outerMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex),
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const outerMesh = new THREE.Mesh(this.beamGeo, outerMat);
    outerMesh.position.copy(mid);
    outerMesh.scale.set(thickness * 1.9, len, thickness * 1.9);
    outerMesh.quaternion.copy(quat);
    this.group.add(outerMesh);

    this.beams.push({ mesh, outerMesh, mat, outerMat, life: 0, maxLife: duration });
  }

  spawnProjectile(opts: {
    from: THREE.Vector3;
    to: THREE.Vector3;
    speed: number;
    color: string | number;
    isEnemy?: boolean;
    damage?: number;
    splashRadius?: number;
    scale?: number;
    onHit?: () => void;
  }): Projectile {
    const dir = new THREE.Vector3().subVectors(opts.to, opts.from).normalize();
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(opts.color) });
    const mesh = new THREE.Mesh(this.projGeo, mat);
    mesh.position.copy(opts.from);
    const s = opts.scale ?? 1.0;
    mesh.scale.set(s * 0.9, s * 0.9, s * 1.65);
    mesh.lookAt(opts.to);
    this.group.add(mesh);
    const dist = opts.from.distanceTo(opts.to);
    const p: Projectile = {
      mesh,
      pos: opts.from.clone(),
      vel: dir.multiplyScalar(opts.speed),
      life: dist / Math.max(1, opts.speed),
      isEnemy: !!opts.isEnemy,
      damage: opts.damage ?? 0,
      splashRadius: opts.splashRadius ?? 0,
      targetPos: opts.to.clone(),
      onHit: opts.onHit,
    };
    this.projectiles.push(p);
    return p;
  }

  removeProjectile(index: number): void {
    const p = this.projectiles[index];
    if (!p) return;
    this.group.remove(p.mesh);
    (p.mesh.material as THREE.Material).dispose();
    this.projectiles.splice(index, 1);
  }

  spawnFloater(worldPos: THREE.Vector3, text: string, kind: FloaterKind = 'normal'): void {
    if (this.floaters.length > 42) {
      const old = this.floaters.shift();
      old?.el.remove();
    }
    const el = document.createElement('div');
    el.className = `dmg-floater ${kind}`;
    el.textContent = text;
    this.floaterLayer.appendChild(el);
    this.floaters.push({
      el,
      worldPos: worldPos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.5, 0.3, (Math.random() - 0.5) * 0.5)),
      life: 0,
      maxLife: kind === 'gold' ? 0.85 : 0.65,
      vy: kind === 'crit' ? 2.6 : 1.7,
    });
  }

  update(dt: number, camera: THREE.Camera, onEnemyProjectileHit?: (p: Projectile) => void): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life += dt;
      if (pt.life >= pt.maxLife) {
        this.group.remove(pt.sprite);
        pt.mat.dispose();
        this.particles.splice(i, 1);
        continue;
      }
      pt.vel.y -= pt.gravity * dt;
      pt.sprite.position.addScaledVector(pt.vel, dt);
      const t = pt.life / pt.maxLife;
      pt.mat.opacity = (1 - t) * 0.95;
      const curS = pt.scale0 * (1 + t * 0.55);
      pt.sprite.scale.set(curS, curS, 1);
    }

    for (let i = this.beams.length - 1; i >= 0; i--) {
      const b = this.beams[i];
      b.life += dt;
      if (b.life >= b.maxLife) {
        this.group.remove(b.mesh);
        this.group.remove(b.outerMesh);
        b.mat.dispose();
        b.outerMat.dispose();
        this.beams.splice(i, 1);
        continue;
      }
      const a = 1 - b.life / b.maxLife;
      b.mat.opacity = a * 0.95;
      b.outerMat.opacity = a * 0.55;
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.life -= dt;
      pr.pos.addScaledVector(pr.vel, dt);
      pr.mesh.position.copy(pr.pos);
      if (pr.life <= 0) {
        if (pr.isEnemy) {
          onEnemyProjectileHit?.(pr);
        } else {
          pr.onHit?.();
        }
        this.removeProjectile(i);
      }
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    for (let i = this.floaters.length - 1; i >= 0; i--) {
      const f = this.floaters[i];
      f.life += dt;
      if (f.life >= f.maxLife) {
        f.el.remove();
        this.floaters.splice(i, 1);
        continue;
      }
      f.worldPos.y += f.vy * dt;
      _tmpVec.copy(f.worldPos).project(camera);
      if (_tmpVec.z > 1) {
        f.el.style.display = 'none';
      } else {
        const sx = (_tmpVec.x * 0.5 + 0.5) * width;
        const sy = (-_tmpVec.y * 0.5 + 0.5) * height;
        f.el.style.display = 'block';
        f.el.style.left = `${sx}px`;
        f.el.style.top = `${sy}px`;
        f.el.style.opacity = `${1 - f.life / f.maxLife}`;
      }
    }
  }

  clear(): void {
    for (const pt of this.particles) {
      this.group.remove(pt.sprite);
      pt.mat.dispose();
    }
    this.particles = [];
    for (const b of this.beams) {
      this.group.remove(b.mesh);
      this.group.remove(b.outerMesh);
      b.mat.dispose();
      b.outerMat.dispose();
    }
    this.beams = [];
    for (const p of this.projectiles) {
      this.group.remove(p.mesh);
      (p.mesh.material as THREE.Material).dispose();
    }
    this.projectiles.length = 0;
    for (const f of this.floaters) f.el.remove();
    this.floaters = [];
  }
}

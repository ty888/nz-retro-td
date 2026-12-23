import * as THREE from 'three';
import { ENEMIES, EnemyType } from '../config/enemies';
import { modelAssets } from '../core/ModelAssetLoader';
import { PixelTextures } from '../core/PixelTextures';

export interface BuiltEnemyVisual {
  root: THREE.Group;
  bodyMesh: THREE.Mesh;
  headMesh: THREE.Mesh;
  weakSpot?: THREE.Mesh;
  legs: THREE.Object3D[];
  hpBg: THREE.Mesh;
  hpFill: THREE.Mesh;
  baseMat: THREE.MeshStandardMaterial;
  accentMat: THREE.MeshStandardMaterial;
}

export function buildEnemyModel(type: EnemyType, textures: PixelTextures): BuiltEnemyVisual {
  const cfg = ENEMIES[type];
  const root = new THREE.Group();
  const legs: THREE.Object3D[] = [];
  const baseMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(cfg.color),
    roughness: 0.44,
    metalness: 0.58,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.52,
    metalness: 0.55,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.24,
    metalness: 0.85,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(cfg.accentColor),
    emissive: new THREE.Color(cfg.accentColor),
    emissiveIntensity: 1.45,
    roughness: 0.2,
  });
  const blueGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 1.2,
    roughness: 0.15,
  });

  if (!cfg.isAir) {
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(cfg.radius * 3.1, cfg.radius * 3.1),
      new THREE.MeshBasicMaterial({
        map: textures.contactShadow,
        transparent: true,
        depthWrite: false,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.03;
    root.add(shadow);
  }

  let bodyMesh: THREE.Mesh;
  let headMesh: THREE.Mesh;
  let weakSpot: THREE.Mesh | undefined;

  // 优先尝试自定义 .glb 怪物/BOSS 模型热替换
  const customEnemy = modelAssets.getEnemyClone(type, cfg.height);
  if (customEnemy) {
    root.add(customEnemy);
    bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), new THREE.MeshBasicMaterial({ visible: false }));
    headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4), new THREE.MeshBasicMaterial({ visible: false }));
    headMesh.position.y = cfg.headY;
    headMesh.userData.isHead = true;
    root.add(bodyMesh, headMesh);
  } else if (type === 'hound') {
    bodyMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 1.15, 12), baseMat);
    bodyMesh.rotation.x = Math.PI / 2;
    bodyMesh.position.y = 0.58;
    root.add(bodyMesh);

    headMesh = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.56, 10), baseMat);
    headMesh.rotation.x = Math.PI / 2;
    headMesh.position.set(0, 0.72, 0.72);
    headMesh.userData.isHead = true;
    root.add(headMesh);

    for (const ex of [-0.12, 0.12]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), accentMat);
      eye.position.set(ex, 0.78, 0.82);
      root.add(eye);
    }

    for (const [lx, lz] of [[-0.24, 0.36], [0.24, 0.36], [-0.24, -0.36], [0.24, -0.36]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.48, 8), steelMat);
      leg.position.set(lx, 0.24, lz);
      root.add(leg);
      legs.push(leg);
    }
  } else if (type === 'fighter') {
    // 老版本空间站标志性 UFO 飞碟（银灰碟身 + 红光穹顶 + 底部推进环）
    bodyMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.38, 0.42, 24), steelMat);
    root.add(bodyMesh);

    const under = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 0.65, 0.28, 24), darkMat);
    under.position.y = -0.32;
    root.add(under);

    const glowRing = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.08, 8, 24), accentMat);
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.y = -0.18;
    root.add(glowRing);

    headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.56, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), accentMat);
    headMesh.position.y = 0.18;
    headMesh.userData.isHead = true;
    root.add(headMesh);
  } else if (type === 'gunship') {
    // 重型双翼太空战舰
    bodyMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.18, 3.3, 16), baseMat);
    bodyMesh.rotation.x = Math.PI / 2;
    bodyMesh.scale.set(1.25, 1.0, 0.65);
    root.add(bodyMesh);

    const wing = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.22, 1.3), steelMat);
    wing.position.set(0, 0.08, -0.25);
    root.add(wing);

    for (const wx of [-1.85, 1.85]) {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 1.7, 12), darkMat);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(wx, -0.16, -0.1);
      root.add(pod);
      const glow = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 8), accentMat);
      glow.position.set(wx, -0.16, -0.98);
      root.add(glow);
    }

    headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.56, 16, 12), blueGlowMat);
    headMesh.scale.set(1.1, 0.62, 1.35);
    headMesh.position.set(0, 0.16, 1.28);
    headMesh.userData.isHead = true;
    root.add(headMesh);
  } else if (type === 'boss') {
    // 空间站领主 BOSS《机械先锋·领主》（左臂加特林机枪 + 右臂重型工业战锤 + 胸口黄色反应炉弱点）
    bodyMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.18, 2.4, 12), baseMat);
    bodyMesh.position.y = 2.95;
    root.add(bodyMesh);

    const chestArmor = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.7, 1.4), darkMat);
    chestArmor.position.set(0, 3.1, 0.32);
    root.add(chestArmor);

    for (const side of [-1, 1]) {
      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.92, 16, 12), steelMat);
      shoulder.scale.set(1.0, 0.85, 1.15);
      shoulder.position.set(side * 2.0, 3.88, 0);
      root.add(shoulder);

      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.46, 2.15, 12), darkMat);
      arm.position.set(side * 2.08, 2.25, 0.18);
      if (side === 1) {
        // 右臂巨型战锤
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.6, 10), steelMat);
        shaft.rotation.x = Math.PI / 2;
        shaft.position.set(0, -1.05, 0.9);
        const hammerHead = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 1.45, 8), accentMat);
        hammerHead.rotation.z = Math.PI / 2;
        hammerHead.position.set(0, -1.05, 2.05);
        arm.add(shaft, hammerHead);
      } else {
        // 左臂多管加特林机枪
        const gatling = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 1.9, 10), steelMat);
        gatling.rotation.x = Math.PI / 2;
        gatling.position.set(0, -0.85, 1.15);
        const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.25, 10), accentMat);
        muzzle.rotation.x = Math.PI / 2;
        muzzle.position.set(0, -0.85, 2.1);
        arm.add(gatling, muzzle);
      }
      root.add(arm);
      legs.push(arm);

      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.56, 1.75, 12), darkMat);
      leg.position.set(side * 0.88, 0.88, 0);
      root.add(leg);
      legs.push(leg);
    }

    headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.68, 16, 12), darkMat);
    headMesh.position.set(0, 4.65, 0.15);
    headMesh.userData.isHead = true;
    root.add(headMesh);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.24, 0.35), accentMat);
    visor.position.set(0, 4.68, 0.65);
    root.add(visor);

    weakSpot = new THREE.Mesh(
      new THREE.SphereGeometry(0.68, 20, 14),
      new THREE.MeshBasicMaterial({ color: 0xfacc15 })
    );
    weakSpot.position.set(0, 3.05, 1.16);
    weakSpot.userData.isWeakSpot = true;
    root.add(weakSpot);

    const weakRing = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.08, 10, 28), steelMat);
    weakRing.position.set(0, 3.05, 1.02);
    root.add(weakRing);
  } else {
    // 赛博格人形系列：苦工(佝偻电锯) / 盾剑 / 大铁锤 / 自爆苦工(C4红灯) / 双刀猴子
    const s = type === 'hammer' ? 1.42 : type === 'heavy' ? 1.24 : type === 'emp' ? 1.05 : type === 'bomber' ? 0.96 : 0.98;
    const hunch = type === 'cyborg' || type === 'bomber' ? 0.28 : 0.08;

    bodyMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.36 * s, 0.28 * s, 0.92 * s, 12), baseMat);
    bodyMesh.position.y = 1.08 * s;
    bodyMesh.rotation.x = hunch;
    root.add(bodyMesh);

    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.66 * s, 0.54 * s, 0.42 * s), darkMat);
    chest.position.set(0, 1.24 * s, (type === 'cyborg' || type === 'bomber' ? 0.14 : 0.06) * s);
    chest.rotation.x = hunch;
    root.add(chest);

    for (const side of [-1, 1]) {
      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.2 * s, 10, 8), steelMat);
      shoulder.position.set(side * 0.42 * s, 1.42 * s, (hunch > 0.2 ? 0.18 : 0) * s);
      root.add(shoulder);

      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * s, 0.08 * s, 0.65 * s, 8), darkMat);
      arm.position.set(side * 0.46 * s, 1.08 * s, 0.2 * s);
      arm.rotation.x = -0.55;
      root.add(arm);

      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.13 * s, 0.11 * s, 0.72 * s, 10), darkMat);
      leg.position.set(side * 0.2 * s, 0.36 * s, 0);
      root.add(leg);
      legs.push(leg);
    }

    headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.24 * s, 14, 10), darkMat);
    headMesh.position.set(0, (hunch > 0.2 ? 1.68 : 1.8) * s, (hunch > 0.2 ? 0.26 : 0.04) * s);
    headMesh.userData.isHead = true;
    root.add(headMesh);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.36 * s, 0.1 * s, 0.16 * s), accentMat);
    visor.position.set(0, headMesh.position.y + 0.02, headMesh.position.z + 0.2 * s);
    root.add(visor);

    if (type === 'cyborg') {
      // 老版苦工右手圆盘电锯
      const saw = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.06, 16), steelMat);
      saw.rotation.z = Math.PI / 2;
      saw.position.set(0.55, 1.02, 0.56);
      root.add(saw);
    } else if (type === 'heavy') {
      // 左手蓝色能量金属巨盾 + 右手合金宽剑
      const shield = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.48, 0.16), darkMat);
      shield.position.set(-0.56, 1.15, 0.58);
      const shieldTrim = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.56, 0.08), blueGlowMat);
      shieldTrim.position.set(-0.56, 1.15, 0.64);
      const sword = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 1.45), steelMat);
      sword.position.set(0.62, 1.25, 0.8);
      root.add(shield, shieldTrim, sword);
    } else if (type === 'hammer') {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.9, 8), steelMat);
      shaft.rotation.x = Math.PI / 2;
      shaft.position.set(0.75, 1.45, 0.62);
      const hammer = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.82, 8), accentMat);
      hammer.rotation.z = Math.PI / 2;
      hammer.position.set(0.75, 1.45, 1.5);
      root.add(shaft, hammer);
    } else if (type === 'bomber') {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.82, 14), accentMat);
      tank.position.set(0, 1.22, -0.32);
      root.add(tank);
    } else if (type === 'emp') {
      // 武装双刀猴子：双臂赤红发光战刃
      for (const side of [-1, 1]) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 1.25), accentMat);
        blade.position.set(side * 0.54, 1.05, 0.68);
        blade.rotation.y = side * -0.18;
        root.add(blade);
      }
    }
  }

  const barY = cfg.isAir ? 1.2 : cfg.height + 0.42;
  const barW = type === 'boss' ? 4.2 : cfg.isHeavy ? 1.65 : 1.1;
  const hpBg = new THREE.Mesh(
    new THREE.PlaneGeometry(barW, 0.15),
    new THREE.MeshBasicMaterial({ color: 0x090d16, side: THREE.DoubleSide })
  );
  hpBg.position.set(0, barY, 0);
  root.add(hpBg);

  const hpFill = new THREE.Mesh(
    new THREE.PlaneGeometry(barW - 0.06, 0.095),
    new THREE.MeshBasicMaterial({ color: cfg.isAir ? 0x38bdf8 : 0xf43f5e, side: THREE.DoubleSide })
  );
  hpFill.position.set(0, barY, 0.02);
  root.add(hpFill);

  root.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (m.isMesh && m !== hpBg && m !== hpFill) {
      const mat = m.material as THREE.Material;
      if (!mat?.transparent) {
        m.castShadow = true;
      }
    }
  });

  return { root, bodyMesh, headMesh, weakSpot, legs, hpBg, hpFill, baseMat, accentMat };
}

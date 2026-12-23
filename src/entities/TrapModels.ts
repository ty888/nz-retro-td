import * as THREE from 'three';
import { BranchKey, TrapId, TRAPS } from '../config/traps';
import { modelAssets } from '../core/ModelAssetLoader';
import { PixelTextures } from '../core/PixelTextures';

export interface BuiltTrapVisual {
  root: THREE.Group;
  turret?: THREE.Object3D;
  accentMeshes: THREE.Mesh[];
  shieldMesh?: THREE.Mesh;
  hpBarBg: THREE.Mesh;
  hpBarFill: THREE.Mesh;
  empIcon: THREE.Mesh;
}

export function buildTrapModel(
  trapId: TrapId,
  level: number,
  branch: BranchKey | undefined,
  textures: PixelTextures,
  wallNormalX = 1
): BuiltTrapVisual {
  const cfg = TRAPS[trapId];
  const root = new THREE.Group();
  const accentMeshes: THREE.Mesh[] = [];
  let turret: THREE.Object3D | undefined;
  let shieldMesh: THREE.Mesh | undefined;

  const baseColor = branch === 'A' ? cfg.branches[0].color : branch === 'B' ? cfg.branches[1].color : cfg.color;
  const whiteArmor = new THREE.MeshStandardMaterial({ color: 0xdbe4ef, roughness: 0.34, metalness: 0.45 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.46, metalness: 0.68 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.85 });
  const oliveMat = new THREE.MeshStandardMaterial({ color: 0x4d6b3c, roughness: 0.55, metalness: 0.38 });
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.4, metalness: 0.35 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(baseColor),
    emissive: new THREE.Color(baseColor),
    emissiveIntensity: 1.5,
    roughness: 0.18,
  });
  const blueCoreMat = new THREE.MeshStandardMaterial({
    color: branch === 'B' ? 0xfacc15 : 0x38bdf8,
    emissive: branch === 'B' ? 0xd97706 : 0x0284c7,
    emissiveIntensity: 1.6,
    roughness: 0.15,
  });

  // 优先尝试热替换自定义 .glb 高精模型（public/models/manifest.json）
  const customGlb = modelAssets.getTrapClone(trapId, cfg.surface === 'ceiling' ? 1.5 : 1.9);
  if (customGlb) {
    root.add(customGlb);
  } else switch (trapId) {
    case 'aegis88': {
      // 老版 88 自修复磁暴塔：厚重银白梯形装甲堡垒 + 四面发光蓝核灯槽 + 顶部十字高压电磁线圈
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.48, 0.95, 4), whiteArmor);
      base.rotation.y = Math.PI / 4;
      base.position.y = 0.48;
      root.add(base);

      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 1.08, 0.52, 4), darkMetal);
      upper.rotation.y = Math.PI / 4;
      upper.position.y = 1.18;
      root.add(upper);

      // 四角重型液压撑脚
      for (const [cx, cz] of [[-0.95, -0.95], [0.95, -0.95], [-0.95, 0.95], [0.95, 0.95]]) {
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.72, 0.32), steelMat);
        foot.position.set(cx, 0.36, cz);
        root.add(foot);
      }

      // 四面经典蓝色磁暴电路能量槽
      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const slot = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.36, 0.08), blueCoreMat);
        slot.position.set(Math.sin(ang) * 0.92, 0.56, Math.cos(ang) * 0.92);
        slot.rotation.y = ang;
        root.add(slot);
        accentMeshes.push(slot);
      }

      // 顶部旋转十字电磁线圈 + 电极球
      const coilGroup = new THREE.Group();
      coilGroup.position.y = 1.62;
      const bar1 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.14, 0.14), steelMat);
      const bar2 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 1.2), steelMat);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), blueCoreMat);
      orb.position.y = 0.2;
      coilGroup.add(bar1, bar2, orb);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.055, 8, 22), blueCoreMat);
      ring.rotation.x = Math.PI / 2;
      coilGroup.add(ring);
      root.add(coilGroup);
      turret = coilGroup;
      break;
    }

    case 'titan98': {
      // 老版 98 破坏者：高耸银灰+工程橙双足重型炮座 + 长方形双轨重炮（4级天启白金紫晶聚焦塔）
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.25, 0.48, 8), darkMetal);
      plinth.position.y = 0.24;
      root.add(plinth);
      for (const sx of [-0.65, 0.65]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.85, 0.48), whiteArmor);
        leg.position.set(sx, 0.72, 0);
        root.add(leg);
      }

      const head = new THREE.Group();
      head.position.y = 1.22;
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.62, 1.45), branch === 'B' ? whiteArmor : darkMetal);
      head.add(body);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.14, 0.9), branch === 'B' ? glowMat : orangeMat);
      trim.position.set(0, 0.34, 0);
      head.add(trim);

      if (branch === 'B') {
        // 4级天启分支：白金紫晶聚焦塔
        const core = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), glowMat);
        core.position.set(0, 0.1, 0.92);
        head.add(core);
        accentMeshes.push(core);
        for (let i = 0; i < 3; i++) {
          const ang = (i * Math.PI * 2) / 3;
          const fin = new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.1, 6), whiteArmor);
          fin.position.set(Math.cos(ang) * 0.36, 0.1 + Math.sin(ang) * 0.36, 1.05);
          fin.rotation.x = Math.PI / 2;
          head.add(fin);
        }
      } else if (branch === 'A') {
        // 4级歼灭者分支：三联装重型高爆炮管
        for (const ox of [-0.32, 0, 0.32]) {
          const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 1.65, 12), steelMat);
          barrel.rotation.x = Math.PI / 2;
          barrel.position.set(ox, 0.04, 1.05);
          head.add(barrel);
          const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.22, 12), orangeMat);
          bore.rotation.x = Math.PI / 2;
          bore.position.set(ox, 0.04, 1.82);
          head.add(bore);
          accentMeshes.push(bore);
        }
      } else {
        const gunBox = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.36, 1.45), steelMat);
        gunBox.position.set(0, 0.04, 1.0);
        head.add(gunBox);
        const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.3, 14), glowMat);
        bore.rotation.x = Math.PI / 2;
        bore.position.set(0, 0.04, 1.72);
        head.add(bore);
        accentMeshes.push(bore);
      }
      root.add(head);
      turret = head;
      break;
    }

    case 'flamer': {
      // 老版火焰发射器（喷火器）：红黑底座 + 双加压燃料罐 + 可旋转喷火嘴
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.08, 0.45, 12), darkMetal);
      base.position.y = 0.22;
      root.add(base);

      const tankMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.32, metalness: 0.55 });
      const head = new THREE.Group();
      head.position.y = 0.85;
      for (const tx of [-0.32, 0.32]) {
        const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.78, 14), tankMat);
        tank.position.set(tx, 0.08, -0.25);
        head.add(tank);
      }
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.14, 0.95, 12), steelMat);
      nozzle.rotation.x = Math.PI / 2;
      nozzle.position.set(0, 0.02, 0.52);
      head.add(nozzle);

      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), glowMat);
      tip.position.set(0, 0.02, 1.02);
      head.add(tip);
      accentMeshes.push(tip);
      root.add(head);
      turret = head;
      break;
    }

    case 'sentry': {
      // 老版机枪哨兵（机关枪）：紧凑三脚架 + 旋转机枪匣 + 枪管（4级加特林进化为六管）
      const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 0.55, 8), darkMetal);
      mount.position.y = 0.28;
      root.add(mount);
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3;
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.95), steelMat);
        leg.position.set(Math.sin(a) * 0.62, 0.12, Math.cos(a) * 0.62);
        leg.rotation.y = a;
        root.add(leg);
      }
      const head = new THREE.Group();
      head.position.y = 0.92;
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.48, 0.86), oliveMat);
      head.add(body);
      const ammo = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.36, 0.42), orangeMat);
      ammo.position.set(-0.46, -0.05, -0.05);
      head.add(ammo);

      if (branch === 'A') {
        for (let k = 0; k < 4; k++) {
          const a = (k * Math.PI) / 2;
          const b = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.35, 8), steelMat);
          b.rotation.x = Math.PI / 2;
          b.position.set(Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0.98);
          head.add(b);
        }
      } else {
        const barrelLen = branch === 'B' ? 1.85 : 1.15;
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.08, barrelLen, 10), steelMat);
        barrel.rotation.x = Math.PI / 2;
        barrel.position.set(0, 0.04, 0.45 + barrelLen / 2);
        head.add(barrel);
      }
      root.add(head);
      turret = head;
      break;
    }

    case 'crynet': {
      // 老版减速陷阱：扁平银黑圆形底盘 + 四向卡扣 + 圆形蓝色同心波纹光盘
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.32, 0.12, 24), darkMetal);
      pad.position.y = 0.06;
      root.add(pad);

      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.26), orangeMat);
        clamp.position.set(Math.sin(ang) * 1.15, 0.12, Math.cos(ang) * 1.15);
        clamp.rotation.y = ang;
        root.add(clamp);
      }

      const center = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.18, 16), glowMat);
      center.position.y = 0.12;
      root.add(center);

      const rippleMat = new THREE.MeshBasicMaterial({
        map: textures.cryNetRipple,
        color: new THREE.Color(branch === 'A' ? '#a855f7' : '#38bdf8'),
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ripple = new THREE.Mesh(new THREE.PlaneGeometry(2.65, 2.65), rippleMat);
      ripple.rotation.x = -Math.PI / 2;
      ripple.position.y = 0.16;
      root.add(ripple);
      accentMeshes.push(ripple);
      turret = ripple;
      break;
    }

    case 'skysam': {
      // 老版地面/二楼防空导弹架：四足液压底座 + 圆形转台 + 倾斜四联装军工矩形导弹发射箱
      const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.98, 0.3, 12), darkMetal);
      baseRing.position.y = 0.15;
      root.add(baseRing);

      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.72), steelMat);
        leg.position.set(Math.sin(ang) * 0.85, 0.12, Math.cos(ang) * 0.85);
        leg.rotation.y = ang;
        root.add(leg);
      }

      const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.56, 0.72, 12), oliveMat);
      pedestal.position.y = 0.62;
      root.add(pedestal);

      const head = new THREE.Group();
      head.position.y = 1.25;
      const launcherBox = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.68, 1.05), oliveMat);
      launcherBox.rotation.x = -0.35;
      head.add(launcherBox);

      const warheadMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0x991b1b, emissiveIntensity: 0.35 });
      for (const ox of [-0.34, 0.34]) {
        for (const oy of [-0.16, 0.16]) {
          const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.12, 12), darkMetal);
          tube.rotation.x = Math.PI / 2 - 0.35;
          tube.position.set(ox, oy + 0.04, 0.08);
          head.add(tube);

          const tip = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.28, 10), warheadMat);
          tip.rotation.x = Math.PI / 2 - 0.35;
          tip.position.set(ox, oy + 0.26, 0.62);
          head.add(tip);
          accentMeshes.push(tip);
        }
      }
      root.add(head);
      turret = head;
      break;
    }

    case 'wallLaser': {
      // 老版壁挂电墙：银黑长条装甲匣 + 上中下 3 组平行红色激光发射喷口
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.25, 2.0), whiteArmor);
      root.add(plate);
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.95, 1.35), darkMetal);
      const faceDir = wallNormalX > 0 ? 0.2 : -0.2;
      housing.position.x = faceDir;
      root.add(housing);

      for (const dy of [-0.6, 0, 0.6]) {
        const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.26, 14), steelMat);
        nozzle.rotation.z = Math.PI / 2;
        nozzle.position.set(faceDir * 1.4, dy, 0);
        root.add(nozzle);

        const lens = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), glowMat);
        lens.position.set(faceDir * 1.9, dy, 0);
        root.add(lens);
        accentMeshes.push(lens);
      }
      break;
    }

    case 'windTox': {
      // 老版狂风陷阱：黄黑工业警示方框 + 内嵌圆形重工涡轮 + 6 叶风扇
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.25, 2.25), orangeMat);
      root.add(frame);
      const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.98, 0.48, 22), darkMetal);
      inner.rotation.z = Math.PI / 2;
      root.add(inner);

      const fanGroup = new THREE.Group();
      fanGroup.position.x = wallNormalX > 0 ? 0.26 : -0.26;
      const hub = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 10), glowMat);
      fanGroup.add(hub);
      accentMeshes.push(hub);

      for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.78, 0.26), steelMat);
        blade.position.set(0, Math.cos(ang) * 0.56, Math.sin(ang) * 0.56);
        blade.rotation.x = ang;
        blade.rotation.y = 0.35;
        fanGroup.add(blade);
      }
      root.add(fanGroup);
      turret = fanGroup;
      break;
    }

    case 'plasmaCeil': {
      const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.76, 0.55, 16), whiteArmor);
      mount.position.y = -0.28;
      root.add(mount);

      const head = new THREE.Group();
      head.position.y = -1.05;
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.62, 1.35, 14), darkMetal);
      core.rotation.x = Math.PI / 2;
      head.add(core);

      for (const rz of [0.2, 0.55, 0.9]) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46 - rz * 0.08, 0.055, 10, 20), glowMat);
        ring.position.z = rz;
        head.add(ring);
      }
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 14), glowMat);
      orb.position.set(0, 0, 1.15);
      head.add(orb);
      accentMeshes.push(orb);
      root.add(head);
      turret = head;
      break;
    }

    case 'qRepair': {
      // 老版维修站/量子防御塔：医疗白+荧光绿三足工程圆盘 + 旋转维修绿环 + 顶部量子护盾球
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 1.18, 0.42, 12), whiteArmor);
      base.position.y = 0.21;
      root.add(base);

      const greenRing = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.075, 10, 28), glowMat);
      greenRing.rotation.x = Math.PI / 2;
      greenRing.position.y = 0.46;
      root.add(greenRing);

      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.72, 12), darkMetal);
      pillar.position.y = 0.72;
      root.add(pillar);

      const gem = new THREE.Mesh(new THREE.SphereGeometry(0.38, 18, 14), glowMat);
      gem.position.y = 1.32;
      root.add(gem);
      accentMeshes.push(gem);
      turret = gem;

      if (branch === 'B') {
        const sMat = new THREE.MeshStandardMaterial({
          color: 0x22d3ee,
          emissive: 0x06b6d4,
          emissiveIntensity: 0.42,
          transparent: true,
          opacity: 0.22,
          roughness: 0.08,
          depthWrite: false,
        });
        shieldMesh = new THREE.Mesh(new THREE.SphereGeometry(1.22, 22, 14), sMat);
        shieldMesh.position.y = 1.02;
        root.add(shieldMesh);
      }
      break;
    }
  }

  const lvScale = 1 + (level - 1) * 0.055;
  root.scale.setScalar(lvScale);

  const barY = cfg.surface === 'ceiling' ? -1.9 : 2.22;
  const hpBarBg = new THREE.Mesh(
    new THREE.PlaneGeometry(1.85, 0.18),
    new THREE.MeshBasicMaterial({ color: 0x090d16, side: THREE.DoubleSide })
  );
  hpBarBg.position.set(0, barY, 0);
  hpBarBg.visible = false;
  root.add(hpBarBg);

  const hpBarFill = new THREE.Mesh(
    new THREE.PlaneGeometry(1.76, 0.12),
    new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide })
  );
  hpBarFill.position.set(0, barY, 0.02);
  hpBarFill.visible = false;
  root.add(hpBarFill);

  const empIcon = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.06, 8, 18),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  empIcon.position.set(0, barY + 0.45, 0);
  empIcon.visible = false;
  root.add(empIcon);

  // 统一开启实体实时投射/接收阴影（跳过透明护盾）
  root.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (m.isMesh && m !== shieldMesh && m !== hpBarBg && m !== hpBarFill && m !== empIcon) {
      const mat = m.material as THREE.Material;
      if (!mat?.transparent) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
    }
  });

  return { root, turret, accentMeshes, shieldMesh, hpBarBg, hpBarFill, empIcon };
}

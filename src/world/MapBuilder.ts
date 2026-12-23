import * as THREE from 'three';
import { MapId } from '../config/maps';
import { PixelTextures } from '../core/PixelTextures';
import { getMapBlueprint, MapBlueprint } from './MapBlueprints';
import { AIR_LANE_Y, HALL_HALF_X, HALL_HALF_Z, TRUSS_BOTTOM_Y } from './MapLayout';

export class MapBuilder {
  readonly group = new THREE.Group();
  readonly mapId: MapId;
  readonly blueprint: MapBlueprint;
  private coreOrb!: THREE.Mesh;
  private coreRing!: THREE.Mesh;
  private coreRing2!: THREE.Mesh;
  private coreMat!: THREE.MeshStandardMaterial;
  private coreGlowMat!: THREE.MeshBasicMaterial;
  private portals: THREE.Mesh[] = [];
  private earthMesh?: THREE.Mesh;
  private torches: THREE.Mesh[] = [];
  private coreFlashTimer = 0;
  private previewBox: THREE.Mesh;
  private previewMat: THREE.MeshBasicMaterial;
  private bossDangerRing: THREE.Mesh;
  private trussMat!: THREE.MeshStandardMaterial;
  private trussStripMat!: THREE.MeshBasicMaterial;
  private lightStripMat!: THREE.MeshBasicMaterial;

  constructor(textures: PixelTextures, mapId: MapId = 'spaceStation') {
    this.mapId = mapId;
    this.blueprint = getMapBlueprint(mapId);
    this.buildEnvironment(textures);
    this.buildBlueprintGeometry(textures);
    this.buildPortals(textures);
    this.buildCore(textures);
    this.buildAirLanes(textures);
    this.buildTrussesAndDome(textures);
    this.buildMapLandmarks();

    this.previewMat = new THREE.MeshBasicMaterial({
      color: 0x4ade80,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });
    this.previewBox = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.45, 2.58), this.previewMat);
    this.previewBox.visible = false;
    this.group.add(this.previewBox);

    const ringGeo = new THREE.RingGeometry(0.4, 5.5, 40);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.bossDangerRing = new THREE.Mesh(ringGeo, ringMat);
    this.bossDangerRing.rotation.x = -Math.PI / 2;
    this.bossDangerRing.visible = false;
    this.group.add(this.bossDangerRing);

    this.group.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.isMesh && m !== this.previewBox && m !== this.bossDangerRing) {
        const mat = m.material as THREE.Material;
        if (!mat?.transparent && !(mat as THREE.MeshBasicMaterial).isMeshBasicMaterial) {
          m.receiveShadow = true;
        }
      }
    });
  }

  private buildEnvironment(tex: PixelTextures): void {
    if (this.mapId === 'spaceStation') {
      const skySphere = new THREE.Mesh(
        new THREE.SphereGeometry(140, 28, 18),
        new THREE.MeshBasicMaterial({ map: tex.spaceSky, side: THREE.BackSide, fog: false, depthWrite: false })
      );
      this.group.add(skySphere);

      const earthMat = new THREE.MeshStandardMaterial({
        map: tex.earthTex,
        roughness: 0.72,
        metalness: 0.05,
        fog: false,
        emissive: new THREE.Color(0x0369a1),
        emissiveIntensity: 0.3,
      });
      this.earthMesh = new THREE.Mesh(new THREE.SphereGeometry(24, 36, 24), earthMat);
      this.earthMesh.position.set(16, 36, -78);
      this.earthMesh.rotation.z = 0.28;
      this.group.add(this.earthMesh);

      const atmo = new THREE.Mesh(
        new THREE.SphereGeometry(26.2, 32, 20),
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.2,
          side: THREE.BackSide,
          blending: THREE.AdditiveBlending,
          fog: false,
          depthWrite: false,
        })
      );
      atmo.position.copy(this.earthMesh.position);
      this.group.add(atmo);

      const panelMat = new THREE.MeshStandardMaterial({
        color: 0x1d4ed8,
        emissive: 0x0c4a6e,
        emissiveIntensity: 0.35,
        roughness: 0.22,
        metalness: 0.85,
        fog: false,
      });
      const wingGeo = new THREE.BoxGeometry(18, 0.35, 36);
      const leftWing = new THREE.Mesh(wingGeo, panelMat);
      leftWing.position.set(-40, 12, -10);
      leftWing.rotation.z = 0.16;
      const rightWing = new THREE.Mesh(wingGeo, panelMat);
      rightWing.position.set(40, 12, -10);
      rightWing.rotation.z = -0.16;
      this.group.add(leftWing, rightWing);
    } else if (this.mapId === 'allianceTower') {
      const cityRing = new THREE.Mesh(
        new THREE.CylinderGeometry(92, 92, 85, 36, 1, true),
        new THREE.MeshBasicMaterial({ map: tex.citySkyline, side: THREE.BackSide, fog: false })
      );
      cityRing.position.y = 18;
      this.group.add(cityRing);

      const bldgMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.7, fog: false });
      const winMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, fog: false });
      const positions = [
        [-42, -55, 14, 48], [-18, -62, 16, 62], [6, -60, 14, 52], [32, -56, 18, 66],
        [-48, -18, 12, 42], [-50, 14, 14, 50], [48, -16, 12, 46], [52, 16, 14, 56],
      ];
      for (const [bx, bz, bw, bh] of positions) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bw), bldgMat);
        b.position.set(bx, bh / 2 - 14, bz);
        this.group.add(b);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.3, 0.7, bw + 0.3), winMat);
        strip.position.set(bx, bh - 16, bz);
        this.group.add(strip);
      }
    } else if (this.mapId === 'roseManor') {
      const moonSky = new THREE.Mesh(
        new THREE.SphereGeometry(135, 28, 18),
        new THREE.MeshBasicMaterial({ map: tex.moonNightSky, side: THREE.BackSide, fog: false, depthWrite: false })
      );
      this.group.add(moonSky);
    } else {
      const tombDome = new THREE.Mesh(
        new THREE.SphereGeometry(95, 20, 14),
        new THREE.MeshBasicMaterial({ color: 0x071411, side: THREE.BackSide, fog: true })
      );
      this.group.add(tombDome);
    }
  }

  private buildBlueprintGeometry(tex: PixelTextures): void {
    const isSpace = this.mapId === 'spaceStation';
    const isAlliance = this.mapId === 'allianceTower';
    const isManor = this.mapId === 'roseManor';

    const floorTex = isSpace ? tex.floorMetal : isAlliance ? tex.allianceFloor : isManor ? tex.manorStoneFloor : tex.tombStoneFloor;
    const wallTex = isSpace ? tex.wallPanel : isAlliance ? tex.allianceWall : isManor ? tex.manorRoseWall : tex.tombRuneWall;
    const frameColor = isSpace ? 0xdbe4ee : isAlliance ? 0x334155 : isManor ? 0x4b4453 : 0x785a28;
    const lampColor = isSpace ? 0xf0f9ff : isAlliance ? 0x7dd3fc : isManor ? 0xfb923c : 0x34d399;

    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      bumpMap: tex.floorBump,
      bumpScale: isManor ? 0.08 : 0.045,
      roughness: isSpace || isAlliance ? 0.42 : 0.72,
      metalness: isSpace || isAlliance ? 0.48 : 0.18,
    });
    const wallMat = new THREE.MeshStandardMaterial({
      map: wallTex,
      bumpMap: tex.wallBump,
      bumpScale: isManor ? 0.09 : 0.055,
      roughness: isSpace || isAlliance ? 0.42 : 0.75,
      metalness: isSpace || isAlliance ? 0.38 : 0.15,
    });
    const frameMat = new THREE.MeshStandardMaterial({
      color: frameColor,
      roughness: isSpace || isAlliance ? 0.32 : 0.52,
      metalness: isManor ? 0.2 : 0.52,
    });
    const hazardMat = new THREE.MeshStandardMaterial({
      map: isManor ? tex.manorStoneFloor : isSpace || isAlliance ? tex.hazardStripe : tex.tombStoneFloor,
      roughness: 0.5,
      metalness: 0.22,
    });
    const glassFloorMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.28,
      roughness: 0.08,
      metalness: 0.25,
    });
    const glassRailMat = new THREE.MeshStandardMaterial({
      color: isManor ? 0xfda4af : this.mapId === 'ancientTomb' ? 0x34d399 : 0x7dd3fc,
      transparent: true,
      opacity: 0.2,
      roughness: 0.1,
      metalness: 0.2,
    });
    const fountainMat = new THREE.MeshStandardMaterial({ color: 0x71717a, roughness: 0.55, metalness: 0.2 });
    const waterMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 });
    const wallLampMat = new THREE.MeshBasicMaterial({ color: lampColor });

    // 主地板
    const mainFloor = new THREE.Mesh(new THREE.PlaneGeometry(HALL_HALF_X * 2, HALL_HALF_Z * 2), floorMat);
    mainFloor.rotation.x = -Math.PI / 2;
    this.group.add(mainFloor);

    // 外围墙与观景幕墙
    const northLow = new THREE.Mesh(new THREE.BoxGeometry(HALL_HALF_X * 2 + 1, 7.0, 1.2), wallMat);
    northLow.position.set(0, 3.5, -HALL_HALF_Z);
    this.group.add(northLow);
    if (this.mapId !== 'ancientTomb') {
      const ng = new THREE.Mesh(new THREE.BoxGeometry(HALL_HALF_X * 2, 7.6, 0.14), glassRailMat);
      ng.position.set(0, 10.8, -HALL_HALF_Z);
      this.group.add(ng);
    } else {
      const nu = new THREE.Mesh(new THREE.BoxGeometry(HALL_HALF_X * 2 + 1, 7.5, 1.2), wallMat);
      nu.position.set(0, 10.75, -HALL_HALF_Z);
      this.group.add(nu);
    }

    const southWall = new THREE.Mesh(new THREE.BoxGeometry(HALL_HALF_X * 2 + 1, 11.5, 1.2), wallMat);
    southWall.position.set(0, 5.75, HALL_HALF_Z);
    this.group.add(southWall);

    for (const side of [-1, 1]) {
      const sw = new THREE.Mesh(new THREE.BoxGeometry(1.2, 8.2, HALL_HALF_Z * 2 + 1), wallMat);
      sw.position.set(side * HALL_HALF_X, 4.1, 0);
      this.group.add(sw);
      if (this.mapId !== 'ancientTomb') {
        const sg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 5.0, HALL_HALF_Z * 2), glassRailMat);
        sg.position.set(side * HALL_HALF_X, 10.5, 0);
        this.group.add(sg);
      }
      for (const z of [-21, -12, -3, 6, 15, 24]) {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.95, 12.2, 1.25), frameMat);
        col.position.set(side * (HALL_HALF_X - 0.75), 6.1, z);
        col.castShadow = true;
        this.group.add(col);
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.2, 0.35), wallLampMat);
        lamp.position.set(side * (HALL_HALF_X - 1.28), 5.6, z);
        this.group.add(lamp);
      }
    }

    // 渲染蓝图专属独立 3D 拓扑方块（每张图完全不同！）
    for (const b of this.blueprint.blocks) {
      let mat: THREE.Material = wallMat;
      if (b.role === 'platform') mat = floorMat;
      else if (b.role === 'balcony' || b.role === 'pillar') mat = frameMat;
      else if (b.role === 'trim') mat = hazardMat;
      else if (b.role === 'glass') mat = glassFloorMat;
      else if (b.role === 'fountain') mat = fountainMat;

      const mesh = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), mat);
      mesh.position.set(b.x, b.y, b.z);
      if (b.role === 'wall' || b.role === 'platform' || b.role === 'balcony' || b.role === 'pillar') mesh.castShadow = true;
      this.group.add(mesh);

      if (b.role === 'pillar') {
        const ring = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.16, 0.28, b.d + 0.16), wallLampMat);
        ring.position.set(b.x, b.y + 0.6, b.z);
        this.group.add(ring);
      }

      if (b.role === 'fountain') {
        const pool = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 0.28, 24), waterMat);
        pool.position.set(b.x, b.y + b.h / 2 + 0.08, b.z);
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.7, 2.8, 12), frameMat);
        spire.position.set(b.x, b.y + b.h / 2 + 1.4, b.z);
        this.group.add(pool, spire);
      }
    }

    // 渲染蓝图专属连接一楼/二楼的真实斜坡（按 zMin -> zMax 规范化倾角，彻底避免反向穿模）
    for (const r of this.blueprint.ramps) {
      const zMin = Math.min(r.zStart, r.zEnd);
      const zMax = Math.max(r.zStart, r.zEnd);
      const yAtMinZ = r.zStart <= r.zEnd ? r.yStart : r.yEnd;
      const yAtMaxZ = r.zStart <= r.zEnd ? r.yEnd : r.yStart;
      const lenZ = Math.max(0.01, zMax - zMin);
      const dy = yAtMaxZ - yAtMinZ;
      const slopeLen = Math.hypot(lenZ, Math.abs(dy));
      const angle = Math.atan2(dy, lenZ);
      const width = r.maxX - r.minX;
      const ramp = new THREE.Mesh(new THREE.BoxGeometry(width, 0.36, slopeLen), hazardMat);
      ramp.position.set((r.minX + r.maxX) / 2, (yAtMinZ + yAtMaxZ) / 2 - 0.16, (zMin + zMax) / 2);
      ramp.rotation.x = -angle;
      ramp.castShadow = true;
      this.group.add(ramp);
    }

    // 地上绘制真实怪物移动路线指示线（二楼起点用紫色区分，一楼用地图主题色）
    const floorLineMat = new THREE.LineBasicMaterial({
      color: this.mapId === 'ancientTomb' ? 0x34d399 : isManor ? 0xfb7185 : 0x38bdf8,
      transparent: true,
      opacity: 0.58,
    });
    const upperLineMat = new THREE.LineBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.72,
    });
    for (const pts of this.blueprint.radarPaths) {
      const lifted = pts.map((p) => new THREE.Vector3(p.x, p.y + 0.09, p.z));
      const geo = new THREE.BufferGeometry().setFromPoints(lifted);
      const isUpper = pts.length > 0 && pts[0].y >= 3.5;
      this.group.add(new THREE.Line(geo, isUpper ? upperLineMat : floorLineMat));
    }
  }

  private buildMapLandmarks(): void {
    if (this.mapId === 'roseManor') {
      const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.45, metalness: 0.72 });
      const flameMat = new THREE.MeshBasicMaterial({ color: 0xfb923c });
      const coords = [
        [-6.5, 0, -14.5], [6.5, 0, -14.5], [-8.5, 0, -5.5], [8.5, 0, -5.5],
        [-10.5, 4.2, 15.0], [10.5, 4.2, 15.0], [-14.0, 4.2, 24.0], [14.0, 4.2, 24.0],
      ];
      for (const [fx, fy, fz] of coords) {
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.3, 0.85, 8), bronzeMat);
        bowl.position.set(fx, fy + 0.42, fz);
        bowl.castShadow = true;
        this.group.add(bowl);
        const flame = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.9, 8), flameMat);
        flame.position.set(fx, fy + 1.15, fz);
        this.group.add(flame);
        this.torches.push(flame);
      }
    } else if (this.mapId === 'ancientTomb') {
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.32, metalness: 0.85 });
      const runeMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
      // 四尊黄金守卫石像稳落底层一楼 y = 0 四角，绝不悬空
      for (const [sx, sz] of [[-20, -22], [20, -22], [-19, 23], [19, 23]]) {
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.0, 2.2), goldMat);
        plinth.position.set(sx, 1.0, sz);
        plinth.castShadow = true;
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 3.8, 6), goldMat);
        body.position.set(sx, 3.9, sz);
        const crown = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.4, 6), runeMat);
        crown.position.set(sx, 6.4, sz);
        this.group.add(plinth, body, crown);
        this.torches.push(crown);
      }
    }
  }

  private buildPortals(tex: PixelTextures): void {
    const isManor = this.mapId === 'roseManor';
    const isTomb = this.mapId === 'ancientTomb';
    const frameColor = this.mapId === 'spaceStation' ? 0xe2e8f0 : isManor ? 0x57534e : isTomb ? 0xb45309 : 0x334155;
    const portalAccent = isTomb ? 0x10b981 : 0xf43f5e;

    const frameMat = new THREE.MeshStandardMaterial({ color: frameColor, metalness: 0.45, roughness: 0.34 });
    const darkTrim = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.42 });
    const swirlMat = new THREE.MeshBasicMaterial({
      map: tex.portalSwirl,
      color: isTomb ? 0x34d399 : 0xffffff,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const neonMat = new THREE.MeshBasicMaterial({ color: portalAccent });

    for (const p of this.blueprint.portals) {
      const g = new THREE.Group();
      g.position.copy(p.pos);
      g.rotation.y = p.rotY;
      g.scale.setScalar(p.scale);

      for (const side of [-1, 1]) {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 6.0, 1.4), frameMat);
        pillar.position.set(side * 3.0, 3.0, 0);
        pillar.castShadow = true;
        g.add(pillar);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.9, 0.25), neonMat);
        strip.position.set(side * 2.38, 2.65, 0.7);
        g.add(strip);
      }

      const topBar = new THREE.Mesh(new THREE.BoxGeometry(7.6, 1.15, 1.5), frameMat);
      topBar.position.set(0, 6.0, 0);
      topBar.castShadow = true;
      g.add(topBar);

      const arch = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.26, 12, 32, Math.PI), darkTrim);
      arch.position.set(0, 2.75, 0.32);
      g.add(arch);

      const swirl = new THREE.Mesh(new THREE.CircleGeometry(2.65, 32), swirlMat);
      swirl.position.set(0, 2.75, 0.32);
      g.add(swirl);
      this.portals.push(swirl);
      this.group.add(g);
    }

    for (const ax of this.blueprint.airPortalXs) {
      const airFrame = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.28, 12, 32), frameMat);
      airFrame.position.set(ax, AIR_LANE_Y, -HALL_HALF_Z + 1.1);
      this.group.add(airFrame);
      const airGlow = new THREE.Mesh(
        new THREE.TorusGeometry(2.0, 0.1, 10, 32),
        new THREE.MeshBasicMaterial({ color: isTomb ? 0x34d399 : isManor ? 0xfb7185 : 0x38bdf8 })
      );
      airGlow.position.copy(airFrame.position);
      this.group.add(airGlow);
    }
  }

  private buildCore(tex: PixelTextures): void {
    const c = this.blueprint.corePos;
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.34, metalness: 0.48 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.4, metalness: 0.68 });

    const base1 = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.9, 0.6, 24), whiteMat);
    base1.position.set(c.x, c.y + 0.3, c.z);
    const base2 = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.8, 0.6, 24), metalMat);
    base2.position.set(c.x, c.y + 0.9, c.z);
    this.group.add(base1, base2);

    const glowRingBase = new THREE.Mesh(
      new THREE.TorusGeometry(3.85, 0.12, 12, 40),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    glowRingBase.rotation.x = Math.PI / 2;
    glowRingBase.position.set(c.x, c.y + 1.25, c.z);
    this.group.add(glowRingBase);

    this.coreMat = new THREE.MeshStandardMaterial({
      map: tex.coreEnergy,
      emissive: new THREE.Color(0x0ea5e9),
      emissiveIntensity: 1.55,
      roughness: 0.15,
      metalness: 0.1,
    });
    this.coreOrb = new THREE.Mesh(new THREE.SphereGeometry(1.65, 28, 20), this.coreMat);
    this.coreOrb.position.set(c.x, c.y + 3.5, c.z);
    this.group.add(this.coreOrb);

    this.coreGlowMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreHalo = new THREE.Mesh(new THREE.SphereGeometry(2.3, 24, 16), this.coreGlowMat);
    coreHalo.position.copy(this.coreOrb.position);
    this.group.add(coreHalo);

    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      emissive: 0x0284c7,
      emissiveIntensity: 0.6,
      metalness: 0.85,
      roughness: 0.2,
    });
    this.coreRing = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.11, 12, 40), ringMat);
    this.coreRing.position.copy(this.coreOrb.position);
    this.coreRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.08, 12, 40), whiteMat);
    this.coreRing2.position.copy(this.coreOrb.position);
    this.group.add(this.coreRing, this.coreRing2);
  }

  private buildAirLanes(tex: PixelTextures): void {
    const mat = new THREE.MeshBasicMaterial({
      map: tex.airLaneArrows,
      transparent: true,
      opacity: 0.48,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    for (const ax of this.blueprint.airPortalXs) {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 52), mat);
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(ax, AIR_LANE_Y - 1.2, -3);
      this.group.add(strip);
    }
  }

  private buildTrussesAndDome(tex: PixelTextures): void {
    const isManor = this.mapId === 'roseManor';
    const isTomb = this.mapId === 'ancientTomb';
    this.trussMat = new THREE.MeshStandardMaterial({
      map: tex.trussMetal,
      color: isManor ? 0x9ca3af : isTomb ? 0xd97706 : 0xffffff,
      roughness: 0.42,
      metalness: 0.55,
      transparent: true,
      opacity: 1.0,
    });
    this.trussStripMat = new THREE.MeshBasicMaterial({
      color: isManor ? 0xfb7185 : isTomb ? 0x34d399 : 0x38bdf8,
      transparent: true,
      opacity: 0.72,
    });
    this.lightStripMat = new THREE.MeshBasicMaterial({
      color: isManor ? 0xfef3c7 : isTomb ? 0xa7f3d0 : 0xf8fafc,
      transparent: true,
      opacity: 0.94,
    });

    for (const z of this.blueprint.trussZs) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(HALL_HALF_X * 2, 1.0, 1.45), this.trussMat);
      beam.position.set(0, TRUSS_BOTTOM_Y + 0.5, z);
      this.group.add(beam);

      const strip = new THREE.Mesh(new THREE.BoxGeometry(HALL_HALF_X * 2 - 2, 0.1, 0.18), this.trussStripMat);
      strip.position.set(0, TRUSS_BOTTOM_Y + 0.04, z + 0.68);
      this.group.add(strip);

      if (this.mapId === 'spaceStation' || isManor) {
        const arch = new THREE.Mesh(new THREE.TorusGeometry(HALL_HALF_X, 0.55, 8, 28, Math.PI), this.trussMat);
        arch.position.set(0, TRUSS_BOTTOM_Y + 0.4, z);
        this.group.add(arch);
      }

      for (const lx of [-15, -5, 5, 15]) {
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.12, 0.36), this.lightStripMat);
        lamp.position.set(lx, TRUSS_BOTTOM_Y + 0.01, z - 0.5);
        this.group.add(lamp);
      }
    }
  }

  setTrussOpacity(opacity: number): void {
    const isSolid = opacity >= 0.99;
    this.trussMat.opacity = opacity;
    this.trussMat.depthWrite = isSolid;
    this.trussStripMat.opacity = Math.min(1, opacity + 0.08);
    this.trussStripMat.depthWrite = isSolid;
    this.lightStripMat.opacity = isSolid ? 0.94 : opacity * 0.55;
    this.lightStripMat.depthWrite = isSolid;
  }

  triggerCoreHitFlash(): void {
    this.coreFlashTimer = 0.35;
  }

  setPreview(visible: boolean, pos?: THREE.Vector3, surface?: 'ground' | 'wall' | 'ceiling', valid?: boolean): void {
    this.previewBox.visible = visible;
    if (!visible || !pos || !surface) return;
    this.previewMat.color.setHex(valid ? 0x4ade80 : 0xf43f5e);
    if (surface === 'ground') {
      this.previewBox.scale.set(1, 1, 1);
      this.previewBox.position.set(pos.x, pos.y + 0.24, pos.z);
    } else if (surface === 'ceiling') {
      this.previewBox.scale.set(1, 1, 1);
      this.previewBox.position.set(pos.x, pos.y - 0.24, pos.z);
    } else {
      this.previewBox.scale.set(0.32, 2.2, 1.0);
      this.previewBox.position.set(pos.x, pos.y, pos.z);
    }
  }

  setBossDangerRing(visible: boolean, pos?: THREE.Vector3, progress = 0): void {
    this.bossDangerRing.visible = visible;
    if (!visible || !pos) return;
    this.bossDangerRing.position.set(pos.x, pos.y + 0.14, pos.z);
    const s = 0.4 + progress * 0.6;
    this.bossDangerRing.scale.set(s, s, 1);
  }

  update(dt: number, elapsed: number): void {
    if (this.earthMesh) this.earthMesh.rotation.y += dt * 0.035;
    const baseCoreY = this.blueprint.corePos.y + 3.5;
    this.coreOrb.rotation.y += dt * 0.75;
    this.coreOrb.position.y = baseCoreY + Math.sin(elapsed * 2.0) * 0.2;
    this.coreRing.rotation.x += dt * 1.1;
    this.coreRing.rotation.y += dt * 0.55;
    this.coreRing2.rotation.z += dt * 0.75;
    this.coreRing2.rotation.x = Math.PI / 3 + Math.sin(elapsed * 0.8) * 0.25;

    for (const p of this.portals) p.rotation.z -= dt * 1.35;
    this.torches.forEach((t, idx) => {
      const s = 0.92 + Math.sin(elapsed * 7 + idx * 1.3) * 0.12;
      t.scale.set(1, s, 1);
    });

    if (this.coreFlashTimer > 0) {
      this.coreFlashTimer -= dt;
      this.coreMat.emissive.setHex(0xf43f5e);
      this.coreMat.emissiveIntensity = 2.6;
      this.coreGlowMat.color.setHex(0xf43f5e);
    } else {
      this.coreMat.emissive.setHex(0x0ea5e9);
      this.coreMat.emissiveIntensity = 1.55;
      this.coreGlowMat.color.setHex(0x38bdf8);
    }
  }

  dispose(): void {
    this.group.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.isMesh) {
        m.geometry?.dispose();
        const mats = Array.isArray(m.material) ? m.material : [m.material];
        for (const mat of mats) mat?.dispose();
      }
    });
  }
}

import * as THREE from 'three';

function createHdCanvas(
  size: number,
  draw: (ctx: CanvasRenderingContext2D, s: number) => void,
  srgb = true
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 8;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function drawBrushedMetal(ctx: CanvasRenderingContext2D, s: number, baseHex: string, streakAlpha: number): void {
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 480; i++) {
    const y = (i * 73) % s;
    const x = (i * 137) % s;
    const len = 18 + (i % 55);
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${streakAlpha})` : `rgba(0,0,0,${streakAlpha * 1.4})`;
    ctx.fillRect(x, y, len, 1);
  }
}

export class PixelTextures {
  readonly floorMetal: THREE.CanvasTexture;
  readonly floorBump: THREE.CanvasTexture;
  readonly floorLane: THREE.CanvasTexture;
  readonly wallPanel: THREE.CanvasTexture;
  readonly wallBump: THREE.CanvasTexture;
  readonly trussMetal: THREE.CanvasTexture;
  readonly hazardStripe: THREE.CanvasTexture;
  readonly airLaneArrows: THREE.CanvasTexture;
  readonly portalSwirl: THREE.CanvasTexture;
  readonly coreEnergy: THREE.CanvasTexture;
  readonly slotBorderGround: THREE.CanvasTexture;
  readonly slotBorderWall: THREE.CanvasTexture;
  readonly slotBorderCeiling: THREE.CanvasTexture;
  readonly cryNetHex: THREE.CanvasTexture;
  readonly cryNetRipple: THREE.CanvasTexture;
  readonly spaceSky: THREE.CanvasTexture;
  readonly earthTex: THREE.CanvasTexture;
  readonly glowParticle: THREE.CanvasTexture;
  readonly contactShadow: THREE.CanvasTexture;
  // 联盟大厦 / 蔷薇庄园 / 古墓魔影 专属纹理
  readonly citySkyline: THREE.CanvasTexture;
  readonly allianceFloor: THREE.CanvasTexture;
  readonly allianceWall: THREE.CanvasTexture;
  readonly manorStoneFloor: THREE.CanvasTexture;
  readonly manorRoseWall: THREE.CanvasTexture;
  readonly moonNightSky: THREE.CanvasTexture;
  readonly tombStoneFloor: THREE.CanvasTexture;
  readonly tombRuneWall: THREE.CanvasTexture;

  constructor() {
    // 1. 空间站洁净银灰/冷白航天铝合金防滑地板 + 凹凸贴图
    this.floorMetal = createHdCanvas(256, (ctx, s) => {
      drawBrushedMetal(ctx, s, '#8a99ad', 0.032);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, s - 4, s - 4);
      ctx.beginPath();
      ctx.moveTo(s / 2, 0);
      ctx.lineTo(s / 2, s);
      ctx.moveTo(0, s / 2);
      ctx.lineTo(s, s / 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(241, 245, 249, 0.35)';
      ctx.lineWidth = 2;
      for (const ox of [0, s / 2]) {
        for (const oy of [0, s / 2]) {
          ctx.strokeRect(ox + 6, oy + 6, s / 2 - 12, s / 2 - 12);
          // 细微蓝灰科技边线
          ctx.strokeStyle = 'rgba(14, 165, 233, 0.22)';
          ctx.strokeRect(ox + 12, oy + 12, s / 2 - 24, s / 2 - 24);
          ctx.strokeStyle = 'rgba(241, 245, 249, 0.35)';

          ctx.fillStyle = 'rgba(51, 65, 85, 0.2)';
          for (let py = 20; py < s / 2 - 16; py += 16) {
            for (let px = 20; px < s / 2 - 16; px += 16) {
              ctx.save();
              ctx.translate(ox + px, oy + py);
              ctx.rotate((((px + py) % 32 === 0 ? 1 : -1) * Math.PI) / 4);
              ctx.fillRect(-4, -1.2, 8, 2.4);
              ctx.restore();
            }
          }
          ctx.fillStyle = '#334155';
          for (const [rx, ry] of [
            [10, 10],
            [s / 2 - 10, 10],
            [10, s / 2 - 10],
            [s / 2 - 10, s / 2 - 10],
          ]) {
            ctx.beginPath();
            ctx.arc(ox + rx, oy + ry, 2.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#cbd5e1';
            ctx.beginPath();
            ctx.arc(ox + rx - 0.6, oy + ry - 0.6, 1.1, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#334155';
          }
        }
      }
    });
    this.floorMetal.repeat.set(10, 12);

    this.floorBump = createHdCanvas(
      256,
      (ctx, s) => {
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, s, s);
        ctx.strokeStyle = '#181818';
        ctx.lineWidth = 5;
        ctx.strokeRect(2, 2, s - 4, s - 4);
        ctx.beginPath();
        ctx.moveTo(s / 2, 0);
        ctx.lineTo(s / 2, s);
        ctx.moveTo(0, s / 2);
        ctx.lineTo(s, s / 2);
        ctx.stroke();
        ctx.fillStyle = '#c8c8c8';
        for (const ox of [0, s / 2]) {
          for (const oy of [0, s / 2]) {
            for (let py = 18; py < s / 2 - 16; py += 16) {
              for (let px = 18; px < s / 2 - 16; px += 16) {
                ctx.save();
                ctx.translate(ox + px, oy + py);
                ctx.rotate((((px + py) % 32 === 0 ? 1 : -1) * Math.PI) / 4);
                ctx.fillRect(-4, -1.5, 8, 3);
                ctx.restore();
              }
            }
          }
        }
      },
      false
    );
    this.floorBump.repeat.set(10, 12);

    // 2. 空间站银白装甲通道地贴 + 高亮天蓝 LED 导引带 + 工程橙边条
    this.floorLane = createHdCanvas(256, (ctx, s) => {
      drawBrushedMetal(ctx, s, '#9aa8ba', 0.03);
      ctx.fillStyle = '#475569';
      ctx.fillRect(0, 0, 18, s);
      ctx.fillRect(s - 18, 0, 18, s);
      // 工程橙导轨边条
      ctx.fillStyle = '#f97316';
      ctx.fillRect(6, 0, 4, s);
      ctx.fillRect(s - 10, 0, 4, s);

      const gL = ctx.createLinearGradient(14, 0, 34, 0);
      gL.addColorStop(0, 'rgba(56, 189, 248, 0)');
      gL.addColorStop(0.5, 'rgba(14, 165, 233, 0.95)');
      gL.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = gL;
      ctx.fillRect(14, 0, 20, s);

      const gR = ctx.createLinearGradient(s - 34, 0, s - 14, 0);
      gR.addColorStop(0, 'rgba(56, 189, 248, 0)');
      gR.addColorStop(0.5, 'rgba(14, 165, 233, 0.95)');
      gR.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = gR;
      ctx.fillRect(s - 34, 0, 20, s);

      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, s / 2);
      ctx.lineTo(s, s / 2);
      ctx.stroke();

      ctx.fillStyle = '#64748b';
      ctx.fillRect(58, 22, s - 116, s - 44);
      ctx.fillStyle = '#334155';
      for (let y = 32; y < s - 32; y += 14) {
        ctx.fillRect(66, y, s - 132, 6);
      }
      ctx.strokeStyle = 'rgba(241, 245, 249, 0.45)';
      ctx.lineWidth = 2;
      ctx.strokeRect(58, 22, s - 116, s - 44);
    });
    this.floorLane.repeat.set(1, 5);

    // 3. 航天白 + 银灰双层复合空间站舱壁装甲
    this.wallPanel = createHdCanvas(256, (ctx, s) => {
      drawBrushedMetal(ctx, s, '#cfd8e3', 0.025);
      ctx.fillStyle = '#475569';
      ctx.fillRect(0, 0, s, 26);
      ctx.fillRect(0, s - 36, s, 36);
      // 经典航天工程橙色装饰腰线
      ctx.fillStyle = '#f97316';
      ctx.fillRect(0, 26, s, 6);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, s - 40, s, 4);

      const grad = ctx.createLinearGradient(0, 38, 0, s - 46);
      grad.addColorStop(0, '#e2e8f0');
      grad.addColorStop(0.5, '#cbd5e1');
      grad.addColorStop(1, '#94a3b8');
      ctx.fillStyle = grad;
      ctx.fillRect(14, 38, s - 28, s - 84);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 4;
      ctx.strokeRect(14, 38, s - 28, s - 84);

      ctx.fillStyle = '#64748b';
      ctx.fillRect(36, 134, s - 72, 54);
      for (let y = 142; y < 184; y += 9) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(42, y, s - 84, 4);
        ctx.fillStyle = 'rgba(241, 245, 249, 0.35)';
        ctx.fillRect(42, y + 4, s - 84, 1);
      }

      const stripG = ctx.createLinearGradient(0, 96, 0, 114);
      stripG.addColorStop(0, 'rgba(14,165,233,0)');
      stripG.addColorStop(0.5, 'rgba(56,189,248,0.95)');
      stripG.addColorStop(1, 'rgba(14,165,233,0)');
      ctx.fillStyle = stripG;
      ctx.fillRect(28, 96, s - 56, 18);
      ctx.fillStyle = '#f0f9ff';
      ctx.fillRect(34, 103, s - 68, 4);

      ctx.fillStyle = '#334155';
      for (const [x, y] of [
        [24, 48],
        [s - 24, 48],
        [24, s - 56],
        [s - 24, s - 56],
      ]) {
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    this.wallPanel.repeat.set(2, 1);

    this.wallBump = createHdCanvas(
      256,
      (ctx, s) => {
        ctx.fillStyle = '#909090';
        ctx.fillRect(0, 0, s, s);
        ctx.fillStyle = '#404040';
        ctx.fillRect(14, 38, s - 28, s - 84);
        ctx.fillStyle = '#b0b0b0';
        ctx.fillRect(20, 44, s - 40, s - 96);
        ctx.fillStyle = '#202020';
        for (let y = 142; y < 184; y += 9) {
          ctx.fillRect(42, y, s - 84, 5);
        }
      },
      false
    );
    this.wallBump.repeat.set(2, 1);

    // 4. 航天银白骨架桁架
    this.trussMetal = createHdCanvas(256, (ctx, s) => {
      drawBrushedMetal(ctx, s, '#94a3b8', 0.03);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(0, 0, s, 26);
      ctx.fillRect(0, s - 26, s, 26);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(0, 22, s, 4);
      ctx.fillRect(0, s - 26, s, 4);

      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(0, 24);
      ctx.lineTo(s / 2, s - 24);
      ctx.lineTo(s, 24);
      ctx.moveTo(0, s - 24);
      ctx.lineTo(s / 2, 24);
      ctx.lineTo(s, s - 24);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(248, 250, 252, 0.45)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 20);
      ctx.lineTo(s / 2, s - 28);
      ctx.lineTo(s, 20);
      ctx.stroke();
    });

    // 5. 高清工业黄黑警戒斜纹（带轻微磨损）
    this.hazardStripe = createHdCanvas(256, (ctx, s) => {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#eab308';
      ctx.save();
      for (let x = -s; x < s * 2; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + 32, 0);
        ctx.lineTo(x + 32 - s * 0.65, s);
        ctx.lineTo(x - s * 0.65, s);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      for (let i = 0; i < 160; i++) {
        ctx.fillStyle = `rgba(15, 23, 42, ${0.06 + (i % 5) * 0.03})`;
        ctx.fillRect((i * 59) % s, (i * 97) % s, 8 + (i % 22), 2);
      }
    });

    // 6. 平滑渐变高空航道光带
    this.airLaneArrows = createHdCanvas(256, (ctx, s) => {
      ctx.clearRect(0, 0, s, s);
      const bg = ctx.createLinearGradient(0, 0, s, 0);
      bg.addColorStop(0, 'rgba(139, 92, 246, 0.45)');
      bg.addColorStop(0.1, 'rgba(30, 27, 75, 0.35)');
      bg.addColorStop(0.9, 'rgba(30, 27, 75, 0.35)');
      bg.addColorStop(1, 'rgba(139, 92, 246, 0.45)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, s, s);

      ctx.fillStyle = '#c084fc';
      ctx.fillRect(0, 0, 8, s);
      ctx.fillRect(s - 8, 0, 8, s);
      ctx.fillStyle = '#7dd3fc';
      ctx.fillRect(12, 0, 3, s);
      ctx.fillRect(s - 15, 0, 3, s);

      for (const cy of [85, 213]) {
        const ag = ctx.createLinearGradient(0, cy - 42, 0, cy + 32);
        ag.addColorStop(0, 'rgba(56, 189, 248, 0.05)');
        ag.addColorStop(0.6, 'rgba(56, 189, 248, 0.9)');
        ag.addColorStop(1, 'rgba(192, 132, 252, 0.95)');
        ctx.strokeStyle = ag;
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(64, cy - 30);
        ctx.lineTo(s / 2, cy + 28);
        ctx.lineTo(s - 64, cy - 30);
        ctx.stroke();
      }
    });
    this.airLaneArrows.repeat.set(1, 8);

    // 7. 猩红传送门平滑能量漩涡
    this.portalSwirl = createHdCanvas(256, (ctx, s) => {
      ctx.clearRect(0, 0, s, s);
      const cx = s / 2;
      const cy = s / 2;
      const rg = ctx.createRadialGradient(cx, cy, 4, cx, cy, s / 2);
      rg.addColorStop(0, '#fff1f2');
      rg.addColorStop(0.24, '#fda4af');
      rg.addColorStop(0.5, '#f43f5e');
      rg.addColorStop(0.78, '#881337');
      rg.addColorStop(1, 'rgba(15, 5, 12, 0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, s, s);

      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((i * Math.PI) / 3);
        ctx.strokeStyle = 'rgba(255, 228, 230, 0.65)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(28, 0, 48, 0.2, 2.2);
        ctx.stroke();
        ctx.restore();
      }
    });

    // 8. 蔚蓝基地核心电浆贴图
    this.coreEnergy = createHdCanvas(256, (ctx, s) => {
      const rg = ctx.createRadialGradient(s / 2, s / 2, 10, s / 2, s / 2, s * 0.65);
      rg.addColorStop(0, '#ffffff');
      rg.addColorStop(0.3, '#7dd3fc');
      rg.addColorStop(0.65, '#0284c7');
      rg.addColorStop(1, '#0c4a6e');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.4)';
      ctx.lineWidth = 3;
      for (let y = 24; y < s; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(s * 0.3, y - 16, s * 0.7, y + 16, s, y);
        ctx.stroke();
      }
    });

    // 9. 高清全息槽位标线
    this.slotBorderGround = this.makeSlotTex('#38bdf8');
    this.slotBorderWall = this.makeSlotTex('#fb7185');
    this.slotBorderCeiling = this.makeSlotTex('#c084fc');

    // 10. 精密光滑蜂窝六边形力场网（减速陷阱）
    this.cryNetHex = createHdCanvas(256, (ctx, s) => {
      ctx.clearRect(0, 0, s, s);
      const rg = ctx.createRadialGradient(s / 2, s / 2, 10, s / 2, s / 2, s * 0.5);
      rg.addColorStop(0, 'rgba(34, 211, 238, 0.38)');
      rg.addColorStop(0.85, 'rgba(56, 189, 248, 0.16)');
      rg.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, s, s);

      ctx.strokeStyle = 'rgba(125, 211, 252, 0.85)';
      ctx.lineWidth = 3;
      const r = 24;
      const dx = r * 1.5;
      const dy = r * Math.sqrt(3);
      for (let row = -1; row < 8; row++) {
        for (let col = -1; col < 8; col++) {
          const cx = col * dx + 20;
          const cy = row * dy + (col % 2 === 0 ? 0 : dy / 2) + 20;
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const ang = (Math.PI / 3) * k;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }

      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, s - 16, s - 16);
    });

    // 10b. 老版本减速陷阱圆形同心波纹蓝色力场盘
    this.cryNetRipple = createHdCanvas(256, (ctx, s) => {
      ctx.clearRect(0, 0, s, s);
      const c = s / 2;
      const rg = ctx.createRadialGradient(c, c, 8, c, c, c - 4);
      rg.addColorStop(0, 'rgba(56, 189, 248, 0.55)');
      rg.addColorStop(0.6, 'rgba(14, 165, 233, 0.22)');
      rg.addColorStop(1, 'rgba(14, 165, 233, 0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, s, s);

      for (const r of [30, 58, 86, 112]) {
        ctx.strokeStyle = r === 112 ? 'rgba(125, 211, 252, 0.95)' : 'rgba(56, 189, 248, 0.72)';
        ctx.lineWidth = r === 112 ? 5 : 3;
        ctx.beginPath();
        ctx.arc(c, c, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.55)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(c + Math.cos(a) * 26, c + Math.sin(a) * 26);
        ctx.lineTo(c + Math.cos(a) * 114, c + Math.sin(a) * 114);
        ctx.stroke();
      }
    });

    // 10c. 深邃宇宙星空 + 银河星云
    this.spaceSky = createHdCanvas(512, (ctx, s) => {
      const bg = ctx.createLinearGradient(0, 0, 0, s);
      bg.addColorStop(0, '#020617');
      bg.addColorStop(0.5, '#07142c');
      bg.addColorStop(1, '#020512');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, s, s);

      // 淡蓝/紫银河星云雾带
      for (const [cx, cy, r, col] of [
        [160, 180, 170, 'rgba(56, 189, 248, 0.14)'],
        [340, 260, 190, 'rgba(99, 102, 241, 0.12)'],
        [240, 340, 150, 'rgba(14, 165, 233, 0.10)'],
      ] as [number, number, number, string][]) {
        const ng = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
        ng.addColorStop(0, col);
        ng.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ng;
        ctx.fillRect(0, 0, s, s);
      }

      // 繁星
      let seed = 1337;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < 420; i++) {
        const x = rand() * s;
        const y = rand() * s;
        const br = rand();
        const sz = br > 0.94 ? 2.6 : br > 0.72 ? 1.7 : 1.0;
        ctx.fillStyle = br > 0.88 ? '#bae6fd' : '#f8fafc';
        ctx.globalAlpha = 0.45 + br * 0.55;
        ctx.beginPath();
        ctx.arc(x, y, sz * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    });

    // 10d. 蔚蓝地球表面纹理（海洋 + 大陆 + 白色云层）
    this.earthTex = createHdCanvas(512, (ctx, s) => {
      const sea = ctx.createLinearGradient(0, 0, 0, s);
      sea.addColorStop(0, '#1d4ed8');
      sea.addColorStop(0.5, '#0284c7');
      sea.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = sea;
      ctx.fillRect(0, 0, s, s);

      // 简明写实大陆轮廓色块
      const lands: Array<[number, number, number, number, string]> = [
        [110, 165, 95, 62, '#15803d'],
        [160, 210, 62, 48, '#4d7c0f'],
        [280, 140, 120, 74, '#166534'],
        [335, 225, 86, 56, '#3f6212'],
        [410, 315, 72, 42, '#854d0e'],
        [120, 300, 58, 72, '#15803d'],
        [260, 465, 210, 38, '#e2e8f0'], // 南极冰盖
        [250, 18, 220, 32, '#f1f5f9'],  // 北极冰盖
      ];
      for (const [cx, cy, rx, ry, col] of lands) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(cx + rx * 0.45, cy - ry * 0.2, rx * 0.52, ry * 0.45, -0.35, 0, Math.PI * 2);
        ctx.fill();
      }

      // 漩涡白色云层
      let seed = 4201;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < 42; i++) {
        const cx = rand() * s;
        const cy = 40 + rand() * (s - 80);
        const rx = 28 + rand() * 75;
        const ry = 8 + rand() * 18;
        ctx.fillStyle = `rgba(248, 250, 252, ${0.18 + rand() * 0.36})`;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, (rand() - 0.5) * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // 11. 柔和发光粒子贴图
    this.glowParticle = createHdCanvas(64, (ctx, s) => {
      const c = s / 2;
      const rg = ctx.createRadialGradient(c, c, 0, c, c, c);
      rg.addColorStop(0, 'rgba(255, 255, 255, 1)');
      rg.addColorStop(0.28, 'rgba(255, 255, 255, 0.85)');
      rg.addColorStop(0.65, 'rgba(255, 255, 255, 0.25)');
      rg.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, s, s);
    });

    // 12. 地面柔和接触阴影圆盘
    this.contactShadow = createHdCanvas(64, (ctx, s) => {
      const c = s / 2;
      const rg = ctx.createRadialGradient(c, c, 4, c, c, c);
      rg.addColorStop(0, 'rgba(2, 6, 23, 0.62)');
      rg.addColorStop(0.55, 'rgba(2, 6, 23, 0.28)');
      rg.addColorStop(1, 'rgba(2, 6, 23, 0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, s, s);
    });

    // 13. 联盟大厦：夜色都市摩天楼天际线 + 深钢蓝工业金属板
    this.citySkyline = createHdCanvas(512, (ctx, s) => {
      const sky = ctx.createLinearGradient(0, 0, 0, s);
      sky.addColorStop(0, '#040a18');
      sky.addColorStop(0.55, '#0b1d3a');
      sky.addColorStop(1, '#172554');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, s, s);
      let seed = 9001;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < 65; i++) {
        ctx.fillStyle = `rgba(224,242,254,${0.3 + rand() * 0.6})`;
        ctx.fillRect(rand() * s, rand() * (s * 0.45), 1.5, 1.5);
      }
      for (let x = 0; x < s; x += 26) {
        const bw = 20 + Math.floor(rand() * 20);
        const bh = 90 + Math.floor(rand() * 210);
        ctx.fillStyle = rand() > 0.5 ? '#0f172a' : '#13213c';
        ctx.fillRect(x, s - bh, bw, bh);
        for (let wy = s - bh + 10; wy < s - 10; wy += 12) {
          for (let wx = x + 4; wx < x + bw - 5; wx += 7) {
            if (rand() > 0.48) {
              ctx.fillStyle = rand() > 0.2 ? 'rgba(125,211,252,0.72)' : 'rgba(253,224,71,0.68)';
              ctx.fillRect(wx, wy, 4, 6);
            }
          }
        }
      }
    });

    this.allianceFloor = createHdCanvas(256, (ctx, s) => {
      drawBrushedMetal(ctx, s, '#25334a', 0.04);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 5;
      ctx.strokeRect(2, 2, s - 4, s - 4);
      ctx.beginPath();
      ctx.moveTo(s / 2, 0);
      ctx.lineTo(s / 2, s);
      ctx.moveTo(0, s / 2);
      ctx.lineTo(s, s / 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(56,189,248,0.22)';
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 10, s - 20, s - 20);
    });
    this.allianceFloor.repeat.set(10, 12);

    this.allianceWall = createHdCanvas(256, (ctx, s) => {
      drawBrushedMetal(ctx, s, '#2d3f59', 0.038);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, s, 24);
      ctx.fillRect(0, s - 30, s, 30);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(0, 24, s, 4);
      ctx.fillStyle = '#3b4e6b';
      ctx.fillRect(16, 38, s - 32, s - 80);
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 4;
      ctx.strokeRect(16, 38, s - 32, s - 80);
      ctx.fillStyle = '#7dd3fc';
      ctx.fillRect(36, 102, s - 72, 4);
    });
    this.allianceWall.repeat.set(2, 1);

    // 14. 蔷薇庄园：古堡青石砖地 + 暗红蔷薇藤蔓石墙 + 明月夜空
    this.manorStoneFloor = createHdCanvas(256, (ctx, s) => {
      ctx.fillStyle = '#3b3d4a';
      ctx.fillRect(0, 0, s, s);
      let seed = 311;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let row = 0; row < 4; row++) {
        const offset = (row % 2) * 32;
        for (let col = -1; col < 5; col++) {
          const x = col * 64 + offset;
          const y = row * 64;
          const shade = 52 + Math.floor(rand() * 24);
          ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 14})`;
          ctx.fillRect(x + 2, y + 2, 60, 60);
          ctx.strokeStyle = '#1f222c';
          ctx.lineWidth = 3;
          ctx.strokeRect(x + 2, y + 2, 60, 60);
        }
      }
    });
    this.manorStoneFloor.repeat.set(10, 12);

    this.manorRoseWall = createHdCanvas(256, (ctx, s) => {
      ctx.fillStyle = '#47434d';
      ctx.fillRect(0, 0, s, s);
      for (let row = 0; row < 8; row++) {
        const off = (row % 2) * 32;
        for (let col = -1; col < 5; col++) {
          ctx.fillStyle = (row + col) % 2 === 0 ? '#575361' : '#4a4552';
          ctx.fillRect(col * 64 + off + 2, row * 32 + 2, 60, 28);
        }
      }
      // 暗红蔷薇藤蔓与花簇
      ctx.strokeStyle = '#166534';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, 42);
      ctx.bezierCurveTo(75, 110, 175, 25, 256, 86);
      ctx.moveTo(0, 195);
      ctx.bezierCurveTo(90, 145, 165, 225, 256, 170);
      ctx.stroke();
      const roses = [
        [34, 62], [88, 86], [148, 56], [212, 74],
        [48, 180], [116, 172], [186, 200], [232, 178],
      ];
      for (const [rx, ry] of roses) {
        ctx.fillStyle = '#9f1239';
        ctx.beginPath();
        ctx.arc(rx, ry, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fb7185';
        ctx.beginPath();
        ctx.arc(rx - 2, ry - 2, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    this.manorRoseWall.repeat.set(2, 1);

    this.moonNightSky = createHdCanvas(512, (ctx, s) => {
      const bg = ctx.createLinearGradient(0, 0, 0, s);
      bg.addColorStop(0, '#070a1b');
      bg.addColorStop(0.55, '#191a38');
      bg.addColorStop(1, '#2b192d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, s, s);
      // 皎洁满月
      const mg = ctx.createRadialGradient(340, 145, 16, 340, 145, 110);
      mg.addColorStop(0, 'rgba(254, 249, 195, 1)');
      mg.addColorStop(0.28, 'rgba(254, 243, 199, 0.72)');
      mg.addColorStop(1, 'rgba(254, 243, 199, 0)');
      ctx.fillStyle = mg;
      ctx.fillRect(220, 25, 240, 240);
      ctx.fillStyle = '#fefce8';
      ctx.beginPath();
      ctx.arc(340, 145, 32, 0, Math.PI * 2);
      ctx.fill();
      let seed = 712;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < 160; i++) {
        ctx.fillStyle = `rgba(254,249,195,${0.3 + rand() * 0.65})`;
        ctx.fillRect(rand() * s, rand() * (s * 0.7), 1.6, 1.6);
      }
    });

    // 15. 古墓魔影：风化砂岩青铜地砖 + 幽绿发光符文石壁
    this.tombStoneFloor = createHdCanvas(256, (ctx, s) => {
      ctx.fillStyle = '#3f382d';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#1c1917';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, s - 4, s - 4);
      ctx.strokeRect(s / 2, 0, s / 2, s);
      ctx.strokeRect(0, s / 2, s, s / 2);
      // 古老青铜暗金拼花
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.4)';
      ctx.lineWidth = 3;
      ctx.strokeRect(18, 18, s / 2 - 36, s / 2 - 36);
      ctx.strokeRect(s / 2 + 18, s / 2 + 18, s / 2 - 36, s / 2 - 36);
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.25)';
      ctx.strokeRect(s / 2 + 18, 18, s / 2 - 36, s / 2 - 36);
      ctx.strokeRect(18, s / 2 + 18, s / 2 - 36, s / 2 - 36);
    });
    this.tombStoneFloor.repeat.set(10, 12);

    this.tombRuneWall = createHdCanvas(256, (ctx, s) => {
      ctx.fillStyle = '#2c2923';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(0, 22, s, 6);
      ctx.fillRect(0, s - 28, s, 6);
      for (let row = 1; row < 7; row++) {
        ctx.fillStyle = '#1c1917';
        ctx.fillRect(0, row * 34, s, 3);
      }
      // 发光幽绿神秘符文
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 4;
      for (const cx of [48, 128, 208]) {
        ctx.beginPath();
        ctx.moveTo(cx, 72);
        ctx.lineTo(cx, 178);
        ctx.moveTo(cx - 18, 96);
        ctx.lineTo(cx + 18, 96);
        ctx.moveTo(cx - 14, 134);
        ctx.lineTo(cx, 152);
        ctx.lineTo(cx + 14, 134);
        ctx.stroke();
      }
    });
    this.tombRuneWall.repeat.set(2, 1);
  }

  private makeSlotTex(color: string): THREE.CanvasTexture {
    return createHdCanvas(128, (ctx, s) => {
      ctx.clearRect(0, 0, s, s);
      ctx.strokeStyle = color;
      ctx.lineWidth = 6;
      ctx.lineCap = 'square';
      const L = 24;
      const pad = 6;
      ctx.beginPath();
      ctx.moveTo(pad, pad + L);
      ctx.lineTo(pad, pad);
      ctx.lineTo(pad + L, pad);
      ctx.moveTo(s - pad - L, pad);
      ctx.lineTo(s - pad, pad);
      ctx.lineTo(s - pad, pad + L);
      ctx.moveTo(pad, s - pad - L);
      ctx.lineTo(pad, s - pad);
      ctx.lineTo(pad + L, s - pad);
      ctx.moveTo(s - pad - L, s - pad);
      ctx.lineTo(s - pad, s - pad);
      ctx.lineTo(s - pad, s - pad - L);
      ctx.stroke();

      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(s / 2 - 10, s / 2);
      ctx.lineTo(s / 2 + 10, s / 2);
      ctx.moveTo(s / 2, s / 2 - 10);
      ctx.lineTo(s / 2, s / 2 + 10);
      ctx.stroke();
      ctx.globalAlpha = 1;
    });
  }

  updateAnimated(dt: number): void {
    this.airLaneArrows.offset.y -= dt * 0.72;
  }

  dispose(): void {
    const list = [
      this.floorMetal,
      this.floorBump,
      this.floorLane,
      this.wallPanel,
      this.wallBump,
      this.trussMetal,
      this.hazardStripe,
      this.airLaneArrows,
      this.portalSwirl,
      this.coreEnergy,
      this.slotBorderGround,
      this.slotBorderWall,
      this.slotBorderCeiling,
      this.cryNetHex,
      this.cryNetRipple,
      this.spaceSky,
      this.earthTex,
      this.glowParticle,
      this.contactShadow,
      this.citySkyline,
      this.allianceFloor,
      this.allianceWall,
      this.manorStoneFloor,
      this.manorRoseWall,
      this.moonNightSky,
      this.tombStoneFloor,
      this.tombRuneWall,
    ];
    for (const t of list) t.dispose();
  }
}

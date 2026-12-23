import { BranchKey, SURFACE_LABELS, TrapId, TRAPS } from '../config/traps';
import { MAPS } from '../config/maps';
import { GameState, WeaponId } from '../core/GameState';
import { EnemyInstance } from '../entities/EnemySystem';
import { TrapInstance } from '../entities/TrapSystem';
import { MapBlueprint } from '../world/MapBlueprints';
import { HALL_HALF_X, HALL_HALF_Z } from '../world/MapLayout';

export interface HudCallbacks {
  onSelectWeapon: (w: WeaponId) => void;
  onSelectTrapSlot: (idx: number) => void;
  onUpgradeTrap: (id: TrapId) => void;
  onChooseBranch: (id: TrapId, branch: BranchKey) => void;
  onToggleViewMode: () => void;
  onStartWaveEarly: () => void;
  onRequestLock: () => void;
  onToggleMute: () => boolean;
  onToggleQuality: () => boolean;
}

export class HudManager {
  private container: HTMLElement;
  readonly floaterLayer: HTMLElement;
  private cbs: HudCallbacks;

  private goldEl!: HTMLElement;
  private slotsEl!: HTMLElement;
  private viewBtn!: HTMLElement;
  private waveEl!: HTMLElement;
  private coreFillEl!: HTMLElement;
  private coreLabelEl!: HTMLElement;
  private prepEl!: HTMLElement;
  private bossWrapEl!: HTMLElement;
  private bossNameEl!: HTMLElement;
  private bossFillEl!: HTMLElement;
  private bossChargeEl!: HTMLElement;
  private radarCanvas!: HTMLCanvasElement;
  private radarCtx!: CanvasRenderingContext2D;
  private hpFillEl!: HTMLElement;
  private hpTextEl!: HTMLElement;
  private shieldFillEl!: HTMLElement;
  private shieldTextEl!: HTMLElement;
  private ultFillEl!: HTMLElement;
  private ultTextEl!: HTMLElement;
  private hotbarEl!: HTMLElement;
  private crosshairEl!: HTMLElement;
  private aimPromptEl!: HTMLElement;
  private bannerEl!: HTMLElement;
  private ultFrameEl!: HTMLElement;
  private dmgFlashEl!: HTMLElement;
  private respawnEl!: HTMLElement;
  private lockHintEl!: HTMLElement;
  private branchModalEl!: HTMLElement;
  private muteBtn!: HTMLElement;
  private qualityBtn!: HTMLElement;
  private radarTitleEl!: HTMLElement;

  private bannerTimer = 0;
  private hitMarkerTimer = 0;
  private hitCrit = false;
  private dmgFlashTimer = 0;
  private lastGold = -1;
  private lastHotbarSig = '';
  private lastBranchTrapId: TrapId | null = null;

  constructor(root: HTMLElement, cbs: HudCallbacks) {
    this.cbs = cbs;
    this.floaterLayer = document.createElement('div');
    this.floaterLayer.className = 'floater-layer';
    root.appendChild(this.floaterLayer);

    this.container = document.createElement('div');
    this.container.style.display = 'none';
    root.appendChild(this.container);
    this.buildDom();
  }

  private buildDom(): void {
    this.container.innerHTML = `
      <div class="ult-frame" id="hud-ult-frame" style="display:none;"></div>
      <div class="damage-flash" id="hud-dmg-flash" style="display:none;"></div>

      <div class="hud-top-left">
        <div class="hud-stat px-panel" style="color:#fde047;">
          <span>●</span> <span id="hud-gold">2200</span> G
        </div>
        <div class="hud-stat px-panel" style="color:#38bdf8;font-size:13px;">
          <span>陷阱格</span> <span id="hud-slots">0 / 50</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="px-btn px-btn-sm" id="hud-view-btn">[Tab] 战术俯瞰</button>
          <button class="px-btn px-btn-sm" id="hud-mute-btn">音效开</button>
          <button class="px-btn px-btn-sm" id="hud-quality-btn">高画质</button>
        </div>
      </div>

      <div class="hud-top-center">
        <div class="wave-banner-chip" id="hud-wave">WAVE 01 / 15</div>
        <div class="core-bar-wrap">
          <div class="core-bar-fill" id="hud-core-fill" style="width:100%;"></div>
          <div class="core-bar-label" id="hud-core-label">基地核心 100 / 100</div>
        </div>
        <button class="prep-chip pointer-auto" id="hud-prep-btn" style="display:none;cursor:pointer;"></button>
        <div class="boss-bar-wrap" id="hud-boss-wrap" style="display:none;">
          <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:900;color:#ffe4e6;margin-bottom:2px;">
            <span id="hud-boss-name">重装赛博领主</span>
            <span style="color:#facc15;">弱点：胸口核心</span>
          </div>
          <div class="boss-bar-track"><div class="boss-bar-fill" id="hud-boss-fill" style="width:100%;"></div></div>
          <div class="boss-charge-track" id="hud-boss-charge-wrap" style="display:none;">
            <div class="boss-charge-fill" id="hud-boss-charge" style="width:0%;"></div>
          </div>
        </div>
      </div>

      <div class="hud-radar">
        <canvas class="radar-canvas" id="hud-radar-canvas" width="148" height="148"></canvas>
        <div id="hud-radar-title" style="font-size:10px;color:#38bdf8;letter-spacing:0.12em;font-weight:800;">SPACE STATION // 空间站</div>
      </div>

      <div class="hud-bottom-left">
        <div class="player-vitals px-panel">
          <div class="vital-row">
            <span style="color:#4ade80;width:28px;">HP</span>
            <div class="vital-track"><div class="vital-fill-hp" id="hud-hp-fill" style="width:100%;"></div></div>
            <span id="hud-hp-text" style="font-size:11px;width:30px;text-align:right;">100</span>
          </div>
          <div class="vital-row">
            <span style="color:#22d3ee;width:28px;">护盾</span>
            <div class="vital-track"><div class="vital-fill-shield" id="hud-shield-fill" style="width:100%;"></div></div>
            <span id="hud-shield-text" style="font-size:11px;width:30px;text-align:right;">100</span>
          </div>
          <div class="vital-row">
            <span style="color:#facc15;width:28px;">V</span>
            <div class="vital-track"><div class="vital-fill-ult" id="hud-ult-fill" style="width:0%;"></div></div>
            <span id="hud-ult-text" style="font-size:11px;width:30px;text-align:right;">0%</span>
          </div>
        </div>
        <div class="weapon-strip">
          <div class="weapon-chip active" data-wep="1">1 死神猎手</div>
          <div class="weapon-chip" data-wep="2">2 飓风之龙</div>
          <div class="weapon-chip" data-wep="3">3 装置枪</div>
        </div>
      </div>

      <div class="hud-bottom-center" id="hud-hotbar"></div>

      <div class="hud-bottom-right">
        <div class="key-hint"><span class="key-cap">U</span>全局升级选中陷阱</div>
        <div class="key-hint"><span class="key-cap">X/右键</span>拆除返还金币</div>
        <div class="key-hint"><span class="key-cap">G</span>提前开波奖金币</div>
        <div class="key-hint"><span class="key-cap">Esc</span>暂停/释放指针</div>
      </div>

      <div class="crosshair" id="hud-crosshair"></div>
      <div class="aim-prompt" id="hud-aim-prompt" style="display:none;"></div>
      <div class="banner-toast" id="hud-banner" style="display:none;"></div>
      <div class="respawn-overlay" id="hud-respawn" style="display:none;">
        <div class="px-panel" style="padding:18px 28px;text-align:center;border-color:#f43f5e;">
          <div style="font-size:22px;font-weight:900;color:#fb7185;">你已倒下 — 正在核心重构</div>
          <div id="hud-respawn-sec" style="font-size:15px;margin-top:6px;color:#fde047;">5 秒后复活</div>
        </div>
      </div>
      <div class="lock-hint" id="hud-lock-hint" style="display:none;">点击画面锁定 FPS 准星（或按 Tab 切战术俯瞰）</div>
      <div id="hud-branch-wrap"></div>
    `;

    const q = <T extends HTMLElement>(s: string) => this.container.querySelector(s) as T;
    this.goldEl = q('#hud-gold');
    this.slotsEl = q('#hud-slots');
    this.viewBtn = q('#hud-view-btn');
    this.muteBtn = q('#hud-mute-btn');
    this.qualityBtn = q('#hud-quality-btn');
    this.radarTitleEl = q('#hud-radar-title');
    this.waveEl = q('#hud-wave');
    this.coreFillEl = q('#hud-core-fill');
    this.coreLabelEl = q('#hud-core-label');
    this.prepEl = q('#hud-prep-btn');
    this.bossWrapEl = q('#hud-boss-wrap');
    this.bossNameEl = q('#hud-boss-name');
    this.bossFillEl = q('#hud-boss-fill');
    this.bossChargeEl = q('#hud-boss-charge');
    this.radarCanvas = q('#hud-radar-canvas');
    this.radarCtx = this.radarCanvas.getContext('2d')!;
    this.hpFillEl = q('#hud-hp-fill');
    this.hpTextEl = q('#hud-hp-text');
    this.shieldFillEl = q('#hud-shield-fill');
    this.shieldTextEl = q('#hud-shield-text');
    this.ultFillEl = q('#hud-ult-fill');
    this.ultTextEl = q('#hud-ult-text');
    this.hotbarEl = q('#hud-hotbar');
    this.crosshairEl = q('#hud-crosshair');
    this.aimPromptEl = q('#hud-aim-prompt');
    this.bannerEl = q('#hud-banner');
    this.ultFrameEl = q('#hud-ult-frame');
    this.dmgFlashEl = q('#hud-dmg-flash');
    this.respawnEl = q('#hud-respawn');
    this.lockHintEl = q('#hud-lock-hint');
    this.branchModalEl = q('#hud-branch-wrap');

    this.viewBtn.addEventListener('click', () => this.cbs.onToggleViewMode());
    this.muteBtn.addEventListener('click', () => {
      const muted = this.cbs.onToggleMute();
      this.muteBtn.textContent = muted ? '音效关' : '音效开';
    });
    this.qualityBtn.addEventListener('click', () => {
      const hq = this.cbs.onToggleQuality();
      this.qualityBtn.textContent = hq ? '高画质' : '流畅';
    });
    this.prepEl.addEventListener('click', () => this.cbs.onStartWaveEarly());
    this.lockHintEl.addEventListener('click', () => this.cbs.onRequestLock());

    this.container.querySelectorAll<HTMLElement>('[data-wep]').forEach((el) => {
      el.addEventListener('click', () => {
        this.cbs.onSelectWeapon(Number(el.dataset.wep) as WeaponId);
      });
    });
  }

  setVisible(visible: boolean): void {
    this.container.style.display = visible ? 'block' : 'none';
    if (!visible) {
      this.branchModalEl.innerHTML = '';
      this.lastBranchTrapId = null;
      this.lastHotbarSig = '';
    }
  }

  showBanner(text: string, danger = false, duration = 3.8): void {
    this.bannerEl.textContent = text;
    this.bannerEl.className = `banner-toast ${danger ? 'danger' : ''}`;
    this.bannerEl.style.display = 'block';
    this.bannerTimer = duration;
  }

  triggerHitMarker(crit: boolean): void {
    this.hitMarkerTimer = 0.14;
    this.hitCrit = crit;
  }

  triggerDamageFlash(): void {
    this.dmgFlashTimer = 0.25;
  }

  setAimPrompt(text: string | null, valid?: boolean): void {
    if (!text) {
      this.aimPromptEl.style.display = 'none';
      return;
    }
    this.aimPromptEl.style.display = 'block';
    this.aimPromptEl.textContent = text;
    this.aimPromptEl.className = `aim-prompt ${valid === true ? 'valid' : valid === false ? 'invalid' : ''}`;
  }

  update(
    dt: number,
    state: GameState,
    isPointerLocked: boolean,
    enemies: EnemyInstance[],
    traps: TrapInstance[],
    playerPos: { x: number; z: number },
    playerYaw: number,
    blueprint: MapBlueprint
  ): void {
    // 金币与格子
    if (this.lastGold !== state.gold) {
      this.goldEl.textContent = String(state.gold);
      if (this.lastGold !== -1 && state.gold > this.lastGold) {
        this.goldEl.classList.remove('gold-flash');
        void this.goldEl.offsetWidth;
        this.goldEl.classList.add('gold-flash');
      }
      this.lastGold = state.gold;
    }
    this.slotsEl.textContent = `${state.usedSlots} / ${state.maxSlots}`;
    this.viewBtn.textContent = state.viewMode === 'fps' ? '[Tab] 战术俯瞰' : '[Tab] 回 FPS 视角';
    this.radarTitleEl.textContent = MAPS[state.mapId].radarTitle;

    // 波次与核心
    this.waveEl.textContent = `WAVE ${String(state.wave).padStart(2, '0')} / ${state.totalWaves}`;
    const corePct = Math.max(0, Math.min(100, (state.coreHp / state.coreMaxHp) * 100));
    this.coreFillEl.style.width = `${corePct}%`;
    this.coreFillEl.className = `core-bar-fill ${corePct <= 35 ? 'danger' : ''}`;
    this.coreLabelEl.textContent = `基地核心 ${Math.ceil(state.coreHp)} / ${state.coreMaxHp}`;

    if (state.isPrep) {
      this.prepEl.style.display = 'block';
      const bonus = Math.max(50, Math.round(state.prepTimer * 10));
      this.prepEl.textContent = `准备中 ${Math.ceil(state.prepTimer)}s · 按 [G] 或点击提前开波 (+${bonus}G)`;
    } else {
      this.prepEl.style.display = 'none';
    }

    // BOSS 血条
    const boss = enemies.find((e) => e.type === 'boss');
    if (boss) {
      this.bossWrapEl.style.display = 'block';
      this.bossNameEl.textContent = boss.bossStunTimer > 0 ? '重装赛博领主 [眩晕易伤]' : '重装赛博领主';
      this.bossFillEl.style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
      const chargeWrap = this.bossWrapEl.querySelector('#hud-boss-charge-wrap') as HTMLElement;
      if (boss.bossCharging) {
        chargeWrap.style.display = 'block';
        this.bossChargeEl.style.width = `${Math.min(100, (boss.bossChargeDmgTaken / 950) * 100)}%`;
      } else {
        chargeWrap.style.display = 'none';
      }
    } else {
      this.bossWrapEl.style.display = 'none';
    }

    // 玩家血盾大招
    this.hpFillEl.style.width = `${Math.max(0, (state.playerHp / state.playerMaxHp) * 100)}%`;
    this.hpTextEl.textContent = String(Math.ceil(state.playerHp));
    this.shieldFillEl.style.width = `${Math.max(0, (state.playerShield / state.playerMaxShield) * 100)}%`;
    this.shieldTextEl.textContent = String(Math.ceil(state.playerShield));
    this.ultFillEl.style.width = `${Math.min(100, state.ultEnergy)}%`;
    this.ultTextEl.textContent = state.ultActive ? '超载!' : state.ultEnergy >= 100 ? '就绪!' : `${Math.floor(state.ultEnergy)}%`;

    this.ultFrameEl.style.display = state.ultActive ? 'block' : 'none';
    if (this.dmgFlashTimer > 0) {
      this.dmgFlashTimer -= dt;
      this.dmgFlashEl.style.display = 'block';
    } else {
      this.dmgFlashEl.style.display = 'none';
    }

    // 复活提示
    if (state.isDead) {
      this.respawnEl.style.display = 'grid';
      const secEl = this.respawnEl.querySelector('#hud-respawn-sec');
      if (secEl) secEl.textContent = `${Math.ceil(state.respawnTimer)} 秒后复活`;
    } else {
      this.respawnEl.style.display = 'none';
    }

    // 武器条激活
    this.container.querySelectorAll<HTMLElement>('[data-wep]').forEach((el) => {
      const id = Number(el.dataset.wep);
      el.classList.toggle('active', state.selectedTrapSlotIndex === null && state.activeWeapon === id);
    });

    // 准星 & PointerLock 提示
    this.crosshairEl.style.display = state.viewMode === 'fps' ? 'block' : 'none';
    if (this.hitMarkerTimer > 0) {
      this.hitMarkerTimer -= dt;
      this.crosshairEl.className = `crosshair hit ${this.hitCrit ? 'crit' : ''}`;
    } else {
      this.crosshairEl.className = 'crosshair';
    }

    this.lockHintEl.style.display =
      state.phase === 'playing' && state.viewMode === 'fps' && !isPointerLocked && !state.pendingBranch
        ? 'block'
        : 'none';

    // 横幅计时
    if (this.bannerTimer > 0) {
      this.bannerTimer -= dt;
      if (this.bannerTimer <= 0) this.bannerEl.style.display = 'none';
    }

    // 底部 6 槽陷阱栏（变化时刷新，避免每帧重建 DOM）
    const hotbarSig = state.loadout
      .map((id, i) => {
        const lv = state.trapLevels[id];
        const br = state.trapBranches[id] ?? '';
        const upgCost = lv < 4 ? TRAPS[id].upgradeCosts[lv - 1] : 0;
        const afford = lv < 4 && state.gold >= upgCost ? 1 : 0;
        return `${id}:${lv}:${br}:${afford}:${state.selectedTrapSlotIndex === i ? 1 : 0}`;
      })
      .join('|');

    if (hotbarSig !== this.lastHotbarSig) {
      this.lastHotbarSig = hotbarSig;
      this.renderHotbar(state);
    }

    // 4 级分支进化弹窗
    const pendingId = state.pendingBranch?.trapId ?? null;
    if (pendingId !== this.lastBranchTrapId) {
      this.lastBranchTrapId = pendingId;
      this.renderBranchModal(pendingId);
    }

    // 绘制圆形实时雷达
    this.drawRadar(enemies, traps, playerPos, playerYaw, blueprint);
  }

  private renderHotbar(state: GameState): void {
    this.hotbarEl.innerHTML = state.loadout
      .map((id, i) => {
        const cfg = TRAPS[id];
        const lv = state.trapLevels[id];
        const br = state.trapBranches[id];
        const brLabel = br ? cfg.branches[br === 'A' ? 0 : 1].shortTag : '';
        const active = state.selectedTrapSlotIndex === i;
        const upgCost = lv < 4 ? cfg.upgradeCosts[lv - 1] : 0;
        const canUpg = lv < 4 && state.gold >= upgCost;
        return `
          <div class="trap-hotbar-slot ${active ? 'active' : ''}" data-slot="${i}" title="${cfg.description}（${SURFACE_LABELS[cfg.surface]}）">
            <span class="hotbar-key">${i + 4}</span>
            <span class="hotbar-lv">${br ? brLabel : `LV.${lv}`}</span>
            <div class="hotbar-icon" style="background:${cfg.color};">${cfg.iconText}</div>
            <div class="hotbar-name">${cfg.shortName}</div>
            <div class="hotbar-cost">${cfg.cost}G·${SURFACE_LABELS[cfg.surface]}</div>
            <button class="hotbar-upg-btn" data-upg="${id}" ${canUpg ? '' : 'disabled'}>
              ${lv < 4 ? `升${lv + 1}级 ${upgCost}` : '满级'}
            </button>
          </div>
        `;
      })
      .join('');

    this.hotbarEl.querySelectorAll<HTMLElement>('[data-slot]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if ((e.target as HTMLElement).closest('[data-upg]')) return;
        this.cbs.onSelectTrapSlot(Number(el.dataset.slot));
      });
    });
    this.hotbarEl.querySelectorAll<HTMLElement>('[data-upg]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.cbs.onUpgradeTrap(btn.dataset.upg as TrapId);
      });
    });
  }

  private renderBranchModal(trapId: TrapId | null): void {
    if (!trapId) {
      this.branchModalEl.innerHTML = '';
      return;
    }
    const cfg = TRAPS[trapId];
    this.branchModalEl.innerHTML = `
      <div class="branch-modal px-panel px-panel-glow" style="border-color:#facc15;">
        <div style="text-align:center;font-size:18px;font-weight:900;color:#fde047;">
          ★ ${cfg.name} 已升至满级 4 级！请选择进化分支
        </div>
        <div style="text-align:center;font-size:11px;color:#94a3b8;margin-top:3px;">
          按 <b>Q</b> 选择左侧分支，按 <b>E</b> 选择右侧分支，或直接点击卡片
        </div>
        <div class="branch-cards">
          ${cfg.branches
            .map(
              (b, idx) => `
            <div class="branch-card" data-branch="${b.key}">
              <div style="font-size:15px;font-weight:900;color:${b.color};">
                [${idx === 0 ? 'Q' : 'E'}] ${b.name}
              </div>
              <div style="font-size:12px;color:#e2e8f0;margin-top:6px;line-height:1.5;">${b.desc}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
    this.branchModalEl.querySelectorAll<HTMLElement>('[data-branch]').forEach((el) => {
      el.addEventListener('click', () => {
        this.cbs.onChooseBranch(trapId, el.dataset.branch as BranchKey);
      });
    });
  }

  private drawRadar(
    enemies: EnemyInstance[],
    traps: TrapInstance[],
    playerPos: { x: number; z: number },
    playerYaw: number,
    blueprint: MapBlueprint
  ): void {
    const ctx = this.radarCtx;
    const w = this.radarCanvas.width;
    const h = this.radarCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const scaleX = (w * 0.42) / HALL_HALF_X;
    const scaleZ = (h * 0.42) / HALL_HALF_Z;

    ctx.clearRect(0, 0, w, h);

    // 圆形雷达网格
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, w * 0.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, 6);
    ctx.lineTo(cx, h - 6);
    ctx.moveTo(6, cy);
    ctx.lineTo(w - 6, cy);
    ctx.stroke();

    // 真实地图折线通道（一楼青色、二楼紫色、空中粉色虚线）
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4.5;
    for (const path of blueprint.radarPaths) {
      if (path.length < 2) continue;
      const isUpper = path[0].y >= 3.5;
      ctx.strokeStyle = isUpper ? 'rgba(192, 132, 252, 0.58)' : 'rgba(56, 189, 248, 0.48)';
      ctx.beginPath();
      ctx.moveTo(cx + path[0].x * scaleX, cy + path[0].z * scaleZ);
      for (let i = 1; i < path.length; i++) {
        ctx.lineTo(cx + path[i].x * scaleX, cy + path[i].z * scaleZ);
      }
      ctx.stroke();
    }
    if (blueprint.radarAirPaths) {
      ctx.strokeStyle = 'rgba(244, 114, 182, 0.65)';
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 3]);
      for (const path of blueprint.radarAirPaths) {
        if (path.length < 2) continue;
        ctx.beginPath();
        ctx.moveTo(cx + path[0].x * scaleX, cy + path[0].z * scaleZ);
        for (let i = 1; i < path.length; i++) {
          ctx.lineTo(cx + path[i].x * scaleX, cy + path[i].z * scaleZ);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    ctx.restore();

    // 出怪口红点标记
    for (const portal of blueprint.portals) {
      const rx = cx + portal.pos.x * scaleX;
      const ry = cy + portal.pos.z * scaleZ;
      ctx.fillStyle = portal.kind === 'upper' ? '#c084fc' : '#f43f5e';
      if (portal.kind === 'main') {
        ctx.fillRect(rx - 3.5, ry - 3.5, 7, 7);
      } else {
        ctx.beginPath();
        ctx.arc(rx, ry, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 核心蓝点
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(cx + blueprint.corePos.x * scaleX, cy + blueprint.corePos.z * scaleZ, 5, 0, Math.PI * 2);
    ctx.fill();

    // 已建陷阱
    for (const t of traps) {
      ctx.fillStyle = TRAPS[t.trapId].color;
      ctx.fillRect(cx + t.position.x * scaleX - 2, cy + t.position.z * scaleZ - 2, 4, 4);
    }

    // 怪物红点/空怪紫三角
    for (const e of enemies) {
      const rx = cx + e.position.x * scaleX;
      const ry = cy + e.position.z * scaleZ;
      if (e.type === 'boss') {
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(rx, ry, 5.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (e.cfg.isAir) {
        ctx.fillStyle = '#c084fc';
        ctx.fillRect(rx - 3, ry - 3, 6, 6);
      } else {
        ctx.fillStyle = e.type === 'bomber' ? '#fb923c' : '#f43f5e';
        ctx.beginPath();
        ctx.arc(rx, ry, e.cfg.isHeavy ? 3.5 : 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 玩家箭头
    const px = cx + playerPos.x * scaleX;
    const pz = cy + playerPos.z * scaleZ;
    ctx.save();
    ctx.translate(px, pz);
    ctx.rotate(-playerYaw);
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(4, 4);
    ctx.lineTo(-4, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

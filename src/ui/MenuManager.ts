import { ENEMIES, EnemyType } from '../config/enemies';
import { MAP_ORDER, MapId, MAPS } from '../config/maps';
import { SaveData, TECH_DEFS, TechId } from '../config/tech';
import { SURFACE_LABELS, TRAP_ORDER, TrapId, TRAPS } from '../config/traps';
import { DIFFICULTIES, DifficultyId } from '../config/waves';
import { AudioEngine } from '../core/AudioEngine';
import { GameState } from '../core/GameState';
import { PixelTextures } from '../core/PixelTextures';
import { ModelShowcase } from './ModelShowcase';

export type LobbyTab = 'maps' | 'monsters' | 'traps' | 'guide' | 'tech';

export interface MenuCallbacks {
  onSelectMap: (m: MapId) => void;
  onSelectDifficulty: (d: DifficultyId) => void;
  onOpenLoadout: () => void;
  onOpenTech: () => void;
  onBackToMenu: () => void;
  onToggleTrapLoadout: (id: TrapId) => void;
  onStartMatch: () => void;
  onUpgradeTech: (id: TechId) => void;
  onResume: () => void;
  onRestart: () => void;
}

const ENEMY_TIPS: Record<EnemyType, { tag: string; skill: string; counter: string }> = {
  cyborg: { tag: '地面·杂兵', skill: '手持圆盘电锯成群涌入，数量多血量低。', counter: '路口铺减速网“卡钱”，死神猎手直线穿透收割。' },
  hound: { tag: '地面·高速', skill: '移速极快，容易趁火力空档钻过防线。', counter: '减速网或飓风之龙近身击退补漏。' },
  heavy: { tag: '地面·重装', skill: '手持蓝光合金巨盾与宽剑，血厚专门消耗 88 血量。', counter: '88 堵路抗伤，配合后排 98 重炮/电墙交叉输出。' },
  hammer: { tag: '地面·拆塔', skill: '挥舞巨型工业战锤，对 88 磁暴塔伤害极高。', counter: '尽早升 88 至 4 级泰坦壁垒并搭配量子/维修站回血。' },
  bomber: { tag: '地面·高危', skill: '背绑赤红 C4 炸药，贴近陷阱瞬间引爆摧毁周围防线！', counter: '用死神猎手远距离优先点杀，或用风墙吹退。' },
  emp: { tag: '地面·刺客', skill: '矫健黑红双刀“猴子”，移速快且周期释放电磁瘫痪附近陷阱。', counter: '量子塔 4 级“护盾穹顶”可免疫瘫痪，集火优先击杀。' },
  fighter: { tag: '空军·飞碟', skill: '无视地面防线，沿高空航道高速直奔基地核心。', counter: '第 5 波前务必在二楼防空平台或高台架设防空导弹。' },
  gunship: { tag: '空军·战舰', skill: '高血量太空重舰，会发射炮弹反击摧毁防空导弹！', counter: '防空导弹旁放置量子防御塔维修并拦截来袭炮弹。' },
  boss: { tag: '第15波·BOSS', skill: '右锤震荡预警砸毁前排塔 + 左臂加特林 + 召唤飞碟 + 胸口蓄力激光。', counter: '胸口亮起金色弱点时，全火力用死神猎手打断可使其眩晕易伤！' },
};

const ENEMY_ORDER: EnemyType[] = [
  'cyborg',
  'hound',
  'heavy',
  'hammer',
  'bomber',
  'emp',
  'fighter',
  'gunship',
  'boss',
];

export class MenuManager {
  private container: HTMLElement;
  private cbs: MenuCallbacks;
  private textures: PixelTextures;
  private audio: AudioEngine;
  private showcase: ModelShowcase | null = null;
  private activeEnemy: EnemyType = 'cyborg';
  private activeTrap: TrapId = 'aegis88';
  private activeTrapPreview: 'lv1' | 'A' | 'B' = 'lv1';

  constructor(root: HTMLElement, textures: PixelTextures, audio: AudioEngine, cbs: MenuCallbacks) {
    this.container = document.createElement('div');
    this.textures = textures;
    this.audio = audio;
    this.cbs = cbs;
    root.appendChild(this.container);
  }

  private destroyShowcase(): void {
    if (this.showcase) {
      this.showcase.dispose();
      this.showcase = null;
    }
  }

  hide(): void {
    this.destroyShowcase();
    this.container.innerHTML = '';
  }

  private renderTopNav(activeTab: LobbyTab, save: SaveData): string {
    const tabs: Array<{ id: LobbyTab; label: string }> = [
      { id: 'maps', label: '地图模式' },
      { id: 'monsters', label: '怪物图鉴' },
      { id: 'traps', label: '陷阱图鉴' },
      { id: 'guide', label: '玩法指南' },
      { id: 'tech', label: `科技树 (${save.techPoints})` },
    ];
    return `
      <header class="lobby-topbar px-panel">
        <div class="lobby-brand">
          <div class="lobby-logo">逆战 · 怀旧塔防</div>
          <div class="lobby-logo-sub">CLASSIC TD HALL</div>
        </div>
        <nav class="lobby-tabs">
          ${tabs
            .map(
              (t) => `<button class="lobby-tab ${activeTab === t.id ? 'active' : ''}" data-tab="${t.id}">${t.label}</button>`
            )
            .join('')}
        </nav>
        <div class="lobby-audio">
          <label class="audio-slider-label">音效
            <input type="range" id="vol-sfx" min="0" max="100" value="${Math.round(this.audio.getSfxVolume() * 100)}" />
          </label>
          <label class="audio-slider-label">音乐
            <input type="range" id="vol-bgm" min="0" max="100" value="${Math.round(this.audio.getBgmVolume() * 100)}" />
          </label>
          <button class="px-btn px-btn-sm px-btn-green" id="btn-test-audio">试音</button>
        </div>
      </header>
    `;
  }

  private bindTopNav(state: GameState, save: SaveData): void {
    this.container.querySelectorAll<HTMLElement>('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab as LobbyTab;
        this.audio.unlock();
        this.audio.playHit(false);
        if (tab === 'maps') this.showMainMenu(state, save);
        else if (tab === 'monsters') this.showMonsterBook(state, save);
        else if (tab === 'traps') this.showTrapBook(state, save);
        else if (tab === 'guide') this.showGuide(state, save);
        else if (tab === 'tech') this.cbs.onOpenTech();
      });
    });

    const sfxInput = this.container.querySelector('#vol-sfx') as HTMLInputElement | null;
    sfxInput?.addEventListener('input', () => {
      this.audio.setSfxVolume(Number(sfxInput.value) / 100);
    });
    const bgmInput = this.container.querySelector('#vol-bgm') as HTMLInputElement | null;
    bgmInput?.addEventListener('input', () => {
      this.audio.setBgmVolume(Number(bgmInput.value) / 100);
    });
    this.container.querySelector('#btn-test-audio')?.addEventListener('click', () => {
      this.audio.playTestSound();
    });
  }

  /** 首页：经典地图模式选择大厅（背后实时 3D 场景随点击切换） */
  showMainMenu(state: GameState, save: SaveData): void {
    this.destroyShowcase();
    const diff = state.difficulty;
    const mapCards = MAP_ORDER.map((id) => {
      const m = MAPS[id];
      const active = state.mapId === id;
      return `
        <div class="map-card ${active ? 'active' : ''}" data-map="${id}" style="--map-accent:${m.accentColor};">
          <div class="map-card-top">
            <span class="map-year">${m.yearTag}</span>
            <span class="map-tech-tag">科技点 ×${m.techMul.toFixed(1)}</span>
          </div>
          <div class="map-name">${m.name}</div>
          <div class="map-en">${m.englishName}</div>
          <div class="map-desc">${m.description}</div>
          <div class="map-tags">
            ${m.features.map((f) => `<span class="map-chip">${f}</span>`).join('')}
          </div>
        </div>
      `;
    }).join('');

    const diffCards = (Object.keys(DIFFICULTIES) as DifficultyId[])
      .map((id) => {
        const d = DIFFICULTIES[id];
        return `
          <div class="diff-card ${diff === id ? 'active' : ''}" data-diff="${id}">
            <div style="color:${d.color};font-weight:900;font-size:14px;">${d.name}</div>
            <div style="color:#94a3b8;font-size:11px;margin-top:2px;">${d.subtitle}</div>
          </div>
        `;
      })
      .join('');

    this.container.innerHTML = `
      <div class="lobby-shell">
        ${this.renderTopNav('maps', save)}
        <main class="lobby-main">
          <div class="lobby-panel px-panel px-panel-glow">
            <div class="lobby-section-head">
              <div>
                <h2 style="font-size:18px;font-weight:900;color:#f0f9ff;">选择经典塔防地图（背景 3D 场景实时预览）</h2>
                <div style="font-size:12px;color:#94a3b8;margin-top:2px;">
                  当前已选：<b style="color:${MAPS[state.mapId].accentColor};">${MAPS[state.mapId].name}</b> · 最高波次 <b style="color:#38bdf8;">${save.bestWave}/15</b> · 通关（普通 ${save.wins.normal} / 英雄 ${save.wins.hero} / 炼狱 ${save.wins.inferno}）
                </div>
              </div>
              <button class="px-btn px-btn-orange" id="btn-to-loadout" style="font-size:15px;padding:10px 26px;">
                配置 6 槽陷阱 &amp; 进入游戏 ▶
              </button>
            </div>

            <div class="map-grid">${mapCards}</div>

            <div class="diff-row" style="margin:12px 0 4px;">${diffCards}</div>
          </div>
        </main>
      </div>
    `;

    this.bindTopNav(state, save);
    this.container.querySelectorAll<HTMLElement>('[data-map]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlock();
        this.audio.playBuild();
        this.cbs.onSelectMap(el.dataset.map as MapId);
      });
    });
    this.container.querySelectorAll<HTMLElement>('[data-diff]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlock();
        this.cbs.onSelectDifficulty(el.dataset.diff as DifficultyId);
      });
    });
    this.container.querySelector('#btn-to-loadout')?.addEventListener('click', () => this.cbs.onOpenLoadout());
  }

  /** 怪物图鉴（含 360° 实时 3D 模型展台） */
  showMonsterBook(state: GameState, save: SaveData): void {
    this.destroyShowcase();
    const cfg = ENEMIES[this.activeEnemy];
    const tip = ENEMY_TIPS[this.activeEnemy];

    this.container.innerHTML = `
      <div class="lobby-shell">
        ${this.renderTopNav('monsters', save)}
        <main class="lobby-main">
          <div class="lobby-panel px-panel px-panel-glow codex-layout">
            <aside class="codex-list">
              ${ENEMY_ORDER.map((id) => {
                const e = ENEMIES[id];
                const t = ENEMY_TIPS[id];
                return `
                  <div class="codex-item ${this.activeEnemy === id ? 'active' : ''}" data-enemy="${id}">
                    <span class="codex-dot" style="background:${e.accentColor};"></span>
                    <div>
                      <div style="font-size:13px;font-weight:800;color:#f1f5f9;">${e.name}</div>
                      <div style="font-size:10px;color:#94a3b8;">${t.tag}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </aside>
            <section class="codex-detail">
              <div class="showcase-wrap">
                <canvas id="showcase-canvas" class="showcase-canvas"></canvas>
                <div class="showcase-hint">鼠标左键拖拽 360° 旋转 · 滚轮缩放</div>
              </div>
              <div class="codex-info">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                  <div style="font-size:20px;font-weight:900;color:#f0f9ff;">${cfg.name}</div>
                  <span class="map-chip" style="border-color:${cfg.accentColor};color:${cfg.accentColor};">${tip.tag}</span>
                </div>
                <div class="codex-stats">
                  <div><span>基础血量</span><b>${cfg.maxHp}</b></div>
                  <div><span>移动速度</span><b>${cfg.speed.toFixed(1)} m/s</b></div>
                  <div><span>击杀赏金</span><b style="color:#fde047;">+${cfg.gold}G</b></div>
                  <div><span>核心伤害</span><b style="color:#fb7185;">-${cfg.coreDamage}</b></div>
                </div>
                <div class="codex-text"><b>特征技能：</b>${tip.skill}</div>
                <div class="codex-text" style="color:#86efac;"><b>应对技巧：</b>${tip.counter}</div>
              </div>
            </section>
          </div>
        </main>
      </div>
    `;

    this.bindTopNav(state, save);
    const canvas = this.container.querySelector('#showcase-canvas') as HTMLCanvasElement;
    this.showcase = new ModelShowcase(canvas, this.textures);
    this.showcase.showEnemy(this.activeEnemy);

    this.container.querySelectorAll<HTMLElement>('[data-enemy]').forEach((el) => {
      el.addEventListener('click', () => {
        this.activeEnemy = el.dataset.enemy as EnemyType;
        this.audio.playHit(false);
        this.showMonsterBook(state, save);
      });
    });
  }

  /** 陷阱图鉴（含 360° 3D 展台 + 1 级 / 4 级分支 A / 分支 B 实时切换） */
  showTrapBook(state: GameState, save: SaveData): void {
    this.destroyShowcase();
    const cfg = TRAPS[this.activeTrap];

    this.container.innerHTML = `
      <div class="lobby-shell">
        ${this.renderTopNav('traps', save)}
        <main class="lobby-main">
          <div class="lobby-panel px-panel px-panel-glow codex-layout">
            <aside class="codex-list">
              ${TRAP_ORDER.map((id) => {
                const t = TRAPS[id];
                return `
                  <div class="codex-item ${this.activeTrap === id ? 'active' : ''}" data-trap-book="${id}">
                    <span class="codex-badge" style="background:${t.color};">${t.iconText}</span>
                    <div>
                      <div style="font-size:13px;font-weight:800;color:#f1f5f9;">${t.name}</div>
                      <div style="font-size:10px;color:#94a3b8;">${SURFACE_LABELS[t.surface]} · ${t.cost}G · ${t.slotsCost}格</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </aside>
            <section class="codex-detail">
              <div class="showcase-wrap">
                <canvas id="showcase-canvas" class="showcase-canvas"></canvas>
                <div class="showcase-controls">
                  <button class="px-btn px-btn-sm ${this.activeTrapPreview === 'lv1' ? 'px-btn-orange' : ''}" data-prev="lv1">LV.1 原型</button>
                  <button class="px-btn px-btn-sm ${this.activeTrapPreview === 'A' ? 'px-btn-orange' : ''}" data-prev="A">4级 · ${cfg.branches[0].shortTag}</button>
                  <button class="px-btn px-btn-sm ${this.activeTrapPreview === 'B' ? 'px-btn-orange' : ''}" data-prev="B">4级 · ${cfg.branches[1].shortTag}</button>
                </div>
                <div class="showcase-hint">鼠标左键拖拽 360° 旋转 · 滚轮缩放</div>
              </div>
              <div class="codex-info">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                  <div style="font-size:20px;font-weight:900;color:#f0f9ff;">${cfg.name} <span style="font-size:12px;color:#94a3b8;">${cfg.code}</span></div>
                  <span class="surface-tag surface-${cfg.surface}">${SURFACE_LABELS[cfg.surface]}安装</span>
                </div>
                <div class="codex-stats">
                  <div><span>初始造价</span><b style="color:#fde047;">${cfg.cost}G</b></div>
                  <div><span>占用格数</span><b>${cfg.slotsCost} 格</b></div>
                  <div><span>基础耐久</span><b style="color:#4ade80;">${cfg.maxHp}</b></div>
                  <div><span>基础伤害</span><b style="color:#38bdf8;">${cfg.damage}</b></div>
                </div>
                <div class="codex-text">${cfg.description}</div>
                <div class="codex-branches">
                  <div class="codex-branch-box" style="border-color:${cfg.branches[0].color};">
                    <b style="color:${cfg.branches[0].color};">分支 A · ${cfg.branches[0].name}</b>
                    <div>${cfg.branches[0].desc}</div>
                  </div>
                  <div class="codex-branch-box" style="border-color:${cfg.branches[1].color};">
                    <b style="color:${cfg.branches[1].color};">分支 B · ${cfg.branches[1].name}</b>
                    <div>${cfg.branches[1].desc}</div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    `;

    this.bindTopNav(state, save);
    const canvas = this.container.querySelector('#showcase-canvas') as HTMLCanvasElement;
    this.showcase = new ModelShowcase(canvas, this.textures);
    const lv = this.activeTrapPreview === 'lv1' ? 1 : 4;
    const br = this.activeTrapPreview === 'lv1' ? undefined : this.activeTrapPreview;
    this.showcase.showTrap(this.activeTrap, lv, br);

    this.container.querySelectorAll<HTMLElement>('[data-trap-book]').forEach((el) => {
      el.addEventListener('click', () => {
        this.activeTrap = el.dataset.trapBook as TrapId;
        this.activeTrapPreview = 'lv1';
        this.audio.playHit(false);
        this.showTrapBook(state, save);
      });
    });
    this.container.querySelectorAll<HTMLElement>('[data-prev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTrapPreview = btn.dataset.prev as 'lv1' | 'A' | 'B';
        this.audio.playUpgrade();
        this.showTrapBook(state, save);
      });
    });
  }

  /** 玩法指南 */
  showGuide(state: GameState, save: SaveData): void {
    this.destroyShowcase();
    this.container.innerHTML = `
      <div class="lobby-shell">
        ${this.renderTopNav('guide', save)}
        <main class="lobby-main">
          <div class="lobby-panel px-panel px-panel-glow">
            <h2 style="font-size:20px;font-weight:900;color:#f0f9ff;margin-bottom:12px;">老版本逆战塔防 · 玩法指南与老玩家技巧</h2>
            <div class="guide-grid">
              <div class="guide-card">
                <h3>1. 胜负目标与节奏</h3>
                <p>守护基地核心 <b>100 HP</b>，顶住 <b>15 波</b> 进攻并击败最终 BOSS。准备期按 <b>G</b> 提前开波可获得额外早鸟金币！</p>
              </div>
              <div class="guide-card">
                <h3>2. 三面立体防线 &amp; 10 大经典老陷阱</h3>
                <p>从<b>10 大经典陷阱</b>（含 88 磁暴阵列、98 破坏者/歼灭者/天启、维修站/量子塔、火焰发射器、机枪哨兵、减速网、防空导弹、墙面电墙/风墙、顶棚等离子）中携带 6 种。<b>减速陷阱</b>踩中死亡额外掉 <b>+25%~45% 金币</b>！相对<b>激光电墙</b>触发 <b>+40% 共振增伤</b>。</p>
              </div>
              <div class="guide-card">
                <h3>3. 四大经典单人拓扑 &amp; 二楼防空</h3>
                <p><b>空间站（5口）</b>双翼绕中台 90° 内折 + 玻璃中道 + 二楼防空台；<b>联盟大厦（4口）</b>大拱门三路合流 + 中央监控大台俯瞰夹道；<b>蔷薇庄园（5口）</b>一楼喷泉双正门爬双石阶汇合二楼核心；<b>古墓魔影（6口）</b>底层一楼核心 + 中央大高台 + W9 二楼侧门下楼梯四路合流。飞舰会反击防空塔，旁放<b>维修站/量子塔</b>保驾护航。</p>
              </div>
              <div class="guide-card">
                <h3>4. 经典三把神器 &amp; 狂热大招</h3>
                <p><b>1 死神猎手</b>：直线穿透 3 怪，爆头双倍伤害，远狙自爆苦工神器。<br/><b>2 飓风之龙</b>：近距多弹丸高爆击退清漏。<br/><b>3 装置枪</b>：建塔、拆塔与左键手动抢修残血 88。<br/><b>V 狂热超载</b>：10 秒武器射速翻倍 + 陷阱攻速 +65%！</p>
              </div>
              <div class="guide-card" style="grid-column:1 / -1;">
                <h3>5. 完整快捷操作表</h3>
                <div class="guide-keys">
                  <span><b class="key-cap">WASD / Space</b> 移动跳跃 / 俯瞰平移</span>
                  <span><b class="key-cap">Tab</b> 切换 FPS ↔ 高空俯瞰直建直拆</span>
                  <span><b class="key-cap">4 ~ 9</b> 选择 6 个陷阱槽建造</span>
                  <span><b class="key-cap">U</b> 一键全局升级选中陷阱</span>
                  <span><b class="key-cap">Q / E</b> 4 级分支进化二选一</span>
                  <span><b class="key-cap">X / 右键</b> 拆除陷阱返还 80%（科技满级 100%）</span>
                  <span><b class="key-cap">G</b> 准备期提前开波领金币</span>
                  <span><b class="key-cap">V</b> 满能释放狂热超载</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    `;
    this.bindTopNav(state, save);
  }

  showLoadout(state: GameState): void {
    this.destroyShowcase();
    const mapCfg = MAPS[state.mapId];
    const cards = TRAP_ORDER.map((id) => {
      const cfg = TRAPS[id];
      const idx = state.loadout.indexOf(id);
      const selected = idx !== -1;
      const surfaceClass = `surface-${cfg.surface}`;
      return `
        <div class="trap-card ${selected ? 'selected' : ''}" data-trap="${id}">
          ${selected ? `<div class="trap-slot-badge">${idx + 4}</div>` : ''}
          <div style="display:flex;align-items:center;gap:8px;">
            <div style="width:30px;height:26px;background:${cfg.color};color:#020617;font-weight:900;font-size:12px;display:grid;place-items:center;border:2px solid rgba(255,255,255,0.35);">${cfg.iconText}</div>
            <div>
              <div style="font-weight:900;font-size:13px;color:#f1f5f9;">${cfg.name}</div>
              <div style="font-size:10px;color:#94a3b8;">${cfg.code}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
            <span class="surface-tag ${surfaceClass}">${SURFACE_LABELS[cfg.surface]}</span>
            <span style="font-size:11px;color:#fde047;font-weight:800;">${cfg.cost}G</span>
            <span style="font-size:11px;color:#94a3b8;">${cfg.slotsCost}格</span>
          </div>
          <div style="font-size:11px;color:#cbd5e1;line-height:1.45;margin-top:2px;">${cfg.description}</div>
          <div style="font-size:10px;color:#94a3b8;margin-top:auto;padding-top:4px;border-top:1px dashed rgba(148,163,184,0.22);">
            4级：<span style="color:${cfg.branches[0].color}">${cfg.branches[0].shortTag}</span> / <span style="color:${cfg.branches[1].color}">${cfg.branches[1].shortTag}</span>
          </div>
        </div>
      `;
    }).join('');

    const canStart = state.loadout.length === 6;

    this.container.innerHTML = `
      <div class="menu-backdrop">
        <div class="menu-box px-panel px-panel-glow">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <div style="font-size:20px;font-weight:900;color:#e0f2fe;">战前配装 — ${mapCfg.name}（选择 6 种陷阱 · 快捷键 4~9）</div>
              <div style="font-size:12px;color:#94a3b8;margin-top:2px;">难度：<b style="color:${DIFFICULTIES[state.difficulty].color}">${DIFFICULTIES[state.difficulty].name}</b> · 陷阱格上限 ${state.maxSlots} 格 · 10 大经典陷阱任选 6</div>
            </div>
            <div style="font-size:14px;font-weight:900;color:${canStart ? '#4ade80' : '#facc15'};">
              已选 ${state.loadout.length} / 6
            </div>
          </div>

          <div class="loadout-grid">${cards}</div>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;gap:12px;flex-wrap:wrap;">
            <button class="px-btn" id="btn-back-menu">← 返回大厅选图</button>
            <div style="font-size:11px;color:#94a3b8;">建议携带：88 磁暴阵列 + 98 歼灭者/天启 + 减速卡钱 + 防空导弹 + 喷火/电墙 + 维修站</div>
            <button class="px-btn px-btn-orange" id="btn-start-match" ${canStart ? '' : 'disabled'}>进入战场 ▶</button>
          </div>
        </div>
      </div>
    `;

    this.container.querySelectorAll<HTMLElement>('[data-trap]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.playHit(false);
        this.cbs.onToggleTrapLoadout(el.dataset.trap as TrapId);
      });
    });
    this.container.querySelector('#btn-back-menu')?.addEventListener('click', () => this.cbs.onBackToMenu());
    this.container.querySelector('#btn-start-match')?.addEventListener('click', () => this.cbs.onStartMatch());
  }

  showTechTree(state: GameState, save: SaveData): void {
    this.destroyShowcase();
    const cards = TECH_DEFS.map((def) => {
      const lv = save.techLevels[def.id];
      const maxed = lv >= def.maxLevel;
      const cost = maxed ? 0 : def.costs[lv];
      const canBuy = !maxed && save.techPoints >= cost;
      return `
        <div class="tech-card">
          <div>
            <div style="font-weight:900;font-size:14px;color:#e0f2fe;">
              ${def.name} <span style="color:#facc15;font-size:12px;">LV.${lv}/${def.maxLevel}</span>
            </div>
            <div style="font-size:11px;color:#94a3b8;margin-top:3px;">${def.desc}</div>
            <div style="font-size:12px;color:#4ade80;margin-top:4px;font-weight:800;">
              当前加成：${def.valueText(lv)} ${maxed ? '（已满级）' : `→ ${def.valueText(lv + 1)}`}
            </div>
          </div>
          <button class="px-btn px-btn-green px-btn-sm" data-tech="${def.id}" ${canBuy ? '' : 'disabled'}>
            ${maxed ? '已满级' : `升级 (${cost}点)`}
          </button>
        </div>
      `;
    }).join('');

    this.container.innerHTML = `
      <div class="lobby-shell">
        ${this.renderTopNav('tech', save)}
        <main class="lobby-main">
          <div class="lobby-panel px-panel px-panel-glow" style="max-width:860px;margin:0 auto;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div style="font-size:20px;font-weight:900;color:#e0f2fe;">局外科技树（本地自动存档）</div>
              <div style="font-size:16px;font-weight:900;color:#facc15;">可用科技点：${save.techPoints}</div>
            </div>
            <div class="tech-grid">${cards}</div>
            <div style="display:flex;justify-content:flex-end;margin-top:12px;">
              <button class="px-btn px-btn-orange" id="btn-to-loadout">去配装出击 →</button>
            </div>
          </div>
        </main>
      </div>
    `;

    this.bindTopNav(state, save);
    this.container.querySelectorAll<HTMLElement>('[data-tech]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.cbs.onUpgradeTech(btn.dataset.tech as TechId);
      });
    });
    this.container.querySelector('#btn-to-loadout')?.addEventListener('click', () => this.cbs.onOpenLoadout());
  }

  showPaused(): void {
    this.destroyShowcase();
    this.container.innerHTML = `
      <div class="menu-backdrop">
        <div class="menu-box px-panel px-panel-glow" style="max-width:420px;text-align:center;">
          <div style="font-size:26px;font-weight:900;color:#e0f2fe;">战术暂停</div>
          <div style="display:flex;flex-direction:column;gap:10px;margin-top:20px;">
            <button class="px-btn px-btn-green" id="btn-resume">继续战斗</button>
            <button class="px-btn px-btn-orange" id="btn-restart">重新开始本局</button>
            <button class="px-btn" id="btn-back-menu">返回大厅首页</button>
          </div>
        </div>
      </div>
    `;
    this.container.querySelector('#btn-resume')?.addEventListener('click', () => this.cbs.onResume());
    this.container.querySelector('#btn-restart')?.addEventListener('click', () => this.cbs.onRestart());
    this.container.querySelector('#btn-back-menu')?.addEventListener('click', () => this.cbs.onBackToMenu());
  }

  showResult(win: boolean, state: GameState, techReward: number): void {
    this.destroyShowcase();
    const totalDmg = Math.max(1, state.weaponDamageDealt + state.trapDamageDealt);
    const wepPct = Math.round((state.weaponDamageDealt / totalDmg) * 100);
    const trapPct = 100 - wepPct;
    const rank = win ? (state.coreHp >= 85 ? 'S' : state.coreHp >= 55 ? 'A' : 'B') : 'C';
    const mins = Math.floor(state.elapsedTime / 60);
    const secs = Math.floor(state.elapsedTime % 60);

    const trapRows = Object.entries(state.damageByTrap)
      .sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0))
      .slice(0, 4)
      .map(([id, dmg]) => {
        const cfg = TRAPS[id as TrapId];
        return `<div style="display:flex;justify-content:space-between;font-size:12px;">
          <span style="color:${cfg.color}">${cfg.name}</span>
          <span>${Math.round(dmg ?? 0).toLocaleString()}</span>
        </div>`;
      })
      .join('');

    this.container.innerHTML = `
      <div class="menu-backdrop">
        <div class="menu-box px-panel px-panel-glow" style="max-width:560px;text-align:center;">
          <div style="font-size:32px;font-weight:900;color:${win ? '#4ade80' : '#f43f5e'};">
            ${win ? '防线守卫成功！' : '基地核心已失守'}
          </div>
          <div style="font-size:13px;color:#94a3b8;margin-top:4px;">
            ${MAPS[state.mapId].name} · ${DIFFICULTIES[state.difficulty].name} · 波次 ${state.wave}/${state.totalWaves} · 用时 ${mins}分${secs}秒
          </div>
          <div style="margin:14px auto;width:72px;height:72px;border:3px solid #facc15;display:grid;place-items:center;font-size:38px;font-weight:900;color:#facc15;box-shadow:0 0 20px rgba(250,204,21,0.4);">
            ${rank}
          </div>

          <div style="text-align:left;background:rgba(15,23,42,0.75);padding:12px 14px;border:1px solid rgba(56,189,248,0.28);display:flex;flex-direction:column;gap:8px;font-size:12px;">
            <div style="display:flex;justify-content:space-between;"><span>总击杀 / 漏怪</span><span><b>${state.kills}</b> / <b style="color:#fb7185">${state.leaks}</b></span></div>
            <div style="display:flex;justify-content:space-between;"><span>减速赏金额外收益</span><span style="color:#fde047;font-weight:800;">+${Math.round(state.bountyGoldEarned)}G</span></div>
            <div style="display:flex;justify-content:space-between;"><span>结算科技点奖励</span><span style="color:#4ade80;font-weight:900;">+${techReward} 科技点</span></div>
            <div style="margin-top:4px;">
              <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;">
                <span style="color:#22d3ee;">随身武器 ${wepPct}%</span>
                <span style="color:#fb923c;">陷阱防线 ${trapPct}%</span>
              </div>
              <div style="height:10px;background:#020617;display:flex;overflow:hidden;border:1px solid rgba(255,255,255,0.2);">
                <div style="width:${wepPct}%;background:#22d3ee;"></div>
                <div style="width:${trapPct}%;background:#fb923c;"></div>
              </div>
            </div>
            ${trapRows ? `<div style="padding-top:6px;border-top:1px dashed rgba(148,163,184,0.25);display:flex;flex-direction:column;gap:3px;">${trapRows}</div>` : ''}
          </div>

          <div style="display:flex;gap:12px;justify-content:center;margin-top:18px;flex-wrap:wrap;">
            <button class="px-btn px-btn-orange" id="btn-restart">再来一局</button>
            <button class="px-btn" id="btn-to-loadout">调整配装</button>
            <button class="px-btn" id="btn-back-menu">返回大厅首页</button>
          </div>
        </div>
      </div>
    `;

    this.container.querySelector('#btn-restart')?.addEventListener('click', () => this.cbs.onRestart());
    this.container.querySelector('#btn-to-loadout')?.addEventListener('click', () => this.cbs.onOpenLoadout());
    this.container.querySelector('#btn-back-menu')?.addEventListener('click', () => this.cbs.onBackToMenu());
  }
}

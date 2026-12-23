import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { EnemyType } from './config/enemies';
import { MapId, MAPS } from './config/maps';
import { loadSaveData, persistSaveData, SaveData, TECH_DEFS, TechId } from './config/tech';
import { BranchKey, TrapId, TRAPS } from './config/traps';
import { DIFFICULTIES, DifficultyId, TOTAL_WAVES, WAVES } from './config/waves';
import { AudioEngine } from './core/AudioEngine';
import { GameState, WeaponId } from './core/GameState';
import { InputManager } from './core/InputManager';
import { modelAssets } from './core/ModelAssetLoader';
import { PixelTextures } from './core/PixelTextures';
import { EffectsSystem } from './entities/EffectsSystem';
import { EnemyInstance, EnemySystem } from './entities/EnemySystem';
import { PlayerController } from './entities/PlayerController';
import { TrapSystem } from './entities/TrapSystem';
import { HudManager } from './ui/HudManager';
import { MenuManager } from './ui/MenuManager';
import { MapBuilder } from './world/MapBuilder';
import { PathKey } from './world/MapBlueprints';
import { BuildSlot, SlotManager } from './world/SlotManager';

interface SpawnTask {
  type: EnemyType;
  lane: PathKey;
  time: number;
}

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private uiRoot: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private composer: EffectComposer;
  private renderPass: RenderPass;
  private bloomPass: UnrealBloomPass;

  private scene: THREE.Scene;
  private fog: THREE.FogExp2;
  private hemiLight: THREE.HemisphereLight;
  private dirLight: THREE.DirectionalLight;
  private fillLight: THREE.DirectionalLight;

  private fpsCamera: THREE.PerspectiveCamera;
  private tacticalCamera: THREE.PerspectiveCamera;

  private textures: PixelTextures;
  private audio: AudioEngine;
  private input: InputManager;
  private state: GameState;
  private save: SaveData;

  private mapBuilder: MapBuilder;
  private slotManager: SlotManager;
  private effects: EffectsSystem;
  private trapSystem: TrapSystem;
  private enemySystem: EnemySystem;
  private player: PlayerController;
  private menu: MenuManager;
  private hud: HudManager;

  private rafId = 0;
  private lastTime = 0;
  private elapsed = 0;
  private raycaster = new THREE.Raycaster();
  private hoveredSlot: BuildSlot | null = null;
  private tacticalTarget = new THREE.Vector3(0, 0, 2);
  private tacticalHeight = 46;

  private waveQueue: SpawnTask[] = [];
  private waveElapsed = 0;

  constructor(canvas: HTMLCanvasElement, uiRoot: HTMLElement) {
    this.canvas = canvas;
    this.uiRoot = uiRoot;

    // 异步静默探测并预加载 public/models/manifest.json 中的自定义 .glb 模型
    void modelAssets.preloadFromManifest();

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.16;

    this.scene = new THREE.Scene();
    this.fog = new THREE.FogExp2(0x0c1930, 0.0042);
    this.scene.fog = this.fog;

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    this.hemiLight = new THREE.HemisphereLight(0xf0f9ff, 0x3b4d6b, 1.35);
    this.scene.add(this.hemiLight);

    this.dirLight = new THREE.DirectionalLight(0xffffff, 1.45);
    this.dirLight.position.set(16, 36, 14);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.set(1024, 1024);
    this.dirLight.shadow.camera.left = -34;
    this.dirLight.shadow.camera.right = 34;
    this.dirLight.shadow.camera.top = 34;
    this.dirLight.shadow.camera.bottom = -34;
    this.dirLight.shadow.camera.near = 4;
    this.dirLight.shadow.camera.far = 95;
    this.dirLight.shadow.bias = -0.0005;
    this.scene.add(this.dirLight);

    this.fillLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    this.fillLight.position.set(-18, 22, -16);
    this.scene.add(this.fillLight);

    const redPortalLight = new THREE.PointLight(0xf43f5e, 1.8, 30);
    redPortalLight.position.set(-12, 4.5, -22);
    const redPortalLight2 = new THREE.PointLight(0xf43f5e, 1.8, 30);
    redPortalLight2.position.set(12, 4.5, -22);
    const coreLight = new THREE.PointLight(0x38bdf8, 2.2, 34);
    coreLight.position.set(0, 5.5, 23);
    this.scene.add(redPortalLight, redPortalLight2, coreLight);

    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    this.fpsCamera = new THREE.PerspectiveCamera(72, aspect, 0.15, 260);
    this.scene.add(this.fpsCamera);
    this.tacticalCamera = new THREE.PerspectiveCamera(52, aspect, 0.5, 280);
    this.updateTacticalCamera();

    // 柔和局部微光后处理（阈值 0.94 仅辉光高亮点，防止白墙过曝泛白）
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.tacticalCamera);
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.24,
      0.34,
      0.94
    );
    const outputPass = new OutputPass();
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(outputPass);

    this.textures = new PixelTextures();
    this.audio = new AudioEngine();
    this.input = new InputManager(canvas);
    this.state = new GameState();
    this.save = loadSaveData();

    this.mapBuilder = new MapBuilder(this.textures, this.state.mapId);
    this.applyMapAtmosphere(this.state.mapId);
    this.slotManager = new SlotManager(this.textures, this.mapBuilder.blueprint);
    this.scene.add(this.mapBuilder.group);
    this.scene.add(this.slotManager.group);

    this.hud = new HudManager(this.uiRoot, {
      onSelectWeapon: (w) => this.selectWeapon(w),
      onSelectTrapSlot: (idx) => this.selectTrapSlot(idx),
      onUpgradeTrap: (id) => this.trapSystem.upgradeTrapType(id, this.state),
      onChooseBranch: (id, b) => this.chooseBranch(id, b),
      onToggleViewMode: () => this.toggleViewMode(),
      onStartWaveEarly: () => this.startWaveNow(true),
      onRequestLock: () => this.input.requestPointerLock(),
      onToggleMute: () => this.audio.toggleMute(),
      onToggleQuality: () => {
        this.state.highQuality = !this.state.highQuality;
        this.renderer.shadowMap.enabled = this.state.highQuality;
        return this.state.highQuality;
      },
    });

    this.effects = new EffectsSystem(this.hud.floaterLayer, this.textures);
    this.scene.add(this.effects.group);

    this.trapSystem = new TrapSystem(this.textures, this.slotManager, this.effects, this.audio);
    this.scene.add(this.trapSystem.group);

    this.enemySystem = new EnemySystem(this.textures, this.effects, this.audio, this.mapBuilder);
    this.scene.add(this.enemySystem.group);

    this.player = new PlayerController(this.fpsCamera, this.audio, this.effects, this.textures);

    this.menu = new MenuManager(this.uiRoot, this.textures, this.audio, {
      onSelectMap: (m: MapId) => {
        this.selectMap(m);
        this.menu.showMainMenu(this.state, this.save);
      },
      onSelectDifficulty: (d: DifficultyId) => {
        this.audio.unlock();
        this.state.difficulty = d;
        this.menu.showMainMenu(this.state, this.save);
      },
      onOpenLoadout: () => {
        this.audio.unlock();
        this.state.phase = 'loadout';
        this.menu.showLoadout(this.state);
      },
      onOpenTech: () => {
        this.audio.unlock();
        this.state.phase = 'tech';
        this.menu.showTechTree(this.state, this.save);
      },
      onBackToMenu: () => {
        this.state.phase = 'menu';
        this.input.setEnabled(false);
        this.hud.setVisible(false);
        this.audio.setBgmMode('menu');
        this.menu.showMainMenu(this.state, this.save);
      },
      onToggleTrapLoadout: (id: TrapId) => {
        const idx = this.state.loadout.indexOf(id);
        if (idx !== -1) {
          this.state.loadout.splice(idx, 1);
        } else if (this.state.loadout.length < 6) {
          this.state.loadout.push(id);
        }
        this.menu.showLoadout(this.state);
      },
      onStartMatch: () => this.startMatch(),
      onUpgradeTech: (id: TechId) => this.upgradeTech(id),
      onResume: () => this.resumeMatch(),
      onRestart: () => this.startMatch(),
    });

    this.input.bindCallbacks({
      onAction: (code) => this.handleActionKey(code),
      onLeftClick: () => this.handleLeftClick(),
      onRightClick: () => this.handleRightClick(),
      onLockChange: () => {},
    });

    window.addEventListener('resize', this.handleResize);

    // 初始展示全新大厅首页（地图模式 + 3D 实时场景预览）
    this.audio.setBgmMode('menu');
    this.menu.showMainMenu(this.state, this.save);
    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  private applyMapAtmosphere(mapId: MapId): void {
    const m = MAPS[mapId];
    this.renderer.setClearColor(m.clearColor);
    this.fog.color.setHex(m.fogColor);
    this.fog.density = m.fogDensity;
    this.hemiLight.color.setHex(m.hemiSky);
    this.hemiLight.groundColor.setHex(m.hemiGround);
    this.hemiLight.intensity = m.hemiIntensity;
    this.dirLight.color.setHex(m.dirColor);
    this.dirLight.intensity = m.dirIntensity;
    this.fillLight.color.setHex(m.fillColor);
    this.fillLight.intensity = m.fillIntensity;
  }

  private selectMap(mapId: MapId): void {
    if (this.state.mapId === mapId) return;
    this.state.mapId = mapId;
    this.scene.remove(this.mapBuilder.group);
    this.mapBuilder.dispose();
    this.mapBuilder = new MapBuilder(this.textures, mapId);
    this.scene.add(this.mapBuilder.group);
    this.slotManager.rebuildForBlueprint(this.mapBuilder.blueprint);
    this.enemySystem.setMapBuilder(this.mapBuilder);
    this.applyMapAtmosphere(mapId);
  }

  private upgradeTech(id: TechId): void {
    const def = TECH_DEFS.find((d) => d.id === id);
    if (!def) return;
    const lv = this.save.techLevels[id];
    if (lv >= def.maxLevel) return;
    const cost = def.costs[lv];
    if (this.save.techPoints < cost) return;
    this.save.techPoints -= cost;
    this.save.techLevels[id] = lv + 1;
    persistSaveData(this.save);
    this.audio.playUpgrade();
    this.menu.showTechTree(this.state, this.save);
  }

  private startMatch(): void {
    this.audio.unlock();
    this.audio.setBgmMode('prep');
    this.trapSystem.clear();
    this.enemySystem.clear();
    this.effects.clear();
    this.slotManager.resetAll();
    this.player.reset(this.mapBuilder.blueprint.playerSpawn);
    this.waveQueue = [];
    this.waveElapsed = 0;

    const diffCfg = DIFFICULTIES[this.state.difficulty];
    const mapCfg = MAPS[this.state.mapId];
    this.state.resetForMatch(
      this.save,
      this.state.difficulty,
      this.state.loadout,
      diffCfg.startGoldBonus + mapCfg.startGoldBonus
    );
    this.state.phase = 'playing';
    this.state.prepTimer = WAVES[0].prepTime;
    this.tacticalTarget.set(0, 0, 2);
    this.tacticalHeight = 46;
    this.updateTacticalCamera();

    this.menu.hide();
    this.hud.setVisible(true);
    this.input.setEnabled(true);
    this.player.setWeaponVisible(this.state.activeWeapon, true);
    this.hud.showBanner(`【${mapCfg.name}】准备就绪：按 [4~9] 建塔，[Tab] 俯瞰直建直拆，[G] 提前开波！`, false, 4.0);
    this.input.requestPointerLock();
  }

  private resumeMatch(): void {
    this.state.phase = 'playing';
    this.menu.hide();
    this.input.setEnabled(true);
    if (this.state.viewMode === 'fps') this.input.requestPointerLock();
  }

  private selectWeapon(w: WeaponId): void {
    this.state.activeWeapon = w;
    this.state.selectedTrapSlotIndex = null;
    this.player.setWeaponVisible(w, this.state.viewMode === 'fps');
  }

  private selectTrapSlot(idx: number): void {
    if (idx < 0 || idx >= this.state.loadout.length) return;
    if (this.state.selectedTrapSlotIndex === idx) {
      this.selectWeapon(1);
    } else {
      this.state.selectedTrapSlotIndex = idx;
      this.state.activeWeapon = 3;
      this.player.setWeaponVisible(3, this.state.viewMode === 'fps');
    }
  }

  private chooseBranch(trapId: TrapId, branch: BranchKey): void {
    this.trapSystem.selectBranch(trapId, branch, this.state);
    const brName = TRAPS[trapId].branches[branch === 'A' ? 0 : 1].name;
    this.hud.showBanner(`★ ${TRAPS[trapId].name} 已进化为【${brName}】！`, false, 3.2);
    if (this.state.viewMode === 'fps') this.input.requestPointerLock();
  }

  private toggleViewMode(): void {
    if (this.state.phase !== 'playing') return;
    if (this.state.viewMode === 'fps') {
      this.state.viewMode = 'tactical';
      this.input.exitPointerLock();
      this.player.setWeaponVisible(this.state.activeWeapon, false);
    } else {
      this.state.viewMode = 'fps';
      this.player.setWeaponVisible(this.state.activeWeapon, true);
      this.input.requestPointerLock();
    }
  }

  private handleActionKey(code: string): void {
    if (this.state.pendingBranch) {
      if (code === 'KeyQ') {
        this.chooseBranch(this.state.pendingBranch.trapId, 'A');
        return;
      }
      if (code === 'KeyE') {
        this.chooseBranch(this.state.pendingBranch.trapId, 'B');
        return;
      }
    }

    if (code === 'Escape') {
      if (this.state.phase === 'playing') {
        this.state.phase = 'paused';
        this.input.setEnabled(false);
        this.menu.showPaused();
      } else if (this.state.phase === 'paused') {
        this.resumeMatch();
      }
      return;
    }

    if (this.state.phase !== 'playing') return;

    if (code === 'Tab') {
      this.toggleViewMode();
    } else if (code === 'Digit1') {
      this.selectWeapon(1);
    } else if (code === 'Digit2') {
      this.selectWeapon(2);
    } else if (code === 'Digit3') {
      this.selectWeapon(3);
    } else if (code >= 'Digit4' && code <= 'Digit9') {
      this.selectTrapSlot(Number(code.replace('Digit', '')) - 4);
    } else if (code === 'KeyU') {
      const tid = this.state.getSelectedTrapId();
      if (tid) this.trapSystem.upgradeTrapType(tid, this.state);
    } else if (code === 'KeyX') {
      this.trySellHovered();
    } else if (code === 'KeyG') {
      if (this.state.isPrep) this.startWaveNow(true);
    } else if (code === 'KeyV') {
      this.activateUltimate();
    }
  }

  private handleLeftClick(): void {
    this.audio.unlock();
    if (this.state.phase !== 'playing' || this.state.pendingBranch) return;

    if (this.state.viewMode === 'fps' && !this.input.isPointerLocked) {
      this.input.requestPointerLock();
      return;
    }

    const trapId = this.state.getSelectedTrapId();
    if (trapId) {
      if (this.hoveredSlot) {
        this.trapSystem.placeTrap(this.hoveredSlot, trapId, this.state);
      }
      return;
    }

    if (this.state.viewMode === 'fps') {
      this.firePlayerWeapon();
    }
  }

  private handleRightClick(): void {
    if (this.state.phase !== 'playing') return;
    this.trySellHovered();
  }

  private trySellHovered(): void {
    if (this.hoveredSlot?.occupiedTrapUid) {
      this.trapSystem.sellTrapBySlot(this.hoveredSlot, this.state);
    }
  }

  private activateUltimate(): void {
    if (this.state.ultEnergy < 100 || this.state.ultActive) return;
    this.state.ultEnergy = 0;
    this.state.ultActive = true;
    this.state.ultTimer = 10.0;
    this.audio.playUlt();
    this.hud.showBanner('★ 狂热超载开启！武器射速翻倍 + 全场陷阱攻速 +65%！', false, 3.0);
  }

  private startWaveNow(early: boolean): void {
    if (!this.state.isPrep || this.state.phase !== 'playing') return;
    if (early) {
      const bonus = Math.max(50, Math.round(this.state.prepTimer * 10));
      this.state.gold += bonus;
      this.audio.playGold();
      this.hud.showBanner(`提前开波奖励 +${bonus}G！`, false, 2.0);
    }

    const wCfg = WAVES[this.state.wave - 1];
    this.state.isPrep = false;
    this.state.waveActive = true;
    this.waveElapsed = 0;
    this.waveQueue = [];
    this.audio.setBgmMode(this.state.wave === TOTAL_WAVES ? 'boss' : 'combat');

    for (const g of wCfg.groups) {
      for (let i = 0; i < g.count; i++) {
        let lane: PathKey;
        const mid = this.state.mapId;
        if (g.lane === 'air') {
          if (mid === 'spaceStation' || mid === 'ancientTomb') {
            lane = i % 2 === 0 ? 'airLeft' : 'airRight';
          } else {
            lane = 'air';
          }
        } else if (mid === 'spaceStation') {
          // 空间站单人 5 口：W1~3 左/右正门绕中台，W4 起开放中路玻璃直道
          const openCenter = this.state.wave >= 4;
          if (g.lane === 'both' || g.lane === 'sideBoth') {
            lane = openCenter
              ? (i % 3 === 0 ? 'left' : i % 3 === 1 ? 'center' : 'right')
              : (i % 2 === 0 ? 'left' : 'right');
          } else if (g.lane === 'sideLeft') {
            lane = openCenter && i % 2 === 1 ? 'center' : 'left';
          } else if (g.lane === 'sideRight') {
            lane = openCenter && i % 2 === 1 ? 'center' : 'right';
          } else {
            lane = g.lane;
          }
        } else if (mid === 'allianceTower') {
          // 联盟大厦单人 4 口：W1~3 仅正门（左右绕台分流），W4 起开放东西外廊 90° 折弯汇入十字广场
          const openSide = this.state.wave >= 4;
          if (g.lane === 'both') {
            lane = i % 2 === 0 ? 'left' : 'right';
          } else if (g.lane === 'sideBoth') {
            lane = openSide
              ? (i % 2 === 0 ? 'sideLeft' : 'sideRight')
              : (i % 2 === 0 ? 'left' : 'right');
          } else if (g.lane === 'sideLeft') {
            lane = openSide ? 'sideLeft' : 'left';
          } else if (g.lane === 'sideRight') {
            lane = openSide ? 'sideRight' : 'right';
          } else {
            lane = g.lane;
          }
        } else if (mid === 'roseManor') {
          // 蔷薇庄园单人 5 口：W1~8 一楼喷泉对称双正门，W9 起开放二楼左右上层门汇合阶顶
          const useUpper = this.state.wave >= 9;
          if (g.lane === 'both') {
            lane = i % 2 === 0 ? 'left' : 'right';
          } else if (g.lane === 'sideBoth') {
            lane = useUpper
              ? (i % 2 === 0 ? 'upperLeft' : 'upperRight')
              : (i % 2 === 0 ? 'left' : 'right');
          } else if (g.lane === 'sideLeft') {
            lane = useUpper ? 'upperLeft' : 'left';
          } else if (g.lane === 'sideRight') {
            lane = useUpper ? 'upperRight' : 'right';
          } else {
            lane = g.lane;
          }
        } else {
          // 古墓魔影单人 6 口：W1~8 一楼双 L 墓道绕中央高台，W9 起开放二楼左右侧门下楼梯四路合流底层核心
          const useUpper = this.state.wave >= 9;
          if (g.lane === 'both') {
            lane = i % 2 === 0 ? 'left' : 'right';
          } else if (g.lane === 'sideBoth') {
            lane = useUpper
              ? (i % 2 === 0 ? 'upperLeft' : 'upperRight')
              : (i % 2 === 0 ? 'left' : 'right');
          } else if (g.lane === 'sideLeft') {
            lane = useUpper ? 'upperLeft' : 'left';
          } else if (g.lane === 'sideRight') {
            lane = useUpper ? 'upperRight' : 'right';
          } else {
            lane = g.lane;
          }
        }
        this.waveQueue.push({
          type: g.type,
          lane,
          time: g.delay + i * g.interval,
        });
      }
    }
    this.waveQueue.sort((a, b) => a.time - b.time);

    if (wCfg.banner) {
      this.hud.showBanner(wCfg.banner, !!wCfg.dangerBanner, 4.6);
      if (wCfg.dangerBanner) this.audio.playAlert();
    } else {
      this.hud.showBanner(`WAVE ${this.state.wave} 开始进攻！`, false, 2.2);
    }
  }

  private applyDamageToEnemy(
    e: EnemyInstance,
    rawDmg: number,
    sourceTrapId: TrapId | null,
    isCrit = false,
    hitWeakSpot = false
  ): void {
    if (e.hp <= 0) return;
    let dmg = rawDmg;
    if (e.weakenTimer > 0) dmg *= 1.3;
    if (e.bossStunTimer > 0) dmg *= 1.4;
    if (hitWeakSpot && e.bossCharging) {
      e.bossChargeDmgTaken += dmg;
    }

    e.hp -= dmg;
    e.hitFlashTimer = 0.08;

    if (sourceTrapId) {
      this.state.addTrapDamage(sourceTrapId, dmg);
    } else {
      this.state.weaponDamageDealt += dmg;
      this.hud.triggerHitMarker(isCrit);
      this.audio.playHit(isCrit);
    }

    this.effects.spawnFloater(
      e.position.clone().add(new THREE.Vector3(0, e.cfg.height * 0.9, 0)),
      `-${Math.round(dmg)}`,
      isCrit ? 'crit' : 'normal'
    );

    if (e.hp <= 0) {
      this.handleEnemyKilled(e);
    }
  }

  private handleEnemyKilled(e: EnemyInstance): void {
    const diff = DIFFICULTIES[this.state.difficulty];
    const mapCfg = MAPS[this.state.mapId];
    const baseGold = Math.round(e.cfg.gold * diff.goldMul * mapCfg.goldMul);
    const extraGold = e.bountyBonus > 0 ? Math.round(baseGold * e.bountyBonus) : 0;
    const totalGold = baseGold + extraGold;
    this.state.gold += totalGold;
    this.state.bountyGoldEarned += extraGold;
    this.state.kills++;

    if (!this.state.ultActive) {
      this.state.ultEnergy = Math.min(100, this.state.ultEnergy + e.cfg.ultCharge * this.state.ultChargeMul);
    }

    this.audio.playGold();
    this.effects.spawnParticles(
      e.position.clone().add(new THREE.Vector3(0, e.cfg.height * 0.5, 0)),
      e.cfg.accentColor,
      e.type === 'boss' ? 40 : e.cfg.isHeavy ? 14 : 8,
      e.type === 'boss' ? 11 : 5.5,
      8,
      e.type === 'boss' ? 1.5 : 1.0
    );
    if (extraGold > 0) {
      this.effects.spawnFloater(e.position.clone().add(new THREE.Vector3(0, 1.5, 0)), `+${totalGold}G★`, 'gold');
    }

    this.enemySystem.removeEnemy(e);
  }

  private firePlayerWeapon(): void {
    this.player.tryFireWeapon(
      this.fpsCamera,
      this.state,
      this.enemySystem.enemies,
      this.trapSystem.traps,
      (e, dmg, isCrit, isWeak) => this.applyDamageToEnemy(e, dmg, null, isCrit, isWeak),
      (t, heal) => {
        const gained = this.trapSystem.repairTrap(t, heal);
        if (gained > 0) {
          this.effects.spawnFloater(t.position.clone().add(new THREE.Vector3(0, 1.6, 0)), `+${Math.round(gained)}`, 'heal');
        }
      }
    );
  }

  private damageCore(dmg: number): void {
    this.state.coreHp = Math.max(0, this.state.coreHp - dmg);
    this.state.leaks++;
    this.mapBuilder.triggerCoreHitFlash();
    this.audio.playCoreHit();
    this.hud.triggerDamageFlash();
    if (this.state.coreHp <= 0 && this.state.phase === 'playing') {
      this.finishMatch(false);
    }
  }

  private damagePlayer(dmg: number): void {
    if (this.state.isDead) return;
    this.state.lastDamagedTime = this.elapsed;
    this.hud.triggerDamageFlash();
    let remain = dmg;
    if (this.state.playerShield > 0) {
      const absorbed = Math.min(this.state.playerShield, remain);
      this.state.playerShield -= absorbed;
      remain -= absorbed;
    }
    this.state.playerHp = Math.max(0, this.state.playerHp - remain);
    if (this.state.playerHp <= 0) {
      this.state.isDead = true;
      this.state.respawnTimer = 5.0;
    }
  }

  private finishMatch(win: boolean): void {
    this.state.phase = win ? 'victory' : 'defeat';
    this.input.setEnabled(false);
    this.hud.setVisible(false);
    this.audio.setBgmMode('menu');

    const diff = DIFFICULTIES[this.state.difficulty];
    const mapCfg = MAPS[this.state.mapId];
    const basePts = win ? 12 : Math.floor(this.state.wave * 0.6);
    const techReward = Math.max(1, Math.round(basePts * diff.techMul * mapCfg.techMul));
    this.save.techPoints += techReward;
    this.save.bestWave = Math.max(this.save.bestWave, this.state.wave);
    if (win) this.save.wins[this.state.difficulty]++;
    persistSaveData(this.save);

    this.menu.showResult(win, this.state, techReward);
  }

  private updateTacticalCamera(): void {
    this.tacticalCamera.position.set(this.tacticalTarget.x, this.tacticalHeight, this.tacticalTarget.z + this.tacticalHeight * 0.68);
    this.tacticalCamera.lookAt(this.tacticalTarget.x, 1.5, this.tacticalTarget.z);
  }

  private updateHoverAndPreview(): void {
    const selectedTrapId = this.state.getSelectedTrapId();
    const isBuildMode = selectedTrapId !== null;
    const cam = this.state.viewMode === 'fps' ? this.fpsCamera : this.tacticalCamera;
    const surfaceFilter = isBuildMode ? TRAPS[selectedTrapId].surface : null;

    this.slotManager.updateSlotVisibility(surfaceFilter, isBuildMode || this.state.viewMode === 'tactical');

    if (this.state.viewMode === 'tactical') {
      this.mapBuilder.setTrussOpacity(surfaceFilter === 'ceiling' ? 0.55 : 0.16);
    } else {
      this.mapBuilder.setTrussOpacity(1.0);
    }

    const ndc =
      this.state.viewMode === 'fps'
        ? new THREE.Vector2(0, 0)
        : new THREE.Vector2(this.input.getMouseNDC().x, this.input.getMouseNDC().y);

    this.raycaster.setFromCamera(ndc, cam);
    const candidates = this.slotManager.getHitMeshesForFilter(surfaceFilter);
    const hits = this.raycaster.intersectObjects(candidates, false);

    if (hits.length > 0 && (this.state.viewMode === 'tactical' || hits[0].distance <= 26)) {
      const slotId = hits[0].object.userData.slotId as string;
      const slot = this.slotManager.slotMap.get(slotId) ?? null;
      this.hoveredSlot = slot;
      if (slot && selectedTrapId) {
        const chk = this.slotManager.checkCanPlace(slot, selectedTrapId, this.state);
        this.mapBuilder.setPreview(true, slot.position, slot.surface, chk.ok);
        this.hud.setAimPrompt(chk.reason, chk.ok);
        return;
      }
      if (slot && slot.occupiedTrapUid && !selectedTrapId) {
        const trap = this.trapSystem.traps.find((t) => t.uid === slot.occupiedTrapUid);
        if (trap) {
          const refund = Math.round(trap.totalSpent * this.state.refundRate);
          this.hud.setAimPrompt(`${TRAPS[trap.trapId].shortName} HP:${Math.ceil(trap.hp)}/${trap.maxHp} · 右键/X 拆除(+${refund}G)`);
          this.mapBuilder.setPreview(false);
          return;
        }
      }
    } else {
      this.hoveredSlot = null;
    }

    this.mapBuilder.setPreview(false);
    this.hud.setAimPrompt(null);
  }

  private renderSceneWithCamera(cam: THREE.Camera): void {
    if (this.state.highQuality) {
      this.renderPass.camera = cam;
      this.composer.render();
    } else {
      this.renderer.render(this.scene, cam);
    }
  }

  private loop = (now: number): void => {
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.elapsed += dt;

    this.textures.updateAnimated(dt);
    this.mapBuilder.update(dt, this.elapsed);

    if (this.state.phase === 'playing') {
      this.state.elapsedTime += dt;

      if (this.state.viewMode === 'fps') {
        this.player.updateFps(dt, this.input, this.fpsCamera, this.state, this.mapBuilder.blueprint);
        if (this.input.mouseDownLeft && this.input.isPointerLocked && this.state.selectedTrapSlotIndex === null && !this.state.pendingBranch) {
          this.firePlayerWeapon();
        }
      } else {
        const pan = 28 * dt;
        if (this.input.keys.has('KeyW')) this.tacticalTarget.z -= pan;
        if (this.input.keys.has('KeyS')) this.tacticalTarget.z += pan;
        if (this.input.keys.has('KeyA')) this.tacticalTarget.x -= pan;
        if (this.input.keys.has('KeyD')) this.tacticalTarget.x += pan;
        this.tacticalTarget.x = THREE.MathUtils.clamp(this.tacticalTarget.x, -20, 20);
        this.tacticalTarget.z = THREE.MathUtils.clamp(this.tacticalTarget.z, -24, 24);
        const wheel = this.input.consumeWheel();
        if (wheel !== 0) {
          this.tacticalHeight = THREE.MathUtils.clamp(this.tacticalHeight + wheel * 0.03, 24, 68);
        }
        this.updateTacticalCamera();
      }

      this.updateHoverAndPreview();

      if (this.state.isDead) {
        this.state.respawnTimer -= dt;
        if (this.state.respawnTimer <= 0) {
          this.state.isDead = false;
          this.state.playerHp = this.state.playerMaxHp;
          this.state.playerShield = this.state.playerMaxShield;
          this.player.reset(this.mapBuilder.blueprint.playerSpawn);
        }
      } else if (this.elapsed - this.state.lastDamagedTime > 4.0 && this.state.playerShield < this.state.playerMaxShield) {
        this.state.playerShield = Math.min(this.state.playerMaxShield, this.state.playerShield + 18 * dt);
      }

      if (this.state.ultActive) {
        this.state.ultTimer -= dt;
        if (this.state.ultTimer <= 0) this.state.ultActive = false;
      }

      const diff = DIFFICULTIES[this.state.difficulty];
      const mapCfg = MAPS[this.state.mapId];
      if (this.state.isPrep) {
        this.state.prepTimer -= dt;
        if (this.state.prepTimer <= 0) this.startWaveNow(false);
      } else if (this.state.waveActive) {
        this.waveElapsed += dt;
        while (this.waveQueue.length > 0 && this.waveQueue[0].time <= this.waveElapsed) {
          const task = this.waveQueue.shift()!;
          this.enemySystem.spawnEnemy(task.type, task.lane, diff.hpMul * mapCfg.hpMul);
        }
        if (this.waveQueue.length === 0 && this.enemySystem.enemies.length === 0) {
          this.state.waveActive = false;
          if (this.state.wave >= TOTAL_WAVES) {
            this.finishMatch(true);
            return;
          }
          const clearedBonus = WAVES[this.state.wave - 1].bonusGold;
          this.state.gold += clearedBonus;
          this.audio.playWaveClear();
          this.audio.setBgmMode('prep');
          this.hud.showBanner(`第 ${this.state.wave} 波守卫成功！波次奖金 +${clearedBonus}G`, false, 2.8);
          this.state.wave++;
          this.state.isPrep = true;
          this.state.prepTimer = WAVES[this.state.wave - 1].prepTime;
        }
      }

      const activeCam = this.state.viewMode === 'fps' ? this.fpsCamera : this.tacticalCamera;

      this.trapSystem.update(dt, this.elapsed, this.state, this.enemySystem.enemies, activeCam, (e, dmg, tid, crit) =>
        this.applyDamageToEnemy(e, dmg, tid, crit)
      );

      this.enemySystem.update(
        dt,
        this.state,
        activeCam,
        this.trapSystem,
        this.player.position,
        diff.speedMul * mapCfg.speedMul,
        diff.hpMul * mapCfg.hpMul,
        (dmg) => this.damageCore(dmg),
        (dmg) => this.damagePlayer(dmg),
        (e) => this.handleEnemyKilled(e),
        (text, danger) => this.hud.showBanner(text, danger, 3.6)
      );

      this.effects.update(dt, activeCam, (pr) => {
        if (pr.targetPos) {
          this.effects.spawnParticles(pr.pos, '#fb7185', 10, 5, 6);
          for (const t of [...this.trapSystem.traps]) {
            if (t.position.distanceTo(pr.targetPos) <= 3.2) {
              this.trapSystem.damageTrap(t, pr.damage, this.state);
            }
          }
        }
      });

      this.hud.update(
        dt,
        this.state,
        this.input.isPointerLocked,
        this.enemySystem.enemies,
        this.trapSystem.traps,
        this.player.position,
        this.fpsCamera.rotation.y,
        this.mapBuilder.blueprint
      );

      this.renderSceneWithCamera(activeCam);
    } else {
      // 大厅背景优雅缓慢环绕展示当前所选地图 3D 场景
      const angle = this.elapsed * 0.14;
      this.tacticalCamera.position.set(Math.sin(angle) * 32, 26, Math.cos(angle) * 34);
      this.tacticalCamera.lookAt(0, 2, 0);
      this.renderSceneWithCamera(this.tacticalCamera);
    }
  };

  private handleResize = (): void => {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);
    this.fpsCamera.aspect = w / h;
    this.fpsCamera.updateProjectionMatrix();
    this.tacticalCamera.aspect = w / h;
    this.tacticalCamera.updateProjectionMatrix();
  };

  dispose(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.audio.dispose();
    this.input.dispose();
    this.mapBuilder.dispose();
    this.textures.dispose();
    this.renderer.dispose();
  }
}

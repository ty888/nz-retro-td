import { BranchKey, DEFAULT_LOADOUT, TrapId } from '../config/traps';
import { DifficultyId, TOTAL_WAVES } from '../config/waves';
import { MapId } from '../config/maps';
import { getTechBonuses, SaveData } from '../config/tech';

export type WeaponId = 1 | 2 | 3; // 1=死神猎手, 2=飓风之龙, 3=装置枪
export type ViewMode = 'fps' | 'tactical';
export type GamePhase =
  | 'menu'
  | 'loadout'
  | 'tech'
  | 'monsterBook'
  | 'trapBook'
  | 'guide'
  | 'playing'
  | 'paused'
  | 'victory'
  | 'defeat';

export interface ActiveBranchChoice {
  trapId: TrapId;
}

export class GameState {
  phase: GamePhase = 'menu';
  mapId: MapId = 'spaceStation';
  highQuality = true;
  difficulty: DifficultyId = 'normal';
  loadout: TrapId[] = [...DEFAULT_LOADOUT];
  viewMode: ViewMode = 'fps';

  gold = 2200;
  usedSlots = 0;
  maxSlots = 50;
  refundRate = 0.8;
  weaponDmgMul = 1.0;
  ultChargeMul = 1.0;

  coreHp = 100;
  coreMaxHp = 100;

  wave = 1;
  totalWaves = TOTAL_WAVES;
  isPrep = true;
  prepTimer = 18;
  waveActive = false;

  activeWeapon: WeaponId = 1;
  selectedTrapSlotIndex: number | null = null; // 0..5 表示选中底部某个陷阱准备建造

  // 同类全局升级等级与分支
  trapLevels: Record<TrapId, number> = this.createInitialLevels();
  trapBranches: Partial<Record<TrapId, BranchKey>> = {};
  pendingBranch: ActiveBranchChoice | null = null;

  // 玩家状态
  playerHp = 100;
  playerMaxHp = 100;
  playerShield = 100;
  playerMaxShield = 100;
  lastDamagedTime = -10;
  isDead = false;
  respawnTimer = 0;

  // V 键狂热超载
  ultEnergy = 0; // 0..100
  ultActive = false;
  ultTimer = 0;

  // 统计数据
  elapsedTime = 0;
  kills = 0;
  leaks = 0;
  weaponDamageDealt = 0;
  trapDamageDealt = 0;
  damageByTrap: Partial<Record<TrapId, number>> = {};
  bountyGoldEarned = 0;

  private createInitialLevels(): Record<TrapId, number> {
    return {
      aegis88: 1,
      titan98: 1,
      crynet: 1,
      flamer: 1,
      sentry: 1,
      skysam: 1,
      wallLaser: 1,
      windTox: 1,
      plasmaCeil: 1,
      qRepair: 1,
    };
  }

  resetForMatch(save: SaveData, difficulty: DifficultyId, loadout: TrapId[], startGoldBonus: number): void {
    const bonuses = getTechBonuses(save);
    this.difficulty = difficulty;
    this.loadout = [...loadout];
    this.viewMode = 'fps';

    this.gold = bonuses.startGold + startGoldBonus;
    this.usedSlots = 0;
    this.maxSlots = bonuses.slotCap;
    this.refundRate = bonuses.refundRate;
    this.weaponDmgMul = bonuses.weaponDmgMul;
    this.ultChargeMul = bonuses.ultChargeMul;

    this.coreHp = 100;
    this.coreMaxHp = 100;

    this.wave = 1;
    this.isPrep = true;
    this.prepTimer = 20;
    this.waveActive = false;

    this.activeWeapon = 1;
    this.selectedTrapSlotIndex = null;

    this.trapLevels = this.createInitialLevels();
    this.trapBranches = {};
    this.pendingBranch = null;

    this.playerHp = 100;
    this.playerShield = 100;
    this.lastDamagedTime = -10;
    this.isDead = false;
    this.respawnTimer = 0;

    this.ultEnergy = 25; // 开局赠送一点能量
    this.ultActive = false;
    this.ultTimer = 0;

    this.elapsedTime = 0;
    this.kills = 0;
    this.leaks = 0;
    this.weaponDamageDealt = 0;
    this.trapDamageDealt = 0;
    this.damageByTrap = {};
    this.bountyGoldEarned = 0;
  }

  getSelectedTrapId(): TrapId | null {
    if (this.selectedTrapSlotIndex === null) return null;
    return this.loadout[this.selectedTrapSlotIndex] ?? null;
  }

  addTrapDamage(trapId: TrapId, amount: number): void {
    this.trapDamageDealt += amount;
    this.damageByTrap[trapId] = (this.damageByTrap[trapId] ?? 0) + amount;
  }
}

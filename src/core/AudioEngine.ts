export type BgmMode = 'off' | 'menu' | 'prep' | 'combat' | 'boss';

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private sfxGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private muted = false;
  private sfxVolume = 0.85;
  private bgmVolume = 0.35;
  private bgmMode: BgmMode = 'off';
  private bgmTimer: number | null = null;
  private bgmStep = 0;

  private lastGoldTime = 0;
  private lastLaserTime = 0;
  private lastHitTime = 0;
  private lastTeslaTime = 0;
  private lastCannonTime = 0;
  private lastSentryTime = 0;
  private lastFlameTime = 0;

  constructor() {
    window.addEventListener('pointerdown', this.globalUnlock, { passive: true });
    window.addEventListener('keydown', this.globalUnlock, { passive: true });
  }

  private globalUnlock = (): void => {
    this.unlock();
  };

  unlock(): void {
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.noiseBuffer = this.createNoiseBuffer(this.ctx);

        // 专业总线：sfxGain/bgmGain -> compressor -> masterGain -> destination
        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
        this.compressor.knee.setValueAtTime(18, this.ctx.currentTime);
        this.compressor.ratio.setValueAtTime(5, this.ctx.currentTime);
        this.compressor.attack.setValueAtTime(0.005, this.ctx.currentTime);
        this.compressor.release.setValueAtTime(0.14, this.ctx.currentTime);

        this.masterGain = this.ctx.createGain();
        this.sfxGain = this.ctx.createGain();
        this.bgmGain = this.ctx.createGain();

        this.sfxGain.connect(this.compressor);
        this.bgmGain.connect(this.compressor);
        this.compressor.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);

        this.applyGains();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.ensureBgmLoop();
    } catch {
      // 忽略不支持 WebAudio 的环境
    }
  }

  private applyGains(): void {
    if (!this.ctx || !this.masterGain || !this.sfxGain || !this.bgmGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 1.0, now, 0.02);
    this.sfxGain.gain.setTargetAtTime(this.sfxVolume, now, 0.02);
    this.bgmGain.gain.setTargetAtTime(this.bgmVolume, now, 0.03);
  }

  getSfxVolume(): number {
    return this.sfxVolume;
  }

  getBgmVolume(): number {
    return this.bgmVolume;
  }

  setSfxVolume(v: number): void {
    this.sfxVolume = Math.max(0, Math.min(1, v));
    this.unlock();
    this.applyGains();
  }

  setBgmVolume(v: number): void {
    this.bgmVolume = Math.max(0, Math.min(1, v));
    this.unlock();
    this.applyGains();
  }

  isMuted(): boolean {
    return this.muted;
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    this.unlock();
    this.applyGains();
    return this.muted;
  }

  setBgmMode(mode: BgmMode): void {
    if (this.bgmMode === mode) return;
    this.bgmMode = mode;
    this.bgmStep = 0;
    this.ensureBgmLoop();
  }

  private ensureBgmLoop(): void {
    if (this.bgmMode === 'off') {
      if (this.bgmTimer !== null) {
        window.clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
      return;
    }
    if (this.bgmTimer !== null) return;
    this.bgmTimer = window.setInterval(() => this.tickBgm(), 220);
  }

  private tickBgm(): void {
    if (this.muted || this.bgmVolume <= 0.01 || this.bgmMode === 'off') return;
    if (!this.ctx || !this.bgmGain || this.ctx.state !== 'running') return;

    const ctx = this.ctx;
    const out = this.bgmGain;
    const now = ctx.currentTime;
    const step = this.bgmStep++;

    // A 小调科幻军工进行曲低音与节奏
    const bassMenu = [110, 0, 110, 0, 87.31, 0, 98, 0, 110, 0, 130.81, 0, 98, 0, 82.41, 0];
    const bassCombat = [110, 110, 130.81, 110, 87.31, 87.31, 98, 98, 110, 110, 146.83, 130.81, 98, 98, 82.41, 98];
    const bassBoss = [110, 110, 116.54, 110, 87.31, 87.31, 110, 98, 110, 130.81, 146.83, 130.81, 116.54, 110, 82.41, 73.42];
    const leadCombat = [440, 0, 523.25, 0, 587.33, 0, 523.25, 440, 392, 0, 440, 0, 523.25, 0, 329.63, 0];

    const idx = step % 16;
    const bassArr = this.bgmMode === 'boss' ? bassBoss : this.bgmMode === 'combat' ? bassCombat : bassMenu;
    const bassFreq = bassArr[idx];

    if (bassFreq > 0) {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = this.bgmMode === 'menu' || this.bgmMode === 'prep' ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(bassFreq, now);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(this.bgmMode === 'boss' ? 680 : this.bgmMode === 'combat' ? 460 : 280, now);
      const peak = this.bgmMode === 'menu' || this.bgmMode === 'prep' ? 0.14 : 0.2;
      g.gain.setValueAtTime(peak, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(lp).connect(g).connect(out);
      osc.start(now);
      osc.stop(now + 0.21);
    }

    // 战斗/BOSS 节拍底鼓与踩镲
    if (this.bgmMode === 'combat' || this.bgmMode === 'boss') {
      if (idx % 4 === 0 || (this.bgmMode === 'boss' && idx % 4 === 2)) {
        const kick = ctx.createOscillator();
        const kg = ctx.createGain();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(125, now);
        kick.frequency.exponentialRampToValueAtTime(38, now + 0.11);
        kg.gain.setValueAtTime(0.28, now);
        kg.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        kick.connect(kg).connect(out);
        kick.start(now);
        kick.stop(now + 0.14);
      }
      if (this.noiseBuffer && idx % 2 === 1) {
        const hat = ctx.createBufferSource();
        hat.buffer = this.noiseBuffer;
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.setValueAtTime(6500, now);
        const hg = ctx.createGain();
        hg.gain.setValueAtTime(0.045, now);
        hg.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
        hat.connect(hp).connect(hg).connect(out);
        hat.start(now);
        hat.stop(now + 0.04);
      }
      const leadFreq = leadCombat[idx];
      if (leadFreq > 0 && Math.floor(step / 16) % 2 === 1) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(this.bgmMode === 'boss' ? leadFreq * 1.122 : leadFreq, now);
        g.gain.setValueAtTime(0.075, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.connect(g).connect(out);
        osc.start(now);
        osc.stop(now + 0.2);
      }
    }
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const bufferSize = ctx.sampleRate * 0.65;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private ready(): { ctx: AudioContext; out: GainNode } | null {
    if (this.muted || this.sfxVolume <= 0.005) return null;
    if (!this.ctx) this.unlock();
    if (!this.ctx || !this.sfxGain) return null;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return { ctx: this.ctx, out: this.sfxGain };
  }

  /** 一键试音：清脆三连电子提示音 + 轻炮低音 */
  playTestSound(): void {
    this.muted = false;
    this.unlock();
    this.applyGains();
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const start = ctx.currentTime + 0.01;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, start + idx * 0.065);
      g.gain.setValueAtTime(0.26, start + idx * 0.065);
      g.gain.exponentialRampToValueAtTime(0.001, start + idx * 0.065 + 0.16);
      osc.connect(g).connect(out);
      osc.start(start + idx * 0.065);
      osc.stop(start + idx * 0.065 + 0.18);
    });
  }

  playRifleShot(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1240, now);
    osc.frequency.exponentialRampToValueAtTime(195, now + 0.08);
    gain.gain.setValueAtTime(0.26, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + 0.095);

    if (this.noiseBuffer) {
      const snap = ctx.createBufferSource();
      snap.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2400, now);
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.34, now);
      sg.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      snap.connect(bp).connect(sg).connect(out);
      snap.start(now);
      snap.stop(now + 0.06);
    }
  }

  playShotgunShot(): void {
    const r = this.ready();
    if (!r || !this.noiseBuffer) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(130, now + 0.36);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.58, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    noise.connect(filter).connect(gain).connect(out);
    noise.start(now);
    noise.stop(now + 0.4);

    const thump = ctx.createOscillator();
    const tg = ctx.createGain();
    thump.type = 'triangle';
    thump.frequency.setValueAtTime(170, now);
    thump.frequency.exponentialRampToValueAtTime(32, now + 0.24);
    tg.gain.setValueAtTime(0.52, now);
    tg.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    thump.connect(tg).connect(out);
    thump.start(now);
    thump.stop(now + 0.27);
  }

  playTesla(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    if (now - this.lastTeslaTime < 0.14) return;
    this.lastTeslaTime = now;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.linearRampToValueAtTime(1180, now + 0.035);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.12);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  playCannon(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    if (now - this.lastCannonTime < 0.12) return;
    this.lastCannonTime = now;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(200, now);
    osc.frequency.exponentialRampToValueAtTime(44, now + 0.2);
    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + 0.23);
  }

  playSentryShot(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    if (now - this.lastSentryTime < 0.08) return;
    this.lastSentryTime = now;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.04);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  playFlame(): void {
    const r = this.ready();
    if (!r || !this.noiseBuffer) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    if (now - this.lastFlameTime < 0.16) return;
    this.lastFlameTime = now;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(720, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    src.connect(lp).connect(g).connect(out);
    src.start(now);
    src.stop(now + 0.18);
  }

  playWaveClear(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.09);
      gain.gain.setValueAtTime(0.28, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.3);
      osc.connect(gain).connect(out);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.32);
    });
  }

  playRepairHum(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.linearRampToValueAtTime(620, now + 0.1);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  playBuild(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    const notes = [240, 440];
    notes.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(f, now + idx * 0.055);
      gain.gain.setValueAtTime(0.24, now + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.095);
      osc.connect(gain).connect(out);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.11);
    });
  }

  playSell(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(380, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  playUpgrade(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.05);
      gain.gain.setValueAtTime(0.28, now + idx * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.18);
      osc.connect(gain).connect(out);
      osc.start(now + idx * 0.05);
      osc.stop(now + idx * 0.05 + 0.2);
    });
  }

  playGold(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    if (now - this.lastGoldTime < 0.07) return;
    this.lastGoldTime = now;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1180, now);
    osc.frequency.setValueAtTime(1580, now + 0.04);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  playHit(crit: boolean): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    if (now - this.lastHitTime < 0.04) return;
    this.lastHitTime = now;
    if (crit) {
      const ping = ctx.createOscillator();
      const pg = ctx.createGain();
      ping.type = 'sine';
      ping.frequency.setValueAtTime(1920, now);
      ping.frequency.exponentialRampToValueAtTime(1400, now + 0.13);
      pg.gain.setValueAtTime(0.32, now);
      pg.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      ping.connect(pg).connect(out);
      ping.start(now);
      ping.stop(now + 0.15);
      return;
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.055);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + 0.075);
  }

  playLaser(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    if (now - this.lastLaserTime < 0.09) return;
    this.lastLaserTime = now;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.085);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  playMissile(): void {
    const r = this.ready();
    if (!r || !this.noiseBuffer) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(580, now);
    filter.frequency.exponentialRampToValueAtTime(1950, now + 0.18);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.26, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    noise.connect(filter).connect(gain).connect(out);
    noise.start(now);
    noise.stop(now + 0.22);
  }

  playWind(): void {
    const r = this.ready();
    if (!r || !this.noiseBuffer) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(300, now);
    filter.frequency.linearRampToValueAtTime(920, now + 0.18);
    filter.frequency.linearRampToValueAtTime(220, now + 0.36);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.26, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    noise.connect(filter).connect(gain).connect(out);
    noise.start(now);
    noise.stop(now + 0.4);
  }

  playExplosion(heavy = false): void {
    const r = this.ready();
    if (!r || !this.noiseBuffer) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    const dur = heavy ? 0.48 : 0.26;
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(heavy ? 760 : 1050, now);
    filter.frequency.exponentialRampToValueAtTime(70, now + dur);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(heavy ? 0.52 : 0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    noise.connect(filter).connect(gain).connect(out);
    noise.start(now);
    noise.stop(now + dur + 0.02);
  }

  playAlert(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    for (let i = 0; i < 2; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1150, now + i * 0.42);
      osc.frequency.setValueAtTime(300, now + i * 0.42);
      osc.frequency.linearRampToValueAtTime(540, now + i * 0.42 + 0.2);
      osc.frequency.linearRampToValueAtTime(330, now + i * 0.42 + 0.36);
      gain.gain.setValueAtTime(0.32, now + i * 0.42);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.42 + 0.38);
      osc.connect(lp).connect(gain).connect(out);
      osc.start(now + i * 0.42);
      osc.stop(now + i * 0.42 + 0.4);
    }
  }

  playCoreHit(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(50, now + 0.3);
    gain.gain.setValueAtTime(0.38, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + 0.34);
  }

  playUlt(): void {
    const r = this.ready();
    if (!r) return;
    const { ctx, out } = r;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.45);
    gain.gain.setValueAtTime(0.34, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.56);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + 0.58);
  }

  dispose(): void {
    window.removeEventListener('pointerdown', this.globalUnlock);
    window.removeEventListener('keydown', this.globalUnlock);
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    this.ctx?.close().catch(() => {});
  }
}

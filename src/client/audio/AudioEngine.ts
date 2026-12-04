export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private crowdGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  private masterVol = 0.8;
  private crowdVol = 0.75;
  private sfxVol = 0.7;
  private muted = false;

  constructor() {
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      if (document.hidden) {
        void this.ctx.suspend();
      } else {
        void this.ctx.resume();
      }
    });
  }

  public suspend(): void {
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend();
    }
  }

  public resume(): void {
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  /** Must be called on first user tap/click for iOS Safari compatibility */
  public unlock(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.crowdGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.crowdGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.applyVolumes();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (!this.noiseBuf) this.noiseBuf = this.createNoiseBuffer(4.0);
  }

  public setVolumes(master: number, crowd: number, sfx: number, muted: boolean): void {
    this.masterVol = master;
    this.crowdVol = crowd;
    this.sfxVol = sfx;
    this.muted = muted;
    this.applyVolumes();
  }

  private applyVolumes(): void {
    if (!this.ctx || !this.masterGain || !this.crowdGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.masterVol, now, 0.02);
    this.crowdGain.gain.setTargetAtTime(this.crowdVol, now, 0.02);
    this.sfxGain.gain.setTargetAtTime(this.sfxVol, now, 0.02);
  }

  private createNoiseBuffer(seconds: number): AudioBuffer | null {
    if (!this.ctx) return null;
    const len = Math.floor(this.ctx.sampleRate * seconds);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    // pink noise (Paul Kellet's economy filter): voice-band energy, no surf-like rumble
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.2;
    }
    return buf;
  }

  // ---------------------------------------------------------------------------
  // No crowd ambience: the only crowd sounds are the end-of-ball reactions
  // (applause for a correct decision, a groan of disappointment for a wrong one).
  // ---------------------------------------------------------------------------
  private noiseBuf: AudioBuffer | null = null;

  private connectPanned(node: AudioNode, pan: number): void {
    const ctx = this.ctx!;
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = pan;
      node.connect(p);
      p.connect(this.crowdGain!);
    } else node.connect(this.crowdGain!);
  }

  private noiseBurst(
    when: number,
    dur: number,
    type: BiquadFilterType,
    freq: number,
    q: number,
    peak: number,
    pan = 0,
    freqEnd?: number
  ): void {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, when);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, when + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(peak, when + Math.min(0.04, dur * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    src.connect(f);
    f.connect(g);
    this.connectPanned(g, pan);
    src.start(when, Math.random() * 3);
    src.stop(when + dur + 0.05);
  }

  /** One hand clap: a sharp, slightly resonant noise snap. */
  private clap(when: number, pan: number, peak: number): void {
    const bright = 1100 + Math.random() * 1300;
    this.noiseBurst(when, 0.035 + Math.random() * 0.03, 'bandpass', bright, 1.6, peak, pan);
    this.noiseBurst(when, 0.02, 'highpass', 3000, 0.7, peak * 0.4, pan);
  }

  /** Warm applause: ~30 people clapping at their own pace, swelling then dying away. */
  private applause(): void {
    const ctx = this.ctx!;
    const t0 = ctx.currentTime + 0.03;
    const dur = 2.6;
    for (let p = 0; p < 30; p++) {
      const pan = Math.random() * 1.8 - 0.9;
      const period = 0.17 + Math.random() * 0.1;
      const start = Math.random() * 0.35;
      const stop = dur * (0.65 + Math.random() * 0.35);
      const level = 0.4 + Math.random() * 0.3;
      for (let t = start; t < stop; t += period * (0.92 + Math.random() * 0.16)) {
        // swell in, hold, fade out
        const env = Math.min(1, t / 0.3) * Math.min(1, (stop - t) / 0.8);
        if (env > 0.02) this.clap(t0 + t, pan, level * env);
      }
    }
  }

  /**
   * Disappointment: a falling "awww" from the crowd — detuned voices through an
   * "aw" vowel (two formants) with the pitch sagging, over a breathy sigh.
   */
  private groan(): void {
    const ctx = this.ctx!;
    const t0 = ctx.currentTime + 0.03;
    const dur = 1.5;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t0);
    out.gain.exponentialRampToValueAtTime(0.5, t0 + 0.18);
    out.gain.setValueAtTime(0.5, t0 + 0.55);
    out.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    for (const [fc, q, g] of [
      [720, 5, 1],
      [1100, 6, 0.55],
      [2500, 8, 0.12],
    ] as [number, number, number][]) {
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(fc, t0);
      f.frequency.exponentialRampToValueAtTime(fc * 0.82, t0 + dur);
      f.Q.value = q;
      const fg = ctx.createGain();
      fg.gain.value = g;
      out.connect(f);
      f.connect(fg);
      this.connectPanned(fg, 0);
    }
    // ~14 voices, male and female, each starting a touch apart and sliding down
    const voices = ctx.createGain();
    voices.gain.value = 0.4;
    voices.connect(out);
    for (let v = 0; v < 14; v++) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      const f0 = (v % 3 === 0 ? 230 : 150) * (0.9 + Math.random() * 0.2);
      const st = t0 + Math.random() * 0.12;
      o.frequency.setValueAtTime(f0 * 1.06, st);
      o.frequency.exponentialRampToValueAtTime(f0, st + 0.25);
      o.frequency.exponentialRampToValueAtTime(f0 * 0.72, t0 + dur);
      o.connect(voices);
      o.start(st);
      o.stop(t0 + dur + 0.05);
    }
    // breathy sigh underneath
    this.noiseBurst(t0, dur, 'bandpass', 900, 1.2, 0.25, 0, 500);
  }

  public playFootstep(soft = true): void {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(soft ? 95 : 130, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.05);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  /** A filtered noise transient on the SFX bus. */
  private sfxBurst(
    when: number,
    dur: number,
    type: BiquadFilterType,
    freq: number,
    q: number,
    peak: number,
    attack = 0.002,
    freqEnd?: number
  ): void {
    const ctx = this.ctx!;
    if (!this.noiseBuf || !this.sfxGain) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, when);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, when + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(peak, when + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    src.connect(f);
    f.connect(g);
    g.connect(this.sfxGain);
    src.start(when, Math.random() * 3);
    src.stop(when + dur + 0.03);
  }

  /** A short pitched body resonance (sine with a falling pitch). */
  private sfxBody(when: number, f0: number, f1: number, dur: number, peak: number): void {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(f0, when);
    o.frequency.exponentialRampToValueAtTime(f1, when + dur);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(peak, when + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(g);
    g.connect(this.sfxGain!);
    o.start(when);
    o.stop(when + dur + 0.02);
  }

  /**
   * Delivery: front foot landing in the crease, the arm whipping through and (for
   * spinners) the snap of the fingers on the seam.
   */
  public playRelease(spinner: boolean, kmh: number): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuf) return;
    const now = this.ctx.currentTime;
    const pace = Math.max(0, Math.min(1, (kmh - 75) / 75));
    // front-foot plant: dull thump + a scuff of studs on the crease
    this.sfxBody(now, 95, 42, 0.11, 0.3 + 0.15 * pace);
    this.sfxBurst(now, 0.08, 'bandpass', 900, 0.8, 0.12, 0.004);
    // the arm coming over: a quick rising whoosh
    this.sfxBurst(now + 0.01, spinner ? 0.24 : 0.2, 'bandpass', spinner ? 600 : 500, 1.1, 0.1 + 0.12 * pace, spinner ? 0.07 : 0.05, spinner ? 1800 : 2600);
    if (spinner) {
      // fingers ripping across the seam: a sharp flick
      this.sfxBurst(now + 0.06, 0.03, 'highpass', 2800, 0.7, 0.16, 0.001);
      this.sfxBody(now + 0.06, 1400, 900, 0.03, 0.03);
    }
  }

  /** Leather on turf: a short "thock" whose brightness depends on the surface. */
  public playPitchBounce(pitch: 'green' | 'dusty' | 'bouncy' | 'flat', kmh = 120): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuf) return;
    const now = this.ctx.currentTime;
    const sp = 0.6 + 0.4 * Math.max(0, Math.min(1, (kmh - 75) / 75));
    const body = pitch === 'bouncy' ? 240 : pitch === 'dusty' ? 150 : pitch === 'green' ? 185 : 200;
    const bright = pitch === 'bouncy' ? 2600 : pitch === 'dusty' ? 1300 : pitch === 'green' ? 1600 : 2100;
    this.sfxBody(now, body, 70, 0.07, 0.28 * sp);
    this.sfxBurst(now, 0.05, 'lowpass', bright, 0.7, 0.55 * sp, 0.0015);
    if (pitch === 'dusty') {
      // dry, crumbly surface: a gritty spray of dust
      this.sfxBurst(now + 0.004, 0.12, 'bandpass', 3800, 0.8, 0.08, 0.004, 2200);
    } else if (pitch === 'green') {
      // grass softens the hit
      this.sfxBurst(now + 0.003, 0.06, 'bandpass', 700, 1.2, 0.1, 0.003);
    }
  }

  /** Ball into the pad: a padded leather "thwack" (+ a woody nick when edged). */
  public playPadImpact(hasEdge: boolean, edgeVisible = false): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuf) return;
    const now = this.ctx.currentTime;
    const padAt = hasEdge ? now + 0.012 : now;
    if (hasEdge) {
      // willow nick: high, resonant and very short (clearer when the edge is obvious)
      this.sfxBurst(now, 0.045, 'bandpass', 2700, 14, edgeVisible ? 0.5 : 0.22, 0.001);
      this.sfxBody(now, 1900, 1650, 0.06, edgeVisible ? 0.08 : 0.035);
    }
    // padded thud (body), leather slap (mid) and the pad's hollow "pock"
    this.sfxBody(padAt, 140, 55, 0.1, 0.38);
    this.sfxBurst(padAt, 0.08, 'bandpass', 650, 0.9, 0.7, 0.0015, 380);
    this.sfxBurst(padAt + 0.002, 0.035, 'bandpass', 1700, 2.2, 0.22, 0.001);
  }

  public playHowzat(): void {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(340, now + 0.18);
    osc.frequency.linearRampToValueAtTime(260, now + 0.45);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, now);
    filter.Q.value = 3.0;

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.52);
  }

  /** Solid hardwood stump-on-stump / bail collision sound (replay only). */
  public playStumpsHit(): void {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;

    const woodKnock = (t: number, baseHz: number, amp: number, decay: number) => {
      if (!this.ctx || !this.sfxGain) return;
      // Fixed-pitch hardwood modal partials (ash timber resonance, no synth pitch sweep)
      const partials = [
        { ratio: 1.0, weight: 1.0, d: decay },
        { ratio: 1.58, weight: 0.65, d: decay * 0.78 },
        { ratio: 2.34, weight: 0.35, d: decay * 0.55 },
      ];
      for (const p of partials) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseHz * p.ratio, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(amp * p.weight, t + 0.002);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + p.d);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + p.d + 0.01);
      }

      // Ultra-short (8ms) dry wood-contact transient
      if (this.noiseBuf) {
        const click = this.ctx.createBufferSource();
        click.buffer = this.noiseBuf;
        const hp = this.ctx.createBiquadFilter();
        hp.type = 'bandpass';
        hp.frequency.setValueAtTime(baseHz * 2.2, t);
        hp.Q.value = 1.8;
        const cg = this.ctx.createGain();
        cg.gain.setValueAtTime(amp * 0.9, t);
        cg.gain.exponentialRampToValueAtTime(0.001, t + 0.01);
        click.connect(hp);
        hp.connect(cg);
        cg.connect(this.sfxGain);
        click.start(t);
        click.stop(t + 0.015);
      }
    };

    // 1. Ball hits stump -> 2. Stump collides with adjacent stump -> 3. Bail clack
    woodKnock(now, 690, 0.24, 0.055);
    woodKnock(now + 0.044, 830, 0.20, 0.05);
    woodKnock(now + 0.098, 1080, 0.13, 0.04);
  }

  public playTimerTick(): void {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  /** End-of-ball reaction: applause for a correct decision, a groan for a wrong one. */
  public playResultStinger(correct: boolean): void {
    if (!this.ctx || !this.crowdGain || !this.noiseBuf) return;
    if (correct) this.applause();
    else this.groan();
  }

  public playUiClick(): void {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.04);
  }
}

export type QualityTier = 'low' | 'medium' | 'high';
export type QualitySetting = 'auto' | QualityTier;

export interface QualityConfig {
  tier: QualityTier;
  dprCap: number;
  shadowsEnabled: boolean;
  shadowMapSize: number;
  antialias: boolean;
  crowdMultiplier: number;
  postProcessing: boolean;
}

const TIER_CONFIGS: Record<QualityTier, QualityConfig> = {
  low: {
    tier: 'low',
    dprCap: 1.15,
    shadowsEnabled: false,
    shadowMapSize: 512,
    antialias: true,
    crowdMultiplier: 0.25,
    postProcessing: false,
  },
  medium: {
    tier: 'medium',
    dprCap: 1.65,
    shadowsEnabled: true,
    shadowMapSize: 1024,
    antialias: true,
    crowdMultiplier: 0.7,
    postProcessing: false,
  },
  high: {
    tier: 'high',
    dprCap: 2.0,
    shadowsEnabled: true,
    shadowMapSize: 2048,
    antialias: true,
    crowdMultiplier: 1.0,
    postProcessing: true,
  },
};

export class QualityManager {
  private setting: QualitySetting = 'auto';
  private activeTier: QualityTier;
  private onTierChange?: (config: QualityConfig) => void;

  // FPS tracking (zero-allocation)
  private frameCount = 0;
  private lastSampleTime = 0;
  private currentFps = 60;
  private lowFpsSeconds = 0;

  constructor(initialSetting: QualitySetting = 'auto', onTierChange?: (config: QualityConfig) => void) {
    this.setting = initialSetting;
    this.onTierChange = onTierChange;
    this.activeTier = initialSetting === 'auto' ? this.detectInitialTier() : initialSetting;
  }

  private detectInitialTier(): QualityTier {
    if (typeof navigator === 'undefined') return 'high';
    const ua = navigator.userAgent;
    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const cores = navigator.hardwareConcurrency || 4;
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;

    if (isAndroid || isIOS) {
      // Flagships (e.g. Galaxy S23-S26, iPhone 13-16) start on high for crisp Retina clarity
      if ((cores >= 8 && dpr >= 2.5) || (isIOS && cores >= 6 && dpr >= 3)) {
        return 'high';
      }
      return isAndroid || cores >= 4 ? 'medium' : 'low';
    }
    return cores >= 4 ? 'high' : 'medium';
  }

  public setSetting(setting: QualitySetting): void {
    this.setting = setting;
    const nextTier = setting === 'auto' ? this.detectInitialTier() : setting;
    if (nextTier !== this.activeTier) {
      this.activeTier = nextTier;
      this.lowFpsSeconds = 0;
      this.onTierChange?.(this.getConfig());
    }
  }

  public getSetting(): QualitySetting {
    return this.setting;
  }

  public getConfig(): QualityConfig {
    return TIER_CONFIGS[this.activeTier];
  }

  public getFps(): number {
    return this.currentFps;
  }

  public recordFrame(nowMs: number): void {
    if (this.lastSampleTime === 0) {
      this.lastSampleTime = nowMs;
      return;
    }
    this.frameCount++;
    const elapsed = nowMs - this.lastSampleTime;
    if (elapsed >= 1000) {
      this.currentFps = Math.round((this.frameCount * 1000) / elapsed);
      this.frameCount = 0;
      this.lastSampleTime = nowMs;

      if (this.setting === 'auto') {
        if (this.currentFps < 35) {
          this.lowFpsSeconds++;
          if (this.lowFpsSeconds >= 3) {
            this.stepDown();
            this.lowFpsSeconds = 0;
          }
        } else {
          this.lowFpsSeconds = 0;
        }
      }
    }
  }

  private stepDown(): void {
    if (this.activeTier === 'high') {
      this.activeTier = 'medium';
      this.onTierChange?.(this.getConfig());
    } else if (this.activeTier === 'medium') {
      this.activeTier = 'low';
      this.onTierChange?.(this.getConfig());
    }
  }
}

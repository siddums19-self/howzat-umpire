import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { StatusBar } from '@capacitor/status-bar';
import { KeepAwake } from '@capacitor-community/keep-awake';

export interface NativeCallbacks {
  onBackButton: () => void;
  onPause: () => void;
  onResume: () => void;
}

export class NativeBridge {
  public static isNative(): boolean {
    return Capacitor.isNativePlatform();
  }

  public static async init(callbacks: NativeCallbacks): Promise<void> {
    if (!this.isNative()) return;

    try {
      await StatusBar.hide();
    } catch {
      // ignore if unsupported
    }

    await App.addListener('backButton', () => {
      callbacks.onBackButton();
    });

    await App.addListener('appStateChange', ({ isActive }) => {
      if (isActive) {
        void StatusBar.hide().catch(() => {});
        callbacks.onResume();
      } else {
        callbacks.onPause();
      }
    });
  }

  public static async setKeepAwake(active: boolean): Promise<void> {
    if (!this.isNative()) return;
    try {
      if (active) await KeepAwake.keepAwake();
      else await KeepAwake.allowSleep();
    } catch {
      // ignore
    }
  }

  public static async exitApp(): Promise<void> {
    if (!this.isNative()) return;
    await App.exitApp();
  }
}

import { Capacitor } from '@capacitor/core';
import { MpPlayerSummary, MpRoomSettings } from '@shared/multiplayer';
import { UmpireDecision } from '@shared/types';
import { getApiBaseUrl, getAuthToken } from './ApiClient';

export type MpMessage = Record<string, unknown>;

export class MultiplayerClient {
  private ws: WebSocket | null = null;
  private onMessage: (msg: MpMessage) => void;

  constructor(onMessage: (msg: MpMessage) => void) {
    this.onMessage = onMessage;
  }

  public async connect(): Promise<void> {
    let url: string;
    if (Capacitor.isNativePlatform()) {
      const base = getApiBaseUrl();
      const wsBase = base.replace(/^https:\/\//i, 'wss://').replace(/^http:\/\//i, 'ws://');
      const token = await getAuthToken();
      url = `${wsBase}/ws${token ? `?token=${encodeURIComponent(token)}` : ''}`;
    } else {
      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      url = `${proto}//${window.location.host}/ws`;
    }

    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(url);
      this.ws.onopen = () => resolve();
      this.ws.onerror = () => reject(new Error('WebSocket connection failed'));
      this.ws.onmessage = (ev) => {
        try {
          this.onMessage(JSON.parse(ev.data as string) as MpMessage);
        } catch {
          // ignore malformed
        }
      };
      this.ws.onclose = () => {
        this.onMessage({ type: 'disconnected' });
      };
    });
  }

  public isConnected(): boolean {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }

  public send(payload: unknown): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(payload));
    }
  }

  public joinRandom(playerName?: string): void {
    this.send({ type: 'join_random', playerName });
  }

  public cancelRandom(): void {
    this.send({ type: 'cancel_random' });
  }

  public createRoom(settings: MpRoomSettings, playerName?: string, code?: string): void {
    this.send({ type: 'create_room', settings, playerName, code });
  }

  public joinRoom(code: string, playerName?: string): void {
    this.send({ type: 'join_room', code, playerName });
  }

  public startRoom(): void {
    this.send({ type: 'start_room' });
  }

  public rematch(): void {
    this.send({ type: 'rematch' });
  }

  public sendDecision(ballIndex: number, decision: UmpireDecision | null, decisionTime: number): void {
    this.send({ type: 'decision', ballIndex, decision, decisionTime });
  }

  /** Notify server that the decision replay for `ballIndex` has finished. */
  public sendReplayDone(ballIndex: number): void {
    this.send({ type: 'replay_done', ballIndex });
  }

  /** "Bowl next": this umpire is ready for the ball after `ballIndex`. */
  public sendReadyNext(ballIndex: number): void {
    this.send({ type: 'ready_next', ballIndex });
  }

  public close(): void {
    this.ws?.close();
    this.ws = null;
  }
}

export type { MpPlayerSummary, MpRoomSettings };

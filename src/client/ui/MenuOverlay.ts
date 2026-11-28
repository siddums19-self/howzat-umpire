import {
  CAREER_ASSIGNMENTS,
  CareerAssignment,
  CareerSaveState,
  CareerTier,
  TIER_THRESHOLDS,
} from '@shared/career';
import {
  CallMode,
  CameraView,
  Conditions,
  Difficulty,
  MatchFormat,
  MatchSettings,
  PitchType,
} from '@shared/types';
import { QualitySetting } from '../engine/QualityManager';
import { ApiClient, AuthUser, UserStats } from '../net/ApiClient';
import { MpPlayerSummary, MpRoomSettings, MultiplayerClient } from '../net/MultiplayerClient';
import { normalizeRoomCode } from '@shared/multiplayer';

export interface AppSettings {
  masterVol: number;
  crowdVol: number;
  sfxVol: number;
  muted: boolean;
  quality: QualitySetting;
  showFps: boolean;
}

export interface MenuCallbacks {
  onStartQuickPlay: (settings: MatchSettings) => void;
  onStartCareerMatch: (assignment: CareerAssignment, resume: boolean) => void;
  onStartMultiplayerMatch: (
    client: MultiplayerClient,
    settings: MpRoomSettings,
    players: MpPlayerSummary[],
    isPrivate: boolean,
    isHost: boolean
  ) => void;
  onSettingsChange: (s: AppSettings) => void;
}

type Screen = 'auth' | 'signup' | 'home' | 'quickplay' | 'career' | 'stats' | 'settings' | 'multiplayer' | 'leaderboard';

export class MenuOverlay {
  private el: HTMLDivElement;
  private callbacks: MenuCallbacks;
  private user: AuthUser | null = null;
  private isGuest = false;
  private screen: Screen = 'auth';
  private errorMsg = '';
  private careerSave: CareerSaveState | null = null;
  private stats: UserStats | null = null;
  private appSettings: AppSettings;

  // Multiplayer lobby state
  private mpClient: MultiplayerClient | null = null;
  private mpMyId = '';
  private mpQueueStatus = '';
  private mpRoomCode = '';
  private mpHostId = '';
  private mpPlayers: MpPlayerSummary[] = [];
  private mpError = '';

  constructor(callbacks: MenuCallbacks, initialSettings: AppSettings) {
    this.callbacks = callbacks;
    this.appSettings = initialSettings;
    this.el = document.createElement('div');
    this.el.id = 'menu-overlay';
    document.getElementById('app')!.appendChild(this.el);
    void this.checkSession();
  }

  private async checkSession(): Promise<void> {
    try {
      const res = await ApiClient.me();
      this.user = res.user;
      this.isGuest = false;
      this.careerSave = await ApiClient.getCareer();
      this.screen = 'home';
    } catch {
      this.screen = 'auth';
    }
    this.render();
  }

  public show(screen?: Screen): void {
    if (screen) this.screen = screen;
    this.el.classList.remove('hidden');
    this.render();
  }

  public hide(): void {
    this.el.classList.add('hidden');
  }

  public isVisible(): boolean {
    return !this.el.classList.contains('hidden');
  }

  /** Returns true if handled internally (navigated back), false if on root screen */
  public handleBack(): boolean {
    if (this.screen === 'signup') {
      this.screen = 'auth';
      this.render();
      return true;
    }
    if (this.screen === 'quickplay' && this.isGuest) {
      this.screen = 'auth';
      this.render();
      return true;
    }
    if (this.screen === 'leaderboard') {
      this.screen = this.isGuest ? 'quickplay' : 'home';
      this.render();
      return true;
    }
    if (['quickplay', 'career', 'stats', 'settings', 'multiplayer'].includes(this.screen)) {
      this.screen = 'home';
      this.render();
      return true;
    }
    return false;
  }

  public getUser(): AuthUser | null {
    return this.user;
  }

  public getCareerSave(): CareerSaveState | null {
    return this.careerSave;
  }

  public setCareerSave(save: CareerSaveState): void {
    this.careerSave = save;
  }

  public render(): void {
    if (this.screen === 'auth') this.renderAuth();
    else if (this.screen === 'signup') this.renderSignup();
    else if (this.screen === 'home') this.renderHome();
    else if (this.screen === 'quickplay') this.renderQuickPlay();
    else if (this.screen === 'career') this.renderCareer();
    else if (this.screen === 'stats') this.renderStats();
    else if (this.screen === 'settings') this.renderSettings();
    else if (this.screen === 'multiplayer') this.renderMultiplayer();
    else if (this.screen === 'leaderboard') void this.renderLeaderboard('daily');
  }

  private renderAuth(): void {
    this.el.innerHTML = `
      <div class="menu-card">
        <h1 class="menu-title">HOWZAT! The Umpire's Call</h1>
        <p class="menu-sub">You are the on-field umpire. 5 seconds to judge every LBW.</p>
        <form id="login-form">
          <div class="form-group">
            <label>Email</label>
            <input class="form-input" type="email" id="login-email" required placeholder="you@example.com" />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input class="form-input" type="password" id="login-pw" required placeholder="••••••••" />
          </div>
          ${this.errorMsg ? `<div class="err-text">${this.errorMsg}</div>` : ''}
          <button class="menu-btn" type="submit">Login</button>
        </form>
        <button class="menu-btn secondary" id="btn-go-signup">Sign up</button>
        <button class="menu-btn success" id="btn-guest">Continue as Guest</button>
      </div>
    `;

    document.getElementById('login-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      this.errorMsg = '';
      const email = (document.getElementById('login-email') as HTMLInputElement).value;
      const pw = (document.getElementById('login-pw') as HTMLInputElement).value;
      try {
        const res = await ApiClient.login(email, pw);
        this.user = res.user;
        this.isGuest = false;
        this.careerSave = await ApiClient.getCareer();
        this.screen = 'home';
        this.render();
      } catch (err) {
        this.errorMsg = (err as Error).message;
        this.render();
      }
    });

    document.getElementById('btn-go-signup')?.addEventListener('click', () => {
      this.errorMsg = '';
      this.screen = 'signup';
      this.render();
    });

    document.getElementById('btn-guest')?.addEventListener('click', () => {
      this.user = null;
      this.isGuest = true;
      this.screen = 'quickplay';
      this.render();
    });
  }

  private renderSignup(): void {
    this.el.innerHTML = `
      <div class="menu-card">
        <h2 class="menu-title">Create Account</h2>
        <p class="menu-sub">Password must be 8+ characters with at least one number.</p>
        <form id="signup-form">
          <div class="form-group">
            <label>Email</label>
            <input class="form-input" type="email" id="su-email" required />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input class="form-input" type="password" id="su-pw" required minlength="8" />
          </div>
          ${this.errorMsg ? `<div class="err-text">${this.errorMsg}</div>` : ''}
          <button class="menu-btn" type="submit">Sign up</button>
        </form>
        <button class="menu-btn secondary" id="btn-back-auth">Back to Login</button>
      </div>
    `;

    document.getElementById('signup-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      this.errorMsg = '';
      const email = (document.getElementById('su-email') as HTMLInputElement).value;
      const pw = (document.getElementById('su-pw') as HTMLInputElement).value;
      try {
        const res = await ApiClient.signup(email, pw);
        this.user = res.user;
        this.isGuest = false;
        this.careerSave = await ApiClient.getCareer();
        this.screen = 'home';
        this.render();
      } catch (err) {
        this.errorMsg = (err as Error).message;
        this.render();
      }
    });

    document.getElementById('btn-back-auth')?.addEventListener('click', () => {
      this.errorMsg = '';
      this.screen = 'auth';
      this.render();
    });
  }

  private renderHome(): void {
    const resume = this.careerSave?.activeMatch;
    const resumeAssignment = resume
      ? CAREER_ASSIGNMENTS.find((a) => a.id === resume.assignmentId)
      : null;

    this.el.innerHTML = `
      <div class="menu-card">
        <h1 class="menu-title">HOWZAT!</h1>
        <p class="menu-sub">Signed in as <strong>${this.user?.email}</strong> · Rating: ${this.careerSave?.umpireRating ?? 1000}</p>
        ${
          resumeAssignment
            ? `<button class="menu-btn success" id="btn-resume">Resume Career: ${resumeAssignment.title} (Over ${resume!.over}.${resume!.ballInOver})</button>`
            : ''
        }
        <button class="menu-btn" id="btn-qp">Quick Play</button>
        <button class="menu-btn" id="btn-career">Career Mode</button>
        <button class="menu-btn" id="btn-mp">Multiplayer</button>
        <div class="menu-grid">
          <button class="menu-btn secondary" id="btn-stats">Stats</button>
          <button class="menu-btn secondary" id="btn-settings">Settings</button>
        </div>
        <button class="menu-btn danger" id="btn-logout">Logout</button>
      </div>
    `;

    document.getElementById('btn-resume')?.addEventListener('click', () => {
      if (resumeAssignment) {
        this.hide();
        this.callbacks.onStartCareerMatch(resumeAssignment, true);
      }
    });
    document.getElementById('btn-qp')?.addEventListener('click', () => {
      this.screen = 'quickplay';
      this.render();
    });
    document.getElementById('btn-career')?.addEventListener('click', () => {
      this.screen = 'career';
      this.render();
    });
    document.getElementById('btn-mp')?.addEventListener('click', () => {
      this.screen = 'multiplayer';
      this.mpError = '';
      this.mpQueueStatus = '';
      this.mpRoomCode = '';
      this.render();
      void this.ensureMpClient();
    });
    document.getElementById('btn-stats')?.addEventListener('click', async () => {
      this.stats = await ApiClient.getStats();
      this.screen = 'stats';
      this.render();
    });
    document.getElementById('btn-settings')?.addEventListener('click', () => {
      this.screen = 'settings';
      this.render();
    });
    document.getElementById('btn-logout')?.addEventListener('click', async () => {
      await ApiClient.logout();
      this.user = null;
      this.careerSave = null;
      this.screen = 'auth';
      this.render();
    });
  }

  private renderQuickPlay(): void {
    this.el.innerHTML = `
      <div class="menu-card">
        <h2 class="menu-title">Quick Play</h2>
        <p class="menu-sub">${this.isGuest ? 'Guest session (stats not saved)' : 'Custom match setup'}</p>
        <div class="menu-grid">
          <div class="form-group">
            <label>Conditions</label>
            <select class="form-select" id="qp-cond">
              <option value="day">Day</option>
              <option value="night">Night (Floodlights)</option>
              <option value="overcast">Overcast</option>
            </select>
          </div>
          <div class="form-group">
            <label>Pitch</label>
            <select class="form-select" id="qp-pitch">
              <option value="green">Green (Seam)</option>
              <option value="dusty">Dusty (Spin)</option>
              <option value="bouncy">Bouncy</option>
              <option value="flat">Flat</option>
            </select>
          </div>
          <div class="form-group">
            <label>Format / Kit</label>
            <select class="form-select" id="qp-format">
              <option value="test">Test (White / Red Ball)</option>
              <option value="limited">Limited Overs (Sky-Blue / White)</option>
            </select>
          </div>
          <div class="form-group">
            <label>Overs</label>
            <select class="form-select" id="qp-overs">
              <option value="1">1 Over (6 balls)</option>
              <option value="3">3 Overs (18 balls)</option>
              <option value="5">5 Overs (30 balls)</option>
            </select>
          </div>
          <div class="form-group">
            <label>Play Mode</label>
            <select class="form-select" id="qp-mode">
              <option value="standard">Standard (Overs)</option>
              <option value="streak">Streak (Sudden Death)</option>
            </select>
          </div>
          <div class="form-group">
            <label>Calls</label>
            <select class="form-select" id="qp-calls">
              <option value="lbw_wides" selected>LBW and Wides</option>
              <option value="lbw_only">LBW Only</option>
            </select>
          </div>
          <div class="form-group">
            <label>Difficulty</label>
            <select class="form-select" id="qp-diff">
              <option value="realistic">Realistic</option>
              <option value="easy">Easy</option>
            </select>
          </div>
          <div class="form-group">
            <label>Camera</label>
            <select class="form-select" id="qp-cam">
              <option value="fpv">Umpire FPV</option>
              <option value="broadcast">Broadcast</option>
              <option value="keeper">Keeper</option>
              <option value="square_leg">Square-leg</option>
            </select>
          </div>
        </div>
        <button class="menu-btn success" id="btn-start-qp">Start Match</button>
        <button class="menu-btn" id="btn-qp-leaderboard">🏆 Top 10 Streaks</button>
        <button class="menu-btn secondary" id="btn-qp-back">${this.isGuest ? 'Back to Login' : 'Back'}</button>
      </div>
    `;

    document.getElementById('btn-start-qp')?.addEventListener('click', () => {
      const streakMode = (document.getElementById('qp-mode') as HTMLSelectElement).value === 'streak';
      const settings: MatchSettings = {
        conditions: (document.getElementById('qp-cond') as HTMLSelectElement).value as Conditions,
        pitch: (document.getElementById('qp-pitch') as HTMLSelectElement).value as PitchType,
        format: (document.getElementById('qp-format') as HTMLSelectElement).value as MatchFormat,
        overs: Number((document.getElementById('qp-overs') as HTMLSelectElement).value) as 1 | 3 | 5,
        difficulty: (document.getElementById('qp-diff') as HTMLSelectElement).value as Difficulty,
        camera: (document.getElementById('qp-cam') as HTMLSelectElement).value as CameraView,
        callMode: (document.getElementById('qp-calls') as HTMLSelectElement).value as CallMode,
        streakMode,
      };
      this.hide();
      this.callbacks.onStartQuickPlay(settings);
    });

    document.getElementById('btn-qp-leaderboard')?.addEventListener('click', () => {
      this.screen = 'leaderboard';
      this.render();
    });

    document.getElementById('btn-qp-back')?.addEventListener('click', () => {
      this.screen = this.isGuest ? 'auth' : 'home';
      this.render();
    });
  }

  private renderCareer(): void {
    const save = this.careerSave;
    const tiers: CareerTier[] = ['Club', 'Domestic', 'International', 'Elite Panel'];
    const currentTier = tiers[save?.tierIndex ?? 0] ?? 'Club';

    const cards = CAREER_ASSIGNMENTS.filter((a) => a.tier === currentTier)
      .map((a) => {
        const done = save?.completedAssignments.includes(a.id);
        return `
          <div class="stat-box" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <div>
              <div style="font-weight:800;">${a.title} ${done ? '✅' : ''}</div>
              <div style="font-size:12px;color:#94a3b8;">${a.venue} · ${a.conditions} · ${a.pitch} · ${a.overs} ov · Req: ${a.requiredAccuracy}%</div>
            </div>
            <button class="menu-btn" style="width:auto;margin:0;padding:8px 14px;" data-assign="${a.id}">Play</button>
          </div>
        `;
      })
      .join('');

    this.el.innerHTML = `
      <div class="menu-card">
        <h2 class="menu-title">Career — ${currentTier}</h2>
        <p class="menu-sub">Pass threshold: ${TIER_THRESHOLDS[currentTier]}% · Rating: ${save?.umpireRating ?? 1000}</p>
        ${cards}
        <button class="menu-btn secondary" id="btn-car-back">Back</button>
      </div>
    `;

    document.querySelectorAll('[data-assign]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-assign');
        const a = CAREER_ASSIGNMENTS.find((x) => x.id === id);
        if (a) {
          this.hide();
          this.callbacks.onStartCareerMatch(a, false);
        }
      });
    });

    document.getElementById('btn-car-back')?.addEventListener('click', () => {
      this.screen = 'home';
      this.render();
    });
  }

  private renderStats(): void {
    const s = this.stats;
    if (!s) return;
    const acc = s.ballsJudged ? Math.round((s.correctCount / s.ballsJudged) * 100) : 0;
    const outAcc = s.outTotal ? Math.round((s.outCorrect / s.outTotal) * 100) : 0;
    const noAcc = s.notOutTotal ? Math.round((s.notOutCorrect / s.notOutTotal) * 100) : 0;
    const avgT = s.ballsJudged ? (s.totalDecisionTime / s.ballsJudged).toFixed(2) : '0.00';

    const breakdown = (rec: Record<string, { total: number; correct: number }>) =>
      Object.entries(rec)
        .map(([k, v]) => `${k}: ${v.total ? Math.round((v.correct / v.total) * 100) : 0}% (${v.total})`)
        .join(' · ') || 'No data yet';

    this.el.innerHTML = `
      <div class="menu-card">
        <h2 class="menu-title">Umpire Statistics</h2>
        <div class="stat-grid">
          <div class="stat-box"><div class="stat-label">Matches</div><div class="stat-val">${s.matches}</div></div>
          <div class="stat-box"><div class="stat-label">Balls Judged</div><div class="stat-val">${s.ballsJudged}</div></div>
          <div class="stat-box"><div class="stat-label">Accuracy</div><div class="stat-val">${acc}%</div></div>
          <div class="stat-box"><div class="stat-label">Avg Decision</div><div class="stat-val">${avgT}s</div></div>
          <div class="stat-box"><div class="stat-label">OUT Acc</div><div class="stat-val">${outAcc}%</div></div>
          <div class="stat-box"><div class="stat-label">NOT OUT Acc</div><div class="stat-val">${noAcc}%</div></div>
          <div class="stat-box"><div class="stat-label">Total / Best Pts</div><div class="stat-val">${s.totalPoints} / ${s.bestPoints}</div></div>
          <div class="stat-box"><div class="stat-label">Best Streak / DRS Overturned</div><div class="stat-val">${s.bestStreak} / ${s.overturnedByDrs}</div></div>
        </div>
        <div class="stat-box" style="margin-bottom:8px;">
          <div class="stat-label">By Pitch</div>
          <div style="font-size:13px;">${breakdown(s.byPitch)}</div>
        </div>
        <div class="stat-box" style="margin-bottom:12px;">
          <div class="stat-label">By Condition</div>
          <div style="font-size:13px;">${breakdown(s.byCondition)}</div>
        </div>
        <button class="menu-btn secondary" id="btn-st-back">Back</button>
      </div>
    `;
    document.getElementById('btn-st-back')?.addEventListener('click', () => {
      this.screen = 'home';
      this.render();
    });
  }

  private renderSettings(): void {
    const st = this.appSettings;
    this.el.innerHTML = `
      <div class="menu-card">
        <h2 class="menu-title">Settings</h2>
        <div class="form-group">
          <label>Master Volume (${Math.round(st.masterVol * 100)}%)</label>
          <input type="range" min="0" max="1" step="0.05" value="${st.masterVol}" id="set-master" style="width:100%;" />
        </div>
        <div class="form-group">
          <label>Crowd Reaction Volume (${Math.round(st.crowdVol * 100)}%)</label>
          <input type="range" min="0" max="1" step="0.05" value="${st.crowdVol}" id="set-crowd" style="width:100%;" />
        </div>
        <div class="form-group">
          <label>Effects Volume (${Math.round(st.sfxVol * 100)}%)</label>
          <input type="range" min="0" max="1" step="0.05" value="${st.sfxVol}" id="set-sfx" style="width:100%;" />
        </div>
        <div class="form-group">
          <label><input type="checkbox" id="set-mute" ${st.muted ? 'checked' : ''} /> Mute Audio</label>
        </div>
        <div class="form-group">
          <label>Graphics Quality</label>
          <select class="form-select" id="set-qual">
            <option value="auto" ${st.quality === 'auto' ? 'selected' : ''}>Auto</option>
            <option value="low" ${st.quality === 'low' ? 'selected' : ''}>Low</option>
            <option value="medium" ${st.quality === 'medium' ? 'selected' : ''}>Medium</option>
            <option value="high" ${st.quality === 'high' ? 'selected' : ''}>High</option>
          </select>
        </div>
        <div class="form-group">
          <label><input type="checkbox" id="set-fps" ${st.showFps ? 'checked' : ''} /> Show FPS Counter</label>
        </div>
        <button class="menu-btn success" id="btn-set-save">Save & Back</button>
      </div>
    `;

    document.getElementById('btn-set-save')?.addEventListener('click', () => {
      this.appSettings = {
        masterVol: Number((document.getElementById('set-master') as HTMLInputElement).value),
        crowdVol: Number((document.getElementById('set-crowd') as HTMLInputElement).value),
        sfxVol: Number((document.getElementById('set-sfx') as HTMLInputElement).value),
        muted: (document.getElementById('set-mute') as HTMLInputElement).checked,
        quality: (document.getElementById('set-qual') as HTMLSelectElement).value as QualitySetting,
        showFps: (document.getElementById('set-fps') as HTMLInputElement).checked,
      };
      this.callbacks.onSettingsChange(this.appSettings);
      this.screen = 'home';
      this.render();
    });
  }

  private async ensureMpClient(): Promise<void> {
    if (this.mpClient) return;
    this.mpClient = new MultiplayerClient((msg) => {
      const t = String(msg.type ?? '');
      if (t === 'connected') {
        this.mpMyId = String(msg.userId ?? '');
      } else if (t === 'error') {
        this.mpError = String(msg.message ?? 'Error');
        if (this.screen === 'multiplayer') this.render();
      } else if (t === 'matchmaking_status') {
        this.mpQueueStatus = `Searching... (${msg.playersFound}/6 players found, max 20s)`;
        if (this.screen === 'multiplayer') this.render();
      } else if (t === 'room_state') {
        this.mpRoomCode = String(msg.code ?? '');
        this.mpHostId = String(msg.hostId ?? '');
        this.mpPlayers = (msg.players as MpPlayerSummary[]) ?? [];
        if (this.screen === 'multiplayer') this.render();
      } else if (t === 'match_start') {
        const settings = msg.settings as MpRoomSettings;
        const players = (msg.players as MpPlayerSummary[]) ?? [];
        const isPrivate = Boolean(this.mpRoomCode);
        const isHost = isPrivate ? this.mpHostId === this.mpMyId : false;
        this.hide();
        this.callbacks.onStartMultiplayerMatch(this.mpClient!, settings, players, isPrivate, isHost);
      }
    });
    try {
      await this.mpClient.connect();
    } catch (err) {
      this.mpError = (err as Error).message;
      this.render();
    }
  }

  private renderMultiplayer(): void {
    if (this.mpRoomCode) {
      const isHost = this.mpHostId === this.mpMyId;
      const list = this.mpPlayers
        .map((p) => `<div class="stat-box" style="margin-bottom:6px;">${p.name} ${p.id === this.mpHostId ? '👑' : ''}</div>`)
        .join('');
      this.el.innerHTML = `
        <div class="menu-card">
          <h2 class="menu-title">Private Room: ${this.mpRoomCode}</h2>
          <p class="menu-sub">Share this 6-character code (${this.mpPlayers.length}/6 players)</p>
          ${list}
          ${isHost ? `<button class="menu-btn success" id="btn-mp-start">Start Match</button>` : `<p class="menu-sub">Waiting for host to start...</p>`}
          <button class="menu-btn secondary" id="btn-mp-leave">Leave Room</button>
        </div>
      `;
      document.getElementById('btn-mp-start')?.addEventListener('click', () => this.mpClient?.startRoom());
      document.getElementById('btn-mp-leave')?.addEventListener('click', () => {
        this.mpClient?.close();
        this.mpClient = null;
        this.mpRoomCode = '';
        this.screen = 'home';
        this.render();
      });
      return;
    }

    this.el.innerHTML = `
      <div class="menu-card">
        <h2 class="menu-title">Multiplayer</h2>
        <p class="menu-sub">All players judge the exact same deliveries.</p>
        ${this.mpError ? `<div class="err-text">${this.mpError}</div>` : ''}
        <button class="menu-btn success" id="btn-mp-random">Online Random (3 Overs · LBW &amp; Wides)</button>
        ${this.mpQueueStatus ? `<div style="font-size:13px;color:#38bdf8;margin-top:6px;">${this.mpQueueStatus}</div>` : ''}

        <hr style="border-color:rgba(255,255,255,0.1);margin:14px 0;" />
        <div class="form-group">
          <label>Join Private Room (6-char code)</label>
          <div style="display:flex;gap:8px;">
            <input class="form-input" id="mp-join-code" maxlength="8" placeholder="ABC123" style="text-transform:uppercase;" />
            <button class="menu-btn" id="btn-mp-join" style="width:auto;margin:0;">Join</button>
          </div>
        </div>

        <hr style="border-color:rgba(255,255,255,0.1);margin:14px 0;" />
        <div style="font-weight:700;font-size:13px;margin-bottom:6px;">Create Private Room</div>
        <div class="menu-grid">
          <select class="form-select" id="mp-cond">
            <option value="day">Day</option><option value="night">Night</option><option value="overcast">Overcast</option>
          </select>
          <select class="form-select" id="mp-pitch">
            <option value="flat">Flat</option><option value="green">Green</option><option value="dusty">Dusty</option><option value="bouncy">Bouncy</option>
          </select>
          <select class="form-select" id="mp-format">
            <option value="test">Test</option><option value="limited">Limited</option>
          </select>
          <select class="form-select" id="mp-overs">
            <option value="1">1 Over</option><option value="3" selected>3 Overs</option><option value="5">5 Overs</option>
          </select>
          <select class="form-select" id="mp-cam">
            <option value="fpv">Umpire FPV</option><option value="broadcast">Broadcast</option><option value="keeper">Keeper</option><option value="square_leg">Square-leg</option>
          </select>
          <select class="form-select" id="mp-calls">
            <option value="lbw_wides" selected>LBW and Wides</option><option value="lbw_only">LBW Only</option>
          </select>
        </div>
        <button class="menu-btn" id="btn-mp-create">Create Private Room</button>
        <button class="menu-btn secondary" id="btn-mp-back">Back</button>
      </div>
    `;

    const codeInput = document.getElementById('mp-join-code') as HTMLInputElement | null;
    codeInput?.addEventListener('input', () => {
      codeInput.value = normalizeRoomCode(codeInput.value);
    });

    document.getElementById('btn-mp-random')?.addEventListener('click', () => {
      this.mpError = '';
      this.mpClient?.joinRandom();
    });

    document.getElementById('btn-mp-join')?.addEventListener('click', () => {
      this.mpError = '';
      const code = normalizeRoomCode(codeInput?.value ?? '');
      if (code.length !== 6) {
        this.mpError = 'Enter a 6-character room code.';
        this.render();
        return;
      }
      this.mpClient?.joinRoom(code);
    });

    document.getElementById('btn-mp-create')?.addEventListener('click', () => {
      this.mpError = '';
      const settings: MpRoomSettings = {
        conditions: (document.getElementById('mp-cond') as HTMLSelectElement).value as Conditions,
        pitch: (document.getElementById('mp-pitch') as HTMLSelectElement).value as PitchType,
        format: (document.getElementById('mp-format') as HTMLSelectElement).value as MatchFormat,
        overs: Number((document.getElementById('mp-overs') as HTMLSelectElement).value) as 1 | 3 | 5,
        camera: (document.getElementById('mp-cam') as HTMLSelectElement).value as CameraView,
        callMode: (document.getElementById('mp-calls') as HTMLSelectElement).value as CallMode,
      };
      this.mpClient?.createRoom(settings);
    });

    document.getElementById('btn-mp-back')?.addEventListener('click', () => {
      this.mpClient?.cancelRandom();
      this.screen = 'home';
      this.render();
    });
  }

  private async renderLeaderboard(period: 'daily' | 'weekly' | 'monthly'): Promise<void> {
    const localBest = Number(localStorage.getItem('howzat_guest_best_streak') || '0');
    this.el.innerHTML = `
      <div class="menu-card">
        <h2 class="menu-title">🏆 Top 10 Streaks</h2>
        <div style="display:flex;gap:6px;margin-bottom:10px;">
          <button class="menu-btn ${period === 'daily' ? 'success' : 'secondary'}" data-lb="daily" style="margin:0;padding:8px;">Daily</button>
          <button class="menu-btn ${period === 'weekly' ? 'success' : 'secondary'}" data-lb="weekly" style="margin:0;padding:8px;">Weekly</button>
          <button class="menu-btn ${period === 'monthly' ? 'success' : 'secondary'}" data-lb="monthly" style="margin:0;padding:8px;">Monthly</button>
        </div>
        <div id="lb-rows" style="font-size:13px;min-height:120px;">Loading...</div>
        ${localBest > 0 ? `<div class="menu-sub" style="margin-top:8px;">Your saved local best streak: <strong>${localBest}</strong></div>` : ''}
        <button class="menu-btn secondary" id="btn-lb-back">Back</button>
      </div>
    `;
    this.el.querySelectorAll('[data-lb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        void this.renderLeaderboard(btn.getAttribute('data-lb') as 'daily' | 'weekly' | 'monthly');
      });
    });
    document.getElementById('btn-lb-back')?.addEventListener('click', () => {
      this.screen = this.isGuest ? 'quickplay' : 'home';
      this.render();
    });

    const rowsEl = document.getElementById('lb-rows');
    if (!rowsEl) return;
    try {
      const data = await ApiClient.getStreakLeaderboard(period);
      if (data.entries.length === 0) {
        rowsEl.innerHTML = `<div style="opacity:0.75;padding:12px 0;">No streaks recorded for this ${period} window yet.</div>`;
      } else {
        rowsEl.innerHTML = data.entries
          .map(
            (e, i) =>
              `<div class="stat-box" style="display:flex;justify-content:space-between;margin-bottom:5px;padding:6px 10px;">
                <span>#${i + 1} <strong>${e.name}</strong>${e.isGuest ? ' (Guest)' : ''}</span>
                <span>🔥 ${e.streak} · ${e.points} pts</span>
              </div>`
          )
          .join('');
      }
    } catch {
      rowsEl.innerHTML = `<div style="opacity:0.75;padding:12px 0;">Could not reach server leaderboard.</div>`;
    }
  }
}

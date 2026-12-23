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
import { ApiClient, AuthUser, dailyDoneInfoKey, dailyDoneKey, daysAgoFromIso, formatMyBestHtml, getClientId, LeaderboardPeriod, UserStats } from '../net/ApiClient';
import { MpPlayerSummary, MpRoomSettings, MultiplayerClient } from '../net/MultiplayerClient';
import { DECISION_TIME_LIMIT, FAST_DECISION_THRESHOLD } from '@shared/constants';
import { DailyChallengeSpec, formatIstTime, getDailyChallenge, prevIstDateKey } from '@shared/dailyChallenge';

export const CAL_19_SVG = `<svg class="cal-19-svg" viewBox="0 0 24 24" aria-hidden="true">
  <defs>
    <linearGradient id="calRed" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f87171"/>
      <stop offset="100%" stop-color="#dc2626"/>
    </linearGradient>
    <linearGradient id="calBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="85%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#e2e8f0"/>
    </linearGradient>
    <clipPath id="calClip">
      <rect x="2" y="3.5" width="20" height="18.5" rx="4"/>
    </clipPath>
  </defs>
  <g clip-path="url(#calClip)">
    <rect x="2" y="3.5" width="20" height="18.5" fill="url(#calBody)"/>
    <rect x="2" y="3.5" width="20" height="5.8" fill="url(#calRed)"/>
    <rect x="2" y="9.3" width="20" height="0.7" fill="rgba(0,0,0,0.12)"/>
  </g>
  <rect x="2" y="3.5" width="20" height="18.5" rx="4" fill="none" stroke="rgba(15,23,42,0.18)" stroke-width="0.6"/>
  <rect x="6.6" y="1.5" width="2.2" height="3.8" rx="1.1" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/>
  <rect x="15.2" y="1.5" width="2.2" height="3.8" rx="1.1" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/>
  <text x="12" y="18.8" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif" font-size="10.2" font-weight="800" fill="#111827" letter-spacing="-0.4">19</text>
</svg>`;
import { normalizeRoomCode } from '@shared/multiplayer';

export interface AppSettings {
  masterVol: number;
  crowdVol: number;
  sfxVol: number;
  muted: boolean;
  quality: QualitySetting;
  showFps: boolean;
}

export interface MpLobbyInfo {
  code: string;
  hostId: string;
  myId: string;
  settings: MpRoomSettings;
  players: MpPlayerSummary[];
  soloCloseAt: number | null;
  autoStartAt: number | null;
}

export const ACTIVE_STREAK_KEY = 'howzat_active_streak';
export const MIN_RESUME_STREAK = 5;

export interface ActiveStreakSave {
  settings: MatchSettings;
  seed: number;
  over: number;
  ballInOver: number;
  points: number;
  correct: number;
  ballsJudged: number;
  legalBallsJudged: number;
  currentStreak: number;
  multiplierStreak: number;
  streakLives: number;
  streakLifeBurned: boolean;
  livesBurntCount?: number;
  streak10Shown: boolean;
  drsState: { battingReviews: number; fieldingReviews: number };
  sig?: number;
}

export function computeStreakSaveSig(s: Omit<ActiveStreakSave, 'sig'>): number {
  const raw = `${s.seed}|${s.currentStreak}|${s.points}|${s.ballsJudged}|${s.streakLives}|${s.streakLifeBurned ? 1 : 0}|howzat_s1`;
  let h = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    h ^= raw.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function loadActiveStreakSave(): ActiveStreakSave | null {
  try {
    const raw = localStorage.getItem(ACTIVE_STREAK_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ActiveStreakSave;
    if (!parsed || typeof parsed.currentStreak !== 'number' || parsed.currentStreak < MIN_RESUME_STREAK) return null;
    if (typeof parsed.sig !== 'number' || parsed.sig !== computeStreakSaveSig(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export interface MenuCallbacks {
  onStartQuickPlay: (settings: MatchSettings) => void;
  onResumeStreak?: (save: ActiveStreakSave) => void;
  onStartDailyChallenge: (challenge: DailyChallengeSpec, playerName: string) => void;
  onStartCareerMatch: (assignment: CareerAssignment, resume: boolean) => void;
  onEnterMultiplayerLobby: (client: MultiplayerClient, lobby: MpLobbyInfo) => void;
  onStartMultiplayerMatch: (
    client: MultiplayerClient,
    settings: MpRoomSettings,
    players: MpPlayerSummary[],
    isPrivate: boolean,
    isHost: boolean
  ) => void;
  onSettingsChange: (s: AppSettings) => void;
}

type Screen = 'auth' | 'signup' | 'home' | 'quickplay' | 'daily' | 'career' | 'stats' | 'settings' | 'multiplayer' | 'leaderboard';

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
  private mpPlayerName = '';
  private mpStep: 'choice' | 'join' | 'create' = 'choice';
  private mpCreateMode: 'overs' | 'time_attack' = 'overs';
  private mpRandomStartAt: number | null = null;
  private mpRandomTimer = 0;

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
      this.isGuest = true;
      this.screen = 'home';
    }
    this.render();
  }

  public show(screen?: Screen): void {
    if (screen) this.screen = screen;
    this.el.classList.remove('hidden');
    this.render();
  }

  public hide(): void {
    this.clearRandomCountdown();
    this.el.classList.add('hidden');
  }

  private clearRandomCountdown(): void {
    window.clearInterval(this.mpRandomTimer);
    this.mpRandomTimer = 0;
    this.mpRandomStartAt = null;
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
    if (this.screen === 'auth') {
      this.screen = 'home';
      this.render();
      return true;
    }
    if (['quickplay', 'career', 'stats', 'settings', 'multiplayer', 'leaderboard'].includes(this.screen)) {
      this.screen = 'home';
      this.render();
      return true;
    }
    return false;
  }

  public getUser(): AuthUser | null {
    return this.user;
  }

  public getMpMyId(): string {
    return this.mpMyId;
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
    else if (this.screen === 'daily') void this.renderDaily();
    else if (this.screen === 'career') this.renderCareer();
    else if (this.screen === 'stats') this.renderStats();
    else if (this.screen === 'settings') this.renderSettings();
    else if (this.screen === 'multiplayer') this.renderMultiplayer();
    else if (this.screen === 'leaderboard') void this.renderLeaderboard();
  }

  private renderAuth(): void {
    this.el.innerHTML = `
      <div class="menu-card">
        <h1 class="menu-title">HOWZAT! The Umpire's Call</h1>
        <p class="menu-sub">You are the on-field umpire. ${DECISION_TIME_LIMIT} seconds to judge every LBW.</p>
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
        <button class="menu-btn secondary" id="btn-auth-back">Back</button>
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

    document.getElementById('btn-auth-back')?.addEventListener('click', () => {
      this.errorMsg = '';
      this.screen = 'home';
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
            <label>Name</label>
            <input class="form-input" type="text" id="su-name" required maxlength="24" placeholder="Display name for leaderboards" />
          </div>
          <div class="form-group">
            <label>Email</label>
            <input class="form-input" type="email" id="su-email" required placeholder="you@example.com" />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input class="form-input" type="password" id="su-pw" required minlength="8" placeholder="••••••••" />
          </div>
          ${this.errorMsg ? `<div class="err-text">${this.errorMsg}</div>` : ''}
          <button class="menu-btn" type="submit">Sign up</button>
        </form>
        <button class="menu-btn secondary" id="btn-back-auth">Back to Main Menu</button>
      </div>
    `;

    document.getElementById('signup-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      this.errorMsg = '';
      const name = (document.getElementById('su-name') as HTMLInputElement).value.trim();
      const email = (document.getElementById('su-email') as HTMLInputElement).value;
      const pw = (document.getElementById('su-pw') as HTMLInputElement).value;
      try {
        const res = await ApiClient.signup(name, email, pw);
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
      this.screen = 'home';
      this.render();
    });
  }

  private renderHome(): void {
    const streakSave = loadActiveStreakSave();
    const resumeStreakHtml = streakSave
      ? `<div style="max-width:350px;margin:0 auto 8px;"><button class="menu-btn success" id="btn-resume-streak" style="margin-top:0;padding:9px 12px;font-size:13.5px;">🔥 Resume Streak (Streak: ${streakSave.currentStreak} · ${streakSave.points} pts)</button></div>`
      : '';
    if (!this.user) {
      this.el.innerHTML = `
        <div class="menu-card">
          <div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:4px;">
            <button id="btn-settings" style="background:none;border:none;padding:2px 4px;cursor:pointer;color:#cbd5e1;font-size:12px;font-weight:700;">⚙️ Settings</button>
          </div>
          <h1 class="menu-title">🏏 HOWZAT! <span style="font-size:15px;color:#fbbf24;font-weight:700;">The Umpire's Call</span></h1>
          <div class="welcome-hero">
            <div class="welcome-hero-lead">Hi Cricket Fanatic, you are at the right place!</div>
            <div class="welcome-hero-body">
              Step onto the pitch, <strong>be in the shoes of the umpire</strong>, and see the game from their eyes now.
            </div>
            <div class="welcome-hero-cta">
              <span>Come, Let's start!</span>
              <span class="welcome-hero-sig">— Siddu</span>
            </div>
          </div>
          ${resumeStreakHtml}
          <div class="welcome-actions">
            <button class="menu-btn success" id="btn-qp">Quick Play</button>
            <button class="menu-btn" id="btn-mp">Multiplayer</button>
          </div>
          <div style="max-width:350px;margin:8px auto 0;">
            <button class="menu-btn" id="btn-daily" style="margin-top:0;padding:9px 12px;font-size:13.5px;background:linear-gradient(135deg,#b45309,#d97706);">${CAL_19_SVG} Daily Challenge</button>
          </div>
          <div style="text-align:center;margin-top:12px;font-size:12px;color:#cbd5e1;">
            Save career &amp; stats:
            <a href="#" id="btn-home-login" style="color:#38bdf8;font-weight:700;text-decoration:underline;margin-left:4px;">Login</a>
            <span style="opacity:0.5;margin:0 4px;">·</span>
            <a href="#" id="btn-home-signup" style="color:#4ade80;font-weight:700;text-decoration:underline;">Sign Up</a>
          </div>
        </div>
      `;
      document.getElementById('btn-resume-streak')?.addEventListener('click', () => {
        if (streakSave) {
          this.hide();
          this.callbacks.onResumeStreak?.(streakSave);
        }
      });
      document.getElementById('btn-settings')?.addEventListener('click', () => {
        this.screen = 'settings';
        this.render();
      });
      document.getElementById('btn-qp')?.addEventListener('click', () => {
        this.screen = 'quickplay';
        this.render();
      });
      document.getElementById('btn-daily')?.addEventListener('click', () => {
        this.screen = 'daily';
        this.render();
      });
      document.getElementById('btn-mp')?.addEventListener('click', () => {
        this.screen = 'multiplayer';
        this.mpError = '';
        this.mpQueueStatus = '';
        this.mpRoomCode = '';
        this.mpStep = 'choice';
        this.render();
        void this.ensureMpClient();
      });
      document.getElementById('btn-home-login')?.addEventListener('click', (e) => {
        e.preventDefault();
        this.errorMsg = '';
        this.screen = 'auth';
        this.render();
      });
      document.getElementById('btn-home-signup')?.addEventListener('click', (e) => {
        e.preventDefault();
        this.errorMsg = '';
        this.screen = 'signup';
        this.render();
      });
      return;
    }

    const resume = this.careerSave?.activeMatch;
    const resumeAssignment = resume
      ? CAREER_ASSIGNMENTS.find((a) => a.id === resume.assignmentId)
      : null;

    const displayName = this.user?.name || this.user?.email.split('@')[0] || 'Umpire';
    const careerPts = this.careerSave?.umpireRating ?? 1000;

    this.el.innerHTML = `
      <div class="menu-card">
        <div style="display:flex;justify-content:flex-end;align-items:center;gap:12px;margin-bottom:4px;">
          <button id="btn-settings" style="background:none;border:none;padding:2px 4px;cursor:pointer;color:#cbd5e1;font-size:12px;font-weight:700;">⚙️ Settings</button>
          <a href="#" id="btn-logout" style="color:#f87171;font-size:12px;font-weight:700;text-decoration:underline;">Logout</a>
        </div>
        <h1 class="menu-title">🏏 HOWZAT! <span style="font-size:15px;color:#fbbf24;font-weight:700;">The Umpire's Call</span></h1>
        <div class="welcome-hero">
          <div class="welcome-hero-lead">Hi Cricket Fanatic, you are at the right place!</div>
          <div class="welcome-hero-body">
            Step onto the pitch, <strong>be in the shoes of the umpire</strong>, and see the game from their eyes now.
          </div>
          <div class="welcome-hero-cta">
            <span>Come, Let's start!</span>
            <span class="welcome-hero-sig">— Siddu</span>
          </div>
        </div>
        <p class="menu-sub" style="margin-bottom:10px;">Welcome <strong>${displayName}</strong> · Career Points: <strong>${careerPts}</strong></p>
        ${resumeStreakHtml}
        ${
          resumeAssignment
            ? `<div style="max-width:350px;margin:0 auto 8px;"><button class="menu-btn success" id="btn-resume" style="margin-top:0;padding:9px 12px;font-size:13.5px;">Resume Career: ${resumeAssignment.title} (Over ${resume!.over}.${resume!.ballInOver})</button></div>`
            : ''
        }
        <div class="welcome-actions">
          <button class="menu-btn success" id="btn-qp">Quick Play</button>
          <button class="menu-btn" id="btn-mp">Multiplayer</button>
        </div>
        <div style="max-width:350px;margin:8px auto 0;">
          <button class="menu-btn" id="btn-daily" style="margin-top:0;padding:9px 12px;font-size:13.5px;background:linear-gradient(135deg,#b45309,#d97706);">${CAL_19_SVG} Daily Challenge</button>
        </div>
        <div class="welcome-actions" style="margin-top:8px;">
          <button class="menu-btn" id="btn-career">Career Mode</button>
          <button class="menu-btn secondary" id="btn-stats">Stats</button>
        </div>
      </div>
    `;

    document.getElementById('btn-resume-streak')?.addEventListener('click', () => {
      if (streakSave) {
        this.hide();
        this.callbacks.onResumeStreak?.(streakSave);
      }
    });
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
    document.getElementById('btn-daily')?.addEventListener('click', () => {
      this.screen = 'daily';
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
      this.mpStep = 'choice';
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
    document.getElementById('btn-logout')?.addEventListener('click', async (e) => {
      e.preventDefault();
      await ApiClient.logout();
      this.user = null;
      this.isGuest = true;
      this.careerSave = null;
      this.screen = 'home';
      this.render();
    });
  }

  private async renderDaily(): Promise<void> {
    const ch = getDailyChallenge();
    const clientId = getClientId();
    const uid = this.user?.id ?? null;
    const doneKey = dailyDoneKey(ch.dateKey, uid);
    const infoKey = dailyDoneInfoKey(ch.dateKey, uid);
    const localDone =
      localStorage.getItem(doneKey) === '1' ||
      (!uid && localStorage.getItem(`howzat_daily_done_${ch.dateKey}`) === '1');
    let localInfo: { name: string; points: number; streak: number; ballsJudged: number; completedAt: string } | null = null;
    try {
      const raw =
        localStorage.getItem(infoKey) ??
        (!uid ? localStorage.getItem(`howzat_daily_done_info_${ch.dateKey}`) : null);
      if (raw) localInfo = JSON.parse(raw);
    } catch {
      localInfo = null;
    }
    const defaultName =
      this.user?.name ||
      this.user?.email.split('@')[0] ||
      this.mpPlayerName ||
      localStorage.getItem('howzat_player_name') ||
      '';

    let showLeaderboard = false;
    type DailyEntryItem = { id: string; name: string; points: number; streak: number; ballsJudged: number; isGuest: boolean; completedAt: string };

    const draw = (
      done: boolean,
      myEntry: DailyEntryItem | null,
      entries: DailyEntryItem[] | null,
      err = ''
    ) => {
      const baseBowler = ch.bowlerFilter === 'spin' ? 'Spinners only' : ch.bowlerFilter === 'seam' ? 'Seamers only' : 'All bowlers';
      const bowlerText = ch.bowlerArmFilter
        ? `${ch.bowlerArmFilter === 'left' ? 'Left-arm' : 'Right-arm'} · ${baseBowler}`
        : baseBowler;
      const dayText = ch.testDay ? ` · Test Day ${ch.testDay}` : '';
      const ballText = ch.ballAge ? ` · ${ch.ballAge.toUpperCase()} ball` : '';

      if (showLeaderboard) {
        const lbHtml =
          entries === null
            ? `<div style="opacity:0.75;font-size:12px;padding:14px 0;">Loading today's completions...</div>`
            : entries.length === 0
              ? `<div style="opacity:0.75;font-size:12px;padding:14px 0;">No one has completed today's challenge yet. Be the first!</div>`
              : `<div style="max-height:260px;overflow-y:auto;margin-top:8px;">
                  <div style="display:grid;grid-template-columns:28px 1fr 56px;gap:4px;font-size:11px;opacity:0.7;padding:3px 0;border-bottom:1px solid rgba(148,163,184,0.2);">
                    <span>#</span><span>Player</span><span style="text-align:right;">Pts</span>
                  </div>
                  ${entries
                    .map(
                      (e, i) =>
                        `<div style="display:grid;grid-template-columns:28px 1fr 56px;gap:4px;font-size:12px;padding:5px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                          <span>#${i + 1}</span>
                          <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${e.name}${e.isGuest ? ' (G)' : ''}</strong>
                          <span style="text-align:right;">${e.points}</span>
                        </div>`
                    )
                    .join('')}
                </div>`;

        this.el.innerHTML = `
          <div class="menu-card">
            <h2 class="menu-title">🏆 Today's Leaderboard</h2>
            <p class="menu-sub">${ch.dateKey} · ${ch.title} · Earliest First</p>
            ${lbHtml}
            <button class="menu-btn secondary" id="btn-daily-lb-back" style="margin-top:12px;">Back</button>
          </div>
        `;

        document.getElementById('btn-daily-lb-back')?.addEventListener('click', () => {
          showLeaderboard = false;
          draw(done, myEntry, entries);
        });
        return;
      }

      const info = myEntry ?? localInfo;
      const myRank = myEntry && entries ? entries.findIndex((e) => e.id === myEntry.id) + 1 : 0;
      const doneName = info?.name || defaultName || 'Umpire';
      const doneTime = info?.completedAt ? formatIstTime(info.completedAt) : 'Today';

      const actionHtml = done
        ? `
          <div class="stat-box" style="margin:10px 0;background:rgba(21,128,61,0.18);border:1px solid rgba(74,222,128,0.45);text-align:left;padding:10px 12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong style="color:#f8fafc;font-size:14px;">${doneName}</strong>
              <span style="color:#86efac;font-weight:800;font-size:13px;">✅ Completed</span>
            </div>
            <div style="font-size:12px;color:#cbd5e1;line-height:1.55;">
              <div>Completed at: <strong>${doneTime}</strong>${myRank > 0 ? ` &nbsp;·&nbsp; Rank: <strong>#${myRank}</strong>` : ''}</div>
              ${
                info
                  ? `<div>Points: <strong>${info.points}</strong> &nbsp;·&nbsp; Streak: <strong>${info.streak}</strong> &nbsp;·&nbsp; Balls: <strong>${info.ballsJudged}</strong></div>`
                  : ''
              }
            </div>
          </div>
        `
        : `
          ${
            !this.user
              ? `<div class="form-group" style="margin-top:8px;">
                  <label>Your Name</label>
                  <input class="form-input" id="daily-name" maxlength="24" placeholder="Enter your name" value="${defaultName.replace(/"/g, '&quot;')}" />
                 </div>`
              : ''
          }
          ${err ? `<div class="err-text">${err}</div>` : ''}
          <button class="menu-btn success" id="btn-start-daily">Start Challenge</button>
        `;

      let dailyStreak = 0;
      let cursor = done ? ch.dateKey : prevIstDateKey(ch.dateKey);
      while (
        dailyStreak < 365 &&
        (localStorage.getItem(dailyDoneKey(cursor, uid)) === '1' ||
          (!uid && localStorage.getItem(`howzat_daily_done_${cursor}`) === '1'))
      ) {
        dailyStreak++;
        cursor = prevIstDateKey(cursor);
      }
      const dailyStreakText =
        dailyStreak > 0
          ? ` &nbsp;·&nbsp; <span style="color:#fbbf24;font-weight:800;">🔥 ${dailyStreak}-Day Streak</span>`
          : '';

      this.el.innerHTML = `
        <div class="menu-card">
          <h2 class="menu-title">${CAL_19_SVG} Daily Challenge</h2>
          <p class="menu-sub">${ch.dateKey} · <strong>${ch.title}</strong>${dailyStreakText}</p>
          <div style="padding:10px 12px;border-radius:10px;background:rgba(15,23,42,0.55);border:1px solid rgba(251,191,36,0.35);text-align:left;font-size:13px;line-height:1.45;margin-bottom:8px;">
            <div style="font-weight:800;color:#fbbf24;margin-bottom:6px;">${ch.description}</div>
            <ul style="margin:0 0 0 16px;padding:0;font-size:12px;opacity:0.9;line-height:1.5;">
              <li><strong>Format:</strong> ${ch.format === 'test' ? 'Test' : 'Limited Overs'} · ${ch.callMode === 'lbw_wides' ? 'LBW & Wides' : 'LBW Only'}</li>
              <li><strong>Conditions:</strong> ${ch.pitch.toUpperCase()} pitch · ${ch.conditions.toUpperCase()} · ${bowlerText}${dayText}${ballText}</li>
              <li><strong>${ch.goalType === 'streak' ? 'Timer' : 'Limit'}:</strong> ${ch.goalType === 'streak' ? '' : `${ch.maxBalls} balls · `}${(ch.decisionLimitSec ?? DECISION_TIME_LIMIT).toFixed(1)}s per decision</li>
              ${ch.cameraLock ? `<li><strong>Camera View:</strong> Locked to ${ch.cameraLock.toUpperCase()}</li>` : ''}
              ${ch.maxWrong !== undefined ? `<li><strong>Mistake Limit:</strong> Max ${ch.maxWrong} wrong call${ch.maxWrong === 1 ? '' : 's'}</li>` : ''}
              ${ch.failOnOverturnedDrs ? `<li><strong>DRS Rule:</strong> Any overturned DRS fails immediately</li>` : ''}
              ${ch.streakMode ? `<li><strong>Lives:</strong> ${ch.drsLivesEnabled ? 'DRS Lives unlocked from Ball 1 (max 1)' : 'Sudden Death — No DRS Lives'}</li>` : ''}
            </ul>
          </div>
          ${actionHtml}
          <button class="menu-btn" id="btn-daily-lb" style="margin-top:8px;">🏆 Today's Leaderboard</button>
          <button class="menu-btn secondary" id="btn-daily-back" style="margin-top:8px;">Back</button>
        </div>
      `;

      document.getElementById('btn-daily-lb')?.addEventListener('click', () => {
        showLeaderboard = true;
        draw(done, myEntry, entries);
      });

      document.getElementById('btn-daily-back')?.addEventListener('click', () => {
        this.screen = 'home';
        this.render();
      });

      document.getElementById('btn-start-daily')?.addEventListener('click', () => {
        const nameInput = document.getElementById('daily-name') as HTMLInputElement | null;
        const chosenName = (nameInput ? nameInput.value : defaultName).trim().slice(0, 24);
        if (!this.user && !chosenName) {
          draw(done, myEntry, entries, 'Please enter your name first.');
          return;
        }
        if (chosenName) {
          this.mpPlayerName = chosenName;
          localStorage.setItem('howzat_player_name', chosenName);
        }
        this.hide();
        this.callbacks.onStartDailyChallenge(ch, chosenName || 'Umpire');
      });
    };

    draw(localDone, null, null);
    try {
      const res = await ApiClient.getDailyLeaderboard(ch.dateKey, clientId);
      if (this.screen === 'daily') {
        const isDone = uid ? res.completedByClient : localDone || res.completedByClient;
        if (res.completedByClient) {
          localStorage.setItem(doneKey, '1');
        } else if (uid) {
          localStorage.removeItem(doneKey);
          localStorage.removeItem(infoKey);
        }
        if (res.myEntry) {
          localStorage.setItem(infoKey, JSON.stringify(res.myEntry));
        }
        draw(isDone, res.myEntry, res.entries);
      }
    } catch {
      if (this.screen === 'daily') draw(localDone, null, []);
    }
  }

  private renderQuickPlay(): void {
    this.el.innerHTML = `
      <div class="menu-card">
        <h2 class="menu-title">Quick Play</h2>
        <p class="menu-sub">${this.isGuest ? 'Guest session (stats not saved)' : 'Custom match setup'}</p>
        <div class="menu-grid">
          <div class="form-group">
            <label>Format / Kit</label>
            <select class="form-select" id="qp-format">
              <option value="test">Test (White / Red Ball)</option>
              <option value="limited">Limited Overs (Sky-Blue / White)</option>
            </select>
          </div>
          <div class="form-group">
            <label>Pitch</label>
            <select class="form-select" id="qp-pitch">
              <option value="" selected>Please select</option>
              <option value="green">Green (Seam)</option>
              <option value="dusty">Dusty (Spin)</option>
              <option value="bouncy">Bouncy</option>
              <option value="flat">Flat</option>
            </select>
            <div id="qp-pitch-err" style="display:none;color:#f87171;font-size:12px;margin-top:4px;font-weight:600;">Please select a pitch type.</div>
          </div>
          <div class="form-group">
            <label>Conditions</label>
            <select class="form-select" id="qp-cond">
              <option value="day">Day</option>
              <option value="night">Night (Floodlights)</option>
              <option value="overcast">Overcast</option>
            </select>
          </div>
          <div class="form-group">
            <label>Play Mode</label>
            <select class="form-select" id="qp-mode">
              <option value="streak" selected>Streak (Sudden Death)</option>
              <option value="standard">Standard (Overs)</option>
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
            <label>Overs</label>
            <select class="form-select" id="qp-overs" disabled style="opacity:0.45;cursor:not-allowed;">
              <option value="" selected>N/A</option>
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
            </select>
          </div>
        </div>
        <button class="menu-btn success" id="btn-start-qp">Start Match</button>
        <button class="menu-btn" id="btn-qp-leaderboard">🏆 Top 10 Streaks</button>
        <button class="menu-btn secondary" id="btn-qp-back">Back</button>
      </div>
    `;

    const modeEl = document.getElementById('qp-mode') as HTMLSelectElement | null;
    const oversEl = document.getElementById('qp-overs') as HTMLSelectElement | null;
    const diffEl = document.getElementById('qp-diff') as HTMLSelectElement | null;
    const callsEl = document.getElementById('qp-calls') as HTMLSelectElement | null;
    const syncModeState = () => {
      if (!modeEl || !oversEl) return;
      const isStreak = modeEl.value === 'streak';
      if (isStreak) {
        oversEl.innerHTML = `<option value="" selected>N/A</option>`;
        oversEl.disabled = true;
        oversEl.style.opacity = '0.45';
        oversEl.style.cursor = 'not-allowed';
        if (diffEl) {
          diffEl.value = 'realistic';
          diffEl.disabled = true;
          diffEl.style.opacity = '0.45';
          diffEl.style.cursor = 'not-allowed';
        }
        if (callsEl) {
          callsEl.value = 'lbw_wides';
          callsEl.disabled = true;
          callsEl.style.opacity = '0.45';
          callsEl.style.cursor = 'not-allowed';
        }
      } else {
        oversEl.innerHTML = `
          <option value="1">1 Over (6 balls)</option>
          <option value="3">3 Overs (18 balls)</option>
          <option value="5">5 Overs (30 balls)</option>
        `;
        oversEl.disabled = false;
        oversEl.style.opacity = '1';
        oversEl.style.cursor = 'pointer';
        if (diffEl) {
          diffEl.disabled = false;
          diffEl.style.opacity = '1';
          diffEl.style.cursor = 'pointer';
        }
        if (callsEl) {
          callsEl.disabled = false;
          callsEl.style.opacity = '1';
          callsEl.style.cursor = 'pointer';
        }
      }
    };
    modeEl?.addEventListener('change', syncModeState);
    syncModeState();

    const pitchEl = document.getElementById('qp-pitch') as HTMLSelectElement | null;
    const pitchErrEl = document.getElementById('qp-pitch-err') as HTMLDivElement | null;
    pitchEl?.addEventListener('change', () => {
      if (pitchEl.value) {
        if (pitchErrEl) pitchErrEl.style.display = 'none';
        pitchEl.style.borderColor = '';
      }
    });

    document.getElementById('btn-start-qp')?.addEventListener('click', () => {
      const pitchVal = (document.getElementById('qp-pitch') as HTMLSelectElement).value;
      if (!pitchVal) {
        if (pitchErrEl) pitchErrEl.style.display = 'block';
        if (pitchEl) pitchEl.style.borderColor = '#ef4444';
        return;
      }
      const streakMode = (document.getElementById('qp-mode') as HTMLSelectElement).value === 'streak';
      const oversVal = Number((document.getElementById('qp-overs') as HTMLSelectElement).value);
      const settings: MatchSettings = {
        conditions: (document.getElementById('qp-cond') as HTMLSelectElement).value as Conditions,
        pitch: pitchVal as PitchType,
        format: (document.getElementById('qp-format') as HTMLSelectElement).value as MatchFormat,
        overs: (oversVal === 1 || oversVal === 3 || oversVal === 5 ? oversVal : 1) as 1 | 3 | 5,
        difficulty: streakMode ? 'realistic' : ((document.getElementById('qp-diff') as HTMLSelectElement).value as Difficulty),
        camera: (document.getElementById('qp-cam') as HTMLSelectElement).value as CameraView,
        callMode: streakMode ? 'lbw_wides' : ((document.getElementById('qp-calls') as HTMLSelectElement).value as CallMode),
        streakMode,
      };
      this.hide();
      this.callbacks.onStartQuickPlay(settings);
    });

    document.getElementById('btn-qp-leaderboard')?.addEventListener('click', () => {
      this.screen = 'leaderboard';
      this.render();
    });

    document.getElementById('btn-qp-mp')?.addEventListener('click', () => {
      this.mpError = '';
      this.mpQueueStatus = '';
      this.mpRoomCode = '';
      this.screen = 'multiplayer';
      this.render();
      void this.ensureMpClient();
    });

    document.getElementById('btn-qp-back')?.addEventListener('click', () => {
      this.screen = 'home';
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
    if (this.mpClient?.isConnected()) return;
    this.mpClient?.close();
    this.mpClient = new MultiplayerClient((msg) => {
      const t = String(msg.type ?? '');
      if (t === 'connected') {
        this.mpMyId = String(msg.userId ?? '');
      } else if (t === 'disconnected') {
        this.clearRandomCountdown();
        this.mpClient = null;
      } else if (t === 'error') {
        this.mpError = String(msg.message ?? 'Error');
        if (this.screen === 'multiplayer') this.render();
      } else if (t === 'matchmaking_status') {
        this.mpQueueStatus = `Searching... (${msg.playersFound}/${msg.maxPlayers ?? 10} players found, max 20s)`;
        if (this.screen === 'multiplayer') this.render();
      } else if (t === 'random_match_found') {
        const skew = typeof msg.serverNow === 'number' ? msg.serverNow - Date.now() : 0;
        const withBots = Boolean(msg.withBots);
        this.mpRandomStartAt = typeof msg.startAt === 'number' ? msg.startAt - skew : Date.now() + 5000;
        const updateStatus = () => {
          if (!this.mpRandomStartAt) return;
          const rem = Math.max(0, Math.ceil((this.mpRandomStartAt - Date.now()) / 1000));
          this.mpQueueStatus = withBots
            ? `No players found — starting with bots in ${rem}s...`
            : `Match found! Match will start in ${rem}s...`;
          const el = document.getElementById('mp-queue-status');
          if (el) el.textContent = this.mpQueueStatus;
          else if (this.screen === 'multiplayer') this.render();
        };
        window.clearInterval(this.mpRandomTimer);
        updateStatus();
        this.mpRandomTimer = window.setInterval(updateStatus, 250);
      } else if (t === 'room_state') {
        this.mpRoomCode = String(msg.code ?? '');
        this.mpHostId = String(msg.hostId ?? '');
        this.mpPlayers = (msg.players as MpPlayerSummary[]) ?? [];
        if (msg.isPrivate && msg.state === 'lobby') {
          const skew = typeof msg.serverNow === 'number' ? msg.serverNow - Date.now() : 0;
          this.hide();
          this.callbacks.onEnterMultiplayerLobby(this.mpClient!, {
            code: this.mpRoomCode,
            hostId: this.mpHostId,
            myId: this.mpMyId,
            settings: msg.settings as MpRoomSettings,
            players: this.mpPlayers,
            soloCloseAt: typeof msg.soloCloseAt === 'number' ? msg.soloCloseAt - skew : null,
            autoStartAt: typeof msg.autoStartAt === 'number' ? msg.autoStartAt - skew : null,
          });
        } else if (this.screen === 'multiplayer') {
          this.render();
        }
      } else if (t === 'room_closed') {
        this.mpRoomCode = '';
        this.mpError = String(msg.reason ?? 'Room closed.');
        this.show('multiplayer');
      } else if (t === 'match_start') {
        this.clearRandomCountdown();
        this.mpQueueStatus = '';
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
        this.screen = this.isGuest ? 'quickplay' : 'home';
        this.render();
      });
      return;
    }

    if (!this.mpPlayerName) {
      this.mpPlayerName =
        this.user?.name ||
        this.user?.email.split('@')[0] ||
        localStorage.getItem('howzat_player_name') ||
        '';
    }

    if (this.mpStep === 'choice') {
      this.el.innerHTML = `
        <div class="menu-card">
          <h2 class="menu-title">Multiplayer</h2>
          <p class="menu-sub">Enter your name, then choose Join, Create, or Online Random (max 8 private / 10 random).</p>
          ${this.mpError ? `<div class="err-text">${this.mpError}</div>` : ''}
          <div class="form-group">
            <label>Your Player Name (unique in room)</label>
            <input class="form-input" id="mp-player-name" maxlength="24" placeholder="Enter your name" value="${this.mpPlayerName.replace(/"/g, '&quot;')}" />
          </div>
          <div class="menu-grid" style="margin-top:8px;">
            <button class="menu-btn success" id="btn-mp-go-join" style="margin:0;">Join Room</button>
            <button class="menu-btn" id="btn-mp-go-create" style="margin:0;">Create Room</button>
          </div>
          <button class="menu-btn success" id="btn-mp-random" style="margin-top:8px;">Online Random (3 Overs · LBW &amp; Wides)</button>
          ${this.mpQueueStatus ? `<div id="mp-queue-status" style="font-size:13px;color:#38bdf8;margin-top:6px;">${this.mpQueueStatus}</div>` : ''}
          <div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:rgba(15,23,42,0.55);border:1px solid rgba(148,163,184,0.22);text-align:left;font-size:12px;line-height:1.45;color:#cbd5e1;">
            <div style="font-weight:800;color:#f8fafc;margin-bottom:4px;">📋 Multiplayer Rules &amp; Timers</div>
            <ul style="margin:0;padding-left:16px;">
              <li><strong>Decision (${DECISION_TIME_LIMIT.toFixed(1)}s):</strong> &le; ${FAST_DECISION_THRESHOLD.toFixed(1)}s = <strong>+5 pts</strong> · &gt; ${FAST_DECISION_THRESHOLD.toFixed(1)}s = <strong>+3 pts</strong> · Wrong/Timeout = 0 pts</li>
              <li><strong>DRS Review:</strong> <strong>+2 pts</strong> if your call stands · <strong>-2 pts</strong> if overturned (adds <strong>+3s</strong> to over timer)</li>
              <li><strong>Over Pace:</strong> <strong>60s per over</strong> (+10s/wide) — unfinished balls are forfeited (<strong>0 pts</strong>) · <strong>3s</strong> next ball · <strong>4s</strong> between overs</li>
            </ul>
          </div>
          <button class="menu-btn secondary" id="btn-mp-back">Back</button>
        </div>
      `;

      const nameInput = document.getElementById('mp-player-name') as HTMLInputElement | null;
      nameInput?.addEventListener('input', () => {
        this.mpPlayerName = nameInput.value;
      });
      const saveAndValidateName = (): boolean => {
        const name = (nameInput?.value ?? this.mpPlayerName).trim().slice(0, 24);
        if (!name) {
          this.mpError = 'Please enter your player name first.';
          this.render();
          return false;
        }
        this.mpPlayerName = name;
        localStorage.setItem('howzat_player_name', name);
        this.mpError = '';
        return true;
      };

      document.getElementById('btn-mp-go-join')?.addEventListener('click', () => {
        if (!saveAndValidateName()) return;
        this.mpStep = 'join';
        this.render();
      });
      document.getElementById('btn-mp-go-create')?.addEventListener('click', () => {
        if (!saveAndValidateName()) return;
        this.mpStep = 'create';
        this.render();
      });
      document.getElementById('btn-mp-random')?.addEventListener('click', async () => {
        if (!saveAndValidateName()) return;
        await this.ensureMpClient();
        this.mpClient?.joinRandom(this.mpPlayerName);
      });
      document.getElementById('btn-mp-back')?.addEventListener('click', () => {
        this.mpError = '';
        this.screen = 'home';
        this.render();
      });
      return;
    }

    if (this.mpStep === 'join') {
      this.el.innerHTML = `
        <div class="menu-card">
          <h2 class="menu-title">Join Room</h2>
          <p class="menu-sub">Playing as <strong>${this.mpPlayerName}</strong></p>
          ${this.mpError ? `<div class="err-text">${this.mpError}</div>` : ''}
          <div class="form-group">
            <label>Room ID (4-10 characters)</label>
            <input class="form-input" id="mp-join-code" maxlength="10" placeholder="ABC123" style="text-transform:uppercase;" />
          </div>
          <button class="menu-btn success" id="btn-mp-join">Join Private Room</button>
          <button class="menu-btn secondary" id="btn-mp-step-back">Back</button>
        </div>
      `;

      const codeInput = document.getElementById('mp-join-code') as HTMLInputElement | null;
      codeInput?.addEventListener('input', () => {
        codeInput.value = normalizeRoomCode(codeInput.value);
      });

      document.getElementById('btn-mp-join')?.addEventListener('click', async () => {
        this.mpError = '';
        const code = normalizeRoomCode(codeInput?.value ?? '');
        if (code.length < 4 || code.length > 10) {
          this.mpError = 'Enter a 4-10 character room ID.';
          this.render();
          return;
        }
        await this.ensureMpClient();
        this.mpClient?.joinRoom(code, this.mpPlayerName);
      });

      document.getElementById('btn-mp-step-back')?.addEventListener('click', () => {
        this.mpError = '';
        this.mpStep = 'choice';
        this.render();
      });
      return;
    }

    // mpStep === 'create'
    this.el.innerHTML = `
      <div class="menu-card">
        <h2 class="menu-title">Create Room</h2>
        <p class="menu-sub">Playing as <strong>${this.mpPlayerName}</strong> · Max 8 players</p>
        ${this.mpError ? `<div class="err-text">${this.mpError}</div>` : ''}
        <div class="form-group">
          <label>Room ID (optional, 4-10 chars)</label>
          <input class="form-input" id="mp-create-code" maxlength="10" placeholder="Leave blank to auto-generate" style="text-transform:uppercase;" />
        </div>
        <div class="menu-grid">
          <select class="form-select" id="mp-mode">
            <option value="overs" ${this.mpCreateMode === 'overs' ? 'selected' : ''}>Mode: Overs</option>
            <option value="time_attack" ${this.mpCreateMode === 'time_attack' ? 'selected' : ''}>Mode: Time Attack</option>
          </select>
          ${
            this.mpCreateMode === 'time_attack'
              ? `<select class="form-select" id="mp-duration">
                  <option value="3" selected>3 Minutes</option><option value="5">5 Minutes</option>
                </select>`
              : `<select class="form-select" id="mp-overs">
                  <option value="1">1 Over</option><option value="3" selected>3 Overs</option><option value="5">5 Overs</option>
                </select>`
          }
          <select class="form-select" id="mp-format">
            <option value="test">Test</option><option value="limited">Limited</option>
          </select>
          <select class="form-select" id="mp-pitch">
            <option value="flat">Flat</option><option value="green">Green</option><option value="dusty">Dusty</option><option value="bouncy">Bouncy</option>
          </select>
          <select class="form-select" id="mp-cond">
            <option value="day">Day</option><option value="night">Night</option><option value="overcast">Overcast</option>
          </select>
          <select class="form-select" id="mp-calls">
            <option value="lbw_wides" selected>LBW and Wides</option><option value="lbw_only">LBW Only</option>
          </select>
          <select class="form-select" id="mp-cam">
            <option value="fpv">Umpire FPV</option><option value="broadcast">Broadcast</option><option value="keeper">Keeper</option>
          </select>
        </div>
        ${
          this.mpCreateMode === 'time_attack'
            ? `<p class="menu-sub" style="margin:6px 0 0;font-size:11.5px;opacity:0.85;">Score the most points in the window · Same overs &amp; bowlers for all · 0.5x replay · Manual Next · Fixed clock (no bonus time for DRS/wides) · Wrong = 0 pts, DRS overturned = -2 pts, DRS stands = +2 pts.</p>`
            : `<p class="menu-sub" style="margin:6px 0 0;font-size:11.5px;opacity:0.85;">Same fixed overs for all · 60s per over (+10s/wide, +3s/DRS) · Unfinished balls = 0 pts · 0.4x replay · 3s auto next · 4s break between overs · Wrong = 0 pts, DRS overturned = -2 pts, DRS stands = +2 pts.</p>`
        }
        <button class="menu-btn" id="btn-mp-create">Create Room</button>
        <button class="menu-btn secondary" id="btn-mp-step-back">Back</button>
      </div>
    `;

    const createCodeInput = document.getElementById('mp-create-code') as HTMLInputElement | null;
    createCodeInput?.addEventListener('input', () => {
      createCodeInput.value = normalizeRoomCode(createCodeInput.value);
    });
    document.getElementById('mp-mode')?.addEventListener('change', (e) => {
      this.mpCreateMode = (e.target as HTMLSelectElement).value === 'time_attack' ? 'time_attack' : 'overs';
      this.render();
    });

    document.getElementById('btn-mp-create')?.addEventListener('click', async () => {
      this.mpError = '';
      const customCode = normalizeRoomCode(createCodeInput?.value ?? '');
      if (customCode && !/^[A-Z0-9]{4,10}$/.test(customCode)) {
        this.mpError = 'Room ID must be 4-10 letters or numbers.';
        this.render();
        return;
      }
      await this.ensureMpClient();
      const mode = this.mpCreateMode;
      const settings: MpRoomSettings = {
        conditions: (document.getElementById('mp-cond') as HTMLSelectElement).value as Conditions,
        pitch: (document.getElementById('mp-pitch') as HTMLSelectElement).value as PitchType,
        format: (document.getElementById('mp-format') as HTMLSelectElement).value as MatchFormat,
        overs: mode === 'time_attack' ? 3 : (Number((document.getElementById('mp-overs') as HTMLSelectElement).value) as 1 | 3 | 5),
        camera: (document.getElementById('mp-cam') as HTMLSelectElement).value as CameraView,
        callMode: (document.getElementById('mp-calls') as HTMLSelectElement).value as CallMode,
        mode,
        durationMin: mode === 'time_attack' ? (Number((document.getElementById('mp-duration') as HTMLSelectElement).value) as 3 | 5) : undefined,
      };
      this.mpClient?.createRoom(settings, this.mpPlayerName, customCode || undefined);
    });

    document.getElementById('btn-mp-step-back')?.addEventListener('click', () => {
      this.mpError = '';
      this.mpClient?.cancelRandom();
      this.mpStep = 'choice';
      this.render();
    });
  }

  private async renderLeaderboard(
    period: LeaderboardPeriod = 'daily',
    pitch: PitchType = 'green'
  ): Promise<void> {
    const pitches: PitchType[] = ['green', 'dusty', 'bouncy', 'flat'];
    const pitchColors: Record<PitchType, string> = {
      green: '#8a9a5c',
      dusty: '#cdb07c',
      bouncy: '#d7c79a',
      flat: '#bfa373',
    };
    this.el.innerHTML = `
      <div class="menu-card">
        <h2 class="menu-title">🏆 Top 10 Streaks</h2>
        <div class="lb-seg">
          <button class="lb-seg-btn ${period === 'daily' ? 'active' : ''}" data-lb="daily">Daily</button>
          <button class="lb-seg-btn ${period === 'weekly' ? 'active' : ''}" data-lb="weekly">Weekly</button>
          <button class="lb-seg-btn ${period === 'monthly' ? 'active' : ''}" data-lb="monthly">Monthly</button>
          <button class="lb-seg-btn ${period === 'all' ? 'active' : ''}" data-lb="all">All Time</button>
        </div>
        <div class="pitch-chips">
          ${pitches
            .map(
              (p) =>
                `<button class="pitch-chip ${pitch === p ? 'active' : ''}" data-lbp="${p}">
                  <span class="pitch-dot" style="background:${pitchColors[p]}"></span>${p}
                </button>`
            )
            .join('')}
        </div>
        <div id="lb-rows" style="font-size:13px;min-height:120px;max-height:48vh;overflow:auto;">Loading...</div>
        <button class="menu-btn secondary" id="btn-lb-back">Back</button>
      </div>
    `;
    this.el.querySelectorAll('[data-lb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        void this.renderLeaderboard(btn.getAttribute('data-lb') as LeaderboardPeriod, pitch);
      });
    });
    this.el.querySelectorAll('[data-lbp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        void this.renderLeaderboard(period, btn.getAttribute('data-lbp') as PitchType);
      });
    });
    document.getElementById('btn-lb-back')?.addEventListener('click', () => {
      this.screen = 'home';
      this.render();
    });

    const rowsEl = document.getElementById('lb-rows');
    if (!rowsEl) return;
    try {
      const data = await ApiClient.getStreakLeaderboard(period, pitch);
      if (data.entries.length === 0) {
        const periodLabel = period === 'all' ? 'all time' : period;
        rowsEl.innerHTML = `<div style="opacity:0.75;padding:12px 0;">No ${pitch}-pitch streaks for ${periodLabel} yet.</div>`;
      } else {
        const isAllTime = period === 'all';
        const cols = isAllTime ? '24px 1fr 44px 48px 38px 38px' : '34px 1fr 64px 64px';
        const gap = isAllTime ? '4px' : '6px';
        rowsEl.innerHTML = `
          <div style="display:grid;grid-template-columns:${cols};gap:${gap};font-size:11px;font-weight:800;opacity:0.7;padding:4px 8px;">
            <span>#</span><span>Name</span><span style="text-align:right;">${isAllTime ? 'Strk' : 'Streak'}</span><span style="text-align:right;">${isAllTime ? 'Pts' : 'Points'}</span>${isAllTime ? '<span style="text-align:right;">Lives</span><span style="text-align:right;">Days</span>' : ''}
          </div>
          ${data.entries
            .map(
              (e, i) => {
                const mineStyle = e.isMine
                  ? 'background:rgba(250,204,21,0.28);border-color:#eab308;'
                  : '';
                return `<div class="stat-box" style="display:grid;grid-template-columns:${cols};gap:${gap};align-items:center;margin-bottom:4px;padding:6px 8px;${mineStyle}">
                  <span>#${i + 1}</span>
                  <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${e.name}${e.isGuest ? ' (G)' : ''}</strong>
                  <span style="text-align:right;">${e.streak}</span>
                  <span style="text-align:right;">${e.points}</span>
                  ${isAllTime ? `<span style="text-align:right;opacity:0.85;">${e.lives_burnt ?? '-'}</span><span style="text-align:right;opacity:0.85;">${daysAgoFromIso(e.createdAt)}</span>` : ''}
                </div>`;
              }
            )
            .join('')}
          ${formatMyBestHtml(data.myBest ?? null, period, pitch)}
        `;
      }
    } catch {
      rowsEl.innerHTML = `<div style="opacity:0.75;padding:12px 0;">Could not reach server leaderboard.</div>`;
    }
  }
}

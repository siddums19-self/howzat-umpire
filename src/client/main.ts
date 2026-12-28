import { CAREER_ASSIGNMENTS, CareerAssignment, CareerTier, createInitialCareerSave } from '@shared/career';
import { DECISION_TIME_LIMIT, FAST_DECISION_THRESHOLD } from '@shared/constants';
import { DailyChallengeSpec } from '@shared/dailyChallenge';
import { createInitialDrsState, DrsOutcome, DrsState, resolveDRS } from '@shared/drs';
import { bowlerTypeLabel } from '@shared/bowling';
import { computeDeliveryStats, DeliveryStats, formatMovement } from '@shared/deliveryStats';
import { BOWLER_POOL, generateDelivery, OverPlan, planOver, targetForBall } from '@shared/generator';
import { hashSeed } from '@shared/prng';
import { scoreDecision, scoreStreakBall } from '@shared/scoring';
import { CallMode, CameraView, DeliveryParams, LbwTruth, LbwVerdict, MatchSettings, PitchType, SimulationResult, TrajectorySample, UmpireDecision } from '@shared/types';
import { AudioEngine } from './audio/AudioEngine';
import { GameScene } from './engine/GameScene';
import { QualityManager } from './engine/QualityManager';
import { NativeBridge } from './native/NativeBridge';
import { ApiClient, dailyDoneInfoKey, dailyDoneKey, daysAgoFromIso, formatMyBestHtml, getClientId, LeaderboardPeriod, MyBestStreakInfo, StreakLeaderboardEntry } from './net/ApiClient';
import { MpPlayerSummary, MpRoomSettings, MultiplayerClient } from './net/MultiplayerClient';
import { ACTIVE_STREAK_KEY, AppSettings, CAL_19_SVG, computeStreakSaveSig, MenuOverlay, MIN_RESUME_STREAK, MpLobbyInfo } from './ui/MenuOverlay';
import { generateShareCardBlob } from './ui/ShareCard';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const hud = document.getElementById('hud') as HTMLDivElement;

let appSettings: AppSettings = {
  masterVol: 0.8,
  crowdVol: 0.75,
  sfxVol: 0.7,
  muted: false,
  quality: 'auto',
  showFps: true,
};

let matchSettings: MatchSettings = {
  conditions: 'day',
  pitch: 'flat',
  format: 'test',
  overs: 1,
  difficulty: 'realistic',
  camera: 'fpv',
};

let activeCareerAssignment: CareerAssignment | null = null;
let activeDailyChallenge: DailyChallengeSpec | null = null;
let dailyPlayerName = 'Umpire';
let dailyCompleted = false;
let dailySubmitted = false;
let totalPoints = 0;
let pendingReplayPoints = 0;
let pendingReplayCorrect: boolean | null = null;
let pendingHudSnapshot: {
  drsLeft: number;
  lives: number;
  lifeBurned: boolean;
  fastCorrect: number;
  legalBalls: number;
} | null = null;
let ballsJudged = 0;
let legalBallsJudged = 0;
let repeatBallForWide = false;
let correctCount = 0;
let fastCorrectCount = 0;
let currentStreak = 0;
let streakLives = 0;
let streakLifeBurned = false;
let livesBurntCount = 0;
let multiplierStreak = 0;
let showLifeEarnedAnim = false;
let showLifeBurnedAnim = false;
let lifeEarnedTimer = 0;
let streak10Shown = false;
let streakResumedOnce = false;
let showStreak10Popup = false;
let streakSubmitted = false;
let streakPeriod: LeaderboardPeriod = 'daily';
let streakLbPitch: PitchType = 'green';
let streakEntries: StreakLeaderboardEntry[] = [];
let streakMyBest: MyBestStreakInfo | null = null;
let lastSavedStreakId: string | null = null;
let streakLoading = false;
let showScoringPopup = false;
let hideResultCard = false;
let matchSeed = Math.floor(Date.now() % 1000000);
let currentOver = 1;
let ballInOver = 0;
let overPlan: OverPlan = planOver(hashSeed(matchSeed, currentOver));
let drsState: DrsState = createInitialDrsState();
let lastDrsOutcome: DrsOutcome | null = null;

let currentParams: DeliveryParams | null = null;
let currentVerdict: LbwVerdict | null = null;
let sideSwitchNotice = '';

let mpActive = false;
let mpMode: 'overs' | 'time_attack' = 'overs';
let mpMatchDeadlineAt = 0;
let mpMatchEndPending = false;
let mpClient: MultiplayerClient | null = null;
/** Multiplayer "Bowl next": auto after this countdown once the replay has finished. */
const MP_NEXT_BALL_SEC = 3;
let mpNextDeadline = 0;
let mpNextTimer = 0;
let mpWaitingOthers = false;

function formatClockMmSs(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function clearMpNextCountdown(): void {
  window.clearInterval(mpNextTimer);
  mpNextTimer = 0;
  mpWaitingOthers = false;
}

function mpNextLabel(): string {
  if (mpMode === 'time_attack') {
    return mpMatchEndPending ? 'Final standings' : 'Next';
  }
  const last = mpBallIndex >= matchSettings.overs * 6;
  if (mpWaitingOthers) return 'Waiting for the other umpires…';
  const left = Math.max(0, Math.ceil((mpNextDeadline - performance.now()) / 1000));
  return `${last ? 'Final standings' : 'Bowl next'} (${left}s)`;
}

function startMpNextCountdown(): void {
  clearMpNextCountdown();
  if (mpMode === 'time_attack') return; // Manual Next in Time Attack
  mpNextDeadline = performance.now() + MP_NEXT_BALL_SEC * 1000;
  mpNextTimer = window.setInterval(() => {
    if (performance.now() >= mpNextDeadline) {
      mpReadyNext();
      return;
    }
    const btn = document.getElementById('btn-mp-next');
    if (btn) btn.textContent = mpNextLabel();
  }, 200);
}

function mpReadyNext(): void {
  if (mpWaitingOthers || !mpClient) return;
  if (mpMode === 'time_attack' && mpMatchEndPending) {
    mpMatchEndPending = false;
    window.clearInterval(mpOverTimer);
    mpOverTimer = 0;
    uiState = 'match_over';
    renderHud();
    return;
  }
  window.clearInterval(mpNextTimer);
  if (mpMode !== 'time_attack') mpWaitingOthers = true;
  mpClient.sendReadyNext(mpBallIndex);
  renderHud();
}
let mpPlayers: MpPlayerSummary[] = [];
let mpVisiblePlayers: MpPlayerSummary[] = [];
let mpBallIndex = 0;
let mpIsPrivate = false;
let mpIsHost = false;
let mpStandings: MpPlayerSummary[] = [];
let mpLobby: MpLobbyInfo | null = null;
let mpLobbyTimer = 0;
let mpRoomCode = '';
let mpMyId = '';
let mpBoardExpanded = false;
let mpLobbyExpanded = false;
let mpOverDeadlineAt = 0;
let mpOverTimer = 0;
let mpNextOverAt = 0;
let mpCompletedOver = 0;
let mpNextOver = 0;
let mpOverBreakTimer = 0;

type UiState = 'ready' | 'mp_lobby' | 'mp_waiting_over' | 'mp_over_break' | 'bowling' | 'appeal' | 'deciding' | 'drs_intro' | 'replay' | 'result' | 'match_over' | 'over_view';

/** Actual paths of the balls bowled in the current over (for the end-of-over view). */
interface OverBall {
  samples: TrajectorySample[];
  label: string;
}
let overBalls: OverBall[] = [];
let overViewReturn: UiState = 'result';
let uiState: UiState = 'ready';
let decisionStartMs = 0;
let decisionTimerRaf = 0;
let decisionTimeoutId = 0;

function stopDecisionTimer(): void {
  cancelAnimationFrame(decisionTimerRaf);
  window.clearTimeout(decisionTimeoutId);
  decisionTimeoutId = 0;
}
let lastResultHtml = '';
let fpsText = '60 fps (auto)';
let contextLost = false;
let lastTickSec = 3;

const audio = new AudioEngine();
const qualityManager = new QualityManager(appSettings.quality, (cfg) => {
  scene.applyQuality(cfg);
});

const scene = new GameScene(
  canvas,
  qualityManager,
  {
    onAppeal: (intensity) => {
      if (uiState === 'bowling') {
        uiState = 'appeal';
        renderHud(intensity > 0.5 ? 'HOWZAT!!' : 'HOWZAT!');
      }
    },
    onBallDead: () => {
      if (currentStats) lastSpeedKmh = currentStats.speedKmh;
      if (uiState === 'bowling' || uiState === 'appeal') {
        uiState = 'deciding';
        decisionStartMs = performance.now();
        lastTickSec = 3;
        startDecisionTimer();
      }
    },
    onContextLost: (lost) => {
      contextLost = lost;
      renderHud();
    },
    onFpsUpdate: (fps, tier) => {
      fpsText = `${fps} fps (${tier})`;
      const fpsEl = document.getElementById('fps-meter');
      if (fpsEl) fpsEl.textContent = fpsText;
    },
    onResultOrbitStart: () => {
      if (uiState === 'match_over' && matchSettings.streakMode && currentStreak > 0 && !streakSubmitted) {
        return;
      }
      hideResultCard = true;
      renderHud();
    },
  },
  audio
);

const menu = new MenuOverlay(
  {
    onStartQuickPlay: (settings) => {
      audio.unlock();
      mpActive = false;
      activeCareerAssignment = null;
      activeDailyChallenge = null;
      localStorage.removeItem(ACTIVE_STREAK_KEY);
  pendingHudSnapshot = null;
      startMatch(settings);
    },
    onResumeStreak: (s) => {
      audio.unlock();
      mpActive = false;
      activeCareerAssignment = null;
      activeDailyChallenge = null;
      localStorage.removeItem(ACTIVE_STREAK_KEY);
  pendingHudSnapshot = null;
      startMatch(s.settings, s.seed);
      streakResumedOnce = true;
      currentOver = s.over;
      ballInOver = s.ballInOver;
      totalPoints = s.points;
      correctCount = s.correct;
      ballsJudged = s.ballsJudged;
      legalBallsJudged = s.legalBallsJudged;
      currentStreak = s.currentStreak;
      multiplierStreak = s.multiplierStreak;
      streakLives = s.streakLives;
      streakLifeBurned = s.streakLifeBurned;
      livesBurntCount = s.livesBurntCount ?? (s.streakLifeBurned ? 1 : 0);
      streak10Shown = s.streak10Shown;
      drsState = { ...s.drsState };
      showScoringPopup = false;
      uiState = 'ready';
      renderHud();
    },
    onStartDailyChallenge: (challenge, playerName) => {
      audio.unlock();
      mpActive = false;
      activeCareerAssignment = null;
      activeDailyChallenge = challenge;
      dailyPlayerName = playerName;
      dailyCompleted = false;
      dailySubmitted = false;
      const overs = Math.max(1, Math.ceil(challenge.maxBalls / 6)) as 1 | 3 | 5;
      startMatch(
        {
          conditions: challenge.conditions,
          pitch: challenge.pitch,
          format: challenge.format,
          overs,
          difficulty: 'realistic',
          camera: challenge.cameraLock ?? 'fpv',
          callMode: challenge.callMode,
          streakMode: challenge.streakMode,
          testDay: challenge.testDay,
          ballAge: challenge.ballAge,
        }
      );
      if (challenge.streakMode && challenge.drsLivesEnabled) {
        streak10Shown = true;
      }
    },
    onStartCareerMatch: (assignment, resume) => {
      audio.unlock();
      mpActive = false;
      activeCareerAssignment = assignment;
      const save = menu.getCareerSave();
      if (resume && save?.activeMatch) {
        const m = save.activeMatch;
        matchSeed = m.seed;
        currentOver = m.over;
        ballInOver = m.ballInOver;
        totalPoints = m.points;
        correctCount = m.correct;
        ballsJudged = m.ballsJudged;
        drsState = { battingReviews: m.battingReviews, fieldingReviews: m.fieldingReviews };
        overPlan = planOver(hashSeed(matchSeed, currentOver));
        matchSettings = {
          conditions: assignment.conditions,
          pitch: assignment.pitch,
          format: assignment.format,
          overs: assignment.overs,
          difficulty: assignment.difficulty,
          camera: 'fpv',
        };
        uiState = 'ready';
        scene.applyMatchEnvironment(matchSettings.conditions, matchSettings.pitch, matchSettings.format);
        scene.setCameraView('fpv');
        renderHud();
      } else {
        startMatch({
          conditions: assignment.conditions,
          pitch: assignment.pitch,
          format: assignment.format,
          overs: assignment.overs,
          difficulty: assignment.difficulty,
          camera: 'fpv',
        });
      }
    },
    onEnterMultiplayerLobby: (client, lobby) => {
      audio.unlock();
      mpActive = true;
      mpMode = lobby.settings.mode === 'time_attack' ? 'time_attack' : 'overs';
      mpMatchDeadlineAt = 0;
      mpMatchEndPending = false;
      mpClient = client;
      mpLobby = lobby;
      mpRoomCode = lobby.code;
      mpMyId = lobby.myId;
      mpPlayers = lobby.players;
      mpVisiblePlayers = lobby.players;
      mpIsPrivate = true;
      mpIsHost = lobby.hostId === lobby.myId;
      matchSettings = {
        conditions: lobby.settings.conditions,
        pitch: lobby.settings.pitch,
        format: lobby.settings.format,
        overs: lobby.settings.overs,
        difficulty: 'realistic',
        camera: lobby.settings.camera,
        callMode: lobby.settings.callMode ?? 'lbw_wides',
      };
      scene.applyMatchEnvironment(matchSettings.conditions, matchSettings.pitch, matchSettings.format);
      scene.setCameraView(matchSettings.camera);
      uiState = 'mp_lobby';
      window.clearInterval(mpLobbyTimer);
      mpLobbyTimer = window.setInterval(() => {
        if (uiState === 'mp_lobby') renderHud();
        else window.clearInterval(mpLobbyTimer);
      }, 1000);
      renderHud();
    },
    onStartMultiplayerMatch: (client, settings: MpRoomSettings, players, isPrivate, isHost) => {
      window.clearInterval(mpLobbyTimer);
      window.clearInterval(mpOverBreakTimer);
      mpOverBreakTimer = 0;
      mpNextOverAt = 0;
      clearMpNextCountdown();
      mpBallIndex = 0;
      mpOverDeadlineAt = 0;
      mpMode = settings.mode === 'time_attack' ? 'time_attack' : 'overs';
      mpMatchDeadlineAt = 0;
      mpMatchEndPending = false;
      if (mpLobby?.code) mpRoomCode = mpLobby.code;
      mpMyId = menu.getMpMyId();
      mpLobby = null;
      audio.unlock();
      mpActive = true;
      mpClient = client;
      mpPlayers = players;
      mpVisiblePlayers = players;
      mpIsPrivate = isPrivate;
      mpIsHost = isHost;
      mpStandings = [];
      activeCareerAssignment = null;
      startMatch({
        conditions: settings.conditions,
        pitch: settings.pitch,
        format: settings.format,
        overs: settings.overs,
        difficulty: 'realistic',
        camera: settings.camera,
        callMode: settings.callMode ?? 'lbw_wides',
      });

      // Hook into ws messages during match
      (client as unknown as { onMessage: (m: Record<string, unknown>) => void }).onMessage = (msg) => {
        const t = String(msg.type ?? '');
        if (t === 'ball_start') {
          if (mpMode === 'time_attack' && mpMatchEndPending) return;
          clearMpNextCountdown();
          window.clearInterval(mpOverBreakTimer);
          mpOverBreakTimer = 0;
          mpNextOverAt = 0;
          stopDecisionTimer();
          mpOverDeadlineAt = Number(msg.overDeadlineAt ?? mpOverDeadlineAt);
          if (typeof msg.matchDeadlineAt === 'number' && msg.matchDeadlineAt > 0) {
            const skew = typeof msg.serverNow === 'number' ? msg.serverNow - Date.now() : 0;
            mpMatchDeadlineAt = msg.matchDeadlineAt - skew;
          }
          if (!mpOverTimer && (mpMode === 'time_attack' ? mpMatchDeadlineAt > 0 : mpOverDeadlineAt > 0)) {
            mpOverTimer = window.setInterval(() => {
              if (mpActive && uiState !== 'match_over' && uiState !== 'mp_lobby') {
                if (mpMode === 'time_attack') {
                  const el = document.getElementById('mp-time-rem');
                  if (el) el.textContent = formatClockMmSs(mpMatchDeadlineAt - Date.now());
                } else {
                  const el = document.getElementById('mp-over-rem');
                  const rem = Math.max(0, Math.ceil((mpOverDeadlineAt - Date.now()) / 1000));
                  if (el) el.textContent = `${rem}s`;
                  if (uiState === 'mp_waiting_over') renderHud();
                }
              }
            }, 250);
          }
          mpBallIndex = Number(msg.ballIndex);
          currentOver = Number(msg.over);
          ballInOver = Number(msg.ballInOver);
          if (ballInOver === 1 && currentOver > 1) drsState = createInitialDrsState();
          lastDrsOutcome = null;
          sideSwitchNotice = msg.switchNotice ? `Bowler switches to ${msg.bowlingSide} the wicket!` : '';
          const gen = generateDelivery({
            seed: Number(msg.ballSeed),
            bowler: msg.bowler as DeliveryParams['bowler'],
            bowlingSide: msg.bowlingSide as DeliveryParams['bowlingSide'],
            batsmanHand: msg.batsmanHand as DeliveryParams['batsmanHand'],
            conditions: matchSettings.conditions,
            pitch: matchSettings.pitch,
            format: matchSettings.format,
            difficulty: 'realistic',
            forcedTarget: (msg.target as LbwTruth | undefined) ?? undefined,
            callMode: (msg.callMode as CallMode | undefined) ?? matchSettings.callMode ?? 'lbw_wides',
          });
          currentParams = gen.params;
          currentStats = computeDeliveryStats(gen.params, gen.simulation);
          if (ballInOver === 1) {
            overBalls = [];
            sideSwitchNotice = `Over ${currentOver}: ${gen.params.bowler.name} — ${bowlerTypeLabel(gen.params.bowler)}, ${gen.params.bowlingSide} the wicket`;
          }
          rememberBall(gen.params, gen.simulation);
          currentVerdict = gen.verdict;
          uiState = 'bowling';
          renderHud();
          scene.startDelivery(currentParams, gen.simulation);
        } else if (t === 'waiting_over') {
          clearMpNextCountdown();
          mpOverDeadlineAt = Number(msg.overDeadlineAt ?? mpOverDeadlineAt);
          uiState = 'mp_waiting_over';
          renderHud();
        } else if (t === 'over_ended') {
          clearMpNextCountdown();
          stopDecisionTimer();
          if (uiState === 'bowling' || uiState === 'appeal' || uiState === 'deciding' || uiState === 'replay') {
            scene.abortToIdle();
          }
          const skew = typeof msg.serverNow === 'number' ? msg.serverNow - Date.now() : 0;
          mpCompletedOver = Number(msg.completedOver ?? currentOver);
          mpNextOver = Number(msg.nextOver ?? currentOver + 1);
          mpNextOverAt = (typeof msg.nextOverAt === 'number' ? msg.nextOverAt : Date.now() + 4000) - skew;
          uiState = 'mp_over_break';
          window.clearInterval(mpOverBreakTimer);
          mpOverBreakTimer = window.setInterval(() => {
            if (uiState === 'mp_over_break') renderHud();
            else {
              window.clearInterval(mpOverBreakTimer);
              mpOverBreakTimer = 0;
            }
          }, 250);
          renderHud();
        } else if (t === 'over_deadline' || t === 'your_ball_outcome') {
          if (typeof msg.overDeadlineAt === 'number' && msg.overDeadlineAt > mpOverDeadlineAt) {
            mpOverDeadlineAt = msg.overDeadlineAt;
          }
        } else if (t === 'leaderboard') {
          mpPlayers = (msg.players as MpPlayerSummary[]) ?? mpPlayers;
          if (uiState !== 'drs_intro' && uiState !== 'replay') {
            mpVisiblePlayers = mpPlayers;
            renderHud();
          }
        } else if (t === 'match_end') {
          clearMpNextCountdown();
          window.clearInterval(mpOverTimer);
          window.clearInterval(mpOverBreakTimer);
          mpOverTimer = 0;
          mpOverBreakTimer = 0;
          mpNextOverAt = 0;
          mpStandings = (msg.standings as MpPlayerSummary[]) ?? [];
          // In Time Attack, if the user already chose a decision (playing DRS intro / replay),
          // finish that replay to declare the result & points before showing final standings.
          if (mpMode === 'time_attack' && (uiState === 'drs_intro' || uiState === 'replay')) {
            mpMatchEndPending = true;
            renderHud();
            return;
          }
          if (mpMode === 'time_attack' && (uiState === 'bowling' || uiState === 'appeal' || uiState === 'deciding')) {
            stopDecisionTimer();
            scene.abortToIdle();
          }
          mpMatchEndPending = false;
          uiState = 'match_over';
          renderHud();
        }
      };
    },
    onSettingsChange: (s) => {
      appSettings = s;
      audio.setVolumes(s.masterVol, s.crowdVol, s.sfxVol, s.muted);
      qualityManager.setSetting(s.quality);
      renderHud();
    },
  },
  appSettings
);

function startMatch(settings: MatchSettings, forcedSeed?: number): void {
  void NativeBridge.setKeepAwake(true);
  matchSettings = settings;
  matchSeed = forcedSeed ?? Math.floor(Date.now() % 1000000);
  if (forcedSeed === undefined && import.meta.env.DEV) {
    const forced = new URLSearchParams(location.search).get('seed');
    if (forced) matchSeed = Number(forced);
  }
  currentOver = 1;
  ballInOver = 0;
  totalPoints = 0;
  pendingHudSnapshot = null;
  ballsJudged = 0;
  legalBallsJudged = 0;
  repeatBallForWide = false;
  correctCount = 0;
  fastCorrectCount = 0;
  currentStreak = 0;
  streakLives = 0;
  streakLifeBurned = false;
  livesBurntCount = 0;
  multiplierStreak = 0;
  showLifeEarnedAnim = false;
  showLifeBurnedAnim = false;
  streak10Shown = false;
  streakResumedOnce = false;
  showStreak10Popup = false;
  window.clearTimeout(lifeEarnedTimer);
  streakSubmitted = false;
  streakPeriod = 'daily';
  streakLbPitch = settings.pitch;
  streakEntries = [];
  streakMyBest = null;
  lastSavedStreakId = null;
  drsState = createInitialDrsState();
  lastSpeedKmh = null;
  overPlan = planOver(hashSeed(matchSeed, currentOver));
  showScoringPopup = !mpActive;
  hideResultCard = false;
  scene.setResultOrbitEnabled(!mpActive);
  uiState = 'ready';
  scene.applyMatchEnvironment(settings.conditions, settings.pitch, settings.format);
  scene.setCameraView(settings.camera);
  renderHud();
}

/** Stop everything about the current match and show the home screen. */
function leaveMatch(): void {
  activeDailyChallenge = null;
  dailyCompleted = false;
  localStorage.removeItem(ACTIVE_STREAK_KEY);
  pendingHudSnapshot = null;
  showScoringPopup = false;
  showLifeEarnedAnim = false;
  showLifeBurnedAnim = false;
  streak10Shown = false;
  streakResumedOnce = false;
  showStreak10Popup = false;
  window.clearTimeout(lifeEarnedTimer);
  window.clearInterval(mpLobbyTimer);
  window.clearInterval(mpOverTimer);
  window.clearInterval(mpOverBreakTimer);
  mpOverTimer = 0;
  mpOverBreakTimer = 0;
  mpNextOverAt = 0;
  mpOverDeadlineAt = 0;
  mpRoomCode = '';
  mpMyId = '';
  mpLobby = null;
  stopDecisionTimer();
  clearMpNextCountdown();
  if (mpActive) {
    mpClient?.close();
    mpClient = null;
    mpActive = false;
    mpMode = 'overs';
    mpMatchDeadlineAt = 0;
    mpMatchEndPending = false;
  }
  scene.abortToIdle();
  uiState = 'ready';
  void NativeBridge.setKeepAwake(false);
  menu.show('home');
}

/** Home button: confirm while a match is in progress (the decision clock is paused meanwhile). */
function goHome(): void {
  audio.unlock();
  audio.playUiClick();
  let question = '';
  if (uiState !== 'match_over') {
    question = mpActive
      ? 'Leave this multiplayer match and go to the home screen?'
      : activeCareerAssignment
        ? 'Go to the home screen? Career progress is saved up to the last completed ball.'
        : 'Go to the home screen? This Quick Play match will end.';
  }
  if (question) {
    const t0 = performance.now();
    scene.setPaused(true);
    const ok = confirm(question);
    scene.setPaused(false);
    // the dialog's time doesn't count against the umpire
    decisionStartMs += performance.now() - t0;
    if (!ok) {
      if (uiState === 'deciding') {
        const remMs = Math.max(0, activeDecisionLimit() * 1000 - (performance.now() - decisionStartMs));
        window.clearTimeout(decisionTimeoutId);
        decisionTimeoutId = window.setTimeout(() => {
          if (uiState === 'deciding') submitDecision(null, activeDecisionLimit());
        }, remMs);
      }
      return;
    }
  }
  leaveMatch();
}

function activeDecisionLimit(): number {
  if (activeDailyChallenge?.decisionLimitSec) return activeDailyChallenge.decisionLimitSec;
  return matchSettings.streakMode && streakLifeBurned ? 1.5 : DECISION_TIME_LIMIT;
}

function startDecisionTimer(): void {
  showScoringPopup = false;
  stopDecisionTimer();
  const limit = activeDecisionLimit();
  const urgentAt = limit <= 1.5 ? 1.0 : 1.5;
  decisionTimeoutId = window.setTimeout(() => {
    if (uiState === 'deciding') submitDecision(null, limit);
  }, limit * 1000);
  const tick = () => {
    if (uiState !== 'deciding') return;
    const elapsed = (performance.now() - decisionStartMs) / 1000;
    const remaining = Math.max(0, limit - elapsed);
    if (remaining <= 0) {
      submitDecision(null, limit);
      return;
    }
    const timerEl = document.getElementById('timer-val');
    const ringEl = document.getElementById('timer-ring');
    if (timerEl) timerEl.textContent = remaining.toFixed(1);
    scene.updateScoreboard(overBallText(), totalPoints, remaining, lastSpeedKmh);
    if (ringEl) ringEl.classList.toggle('urgent', remaining <= urgentAt);
    if (remaining <= urgentAt && Math.ceil(remaining) < lastTickSec) {
      lastTickSec = Math.ceil(remaining);
      audio.playTimerTick();
    }
    decisionTimerRaf = requestAnimationFrame(tick);
  };
  renderHud();
  decisionTimerRaf = requestAnimationFrame(tick);
}

function bowlNextBall(): void {
  showScoringPopup = false;
  hideResultCard = false;
  audio.unlock();
  audio.playUiClick();

  const dailyBallLimit = Boolean(activeDailyChallenge && !matchSettings.streakMode);
  const totalBalls = dailyBallLimit ? activeDailyChallenge!.maxBalls : matchSettings.overs * 6;
  const countedBalls = dailyBallLimit ? ballsJudged : legalBallsJudged;
  if (!matchSettings.streakMode && countedBalls >= totalBalls) {
    uiState = 'match_over';
    renderHud();
    return;
  }

  // End of an over: show the next bowler's type first, then bowl on the next tap
  if (ballInOver >= 6 && !repeatBallForWide && uiState === 'result') {
    uiState = 'ready';
    scene.clearOverSummary();
    renderHud();
    return;
  }

  const wasWideRepeat = repeatBallForWide;
  repeatBallForWide = false;
  if (!wasWideRepeat) {
    ballInOver++;
  }
  if (ballInOver > 6) {
    currentOver++;
    ballInOver = 1;
    overPlan = planOver(hashSeed(matchSeed, currentOver));
    drsState = createInitialDrsState();
  }
  if (ballInOver === 1 && !wasWideRepeat) overBalls = [];
  lastDrsOutcome = null;

  const swapped = overPlan.switchAtBall !== null && ballInOver >= overPlan.switchAtBall;
  const bowlingSide = swapped
    ? overPlan.initialSide === 'over'
      ? 'around'
      : 'over'
    : overPlan.initialSide;

  sideSwitchNotice =
    wasWideRepeat
      ? dailyBallLimit
        ? 'Wide — counts toward ball limit!'
        : 'Wide — extra ball to be bowled!'
      : overPlan.switchAtBall === ballInOver
        ? `Bowler switches to ${bowlingSide} the wicket!`
        : '';

  let activeBowler = overPlan.bowler;
  if (activeDailyChallenge && (activeDailyChallenge.bowlerFilter !== 'all' || activeDailyChallenge.bowlerArmFilter)) {
    const pool = BOWLER_POOL.filter((b) => {
      if (activeDailyChallenge!.bowlerFilter === 'spin' && !b.isSpinner) return false;
      if (activeDailyChallenge!.bowlerFilter === 'seam' && b.isSpinner) return false;
      if (activeDailyChallenge!.bowlerArmFilter && b.arm !== activeDailyChallenge!.bowlerArmFilter) return false;
      return true;
    });
    if (pool.length > 0) {
      activeBowler = pool[(currentOver + ballInOver) % pool.length];
    }
  }

  const seed = hashSeed(matchSeed, currentOver, ballInOver, ballsJudged);
  const generated = generateDelivery({
    seed,
    bowler: activeBowler,
    bowlingSide,
    batsmanHand: overPlan.batsmanHand,
    conditions: matchSettings.conditions,
    pitch: matchSettings.pitch,
    format: matchSettings.format,
    difficulty: matchSettings.difficulty,
    forcedTarget: targetForBall(overPlan, ballInOver, matchSettings.difficulty),
    callMode: matchSettings.callMode ?? 'lbw_only',
    tighterCalls: Boolean(matchSettings.streakMode && currentStreak >= 10),
    testDay: matchSettings.testDay,
    ballAge: matchSettings.ballAge,
  });
  currentParams = generated.params;
  currentStats = computeDeliveryStats(generated.params, generated.simulation);
  rememberBall(generated.params, generated.simulation);
  currentVerdict = generated.verdict;

  uiState = 'bowling';
  renderHud();
  scene.startDelivery(currentParams, generated.simulation);
}

async function persistAfterBall(
  correct: boolean,
  points: number,
  elapsed: number,
  overturned: boolean,
  matchCompleted: boolean
): Promise<void> {
  if (!menu.getUser() || !currentVerdict) return;
  try {
    await ApiClient.recordBallStat({
      correct,
      points,
      decisionTime: elapsed,
      truth: currentVerdict.truth,
      overturned,
      pitch: matchSettings.pitch,
      conditions: matchSettings.conditions,
      matchCompleted,
      matchPoints: totalPoints,
    });

    if (activeCareerAssignment) {
      const save = menu.getCareerSave() ?? createInitialCareerSave();
      if (matchCompleted) {
        const acc = ballsJudged > 0 ? Math.round((correctCount / ballsJudged) * 100) : 0;
        const passed = acc >= activeCareerAssignment.requiredAccuracy;
        if (passed && !save.completedAssignments.includes(activeCareerAssignment.id)) {
          save.completedAssignments.push(activeCareerAssignment.id);
          save.umpireRating += 50;
          const tiers: CareerTier[] = ['Club', 'Domestic', 'International', 'Elite Panel'];
          const completedInTier = CAREER_ASSIGNMENTS.filter(
            (a) => a.tier === activeCareerAssignment!.tier && save.completedAssignments.includes(a.id)
          ).length;
          if (completedInTier >= 4 && save.tierIndex < tiers.length - 1) {
            save.tierIndex++;
          }
          if (!save.unlockedVenues.includes(activeCareerAssignment.venue)) {
            save.unlockedVenues.push(activeCareerAssignment.venue);
          }
        }
        save.activeMatch = null;
      } else {
        save.activeMatch = {
          assignmentId: activeCareerAssignment.id,
          seed: matchSeed,
          over: currentOver,
          ballInOver,
          points: totalPoints,
          correct: correctCount,
          ballsJudged,
          battingReviews: drsState.battingReviews,
          fieldingReviews: drsState.fieldingReviews,
        };
      }
      menu.setCareerSave(save);
      await ApiClient.saveCareer(save);
    }
  } catch (err) {
    console.warn('Persist error:', err);
  }
}

function submitDecision(decision: UmpireDecision | null, overrideTime?: number): void {
  if (uiState !== 'deciding' || !currentVerdict || !currentParams) return;
  stopDecisionTimer();

  const limit = activeDecisionLimit();
  const rawElapsed =
    overrideTime !== undefined
      ? overrideTime
      : (performance.now() - decisionStartMs) / 1000;
  // Allow a tiny 50ms frame/event-loop grace if the player clicked while the button was still active
  if (overrideTime === undefined && rawElapsed > limit + 0.05) {
    submitDecision(null, limit);
    return;
  }
  const elapsed = Math.min(limit, Math.max(0, rawElapsed));
  pendingHudSnapshot = {
    drsLeft: Math.min(drsState.battingReviews, drsState.fieldingReviews),
    lives: streakLives,
    lifeBurned: streakLifeBurned,
    fastCorrect: fastCorrectCount,
    legalBalls: legalBallsJudged,
  };

  const skipOver2EarlyDrs =
    matchSettings.streakMode &&
    !activeDailyChallenge?.drsLivesEnabled &&
    currentOver === 2 &&
    ballInOver <= 3 &&
    currentStreak < 10;
  const drs = skipOver2EarlyDrs
    ? {
        reviewed: false,
        reviewingTeam: null,
        banner: null,
        overturned: false,
        nextDrsState: drsState,
      }
    : resolveDRS({
        seed: currentParams.seed,
        decision,
        verdict: currentVerdict,
        drsState,
        maxMargin: matchSettings.streakMode && streakLives > 0 ? 0.05 : undefined,
      });
  drsState = drs.nextDrsState;
  lastDrsOutcome = drs;

  const res = scoreDecision(decision, elapsed, currentVerdict.truth, drs);
  ballsJudged++;
  if (currentVerdict.truth === 'WIDE') {
    repeatBallForWide = true;
  } else {
    repeatBallForWide = false;
    legalBallsJudged++;
  }
  let earnedPoints = res.points;
  let lifeEarnedThisBall = false;
  let lifeBurnedThisBall = false;
  let streak10Unlocked = false;
  if (res.correct) {
    correctCount++;
    if (elapsed <= FAST_DECISION_THRESHOLD) {
      fastCorrectCount++;
    }
    if (matchSettings.streakMode) {
      currentStreak++;
      multiplierStreak++;
      earnedPoints = scoreStreakBall(res.points, multiplierStreak);
      const canEarnLife = activeDailyChallenge
        ? Boolean(activeDailyChallenge.drsLivesEnabled)
        : currentStreak >= 10;
      if (canEarnLife && streakLives < 1 && drs.reviewed && drs.banner === 'Decision stands') {
        streakLives++;
        lifeEarnedThisBall = true;
      }
      if (!activeDailyChallenge && !streak10Shown && currentStreak >= 10) {
        streak10Shown = true;
        streak10Unlocked = true;
      }
    }
  } else if (matchSettings.streakMode) {
    if (streakLives > 0 && !drs.overturned) {
      streakLives--;
      streakLifeBurned = true;
      livesBurntCount++;
      multiplierStreak = 0;
      lifeBurnedThisBall = true;
      earnedPoints = -10;
    } else {
      const key = `howzat_guest_best_streak_${matchSettings.pitch}`;
      const prevBest = Number(localStorage.getItem(key) || '0');
      if (currentStreak > prevBest) {
        localStorage.setItem(key, String(currentStreak));
      }
    }
  }
  const prevTotal = totalPoints;
  totalPoints = Math.max(0, totalPoints + earnedPoints);
  pendingReplayPoints = totalPoints - prevTotal;
  pendingReplayCorrect = res.correct;
  // No beep on the umpire's call: the crowd reacts to the decision instead

  const dailyBallLimit = Boolean(activeDailyChallenge && !matchSettings.streakMode);
  const totalBalls = activeDailyChallenge ? activeDailyChallenge.maxBalls : matchSettings.overs * 6;
  const countedBalls = dailyBallLimit ? ballsJudged : legalBallsJudged;
  let matchCompleted = matchSettings.streakMode ? (!res.correct && !lifeBurnedThisBall) : countedBalls >= totalBalls;
  if (activeDailyChallenge) {
    const wrongCount = ballsJudged - correctCount;
    const tooManyWrong =
      activeDailyChallenge.maxWrong !== undefined && wrongCount > activeDailyChallenge.maxWrong;
    const drsFailed = Boolean(activeDailyChallenge.failOnOverturnedDrs && drs.overturned);
    const goalMet =
      !tooManyWrong &&
      !drsFailed &&
      (activeDailyChallenge.goalType === 'points'
        ? totalPoints >= activeDailyChallenge.goalValue
        : activeDailyChallenge.goalType === 'streak'
          ? currentStreak >= activeDailyChallenge.goalValue
          : activeDailyChallenge.goalType === 'fastCalls'
            ? fastCorrectCount >= activeDailyChallenge.goalValue
            : correctCount >= activeDailyChallenge.goalValue);
    if (tooManyWrong || drsFailed) {
      dailyCompleted = false;
      matchCompleted = true;
    } else if (goalMet) {
      dailyCompleted = true;
      matchCompleted = true;
      if (!dailySubmitted) {
        dailySubmitted = true;
        const uid = menu.getUser()?.id ?? null;
        localStorage.setItem(dailyDoneKey(activeDailyChallenge.dateKey, uid), '1');
        localStorage.setItem(
          dailyDoneInfoKey(activeDailyChallenge.dateKey, uid),
          JSON.stringify({
            name: dailyPlayerName,
            points: totalPoints,
            streak: currentStreak,
            ballsJudged,
            completedAt: new Date().toISOString(),
          })
        );
        void ApiClient.submitDailyCompletion({
          dateKey: activeDailyChallenge.dateKey,
          clientId: getClientId(),
          name: dailyPlayerName,
          points: totalPoints,
          streak: currentStreak,
          ballsJudged,
          isGuest: !menu.getUser(),
        });
      }
    }
  }
  if (!activeDailyChallenge && !mpActive && matchSettings.streakMode) {
    if (matchCompleted) {
      localStorage.removeItem(ACTIVE_STREAK_KEY);
  pendingHudSnapshot = null;
    } else if (!streakResumedOnce && currentStreak >= MIN_RESUME_STREAK) {
      try {
        const payload = {
          settings: matchSettings,
          seed: matchSeed,
          over: currentOver,
          ballInOver,
          points: totalPoints,
          correct: correctCount,
          ballsJudged,
          legalBallsJudged,
          currentStreak,
          multiplierStreak,
          streakLives,
          streakLifeBurned,
          livesBurntCount,
          streak10Shown,
          drsState,
        };
        localStorage.setItem(
          ACTIVE_STREAK_KEY,
          JSON.stringify({ ...payload, sig: computeStreakSaveSig(payload) })
        );
      } catch {
        // ignore storage quota errors
      }
    }
  }
  if (mpActive && mpClient) {
    mpClient.sendDecision(mpBallIndex, decision, elapsed);
  } else {
    void persistAfterBall(res.correct, earnedPoints, elapsed, drs.overturned, matchCompleted);
  }
  if (matchSettings.streakMode && matchCompleted && currentStreak === 0) {
    void loadStreakLeaderboard(streakPeriod, streakLbPitch);
  }

  const statusLabel = res.timedOut
    ? `TIME OUT (${earnedPoints} pts)`
    : drs.overturned
      ? `OVERTURNED BY DRS (${earnedPoints} pts)`
      : res.correct
        ? `CORRECT (+${earnedPoints} pts${res.reviewAdjust > 0 ? `, incl. +${res.reviewAdjust} review stood` : ''})`
        : `WRONG (${earnedPoints} pts)`;

  const pitchClass = currentVerdict.pitching === 'outside_leg' ? 'drs-green' : 'drs-red';
  const impactClass =
    currentVerdict.impact === 'in_line' || (currentVerdict.impact === 'outside_off' && !currentVerdict.shotOffered)
      ? 'drs-red'
      : currentVerdict.impact === 'umpires_call'
        ? 'drs-amber'
        : 'drs-green';
  const wicketsClass =
    currentVerdict.wickets === 'hitting' ? 'drs-red' : currentVerdict.wickets === 'umpires_call' ? 'drs-amber' : 'drs-green';
  const fmtZone = (z: string) => z.replace('_', ' ').toUpperCase();
  const impactText =
    currentVerdict.impact === 'outside_off' && !currentVerdict.shotOffered
      ? 'NO SHOT · OFF'
      : fmtZone(currentVerdict.impact);

  const drsPanelsHtml = drs.reviewed
    ? `
      <div class="drs-panels">
        <div class="drs-panel ${pitchClass}">
          <div class="drs-panel-label">Pitching</div>
          <div class="drs-panel-val">${fmtZone(currentVerdict.pitching)}</div>
        </div>
        <div class="drs-panel ${impactClass}">
          <div class="drs-panel-label">Impact</div>
          <div class="drs-panel-val">${impactText}</div>
        </div>
        <div class="drs-panel ${wicketsClass}">
          <div class="drs-panel-label">Wickets</div>
          <div class="drs-panel-val">${fmtZone(currentVerdict.wickets)}</div>
        </div>
      </div>
      <div style="margin-top:4px;font-weight:800;font-size:16px;color:#b45309;">${drs.banner}</div>
    `
    : '';

  const lifeNoteHtml = lifeEarnedThisBall
    ? `<div style="font-size:13px;font-weight:800;color:#15803d;margin-top:4px;">❤️ +1 Life Earned via DRS! (${streakLives} ${streakLives === 1 ? 'life' : 'lives'})</div>`
    : lifeBurnedThisBall
      ? `<div style="font-size:13px;font-weight:800;color:#b45309;margin-top:4px;">💔 Life Burned! (${earnedPoints} pts · ${streakLives} left · 1.5s timer active · Points multiplier reset to 1x)</div>`
      : '';

  lastResultHtml = `
    <div class="result-card">
      <div style="font-size:20px;font-weight:800;margin-bottom:6px;color:${res.correct ? '#15803d' : '#b91c1c'}">${statusLabel}</div>
      <div style="font-size:14px;opacity:0.9;margin-bottom:6px;">${currentVerdict.reason}</div>
      <div style="font-size:12px;opacity:0.75;">Decision time: ${elapsed.toFixed(2)}s</div>
      ${lifeNoteHtml}
      ${movementHtml()}
      ${drsPanelsHtml}
    </div>
  `;

  const startReplayPhase = () => {
    if (uiState !== 'drs_intro' && uiState !== 'deciding') return; // left the match meanwhile
    uiState = 'replay';
    renderHud();
    scene.startReplay(currentVerdict!, () => {
      pendingReplayPoints = 0;
      pendingReplayCorrect = null;
      pendingHudSnapshot = null;
      audio.playResultStinger(res.correct);
      if (mpActive) {
        uiState = 'result';
        mpVisiblePlayers = mpMatchEndPending && mpStandings.length > 0 ? mpStandings : mpPlayers;
        mpClient?.sendReplayDone(mpBallIndex);
        startMpNextCountdown();
        renderHud();
      } else {
        uiState = matchCompleted ? 'match_over' : 'result';
        if ((lifeEarnedThisBall || lifeBurnedThisBall) && uiState === 'result') {
          showLifeEarnedAnim = lifeEarnedThisBall;
          showLifeBurnedAnim = lifeBurnedThisBall;
          window.clearTimeout(lifeEarnedTimer);
          lifeEarnedTimer = window.setTimeout(() => {
            showLifeEarnedAnim = false;
            showLifeBurnedAnim = false;
            if (streak10Unlocked && uiState === 'result') showStreak10Popup = true;
            if (uiState === 'result') renderHud();
          }, 1300);
        } else if (streak10Unlocked && uiState === 'result') {
          showStreak10Popup = true;
        }
        renderHud();
      }
    }, mpActive && mpMode === 'time_attack' ? 0.5 : 0.4);
  };

  if (drs.reviewed) {
    uiState = 'drs_intro';
    renderHud();
    setTimeout(startReplayPhase, 1200);
  } else {
    startReplayPhase();
  }
}

let currentStats: DeliveryStats | null = null;
let lastSpeedKmh: number | null = null;


/** Speed + movement in degrees (shown once the decision has been made). */
function movementHtml(): string {
  if (!currentStats) return '';
  const s = currentStats;
  const air = s.fullToss ? `${s.airLabel} ${formatMovement(s.airDeg)} (full toss)` : `${s.airLabel} ${formatMovement(s.airDeg)}`;
  const pitch = s.fullToss ? '' : ` · ${s.pitchLabel} ${formatMovement(s.pitchDeg)} · Bounce ${s.bounceDeg.toFixed(1)}°`;
  const kind = currentParams?.variation ? `${currentParams.variation} · ${currentParams.lengthLabel ?? ''} · ` : '';
  return `<div class="delivery-stats">${kind}${s.speedKmh.toFixed(1)} km/h · ${air}${pitch}</div>`;
}

function rememberBall(params: DeliveryParams, sim: SimulationResult): void {
  overBalls.push({
    samples: sim.samples.filter((x) => x.t <= sim.impactTime + 1e-4),
    label: `${params.variation ?? 'Ball'} · ${params.lengthLabel ?? ''}`,
  });
}

const OVER_COLORS = ['#f8fafc', '#facc15', '#38bdf8', '#f472b6', '#4ade80', '#fb923c'];

/** Bowler for the over about to start (null mid-over). */
function upcomingOver(): { over: number; plan: OverPlan } | null {
  const dailyBallLimit = Boolean(activeDailyChallenge && !matchSettings.streakMode);
  const totalBalls = dailyBallLimit ? activeDailyChallenge!.maxBalls : matchSettings.overs * 6;
  const countedBalls = dailyBallLimit ? ballsJudged : legalBallsJudged;
  if (!matchSettings.streakMode && countedBalls >= totalBalls) return null;
  if (ballInOver === 0) return { over: currentOver, plan: overPlan };
  if (ballInOver >= 6 && !repeatBallForWide) return { over: currentOver + 1, plan: planOver(hashSeed(matchSeed, currentOver + 1)) };
  return null;
}

async function loadStreakLeaderboard(
  period: LeaderboardPeriod = streakPeriod,
  pitch: PitchType = streakLbPitch
): Promise<void> {
  streakPeriod = period;
  streakLbPitch = pitch;
  streakLoading = true;
  renderHud();
  try {
    const res = await ApiClient.getStreakLeaderboard(period, pitch);
    streakEntries = res.entries;
    streakMyBest = res.myBest ?? null;
  } catch {
    streakEntries = [];
    streakMyBest = null;
  }
  streakLoading = false;
  renderHud();
}

const GAME_SHARE_URL = 'https://howzat-umpire-sid.cloud.run/';

function buildShareResultText(): string {
  const acc = ballsJudged > 0 ? Math.round((correctCount / ballsJudged) * 100) : 0;

  if (activeDailyChallenge) {
    const status = dailyCompleted ? '🎉 Completed' : '❌ Failed';
    return ` ${GAME_SHARE_URL}\n🏏 Howzat Daily (${activeDailyChallenge.dateKey})\n${status} · ${correctCount}/${ballsJudged} (${acc}%) · ${totalPoints} pts`;
  }
  const pitchLabel = matchSettings.pitch.charAt(0).toUpperCase() + matchSettings.pitch.slice(1);
  return ` ${GAME_SHARE_URL}\n🏏 Howzat Streak (${pitchLabel} Pitch)\n🔥 Streak: ${currentStreak} · ${totalPoints} pts`;
}

function overIntroHtml(): string {
  const up = upcomingOver();
  if (!up) return '';
  const b = up.plan.bowler;
  const hand = up.plan.batsmanHand === 'right' ? 'right-handed' : 'left-handed';
  return `<div class="over-intro">
    <div class="over-intro-k">Over ${up.over}</div>
    <div class="over-intro-name">${b.name}</div>
    <div class="over-intro-type">${bowlerTypeLabel(b)}</div>
    <div class="over-intro-sub">${up.plan.initialSide} the wicket · to a ${hand} batsman</div>
  </div>`;
}

function overBallText(): string {
  const hidePending = uiState === 'drs_intro' || uiState === 'replay';
  const completedLegal =
    hidePending && !repeatBallForWide ? Math.max(0, legalBallsJudged - 1) : legalBallsJudged;
  const oversDone = Math.floor(completedLegal / 6);
  const ballsDone = completedLegal % 6;
  if (activeDailyChallenge && !matchSettings.streakMode) {
    const shownJudged = hidePending && pendingReplayCorrect !== null ? Math.max(0, ballsJudged - 1) : ballsJudged;
    const wides = Math.max(0, shownJudged - completedLegal);
    if (wides > 0) return `${oversDone}.${ballsDone} + ${wides}w`;
  }
  return `${oversDone}.${ballsDone}`;
}

function scoringPopupHtml(): string {
  if (activeDailyChallenge) {
    const baseBowlerRule =
      activeDailyChallenge.bowlerFilter === 'spin'
        ? 'Spinners only'
        : activeDailyChallenge.bowlerFilter === 'seam'
          ? 'Seamers only'
          : 'All bowlers';
    const bowlerRule = activeDailyChallenge.bowlerArmFilter
      ? `${activeDailyChallenge.bowlerArmFilter === 'left' ? 'Left-arm' : 'Right-arm'} · ${baseBowlerRule}`
      : baseBowlerRule;
    const limitSec = activeDailyChallenge.decisionLimitSec ?? DECISION_TIME_LIMIT;
    const dayInfo = activeDailyChallenge.testDay ? ` · Day ${activeDailyChallenge.testDay}` : '';
    const ballInfo = activeDailyChallenge.ballAge ? ` · ${activeDailyChallenge.ballAge.toUpperCase()} ball` : '';
    const viewRule = activeDailyChallenge.cameraLock
      ? `<li><strong>Camera View:</strong> Locked to <strong>${activeDailyChallenge.cameraLock.toUpperCase()}</strong> view.</li>`
      : '';
    const wrongRule =
      activeDailyChallenge.maxWrong !== undefined
        ? `<li><strong>Mistake Limit:</strong> Max <strong>${activeDailyChallenge.maxWrong}</strong> wrong call${activeDailyChallenge.maxWrong === 1 ? '' : 's'} allowed.</li>`
        : '';
    const drsFailRule = activeDailyChallenge.failOnOverturnedDrs
      ? '<li><strong>DRS Rule:</strong> Any overturned DRS ends the challenge immediately.</li>'
      : '';
    const lifeRule = activeDailyChallenge.streakMode
      ? activeDailyChallenge.drsLivesEnabled
        ? '<li><strong>DRS Lives:</strong> Unlocked from Ball 1 — successful DRS (excluding <em>Umpire\'s call</em>) awards <strong>+1 life</strong> (max 1). Overturned DRS ends the challenge.</li>'
        : '<li><strong>Sudden Death:</strong> No DRS lives — one wrong call or overturned DRS ends the challenge.</li>'
      : '';
    return `
      <div class="result-card" style="max-width:340px;text-align:left;pointer-events:auto;">
        <div style="font-size:18px;font-weight:900;margin-bottom:6px;text-align:center;">${CAL_19_SVG} Daily: ${activeDailyChallenge.title}</div>
        <ul style="margin:0 0 10px 18px;padding:0;font-size:13px;line-height:1.45;">
          <li><strong>Today's Goal:</strong> ${activeDailyChallenge.description}</li>
          <li><strong>Conditions:</strong> ${activeDailyChallenge.pitch.toUpperCase()} pitch · ${activeDailyChallenge.conditions.toUpperCase()} · ${bowlerRule}${dayInfo}${ballInfo}</li>
          <li><strong>${activeDailyChallenge.goalType === 'streak' ? 'Timer' : 'Limit'}:</strong> ${activeDailyChallenge.goalType === 'streak' ? '' : `${activeDailyChallenge.maxBalls} balls (incl. wides) · `}<strong>${limitSec.toFixed(1)}s</strong> per decision</li>
          ${viewRule}
          ${wrongRule}
          ${drsFailRule}
          ${lifeRule}
          <li><strong>Scoring:</strong> Fast (&le; ${FAST_DECISION_THRESHOLD.toFixed(1)}s) +5 pts · Standard +3 pts · DRS stands +2 / overturned -2</li>
        </ul>
        <button id="btn-close-scoring" class="btn btn-primary" style="width:100%;padding:8px 14px;font-size:14px;">Got it</button>
      </div>
    `;
  }
  const modeLabel = mpActive
    ? 'Multiplayer'
    : matchSettings.streakMode
      ? 'Streak Challenge'
      : 'Quick Play';
  const streakLine = matchSettings.streakMode
    ? `<li><strong>Streak Multiplier:</strong> Up to <strong>3x</strong> (+0.5x every 3 correct).</li>
       <li><strong>DRS Lives:</strong> After streak <strong>10</strong>, each successful DRS (excluding <em>Umpire's call</em>) awards <strong>+1 life</strong> (max <strong>1</strong> life at a time). Burning a life deducts <strong>10 pts</strong>, saves your streak, resets points multiplier to <strong>1x</strong>, and locks timer to <strong>1.5s</strong> (5 pts/call) for the rest of the run.</li>
       <li><strong>Overturned DRS:</strong> Ends your streak immediately.</li>
       <li><strong>Crash Recovery:</strong> Streaks of <strong>${MIN_RESUME_STREAK}+</strong> can be resumed <strong>once</strong> per run from the Home screen if your browser reloads.</li>`
    : '';
  const mpLine = mpActive
    ? `<li><strong>Multiplayer Over Limit:</strong> <strong>60s per over</strong> (+10s per wide) — unfinished balls are forfeited (0 pts). Wait only after each over!</li>`
    : '';
  return `
    <div class="result-card" style="max-width:340px;text-align:left;pointer-events:auto;">
      <div style="font-size:18px;font-weight:900;margin-bottom:6px;text-align:center;">📋 ${modeLabel} Scoring</div>
      <ul style="margin:0 0 10px 18px;padding:0;font-size:13px;line-height:1.45;">
        <li><strong>Fast Call (&le; ${FAST_DECISION_THRESHOLD.toFixed(1)}s):</strong> +5 pts</li>
        <li><strong>Standard Call (${FAST_DECISION_THRESHOLD.toFixed(1)}s – ${DECISION_TIME_LIMIT.toFixed(1)}s):</strong> +3 pts</li>
        <li><strong>Wrong / Time Out:</strong> 0 pts</li>
        <li><strong>DRS Review:</strong> +2 pts if stands · -2 pts if overturned</li>
        ${streakLine}
        ${mpLine}
        ${mpActive ? '' : '<li><strong>360° Trajectory View:</strong> After replay, drag the screen to rotate around the ball path.</li>'}
      </ul>
      <button id="btn-close-scoring" class="btn btn-primary" style="width:100%;padding:8px 14px;font-size:14px;">Got it</button>
    </div>
  `;
}

function renderHud(caption = ''): void {
  const hidePending = uiState === 'drs_intro' || uiState === 'replay';
  const snap = hidePending ? pendingHudSnapshot : null;
  const shownPoints = hidePending ? totalPoints - pendingReplayPoints : totalPoints;
  const shownJudged = hidePending && pendingReplayCorrect !== null ? Math.max(0, ballsJudged - 1) : ballsJudged;
  const shownCorrect = hidePending && pendingReplayCorrect === true ? Math.max(0, correctCount - 1) : correctCount;
  const shownStreak = hidePending && pendingReplayCorrect === true ? Math.max(0, currentStreak - 1) : currentStreak;
  const shownDrsLeft = snap ? snap.drsLeft : Math.min(drsState.battingReviews, drsState.fieldingReviews);
  const shownLives = snap ? snap.lives : streakLives;
  const shownLifeBurned = snap ? snap.lifeBurned : streakLifeBurned;
  const shownFastCorrect = snap ? snap.fastCorrect : fastCorrectCount;
  scene.updateScoreboard(overBallText(), shownPoints, uiState === 'deciding' ? activeDecisionLimit() : null, lastSpeedKmh);
  const accuracy = shownJudged > 0 ? Math.round((shownCorrect / shownJudged) * 100) : 0;
  const dailyBallLimit = Boolean(activeDailyChallenge && !matchSettings.streakMode);
  const totalBalls = activeDailyChallenge ? activeDailyChallenge.maxBalls : matchSettings.overs * 6;
  const ballsRemaining = Math.max(
    0,
    totalBalls - (dailyBallLimit ? shownJudged : (snap ? snap.legalBalls : legalBallsJudged))
  );
  const bowlerText = currentParams
    ? `${currentParams.bowler.name}, ${bowlerTypeLabel(currentParams.bowler)}, ${currentParams.bowlingSide} the wicket`
    : 'Ready at the crease';
  const speedText = lastSpeedKmh !== null ? ` &nbsp;|&nbsp; <strong>Last ball:</strong> ${lastSpeedKmh.toFixed(1)} km/h` : '';

  let centerHtml = '';
  if (contextLost) {
    centerHtml = `<div class="caption-banner">Restoring WebGL Context...</div>`;
  } else if (uiState === 'mp_lobby' && mpLobby) {
    const activePlayers = mpLobby.players.filter((p) => !p.disconnected);
    const now = Date.now();
    const timerMsg =
      activePlayers.length < 2
        ? mpLobby.soloCloseAt
          ? `Waiting for at least 2 players... (auto-closing in ${Math.max(0, Math.ceil((mpLobby.soloCloseAt - now) / 1000))}s)`
          : 'Waiting for at least 2 players...'
        : mpLobby.autoStartAt
          ? `Auto-starting in ${Math.max(0, Math.ceil((mpLobby.autoStartAt - now) / 1000))}s...`
          : 'Ready to start!';
    const visibleLobbyPlayers = mpLobbyExpanded ? mpLobby.players : mpLobby.players.slice(0, 3);
    const pList = visibleLobbyPlayers
      .map(
        (p, i) =>
          `<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid rgba(15,23,42,0.08);font-size:13px;">
            <span>${i + 1}. <strong>${p.name}</strong> ${p.id === mpLobby!.hostId ? '👑' : ''}</span>
            <span>${p.disconnected ? 'Disconnected' : 'Ready'}</span>
          </div>`
      )
      .join('');
    const lobbyToggleBtn =
      mpLobby.players.length > 3
        ? `<button id="btn-toggle-mp-lobby" style="margin-bottom:8px;padding:3px 10px;border-radius:6px;border:1px solid rgba(15,23,42,0.2);background:#e2e8f0;color:#0f172a;font-size:11px;font-weight:700;cursor:pointer;">${mpLobbyExpanded ? 'Minimize' : `Expand (${mpLobby.players.length})`}</button>`
        : '';
    centerHtml = `
      <div class="result-card" style="min-width:290px;pointer-events:auto;">
        <div style="font-size:20px;font-weight:900;margin-bottom:4px;">Room: ${mpLobby.code}</div>
        <div style="font-size:12px;opacity:0.8;margin-bottom:8px;">${mpLobby.settings.mode === 'time_attack' ? `⏱ Time Attack (${mpLobby.settings.durationMin === 5 ? 5 : 3} min) · ` : ''}Share code · ${activePlayers.length}/8 players</div>
        <div style="text-align:left;margin-bottom:6px;">${pList}</div>
        ${lobbyToggleBtn}
        <div style="font-size:13px;font-weight:700;color:${activePlayers.length < 2 ? '#b45309' : '#15803d'};">${timerMsg}</div>
      </div>
    `;
  } else if (uiState === 'mp_waiting_over') {
    const rem = Math.max(0, Math.ceil((mpOverDeadlineAt - Date.now()) / 1000));
    centerHtml = `
      <div class="result-card">
        <div style="font-size:19px;font-weight:900;margin-bottom:4px;">Over ${currentOver} Complete!</div>
        <div style="font-size:13px;opacity:0.85;">Waiting for other umpires... (${rem}s)</div>
      </div>
    `;
  } else if (uiState === 'mp_over_break') {
    const rem = Math.max(0, Math.ceil((mpNextOverAt - Date.now()) / 1000));
    centerHtml = `
      <div class="result-card">
        <div style="font-size:19px;font-weight:900;margin-bottom:4px;">Over ${mpCompletedOver} Ended!</div>
        <div style="font-size:13px;opacity:0.85;">Starting new over (${mpNextOver}/${matchSettings.overs}) in ${rem}s...</div>
      </div>
    `;
  } else if (showScoringPopup && uiState !== 'deciding' && uiState !== 'match_over') {
    centerHtml = scoringPopupHtml();
  } else if (uiState === 'ready' && !mpActive && upcomingOver()) {
    centerHtml = overIntroHtml();
  } else if (uiState === 'over_view') {
    centerHtml = `<div class="over-legend"><div class="over-legend-t">Over ${currentOver} — all deliveries (actual path)</div>${overBalls
      .map((b, i) => `<div><span class="dot" style="background:${OVER_COLORS[i % 6]}"></span>${i + 1}. ${b.label}</div>`)
      .join('')}</div>`;
  } else if (uiState === 'bowling' && sideSwitchNotice) {
    centerHtml = `<div class="caption-banner" style="font-size:15px;">${sideSwitchNotice}</div>`;
  } else if (uiState === 'appeal' && caption) {
    centerHtml = `<div class="caption-banner">${caption}</div>`;
  } else if (uiState === 'deciding') {
    centerHtml = `
      <div id="timer-ring" class="timer-ring">
        <span id="timer-val">${activeDecisionLimit().toFixed(1)}</span>
      </div>
    `;
  } else if (uiState === 'drs_intro' && lastDrsOutcome) {
    centerHtml = '';
  } else if (uiState === 'replay') {
    centerHtml = `<div class="hud-pill" style="font-weight:700;">Ball Tracking Replay (0.4x)</div>`;
  } else if (uiState === 'result') {
    centerHtml = showStreak10Popup
      ? `
        <div class="result-card streak-milestone-card" style="max-width:340px;text-align:left;pointer-events:auto;">
          <div style="font-size:19px;font-weight:900;margin-bottom:6px;text-align:center;color:#b45309;">🔥 Streak 10 Reached!</div>
          <p style="font-size:13px;margin:0 0 8px 0;opacity:0.9;">From the next ball, <strong>DRS Lives</strong> are active:</p>
          <ul style="margin:0 0 12px 18px;padding:0;font-size:13px;line-height:1.45;">
            <li>Each successful DRS (excluding <em>Umpire's call</em>) awards <strong>+1 life</strong> (max <strong>1</strong> life at a time).</li>
            <li>Burning a life deducts <strong>10 pts</strong>, saves your streak, resets points multiplier to <strong>1x</strong>, and locks timer to <strong>1.5s</strong> (5 pts/call) for the rest of the run.</li>
            <li><strong>Overturned DRS</strong> ends your streak immediately without using lives.</li>
          </ul>
          <button id="btn-close-streak10" class="btn btn-primary" style="width:100%;padding:8px 14px;font-size:14px;">OK</button>
        </div>
      `
      : hideResultCard
        ? ''
        : lastResultHtml;
  } else if (uiState === 'match_over') {
    if (mpActive && mpStandings.length > 0) {
      const rows = mpStandings
        .map(
          (p, idx) =>
            `<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0;">
              <span>#${idx + 1} ${p.name}${p.disconnected ? ' (DC)' : ''}</span>
              <strong>${p.points} pts (${p.ballsJudged ? Math.round((p.correct / p.ballsJudged) * 100) : 0}%)</strong>
            </div>`
        )
        .join('');
      centerHtml = `
        <div class="result-card">
          <div style="font-size:20px;font-weight:900;margin-bottom:8px;">Final Standings</div>
          ${rows}
        </div>
      `;
    } else {
      const req = activeCareerAssignment?.requiredAccuracy;
      const passMsg = req
        ? accuracy >= req
          ? `<div style="color:#15803d;font-weight:800;margin-top:6px;">Assignment Passed! (Required ${req}%)</div>`
          : `<div style="color:#b91c1c;font-weight:800;margin-top:6px;">Assignment Failed (Required ${req}%)</div>`
        : '';
      if (activeDailyChallenge) {
        const curVal =
          activeDailyChallenge.goalType === 'points'
            ? totalPoints
            : activeDailyChallenge.goalType === 'streak'
              ? currentStreak
              : activeDailyChallenge.goalType === 'fastCalls'
                ? fastCorrectCount
                : correctCount;
        const failReason = !dailyCompleted && currentVerdict && activeDailyChallenge.streakMode
          ? `<div style="font-size:13px;font-weight:700;color:#b91c1c;margin-top:5px;">Last ball: ${currentVerdict.reason}</div>${movementHtml()}`
          : '';
        const widesCount = Math.max(0, ballsJudged - legalBallsJudged);
        const dailyOversSummary =
          !activeDailyChallenge.streakMode && widesCount > 0
            ? `<div>Overs: <strong>${Math.floor(legalBallsJudged / 6)}.${legalBallsJudged % 6} + ${widesCount} ${widesCount === 1 ? 'wide' : 'wides'}</strong></div>`
            : '';
        centerHtml = `
          <div class="result-card" style="min-width:280px;">
            <div style="font-size:22px;font-weight:900;margin-bottom:6px;color:${dailyCompleted ? '#15803d' : '#b91c1c'};">${dailyCompleted ? '🎉 Challenge Completed!' : '❌ Challenge Failed'}</div>
            <div style="font-size:13px;opacity:0.85;margin-bottom:6px;">${activeDailyChallenge.description}</div>
            <div>Progress: <strong>${curVal}/${activeDailyChallenge.goalValue}</strong> &nbsp;|&nbsp; Points: <strong>${totalPoints}</strong></div>
            <div>Accuracy: <strong>${accuracy}%</strong> (${correctCount}/${ballsJudged})</div>
            ${dailyOversSummary}
            ${failReason}
            <div><button id="btn-share-result" class="btn-share-result">📤 Share Result</button></div>
          </div>
        `;
      } else if (matchSettings.streakMode) {
        const defaultName =
          menu.getUser()?.name ||
          menu.getUser()?.email.split('@')[0] ||
          localStorage.getItem('howzat_player_name') ||
          'Umpire';
        const needsSave = currentStreak > 0 && !streakSubmitted;
        const formHtml = needsSave
          ? `<div style="margin-top:8px;padding:6px 8px;border-radius:8px;background:#cbd5e1;display:inline-flex;gap:6px;justify-content:center;align-items:center;">
              <input id="streak-name-input" value="${defaultName}" maxlength="24" placeholder="Your name" style="height:30px;box-sizing:border-box;padding:4px 8px;border-radius:6px;border:1px solid #94a3b8;font-size:13px;width:135px;" />
              <button id="btn-submit-streak" class="btn" style="height:30px;min-height:0;min-width:0;padding:0 12px;border-radius:6px;border:none;background:#2563eb;color:#fff;font-size:13px;font-weight:700;cursor:pointer;">Save</button>
            </div>`
          : '';
        const pitchColors: Record<PitchType, string> = {
          green: '#8a9a5c',
          dusty: '#cdb07c',
          bouncy: '#d7c79a',
          flat: '#bfa373',
        };
        const tabsHtml = needsSave
          ? ''
          : `<div class="lb-seg" style="margin-top:8px;">
              <button class="lb-seg-btn ${streakPeriod === 'daily' ? 'active' : ''}" data-sp="daily">Daily</button>
              <button class="lb-seg-btn ${streakPeriod === 'weekly' ? 'active' : ''}" data-sp="weekly">Weekly</button>
              <button class="lb-seg-btn ${streakPeriod === 'monthly' ? 'active' : ''}" data-sp="monthly">Monthly</button>
              <button class="lb-seg-btn ${streakPeriod === 'all' ? 'active' : ''}" data-sp="all">All Time</button>
            </div>
            <div class="pitch-chips">
              ${(['green', 'dusty', 'bouncy', 'flat'] as PitchType[])
                .map(
                  (p) =>
                    `<button class="pitch-chip ${streakLbPitch === p ? 'active' : ''}" data-sp-pitch="${p}" style="${streakLbPitch === p ? 'background:#1e293b;color:#fbbf24;' : 'background:#f1f5f9;color:#0f172a;'}">
                      <span class="pitch-dot" style="background:${pitchColors[p]}"></span>${p}
                    </button>`
                )
                .join('')}
            </div>`;
        const lbHtml = needsSave
          ? ''
          : streakLoading
            ? `<div style="font-size:12px;opacity:0.7;margin-top:8px;">Loading Top 10...</div>`
            : streakEntries.length > 0
              ? (() => {
                  const isAllTime = streakPeriod === 'all';
                  const cols = isAllTime ? '24px 1fr 40px 44px 36px 34px' : '28px 1fr 54px 54px';
                  const savedIdx = lastSavedStreakId
                    ? streakEntries.findIndex((e) => e.id === lastSavedStreakId)
                    : -1;
                  const effectiveMyBest: MyBestStreakInfo | null =
                    savedIdx >= 0 &&
                    (!streakMyBest ||
                      streakMyBest.rank === null ||
                      streakEntries[savedIdx].streak >= streakMyBest.entry.streak)
                      ? { rank: savedIdx + 1, entry: streakEntries[savedIdx] }
                      : streakMyBest;
                  return `${tabsHtml}<div style="margin-top:6px;text-align:left;max-height:170px;overflow:auto;font-size:12px;">
                  <div style="display:grid;grid-template-columns:${cols};gap:4px;font-size:11px;font-weight:800;opacity:0.65;padding:3px 4px;">
                    <span>#</span><span>Name</span><span style="text-align:right;">${isAllTime ? 'Strk' : 'Streak'}</span><span style="text-align:right;">${isAllTime ? 'Pts' : 'Points'}</span>${isAllTime ? '<span style="text-align:right;">Lives</span><span style="text-align:right;">Days</span>' : ''}
                  </div>
                  ${streakEntries
                    .map(
                      (e, i) => {
                        const isMine = Boolean(lastSavedStreakId && e.id === lastSavedStreakId);
                        const rowStyle = isMine
                          ? 'background:rgba(250,204,21,0.34);box-shadow:inset 0 0 0 1px #eab308;border-radius:6px;padding:3px 4px;'
                          : 'padding:3px 4px;border-bottom:1px solid rgba(15,23,42,0.08);';
                        return `<div style="display:grid;grid-template-columns:${cols};gap:4px;align-items:center;${rowStyle}">
                          <span>#${i + 1}</span>
                          <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${e.name}${e.isGuest ? ' (G)' : ''}</strong>
                          <span style="text-align:right;">${e.streak}</span>
                          <span style="text-align:right;">${e.points}</span>
                          ${isAllTime ? `<span style="text-align:right;opacity:0.85;">${e.lives_burnt ?? '-'}</span><span style="text-align:right;opacity:0.85;">${daysAgoFromIso(e.createdAt)}</span>` : ''}
                        </div>`;
                      }
                    )
                    .join('')}
                  ${formatMyBestHtml(effectiveMyBest, streakPeriod, streakLbPitch)}
                </div>`;
                })()
              : `${tabsHtml}<div style="font-size:12px;opacity:0.7;margin-top:6px;">No ${streakLbPitch}-pitch streaks for ${streakPeriod === 'all' ? 'all time' : streakPeriod} yet.</div>`;
        const reasonHtml = currentVerdict
          ? `<div style="font-size:13px;font-weight:700;color:#b91c1c;margin-top:5px;">Last ball: ${currentVerdict.reason}</div>${movementHtml()}`
          : '';
        const showStreakLb = !needsSave;
        scene.setResultOrbitEnabled(!mpActive && (!showStreakLb || hideResultCard));
        centerHtml = hideResultCard
          ? ''
          : `
          <div class="result-card" style="min-width:290px;position:relative;">
            <button id="btn-close-streak-lb" aria-label="Close leaderboard" title="Close to view 360° replay" style="position:absolute;top:8px;right:8px;width:34px;height:34px;min-width:34px;min-height:34px;padding:0;border-radius:50%;border:1px solid rgba(15,23,42,0.18);background:rgba(15,23,42,0.08);color:#0f172a;font-size:16px;font-weight:800;line-height:32px;text-align:center;cursor:pointer;pointer-events:auto;touch-action:manipulation;">✕</button>
            <div style="font-size:21px;font-weight:900;margin-bottom:4px;padding:0 28px;">Streak Ended!</div>
            <div>Best Streak: <strong>${currentStreak}</strong> &nbsp;|&nbsp; Points: <strong>${totalPoints}</strong></div>
            ${streakSubmitted ? '<div><button id="btn-share-result" class="btn-share-result">📤 Share Result</button></div>' : ''}
            ${reasonHtml}
            ${formHtml}
            ${lbHtml}
          </div>
        `;
      } else {
        centerHtml = `
          <div class="result-card">
            <div style="font-size:22px;font-weight:900;margin-bottom:6px;">Match Complete!</div>
            <div>Total Points: <strong>${totalPoints}</strong></div>
            <div>Accuracy: <strong>${accuracy}%</strong> (${correctCount}/${ballsJudged})</div>
            ${passMsg}
          </div>
        `;
      }
    }
  }

  let bottomHtml = '';
  const overDone = ballInOver >= 6 && overBalls.length > 0;
  const viewOverBtn =
    !mpActive && overDone && (uiState === 'result' || uiState === 'match_over' || (uiState === 'ready' && ballInOver >= 6))
      ? `<button id="btn-view-over" class="btn btn-secondary-pill">🎯 View over</button>`
      : '';
  if (uiState === 'mp_lobby' && mpLobby) {
    const activeCount = mpLobby.players.filter((p) => !p.disconnected).length;
    const isHost = mpLobby.hostId === mpLobby.myId;
    bottomHtml = `
      <div class="bottom-actions">
        ${
          isHost
            ? `<button id="btn-mp-lobby-start" class="btn btn-primary" ${activeCount < 2 ? 'disabled style="opacity:0.55;"' : ''}>${activeCount < 2 ? 'Waiting for 2+ Players' : 'Start Match'}</button>`
            : ''
        }
        <button id="btn-mp-lobby-leave" class="btn btn-secondary-pill">Leave Room</button>
      </div>
    `;
  } else if (uiState === 'over_view') {
    bottomHtml = `<button id="btn-close-over" class="btn btn-primary">Close</button>`;
  } else if (mpActive && uiState === 'result') {
    bottomHtml = `<div class="bottom-actions"><button id="btn-mp-next" class="btn btn-primary" ${mpWaitingOthers ? 'disabled' : ''}>${mpNextLabel()}</button></div>`;
  } else if (!mpActive && (uiState === 'ready' || uiState === 'result')) {
    if (!showLifeEarnedAnim && !showLifeBurnedAnim && !showStreak10Popup) {
      const label = uiState === 'ready' ? (upcomingOver() ? 'Start over' : 'Bowl') : 'Next';
      bottomHtml = `<div class="bottom-actions">${viewOverBtn}<button id="btn-bowl" class="btn btn-primary">${label}</button></div>`;
    }
  } else if (uiState === 'match_over') {
    const canPlayAgain =
      !mpActive &&
      !activeCareerAssignment &&
      (!activeDailyChallenge || !dailyCompleted);
    const playAgainLabel = activeDailyChallenge ? 'Try Again' : 'Play Again';
    const playAgainBtn = canPlayAgain
      ? `<button id="btn-play-again" class="btn btn-primary">${playAgainLabel}</button>`
      : '';
    const backMenuBtn = `<button id="btn-back-menu" class="btn btn-primary" ${canPlayAgain ? 'style="background:#475569;"' : ''}>Main Menu</button>`;
    bottomHtml =
      mpActive && mpIsPrivate && mpIsHost
        ? `<div style="display:flex;gap:10px;margin:0 auto;"><button id="btn-rematch" class="btn btn-primary">Rematch</button><button id="btn-back-menu" class="btn btn-primary" style="background:#475569;">Menu</button></div>`
        : viewOverBtn && canPlayAgain
          ? `<div class="bottom-actions bottom-actions--stacked">${viewOverBtn}<div class="bottom-actions-pair">${playAgainBtn}${backMenuBtn}</div></div>`
          : `<div class="bottom-actions">${viewOverBtn}${playAgainBtn}${backMenuBtn}</div>`;
  } else if (uiState === 'deciding') {
    const isWideCheck = Boolean(currentVerdict?.missesBody);
    bottomHtml = isWideCheck
      ? `
      <div class="decision-row">
        <button id="btn-wide" class="btn btn-decide btn-wide" aria-label="Wide (W)">
          <span class="btn-ico">↔️</span><span class="btn-lbl">WIDE</span><kbd>W</kbd>
        </button>
        <button id="btn-fair" class="btn btn-decide btn-not-out" aria-label="Fair (F)">
          <span class="btn-ico">✅</span><span class="btn-lbl">FAIR</span><kbd>F</kbd>
        </button>
      </div>
    `
      : `
      <div class="decision-row">
        <button id="btn-out" class="btn btn-decide btn-out" aria-label="Out (Y)">
          <span class="btn-ico">☝️</span><span class="btn-lbl">OUT</span><kbd>Y</kbd>
        </button>
        <button id="btn-not-out" class="btn btn-decide btn-not-out" aria-label="Not out (N)">
          <span class="btn-ico">✋</span><span class="btn-lbl">NOT OUT</span><kbd>N</kbd>
        </button>
      </div>
    `;
  }

  const canChangeCam = !mpActive && !activeDailyChallenge?.cameraLock && (uiState === 'ready' || uiState === 'result');
  const boardSource = mpVisiblePlayers.length > 0 ? mpVisiblePlayers : mpPlayers;
  const rankedPlayers = boardSource.map((p, idx) => ({ p, rank: idx + 1 }));
  let visibleBoardPlayers = rankedPlayers;
  if (!mpBoardExpanded && rankedPlayers.length > 3) {
    const myIdx = rankedPlayers.findIndex((x) => x.p.id === mpMyId);
    if (myIdx >= 3) {
      visibleBoardPlayers = [rankedPlayers[0], rankedPlayers[1], rankedPlayers[myIdx]];
    } else {
      visibleBoardPlayers = rankedPlayers.slice(0, 3);
    }
  }
  const mpBoardHtml = mpActive
    ? `<div class="hud-pill hud-mp-board" style="font-size:11px;min-width:140px;pointer-events:auto;">
        ${mpRoomCode ? `<div style="font-weight:800;color:#fbbf24;margin-bottom:3px;">Room: ${mpRoomCode}</div>` : ''}
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;gap:6px;">
          <span style="font-weight:800;">Leaderboard</span>
          ${boardSource.length > 3 ? `<button id="btn-toggle-mp-board" aria-label="${mpBoardExpanded ? 'Collapse leaderboard' : 'Expand leaderboard'}" style="width:20px;height:20px;padding:0;line-height:18px;text-align:center;border-radius:5px;border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.14);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">${mpBoardExpanded ? '−' : '+'}</button>` : ''}
        </div>
        ${visibleBoardPlayers
          .map(({ p, rank }) => {
            const isMe = p.id === mpMyId;
            return `<div style="${isMe ? 'color:#4ade80;font-weight:800;' : ''}">${rank}. ${p.name}${isMe ? ' (You)' : ''}${p.disconnected ? ' (DC)' : ''}: <strong>${p.points}</strong></div>`;
          })
          .join('')}
      </div>`
    : '';
  const camLabels: Record<CameraView, string> = { fpv: 'Umpire', broadcast: 'Broadcast', keeper: 'Keeper' };
  const camButtons = canChangeCam
    ? `<div class="hud-cam-row">
        ${(['fpv', 'broadcast', 'keeper'] as CameraView[])
          .map(
            (v) =>
              `<button data-cam="${v}" class="hud-cam-btn ${scene.getCameraView() === v ? 'active' : ''}">${camLabels[v]}</button>`
          )
          .join('')}
      </div>`
    : '';

  hud.innerHTML = `
    <div class="hud-top">
      <div class="hud-pill hud-stats">
        <div>${mpActive && mpMode === 'time_attack' ? `<span style="white-space:nowrap;"><strong>Pts:</strong>&nbsp;${shownPoints}</span> | <span style="white-space:nowrap;"><strong>Time:</strong>&nbsp;<span id="mp-time-rem">${mpMatchDeadlineAt > 0 ? formatClockMmSs(mpMatchDeadlineAt - Date.now()) : '--:--'}</span></span> | <span style="white-space:nowrap;"><strong>Over:</strong>&nbsp;${currentOver}</span> | <span style="white-space:nowrap;"><strong>Acc:</strong>&nbsp;${accuracy}%</span>` : `<span style="white-space:nowrap;"><strong>Pts:</strong>&nbsp;${shownPoints}</span> | ${activeDailyChallenge ? (activeDailyChallenge.goalType === 'streak' ? `<span style="white-space:nowrap;"><strong>Streak:</strong>&nbsp;${shownStreak}/${activeDailyChallenge.goalValue}</span>${activeDailyChallenge.drsLivesEnabled ? ` | <span style="white-space:nowrap;"><strong>❤️:</strong>&nbsp;${shownLives}</span>` : ''}${shownLifeBurned ? ' | <strong>⚡1.5s</strong>' : ''}` : `<span style="white-space:nowrap;"><strong>${activeDailyChallenge.goalType === 'fastCalls' ? 'Fast' : 'Goal'}:</strong>&nbsp;${activeDailyChallenge.goalType === 'points' ? shownPoints : activeDailyChallenge.goalType === 'fastCalls' ? shownFastCorrect : shownCorrect}/${activeDailyChallenge.goalValue}</span> | <span style="white-space:nowrap;"><strong>Left:</strong>&nbsp;${ballsRemaining}</span>${activeDailyChallenge.maxWrong !== undefined ? ` | <span style="white-space:nowrap;"><strong>Wrong:</strong>&nbsp;${Math.max(0, shownJudged - shownCorrect)}/${activeDailyChallenge.maxWrong}</span>` : ''}`) : matchSettings.streakMode ? `<span style="white-space:nowrap;"><strong>Streak:</strong>&nbsp;${shownStreak}</span> | <span style="white-space:nowrap;"><strong>❤️:</strong>&nbsp;${shownLives}</span>${shownLifeBurned ? ' | <strong>⚡1.5s</strong>' : ''}` : `<span style="white-space:nowrap;"><strong>Over:</strong>&nbsp;${currentOver}/${matchSettings.overs}</span> | <span style="white-space:nowrap;"><strong>Acc:</strong>&nbsp;${accuracy}%</span> | <span style="white-space:nowrap;"><strong>Left:</strong>&nbsp;${ballsRemaining}</span>`}${mpActive && mpOverDeadlineAt > 0 && uiState !== 'mp_lobby' && uiState !== 'mp_over_break' && uiState !== 'match_over' ? ` | <span style="white-space:nowrap;"><strong>Time:</strong>&nbsp;<span id="mp-over-rem">${Math.max(0, Math.ceil((mpOverDeadlineAt - Date.now()) / 1000))}s</span></span>` : ''}`}${speedText}</div>
        <div style="font-size:12px;opacity:0.8;">${bowlerText} | <span style="white-space:nowrap;">DRS:&nbsp;${shownDrsLeft}/1</span></div>
        ${camButtons}
      </div>
      <div class="hud-top-right">
        ${mpBoardHtml}
        <div class="hud-top-actions">
          ${uiState === 'match_over' && matchSettings.streakMode && hideResultCard ? `<button id="btn-reopen-streak-lb" class="hud-home" aria-label="Show Leaderboard" title="Show Leaderboard">🏆</button>` : ''}
          ${uiState === 'ready' || uiState === 'result' ? `<button id="btn-scoring-help" class="hud-home" aria-label="Scoring Rules" title="Scoring Rules">?</button>` : ''}
          <button id="btn-home" class="hud-home" aria-label="Home" title="Home">🏠</button>
          ${appSettings.showFps ? `<div class="hud-pill" id="fps-meter">${fpsText}</div>` : ''}
        </div>
      </div>
    </div>
    <div class="hud-center">
      ${centerHtml}
    </div>
    ${uiState === 'drs_intro' && lastDrsOutcome ? `<div class="drs-review-pop">${lastDrsOutcome.reviewingTeam === 'batting' ? '📺 BATTER REVIEWS!' : '📺 BOWLER REVIEWS!'}</div>` : ''}
    ${showLifeEarnedAnim ? '<div class="life-earned-pop">❤️ +1 LIFE EARNED!</div>' : ''}
    ${showLifeBurnedAnim ? '<div class="life-burned-pop">💔 LIFE BURNT!</div>' : ''}
    <div class="hud-bottom">${bottomHtml}</div>
  `;

  document.getElementById('btn-bowl')?.addEventListener('click', bowlNextBall);
  document.getElementById('btn-close-streak10')?.addEventListener('click', () => {
    audio.playUiClick();
    showStreak10Popup = false;
    renderHud();
  });
  document.getElementById('btn-mp-lobby-start')?.addEventListener('click', () => {
    audio.unlock();
    audio.playUiClick();
    mpClient?.startRoom();
  });
  document.getElementById('btn-mp-lobby-leave')?.addEventListener('click', leaveMatch);
  document.getElementById('btn-toggle-mp-lobby')?.addEventListener('click', () => {
    mpLobbyExpanded = !mpLobbyExpanded;
    renderHud();
  });
  document.getElementById('btn-toggle-mp-board')?.addEventListener('click', () => {
    mpBoardExpanded = !mpBoardExpanded;
    renderHud();
  });
  document.getElementById('btn-mp-next')?.addEventListener('click', () => {
    audio.unlock();
    audio.playUiClick();
    mpReadyNext();
  });
  document.getElementById('btn-view-over')?.addEventListener('click', () => {
    overViewReturn = uiState;
    uiState = 'over_view';
    scene.showOverSummary(overBalls.map((b, i) => ({ samples: b.samples, color: OVER_COLORS[i % 6], label: String(i + 1) })));
    renderHud();
  });
  document.getElementById('btn-close-over')?.addEventListener('click', () => {
    uiState = overViewReturn;
    scene.clearOverSummary();
    renderHud();
  });
  document.getElementById('btn-rematch')?.addEventListener('click', () => mpClient?.rematch());
  document.getElementById('btn-play-again')?.addEventListener('click', () => {
    audio.unlock();
    audio.playUiClick();
    if (activeDailyChallenge) {
      dailyCompleted = false;
      dailySubmitted = false;
      startMatch(matchSettings);
      if (activeDailyChallenge.streakMode && activeDailyChallenge.drsLivesEnabled) {
        streak10Shown = true;
      }
      return;
    }
    startMatch(matchSettings);
  });
  document.getElementById('btn-back-menu')?.addEventListener('click', leaveMatch);
  document.getElementById('btn-home')?.addEventListener('click', goHome);
  document.getElementById('btn-close-scoring')?.addEventListener('click', () => {
    audio.unlock();
    audio.playUiClick();
    showScoringPopup = false;
    renderHud();
  });
  document.getElementById('btn-scoring-help')?.addEventListener('click', () => {
    audio.unlock();
    audio.playUiClick();
    showScoringPopup = !showScoringPopup;
    renderHud();
  });
  document.getElementById('btn-close-streak-lb')?.addEventListener('click', () => {
    audio.playUiClick();
    hideResultCard = true;
    scene.setResultOrbitEnabled(!mpActive);
    renderHud();
  });
  document.getElementById('btn-reopen-streak-lb')?.addEventListener('click', () => {
    audio.playUiClick();
    hideResultCard = false;
    renderHud();
  });
  document.getElementById('btn-out')?.addEventListener('click', () => submitDecision('OUT'));
  document.getElementById('btn-not-out')?.addEventListener('click', () => submitDecision('NOT_OUT'));
  document.getElementById('btn-wide')?.addEventListener('click', () => submitDecision('WIDE'));
  document.getElementById('btn-fair')?.addEventListener('click', () => submitDecision('FAIR'));
  document.getElementById('btn-submit-streak')?.addEventListener('click', async () => {
    const inp = document.getElementById('streak-name-input') as HTMLInputElement | null;
    const name = (inp?.value ?? '').trim() || 'Umpire';
    localStorage.setItem('howzat_player_name', name);
    streakSubmitted = true;
    try {
      const saved = await ApiClient.submitStreak({
        name,
        streak: currentStreak,
        points: totalPoints,
        callMode: matchSettings.callMode ?? 'lbw_only',
        pitch: matchSettings.pitch,
        isGuest: !menu.getUser(),
        lives_burnt: livesBurntCount,
      });
      lastSavedStreakId = saved.entry?.id ?? null;
    } catch {
      // ignore offline
    }
    void loadStreakLeaderboard(streakPeriod, matchSettings.pitch);
  });
  let shareInFlight = false;
  document.getElementById('btn-share-result')?.addEventListener('click', async () => {
    if (shareInFlight) return;
    shareInFlight = true;
    audio.playUiClick();
    const btn = document.getElementById('btn-share-result') as HTMLButtonElement | null;
    if (btn) btn.disabled = true;
    try {
      const text = buildShareResultText();
      const inputName = (document.getElementById('streak-name-input') as HTMLInputElement | null)?.value?.trim();
      const playerName =
        inputName ||
        menu.getUser()?.name ||
        menu.getUser()?.email.split('@')[0] ||
        localStorage.getItem('howzat_player_name') ||
        'Umpire';
      const dateLabel =
        activeDailyChallenge?.dateKey ??
        new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      const blob = await generateShareCardBlob({
        mode: activeDailyChallenge ? 'daily' : 'streak',
        playerName,
        dateLabel,
        dateKey: activeDailyChallenge?.dateKey,
        dailyCompleted,
        pitch: activeDailyChallenge?.pitch ?? matchSettings.pitch,
        streak: currentStreak,
        points: totalPoints,
        correctCount,
        ballsJudged,
        livesBurnt: livesBurntCount,
      });

      if (blob) {
        const file = new File([blob], 'howzat-result.png', { type: 'image/png' });
        const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
        const canShareFiles =
          typeof nav.share === 'function' && (!nav.canShare || nav.canShare({ files: [file] }));
        if (canShareFiles) {
          const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
          if (!isMobile) {
            try {
              await navigator.clipboard?.writeText(text);
            } catch {
              // ignore clipboard errors
            }
          }
          try {
            // On desktop Chrome (macOS), passing `text` alongside `files` prepends the local WebShare file path to `text`.
            await nav.share(
              isMobile
                ? { files: [file], title: 'Howzat Umpire', text }
                : { files: [file] }
            );
            if (btn) {
              btn.textContent = isMobile ? '✅ Shared!' : '✅ Shared! (Text Copied)';
              window.setTimeout(() => {
                if (btn.isConnected) btn.textContent = '📤 Share Result';
              }, 2000);
            }
          } catch {
            // User cancelled or share sheet closed; do not trigger a duplicate download.
          }
          return;
        }

        // Fallback when file sharing is unavailable: download PNG image and copy text.
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'howzat-result.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        }
      } catch {
        // ignore clipboard errors
      }
      if (btn) {
        btn.textContent = blob ? '✅ Image Saved!' : '✅ Copied!';
        window.setTimeout(() => {
          if (btn.isConnected) btn.textContent = '📤 Share Result';
        }, 2000);
      }
    } finally {
      shareInFlight = false;
      if (btn && btn.isConnected) btn.disabled = false;
    }
  });
  document.querySelectorAll('[data-sp]').forEach((el) => {
    el.addEventListener('click', () => {
      void loadStreakLeaderboard(el.getAttribute('data-sp') as LeaderboardPeriod, streakLbPitch);
    });
  });
  document.querySelectorAll('[data-sp-pitch]').forEach((el) => {
    el.addEventListener('click', () => {
      void loadStreakLeaderboard(streakPeriod, el.getAttribute('data-sp-pitch') as PitchType);
    });
  });
  document.querySelectorAll('[data-cam]').forEach((el) => {
    el.addEventListener('click', () => {
      const v = el.getAttribute('data-cam') as CameraView;
      scene.setCameraView(v);
      renderHud();
    });
  });
}

// Re-layout the HUD when the orientation flips (portrait hint, stacked buttons)
let lastPortrait = window.innerHeight > window.innerWidth;
window.addEventListener('resize', () => {
  const portrait = window.innerHeight > window.innerWidth;
  if (portrait !== lastPortrait && uiState !== 'appeal') {
    lastPortrait = portrait;
    renderHud();
  }
});

if (import.meta.env.DEV) {
  (window as unknown as { __howzat: unknown }).__howzat = { scene, getState: () => uiState };
}

window.addEventListener('keydown', (e) => {
  if (uiState !== 'deciding') return;
  const k = e.key.toLowerCase();
  if (currentVerdict?.missesBody) {
    if (k === 'w') submitDecision('WIDE');
    else if (k === 'f' || k === 'n') submitDecision('FAIR');
  } else {
    if (k === 'y') submitDecision('OUT');
    else if (k === 'n') submitDecision('NOT_OUT');
  }
});

renderHud();

void NativeBridge.init({
  onBackButton: () => {
    if (menu.isVisible()) {
      if (!menu.handleBack()) {
        if (confirm('Exit HOWZAT!?')) {
          void NativeBridge.exitApp();
        }
      }
      return;
    }
    scene.setPaused(true);
    audio.suspend();
    const t0 = performance.now();
    if (confirm('Pause / Quit match?')) {
      scene.setPaused(false);
      audio.resume();
      leaveMatch();
    } else {
      decisionStartMs += performance.now() - t0;
      scene.setPaused(false);
      audio.resume();
    }
  },
  onPause: () => {
    scene.setPaused(true);
    audio.suspend();
    if (activeCareerAssignment && menu.getUser()) {
      const save = menu.getCareerSave();
      if (save) void ApiClient.saveCareer(save);
    }
  },
  onResume: () => {
    scene.setPaused(false);
    audio.resume();
  },
});

function showRuntimeErrorBanner(msg: string): void {
  if (document.getElementById('runtime-err-banner')) return;
  const wrap = document.createElement('div');
  wrap.id = 'runtime-err-banner';
  wrap.style.cssText =
    'position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.82);display:flex;align-items:center;justify-content:center;padding:18px;';
  wrap.innerHTML = `
    <div class="result-card" style="max-width:340px;text-align:center;">
      <div style="font-size:18px;font-weight:900;color:#b91c1c;margin-bottom:6px;">Something went wrong</div>
      <div style="font-size:13px;opacity:0.85;margin-bottom:12px;">${msg || 'An unexpected error occurred.'}</div>
      <div style="display:flex;gap:8px;justify-content:center;">
        <button id="btn-err-continue" class="btn btn-primary" style="background:#475569;padding:8px 14px;font-size:13px;">Continue</button>
        <button id="btn-err-reload" class="btn btn-primary" style="padding:8px 14px;font-size:13px;">Reload</button>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);
  document.getElementById('btn-err-continue')?.addEventListener('click', () => wrap.remove());
  document.getElementById('btn-err-reload')?.addEventListener('click', () => location.reload());
}

window.addEventListener('error', (e) => {
  showRuntimeErrorBanner(e.message);
});

window.addEventListener('unhandledrejection', (e) => {
  const reason = e.reason instanceof Error ? e.reason.message : String(e.reason ?? 'Unexpected promise error');
  showRuntimeErrorBanner(reason);
});

import crypto from 'crypto';
import http from 'http';
import { WebSocket, WebSocketServer } from 'ws';
import { DECISION_TIME_LIMIT } from '@shared/constants';
import { createInitialDrsState, DrsState, resolveDRS } from '@shared/drs';
import { generateDelivery, OverPlan, planOver, targetForBall } from '@shared/generator';
import {
  generateRoomCode,
  MpPlayerSummary,
  MpRoomSettings,
  normalizeRoomCode,
  rankPlayers,
} from '@shared/multiplayer';
import { hashSeed } from '@shared/prng';
import { scoreDecision } from '@shared/scoring';
import { Conditions, LbwTruth, LbwVerdict, MatchFormat, PitchType, UmpireDecision } from '@shared/types';
import { COOKIE_NAME, verifyToken } from '../auth';

interface RoomPlayer extends MpPlayerSummary {
  ws: WebSocket | null;
  drsState: DrsState;
  botAccuracy?: number;
  botReactionSec?: number;
  answeredBallIndex: number;
  /** Index into the player's current over deliveries. */
  overCursor: number;
  /** Used in Time Attack so each player advances through shared cached overs at their own pace. */
  currentOver: number;
  overDone: boolean;
}

/** 60-second deadline for each over in multiplayer. */
const OVER_DEADLINE_MS = 60_000;
/** Extra time added to the over clock after a wide delivery replay finishes. */
const WIDE_EXTRA_TIME_MS = 10_000;
/** 90-second wait for a 2nd player to join a private room. */
const SOLO_LOBBY_TIMEOUT_MS = 90_000;
/** 75-second auto-start countdown once at least 2 players are in a private room. */
const TEAM_JOIN_AUTO_START_MS = 75_000;
/** Keepalive ping interval so proxies/load-balancers don't drop idle lobby sockets at 60s. */
const WS_HEARTBEAT_INTERVAL_MS = 25_000;
/** 5-second countdown after random matchmaking finds players before ball 1 starts. */
const RANDOM_MATCH_START_DELAY_MS = 5_000;
/** 4-second break between overs so all players see "Over Ended" before the next over starts. */
const OVER_TRANSITION_MS = 4_000;
/** Extra 3 seconds added to the over clock when a DRS review is triggered. */
const DRS_EXTRA_TIME_MS = 3_000;

interface OverDelivery {
  ballIndex: number;
  ballInOver: number;
  ballSeed: number;
  bowlingSide: 'over' | 'around';
  target: LbwTruth;
  verdict: LbwVerdict;
  switchNotice: boolean;
  wideTimeAdded?: boolean;
}

interface CachedOver {
  overNum: number;
  plan: OverPlan;
  deliveries: OverDelivery[];
}

interface Room {
  code: string;
  isPrivate: boolean;
  hostId: string;
  settings: MpRoomSettings;
  players: RoomPlayer[];
  state: 'lobby' | 'playing' | 'finished';
  matchSeed: number;
  currentOver: number;
  ballIndex: number;
  overPlan: OverPlan | null;
  overDeliveries: OverDelivery[];
  overDeadlineAt: number;
  overTimer?: NodeJS.Timeout;
  /** Time Attack mode: global fixed match deadline and lazy shared over cache. */
  matchDeadlineAt: number;
  matchTimer?: NodeJS.Timeout;
  overCache: Map<number, CachedOver>;
  botTimers?: NodeJS.Timeout[];
  soloTimer?: NodeJS.Timeout;
  autoStartTimer?: NodeJS.Timeout;
  soloCloseAt?: number;
  autoStartAt?: number;
}

function parseCookies(raw?: string): Record<string, string> {
  if (!raw) return {};
  const out: Record<string, string> = {};
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

export class MultiplayerServer {
  private wss: WebSocketServer;
  private rooms = new Map<string, Room>();
  private clientRoom = new Map<WebSocket, { roomCode: string; playerId: string }>();
  private randomQueue: { ws: WebSocket; userId: string; email: string }[] = [];
  private randomQueueTimer: NodeJS.Timeout | null = null;
  private aliveSockets = new WeakMap<WebSocket, boolean>();
  private heartbeatTimer: NodeJS.Timeout;

  constructor(server: http.Server) {
    this.wss = new WebSocketServer({ server, path: '/ws' });
    // listen errors (e.g. port in use) are reported by the HTTP server's handler
    this.wss.on('error', () => undefined);
    this.wss.on('connection', (ws, req) => this.handleConnection(ws, req));
    this.heartbeatTimer = setInterval(() => {
      for (const ws of this.wss.clients) {
        if (this.aliveSockets.get(ws) === false) {
          ws.terminate();
          continue;
        }
        this.aliveSockets.set(ws, false);
        ws.ping();
      }
    }, WS_HEARTBEAT_INTERVAL_MS);
    this.heartbeatTimer.unref?.();
    this.wss.on('close', () => clearInterval(this.heartbeatTimer));
  }

  private send(ws: WebSocket | null, msg: unknown): void {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(msg));
    }
  }

  private broadcast(room: Room, msg: unknown): void {
    const data = JSON.stringify(msg);
    for (const p of room.players) {
      if (p.ws && p.ws.readyState === WebSocket.OPEN) {
        p.ws.send(data);
      }
    }
  }

  private handleConnection(ws: WebSocket, req: http.IncomingMessage): void {
    this.aliveSockets.set(ws, true);
    ws.on('pong', () => this.aliveSockets.set(ws, true));

    const cookies = parseCookies(req.headers.cookie);
    let token = cookies[COOKIE_NAME];
    if (!token && req.url) {
      const url = new URL(req.url, 'http://localhost');
      token = url.searchParams.get('token') ?? '';
    }
    const auth = token ? verifyToken(token) : null;
    const userId = auth ? auth.userId : `guest-${crypto.randomUUID()}`;
    const defaultName = auth ? (auth.name || auth.email.split('@')[0]) : 'Guest';

    this.send(ws, { type: 'connected', userId, email: defaultName });

    ws.on('message', (raw) => {
      try {
        const msg = JSON.parse(raw.toString()) as Record<string, unknown>;
        this.handleMessage(ws, userId, defaultName, msg);
      } catch {
        this.send(ws, { type: 'error', message: 'Invalid message' });
      }
    });

    ws.on('close', () => this.handleDisconnect(ws));
  }

  private handleMessage(
    ws: WebSocket,
    userId: string,
    defaultName: string,
    msg: Record<string, unknown>
  ): void {
    const type = String(msg.type ?? '');
    const customName = typeof msg.playerName === 'string' ? msg.playerName.trim().slice(0, 24) : '';
    const displayName = customName || (defaultName.includes('@') ? defaultName.split('@')[0] : defaultName);

    if (type === 'join_random') {
      this.removeFromRandomQueue(ws);
      this.randomQueue.push({ ws, userId, email: displayName });
      this.send(ws, {
        type: 'matchmaking_status',
        playersFound: this.randomQueue.length,
        maxPlayers: 10,
        maxWaitSec: 20,
      });

      if (this.randomQueue.length >= 10) {
        this.flushRandomQueue();
      } else if (!this.randomQueueTimer) {
        this.randomQueueTimer = setTimeout(() => this.flushRandomQueue(), 20_000);
      }
      return;
    }

    if (type === 'cancel_random') {
      this.removeFromRandomQueue(ws);
      return;
    }

    if (type === 'create_room') {
      const s = (msg.settings ?? {}) as Partial<MpRoomSettings>;
      const rawCode = typeof msg.code === 'string' ? normalizeRoomCode(msg.code) : '';
      if (rawCode && !/^[A-Z0-9]{4,10}$/.test(rawCode)) {
        this.send(ws, { type: 'error', message: 'Room ID must be 4-10 letters or numbers.' });
        return;
      }
      if (rawCode && this.rooms.has(rawCode)) {
        this.send(ws, { type: 'error', message: `Room "${rawCode}" is already in use. Choose another.` });
        return;
      }
      const code = rawCode || generateRoomCode();
      const mode = s.mode === 'time_attack' ? 'time_attack' : 'overs';
      const durationMin: 3 | 5 = s.durationMin === 5 ? 5 : 3;
      const settings: MpRoomSettings = {
        conditions: s.conditions ?? 'day',
        pitch: s.pitch ?? 'flat',
        format: s.format ?? 'test',
        overs: s.overs ?? 3,
        camera: s.camera ?? 'fpv',
        callMode: s.callMode ?? 'lbw_wides',
        mode,
        durationMin: mode === 'time_attack' ? durationMin : undefined,
      };
      const host: RoomPlayer = {
        id: userId,
        name: displayName,
        isBot: false,
        disconnected: false,
        points: 0,
        correct: 0,
        ballsJudged: 0,
        totalDecisionTime: 0,
        ws,
        drsState: createInitialDrsState(),
        answeredBallIndex: 0,
        overCursor: 0,
        currentOver: 1,
        overDone: false,
      };
      const room: Room = {
        code,
        isPrivate: true,
        hostId: userId,
        settings,
        players: [host],
        state: 'lobby',
        matchSeed: 0,
        currentOver: 1,
        ballIndex: 0,
        overPlan: null,
        overDeliveries: [],
        overDeadlineAt: 0,
        matchDeadlineAt: 0,
        overCache: new Map(),
      };
      this.rooms.set(code, room);
      this.clientRoom.set(ws, { roomCode: code, playerId: userId });
      this.updatePrivateLobbyTimers(room);
      this.broadcastRoomState(room);
      return;
    }

    if (type === 'join_room') {
      const code = normalizeRoomCode(String(msg.code ?? ''));
      const room = this.rooms.get(code);
      if (!room || room.state !== 'lobby') {
        this.send(ws, { type: 'error', message: 'Room not found or already started.' });
        return;
      }
      if (room.players.length >= 8) {
        this.send(ws, { type: 'error', message: 'Room is full (max 8 players).' });
        return;
      }
      const nameTaken = room.players.some(
        (p) => !p.disconnected && p.name.toLowerCase() === displayName.toLowerCase()
      );
      if (nameTaken) {
        this.send(ws, {
          type: 'error',
          message: `Name "${displayName}" is already taken in this room. Choose a different name.`,
        });
        return;
      }
      const player: RoomPlayer = {
        id: userId,
        name: displayName,
        isBot: false,
        disconnected: false,
        points: 0,
        correct: 0,
        ballsJudged: 0,
        totalDecisionTime: 0,
        ws,
        drsState: createInitialDrsState(),
        answeredBallIndex: 0,
        overCursor: 0,
        currentOver: 1,
        overDone: false,
      };
      room.players.push(player);
      this.clientRoom.set(ws, { roomCode: code, playerId: userId });
      this.updatePrivateLobbyTimers(room, true);
      this.broadcastRoomState(room);
      return;
    }

    if (type === 'start_room' || type === 'rematch') {
      const ref = this.clientRoom.get(ws);
      if (!ref) return;
      const room = this.rooms.get(ref.roomCode);
      if (!room || room.hostId !== ref.playerId) return;
      if (room.isPrivate && type === 'start_room') {
        const activeCount = room.players.filter((p) => !p.isBot && !p.disconnected).length;
        if (activeCount < 2) {
          this.send(ws, { type: 'error', message: 'Need at least 2 players in the room to start.' });
          return;
        }
      }
      this.startMatch(room);
      return;
    }

    if (type === 'replay_done') {
      const ref = this.clientRoom.get(ws);
      if (!ref) return;
      const room = this.rooms.get(ref.roomCode);
      if (!room || room.state !== 'playing') return;
      if (room.settings.mode === 'time_attack') return; // Fixed clock; no wide extra time
      const player = room.players.find((p) => p.id === ref.playerId);
      if (!player || player.overDone) return;
      const cur = room.overDeliveries[player.overCursor];
      if (!cur || Number(msg.ballIndex) !== cur.ballIndex) return;
      if (player.answeredBallIndex === cur.ballIndex) {
        this.applyWideExtraTime(room, cur);
      }
      return;
    }

    if (type === 'ready_next') {
      const ref = this.clientRoom.get(ws);
      if (!ref) return;
      const room = this.rooms.get(ref.roomCode);
      if (!room || room.state !== 'playing') return;
      const player = room.players.find((p) => p.id === ref.playerId);
      if (!player || player.overDone) return;

      if (room.settings.mode === 'time_attack') {
        const cached = this.getOrCreateCachedOver(room, player.currentOver);
        const cur = cached.deliveries[player.overCursor];
        if (!cur || Number(msg.ballIndex) !== cur.ballIndex) return;
        player.overCursor++;
        if (player.overCursor >= cached.deliveries.length) {
          player.currentOver++;
          player.overCursor = 0;
          player.drsState = createInitialDrsState();
        }
        const nextCached = this.getOrCreateCachedOver(room, player.currentOver);
        this.sendCachedBallToPlayer(room, player, nextCached, nextCached.deliveries[player.overCursor]);
        return;
      }

      const cur = room.overDeliveries[player.overCursor];
      if (!cur || Number(msg.ballIndex) !== cur.ballIndex) return;
      this.applyWideExtraTime(room, cur);
      player.overCursor++;
      if (player.overCursor < room.overDeliveries.length) {
        this.sendBallToPlayer(room, player, room.overDeliveries[player.overCursor]);
      } else {
        player.overDone = true;
        this.send(player.ws, {
          type: 'waiting_over',
          over: room.currentOver,
          overDeadlineAt: room.overDeadlineAt,
        });
        this.checkAllOverDone(room);
      }
      return;
    }

    if (type === 'decision') {
      const ref = this.clientRoom.get(ws);
      if (!ref) return;
      const room = this.rooms.get(ref.roomCode);
      if (!room) return;
      const isTimeAttack = room.settings.mode === 'time_attack';
      // In Time Attack, allow a tiny 500ms network grace for a decision chosen right at 0:00
      if (room.state !== 'playing' && !(isTimeAttack && room.state === 'finished' && Date.now() <= room.matchDeadlineAt + 500)) {
        return;
      }

      const player = room.players.find((p) => p.id === ref.playerId);
      if (!player || player.overDone) return;
      const delivery = isTimeAttack
        ? this.getOrCreateCachedOver(room, player.currentOver).deliveries[player.overCursor]
        : room.overDeliveries[player.overCursor];
      const ballIndex = Number(msg.ballIndex);
      if (!delivery || ballIndex !== delivery.ballIndex || player.answeredBallIndex === ballIndex) return;

      const rawDecision = msg.decision as UmpireDecision | null;
      const rawTime = Number(msg.decisionTime ?? DECISION_TIME_LIMIT);
      // Plausibility check: within decision limit + 0.5s latency allowance, not negative
      const validTime = rawTime >= 0 && rawTime <= DECISION_TIME_LIMIT + 0.5;
      const decision = validTime ? rawDecision : null;
      const clampedTime = Math.min(DECISION_TIME_LIMIT, Math.max(0, rawTime));

      this.applyPlayerDecision(room, player, delivery, decision, clampedTime);
      this.broadcast(room, {
        type: 'leaderboard',
        ballIndex,
        players: this.toSummary(room.players),
      });
      if (isTimeAttack && room.state === 'finished') {
        this.broadcast(room, {
          type: 'match_end',
          mode: 'time_attack',
          standings: this.toSummary(room.players),
        });
      }
    }
  }

  private removeFromRandomQueue(ws: WebSocket): void {
    this.randomQueue = this.randomQueue.filter((q) => q.ws !== ws);
    if (this.randomQueue.length === 0 && this.randomQueueTimer) {
      clearTimeout(this.randomQueueTimer);
      this.randomQueueTimer = null;
    }
  }

  private flushRandomQueue(): void {
    if (this.randomQueueTimer) {
      clearTimeout(this.randomQueueTimer);
      this.randomQueueTimer = null;
    }
    if (this.randomQueue.length === 0) return;

    const batch = this.randomQueue.splice(0, 10);
    const conditionsList: Conditions[] = ['day', 'night', 'overcast'];
    const pitchList: PitchType[] = ['green', 'dusty', 'bouncy', 'flat'];
    const formatList: MatchFormat[] = ['test', 'limited'];

    const code = `RND-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    const settings: MpRoomSettings = {
      conditions: conditionsList[Math.floor(Math.random() * conditionsList.length)],
      pitch: pitchList[Math.floor(Math.random() * pitchList.length)],
      format: formatList[Math.floor(Math.random() * formatList.length)],
      overs: 3,
      camera: 'fpv', // Locked to Umpire FPV for random multiplayer
      callMode: 'lbw_wides', // Online Random always mixes LBW and Wides
    };

    const players: RoomPlayer[] = batch.map((b) => ({
      id: b.userId,
      name: b.email,
      isBot: false,
      disconnected: false,
      points: 0,
      correct: 0,
      ballsJudged: 0,
      totalDecisionTime: 0,
      ws: b.ws,
      drsState: createInitialDrsState(),
      answeredBallIndex: 0,
      overCursor: 0,
      currentOver: 1,
      overDone: false,
    }));

    // If only 1 human found after 20s, add 5 bots (accuracy 60-90%, reaction 1.2-3.5s)
    const withBots = players.length === 1;
    if (withBots) {
      const botNames = ['Umpire-A', 'Umpire-B', 'Umpire-C', 'Umpire-D', 'Umpire-E'];
      for (let i = 0; i < 5; i++) {
        players.push({
          id: `bot-${i + 1}`,
          name: botNames[i],
          isBot: true,
          disconnected: false,
          points: 0,
          correct: 0,
          ballsJudged: 0,
          totalDecisionTime: 0,
          ws: null,
          drsState: createInitialDrsState(),
          botAccuracy: 0.6 + Math.random() * 0.3,
          botReactionSec: 1.2 + Math.random() * 2.3,
          answeredBallIndex: 0,
          overCursor: 0,
          currentOver: 1,
          overDone: false,
        });
      }
    }

    const room: Room = {
      code,
      isPrivate: false,
      hostId: players[0].id,
      settings,
      players,
      state: 'lobby',
      matchSeed: 0,
      currentOver: 1,
      ballIndex: 0,
      overPlan: null,
      overDeliveries: [],
      overDeadlineAt: 0,
      matchDeadlineAt: 0,
      overCache: new Map(),
    };

    this.rooms.set(code, room);
    for (const p of players) {
      if (p.ws) this.clientRoom.set(p.ws, { roomCode: code, playerId: p.id });
    }
    room.autoStartAt = Date.now() + RANDOM_MATCH_START_DELAY_MS;
    this.broadcast(room, {
      type: 'random_match_found',
      code: room.code,
      withBots,
      players: this.toSummary(room.players),
      settings: room.settings,
      startAt: room.autoStartAt,
      serverNow: Date.now(),
    });
    room.autoStartTimer = setTimeout(() => {
      if (room.state === 'lobby') {
        this.startMatch(room);
      }
    }, RANDOM_MATCH_START_DELAY_MS);
  }

  private clearLobbyTimers(room: Room): void {
    if (room.soloTimer) {
      clearTimeout(room.soloTimer);
      room.soloTimer = undefined;
    }
    if (room.autoStartTimer) {
      clearTimeout(room.autoStartTimer);
      room.autoStartTimer = undefined;
    }
    room.soloCloseAt = undefined;
    room.autoStartAt = undefined;
  }

  private updatePrivateLobbyTimers(room: Room, resetAutoStart = false): void {
    if (!room.isPrivate || room.state !== 'lobby') return;
    const activeCount = room.players.filter((p) => !p.isBot && !p.disconnected).length;
    if (activeCount < 2) {
      if (room.autoStartTimer) {
        clearTimeout(room.autoStartTimer);
        room.autoStartTimer = undefined;
        room.autoStartAt = undefined;
      }
      if (!room.soloTimer) {
        room.soloCloseAt = Date.now() + SOLO_LOBBY_TIMEOUT_MS;
        room.soloTimer = setTimeout(() => {
          if (room.state !== 'lobby') return;
          const stillSolo = room.players.filter((p) => !p.isBot && !p.disconnected).length < 2;
          if (stillSolo) {
            this.broadcast(room, {
              type: 'room_closed',
              reason: 'Room closed: no other player joined within 90 seconds.',
            });
            this.clearLobbyTimers(room);
            for (const p of room.players) {
              if (p.ws) this.clientRoom.delete(p.ws);
            }
            this.rooms.delete(room.code);
          }
        }, SOLO_LOBBY_TIMEOUT_MS);
      }
    } else {
      if (room.soloTimer) {
        clearTimeout(room.soloTimer);
        room.soloTimer = undefined;
        room.soloCloseAt = undefined;
      }
      if (resetAutoStart && room.autoStartTimer) {
        clearTimeout(room.autoStartTimer);
        room.autoStartTimer = undefined;
      }
      if (!room.autoStartTimer) {
        room.autoStartAt = Date.now() + TEAM_JOIN_AUTO_START_MS;
        room.autoStartTimer = setTimeout(() => {
          if (room.state === 'lobby') {
            this.startMatch(room);
          }
        }, TEAM_JOIN_AUTO_START_MS);
      }
    }
  }

  private broadcastRoomState(room: Room): void {
    this.broadcast(room, {
      type: 'room_state',
      code: room.code,
      isPrivate: room.isPrivate,
      hostId: room.hostId,
      settings: room.settings,
      state: room.state,
      players: this.toSummary(room.players),
      soloCloseAt: room.soloCloseAt ?? null,
      autoStartAt: room.autoStartAt ?? null,
      serverNow: Date.now(),
    });
  }

  private toSummary(players: RoomPlayer[]): MpPlayerSummary[] {
    return rankPlayers(players).map((p) => ({
      id: p.id,
      name: p.name,
      isBot: p.isBot,
      disconnected: p.disconnected,
      points: p.points,
      correct: p.correct,
      ballsJudged: p.ballsJudged,
      totalDecisionTime: p.totalDecisionTime,
    }));
  }

  private startMatch(room: Room): void {
    this.clearLobbyTimers(room);
    clearTimeout(room.overTimer);
    clearTimeout(room.matchTimer);
    room.state = 'playing';
    room.matchSeed = Math.floor(Math.random() * 900000) + 100000;
    room.currentOver = 1;
    room.ballIndex = 0;
    room.overCache.clear();
    const isTimeAttack = room.settings.mode === 'time_attack';
    const durationMin = room.settings.durationMin === 5 ? 5 : 3;
    room.matchDeadlineAt = isTimeAttack ? Date.now() + durationMin * 60_000 : 0;

    for (const p of room.players) {
      p.points = 0;
      p.correct = 0;
      p.ballsJudged = 0;
      p.totalDecisionTime = 0;
      p.drsState = createInitialDrsState();
      p.answeredBallIndex = 0;
      p.overCursor = 0;
      p.currentOver = 1;
      p.overDone = false;
    }
    this.broadcast(room, {
      type: 'match_start',
      code: room.code,
      isPrivate: room.isPrivate,
      matchSeed: room.matchSeed,
      settings: room.settings,
      players: this.toSummary(room.players),
      matchDeadlineAt: room.matchDeadlineAt,
      serverNow: Date.now(),
    });

    if (isTimeAttack) {
      const over1 = this.getOrCreateCachedOver(room, 1);
      room.matchTimer = setTimeout(() => this.finishTimeAttackMatch(room), durationMin * 60_000);
      for (const p of room.players) {
        if (!p.isBot && !p.disconnected && over1.deliveries.length > 0) {
          this.sendCachedBallToPlayer(room, p, over1, over1.deliveries[0]);
        }
      }
      return;
    }
    this.startOver(room, 1);
  }

  private getOrCreateCachedOver(room: Room, overNum: number): CachedOver {
    const existing = room.overCache.get(overNum);
    if (existing) return existing;

    const plan = planOver(hashSeed(room.matchSeed, overNum));
    const deliveries: OverDelivery[] = [];
    const callMode = room.settings.callMode ?? 'lbw_wides';
    let legalCount = 0;
    let seq = 0;
    while (legalCount < 6 && seq < 12) {
      seq++;
      const ballInOver = legalCount + 1;
      // Deterministic unique ballIndex per (overNum, seq) so players never collide across overs
      const ballIndex = overNum * 100 + seq;
      const swapped = plan.switchAtBall !== null && ballInOver >= plan.switchAtBall;
      const bowlingSide = swapped
        ? plan.initialSide === 'over'
          ? 'around'
          : 'over'
        : plan.initialSide;
      const ballSeed = hashSeed(room.matchSeed, overNum, ballInOver, ballIndex);
      const target = targetForBall(plan, ballInOver, 'realistic');
      const gen = generateDelivery({
        seed: ballSeed,
        bowler: plan.bowler,
        bowlingSide,
        batsmanHand: plan.batsmanHand,
        conditions: room.settings.conditions,
        pitch: room.settings.pitch,
        format: room.settings.format,
        difficulty: 'realistic',
        forcedTarget: target,
        callMode,
      });
      deliveries.push({
        ballIndex,
        ballInOver,
        ballSeed,
        bowlingSide,
        target,
        verdict: gen.verdict,
        switchNotice: plan.switchAtBall === ballInOver,
      });
      if (gen.verdict.truth !== 'WIDE') {
        legalCount++;
      }
    }
    const cached: CachedOver = { overNum, plan, deliveries };
    room.overCache.set(overNum, cached);
    return cached;
  }

  private sendCachedBallToPlayer(room: Room, player: RoomPlayer, cached: CachedOver, d: OverDelivery): void {
    if (!player.ws) return;
    this.send(player.ws, {
      type: 'ball_start',
      ballIndex: d.ballIndex,
      over: cached.overNum,
      ballInOver: d.ballInOver,
      totalBalls: 0,
      ballSeed: d.ballSeed,
      bowler: cached.plan.bowler,
      bowlingSide: d.bowlingSide,
      batsmanHand: cached.plan.batsmanHand,
      switchNotice: d.switchNotice,
      target: d.target,
      callMode: room.settings.callMode ?? 'lbw_wides',
      overDeadlineAt: 0,
      matchDeadlineAt: room.matchDeadlineAt,
      serverNow: Date.now(),
    });
  }

  private finishTimeAttackMatch(room: Room): void {
    clearTimeout(room.matchTimer);
    if (room.state !== 'playing') return;
    room.state = 'finished';
    this.broadcast(room, {
      type: 'match_end',
      mode: 'time_attack',
      standings: this.toSummary(room.players),
    });
  }

  private startOver(room: Room, overNum: number): void {
    if (room.state !== 'playing') return;
    clearTimeout(room.overTimer);
    room.currentOver = overNum;
    room.overPlan = planOver(hashSeed(room.matchSeed, overNum));
    room.overDeliveries = [];
    const callMode = room.settings.callMode ?? 'lbw_wides';

    let legalCount = 0;
    let safety = 0;
    while (legalCount < 6 && safety < 12) {
      safety++;
      const ballInOver = legalCount + 1;
      room.ballIndex++;
      const swapped =
        room.overPlan.switchAtBall !== null && ballInOver >= room.overPlan.switchAtBall;
      const bowlingSide = swapped
        ? room.overPlan.initialSide === 'over'
          ? 'around'
          : 'over'
        : room.overPlan.initialSide;
      const ballSeed = hashSeed(room.matchSeed, overNum, ballInOver, room.ballIndex);
      const target = targetForBall(room.overPlan, ballInOver, 'realistic');
      const gen = generateDelivery({
        seed: ballSeed,
        bowler: room.overPlan.bowler,
        bowlingSide,
        batsmanHand: room.overPlan.batsmanHand,
        conditions: room.settings.conditions,
        pitch: room.settings.pitch,
        format: room.settings.format,
        difficulty: 'realistic',
        forcedTarget: target,
        callMode,
      });
      room.overDeliveries.push({
        ballIndex: room.ballIndex,
        ballInOver,
        ballSeed,
        bowlingSide,
        target,
        verdict: gen.verdict,
        switchNotice: room.overPlan.switchAtBall === ballInOver,
      });
      if (gen.verdict.truth !== 'WIDE') {
        legalCount++;
      }
    }

    const overMs = OVER_DEADLINE_MS;
    room.overDeadlineAt = Date.now() + overMs;
    room.overTimer = setTimeout(() => this.finishOver(room), overMs);
    this.clearBotTimers(room);
    room.botTimers = [];

    for (const p of room.players) {
      p.drsState = createInitialDrsState();
      p.overCursor = 0;
      p.overDone = false;
      if (p.isBot) {
        const rTime = p.botReactionSec ?? 2.8;
        const perBallMs = 6800 + Math.random() * 2000;
        const initialOffsetMs = 4500 + rTime * 600 + Math.random() * 1200;
        room.overDeliveries.forEach((d, idx) => {
          const delayMs = Math.round(initialOffsetMs + idx * perBallMs);
          const timer = setTimeout(() => {
            if (room.state !== 'playing' || p.overCursor > idx) return;
            p.overCursor = idx + 1;
            const botDec = this.pickBotDecision(p, d);
            this.applyPlayerDecision(room, p, d, botDec, rTime);
            if (idx === room.overDeliveries.length - 1) {
              p.overDone = true;
            }
            this.broadcast(room, {
              type: 'leaderboard',
              ballIndex: room.ballIndex,
              players: this.toSummary(room.players),
            });
          }, delayMs);
          room.botTimers!.push(timer);
        });
      } else if (!p.disconnected && room.overDeliveries.length > 0) {
        this.sendBallToPlayer(room, p, room.overDeliveries[0]);
      }
    }
  }

  private applyWideExtraTime(room: Room, delivery: OverDelivery): void {
    if (delivery.verdict.truth !== 'WIDE' || delivery.wideTimeAdded) return;
    if (room.state !== 'playing' || room.overDeadlineAt <= 0) return;
    delivery.wideTimeAdded = true;
    room.overDeadlineAt += WIDE_EXTRA_TIME_MS;
    clearTimeout(room.overTimer);
    const remainingMs = Math.max(0, room.overDeadlineAt - Date.now());
    room.overTimer = setTimeout(() => this.finishOver(room), remainingMs);
    this.broadcast(room, {
      type: 'over_deadline',
      overDeadlineAt: room.overDeadlineAt,
    });
  }

  private clearBotTimers(room: Room): void {
    if (room.botTimers) {
      for (const t of room.botTimers) clearTimeout(t);
      room.botTimers = [];
    }
  }

  private pickBotDecision(p: RoomPlayer, d: OverDelivery): UmpireDecision {
    const acc = p.botAccuracy ?? 0.75;
    const pickCorrect = Math.random() < acc;
    if (d.verdict.truth === 'UMPIRES_CALL') {
      return d.verdict.missesBody
        ? Math.random() < 0.5
          ? 'WIDE'
          : 'FAIR'
        : Math.random() < 0.5
          ? 'OUT'
          : 'NOT_OUT';
    }
    if (pickCorrect) return d.verdict.truth;
    if (d.verdict.truth === 'WIDE') return 'FAIR';
    if (d.verdict.truth === 'FAIR') return 'WIDE';
    return d.verdict.truth === 'OUT' ? 'NOT_OUT' : 'OUT';
  }

  private sendBallToPlayer(room: Room, player: RoomPlayer, d: OverDelivery): void {
    if (!player.ws || !room.overPlan) return;
    this.send(player.ws, {
      type: 'ball_start',
      ballIndex: d.ballIndex,
      over: room.currentOver,
      ballInOver: d.ballInOver,
      totalBalls: room.settings.overs * 6,
      ballSeed: d.ballSeed,
      bowler: room.overPlan.bowler,
      bowlingSide: d.bowlingSide,
      batsmanHand: room.overPlan.batsmanHand,
      switchNotice: d.switchNotice,
      target: d.target,
      callMode: room.settings.callMode ?? 'lbw_wides',
      overDeadlineAt: room.overDeadlineAt,
    });
  }

  private applyPlayerDecision(
    room: Room,
    player: RoomPlayer,
    delivery: OverDelivery,
    decision: UmpireDecision | null,
    decisionTime: number
  ): void {
    player.answeredBallIndex = delivery.ballIndex;

    const drs = resolveDRS({
      seed: delivery.ballSeed,
      decision,
      verdict: delivery.verdict,
      drsState: player.drsState,
    });
    player.drsState = drs.nextDrsState;

    if (room.settings.mode !== 'time_attack' && !player.isBot && drs.reviewed && room.state === 'playing' && room.overDeadlineAt > 0) {
      room.overDeadlineAt += DRS_EXTRA_TIME_MS;
      clearTimeout(room.overTimer);
      this.clearBotTimers(room);
      const remainingMs = Math.max(0, room.overDeadlineAt - Date.now());
      room.overTimer = setTimeout(() => this.finishOver(room), remainingMs);
      this.broadcast(room, {
        type: 'over_deadline',
        overDeadlineAt: room.overDeadlineAt,
      });
    }

    const res = scoreDecision(decision, decisionTime, delivery.verdict.truth, drs);
    player.ballsJudged++;
    if (res.correct) player.correct++;
    player.points += res.points;
    player.totalDecisionTime += decisionTime;

    if (player.ws) {
      this.send(player.ws, {
        type: 'your_ball_outcome',
        ballIndex: delivery.ballIndex,
        points: res.points,
        correct: res.correct,
        timedOut: res.timedOut,
        drs,
        overDeadlineAt: room.overDeadlineAt,
        verdict: delivery.verdict,
      });
    }
  }

  private checkAllOverDone(room: Room): void {
    const allHumansDone = room.players
      .filter((p) => !p.isBot && !p.disconnected)
      .every((p) => p.overDone);
    if (allHumansDone) {
      this.finishOver(room);
    }
  }

  private finishOver(room: Room): void {
    clearTimeout(room.overTimer);
    this.clearBotTimers(room);
    if (room.state !== 'playing') return;

    // Forfeit (0 pts) any remaining unjudged balls for humans; complete remaining balls for bots
    for (const p of room.players) {
      if (p.isBot) {
        const rTime = p.botReactionSec ?? 2.8;
        for (let i = p.overCursor; i < room.overDeliveries.length; i++) {
          const d = room.overDeliveries[i];
          this.applyPlayerDecision(room, p, d, this.pickBotDecision(p, d), rTime);
        }
        p.overCursor = room.overDeliveries.length;
        p.overDone = true;
      } else if (!p.disconnected) {
        for (const d of room.overDeliveries) {
          if (p.answeredBallIndex < d.ballIndex) {
            this.applyPlayerDecision(room, p, d, null, DECISION_TIME_LIMIT);
          }
        }
        p.overDone = true;
      }
    }

    this.broadcast(room, {
      type: 'leaderboard',
      ballIndex: room.ballIndex,
      players: this.toSummary(room.players),
    });

    if (room.currentOver >= room.settings.overs) {
      room.state = 'finished';
      this.broadcast(room, {
        type: 'match_end',
        standings: this.toSummary(room.players),
      });
    } else {
      const nextOver = room.currentOver + 1;
      const nextOverAt = Date.now() + OVER_TRANSITION_MS;
      this.broadcast(room, {
        type: 'over_ended',
        completedOver: room.currentOver,
        nextOver,
        totalOvers: room.settings.overs,
        nextOverAt,
        serverNow: Date.now(),
      });
      room.overTimer = setTimeout(() => {
        if (room.state === 'playing') {
          this.startOver(room, nextOver);
        }
      }, OVER_TRANSITION_MS);
    }
  }

  private handleDisconnect(ws: WebSocket): void {
    this.removeFromRandomQueue(ws);
    const ref = this.clientRoom.get(ws);
    if (!ref) return;
    this.clientRoom.delete(ws);

    const room = this.rooms.get(ref.roomCode);
    if (!room) return;

    const player = room.players.find((p) => p.id === ref.playerId);
    if (player) {
      player.disconnected = true;
      player.ws = null;
    }

    // Transfer host if host left private room
    if (room.isPrivate && room.hostId === ref.playerId) {
      const nextHost = room.players.find((p) => !p.isBot && !p.disconnected);
      if (nextHost) {
        room.hostId = nextHost.id;
      }
    }

    const anyHumanLeft = room.players.some((p) => !p.isBot && !p.disconnected);
    if (!anyHumanLeft) {
      this.clearLobbyTimers(room);
      clearTimeout(room.overTimer);
      clearTimeout(room.matchTimer);
      this.clearBotTimers(room);
      this.rooms.delete(room.code);
      return;
    }

    if (room.state === 'lobby') {
      this.updatePrivateLobbyTimers(room);
      this.broadcastRoomState(room);
    } else if (room.state === 'playing' && room.settings.mode !== 'time_attack') {
      this.checkAllOverDone(room);
    }
  }
}

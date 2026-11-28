import crypto from 'crypto';
import http from 'http';
import { WebSocket, WebSocketServer } from 'ws';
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
  /** Last ball after which this player said "bowl the next one" (tap or 4 s countdown). */
  readyAfterBallIndex: number;
}

/**
 * After a ball, each client plays its replay and then shows "Bowl next" with a 4 s
 * countdown; the next ball starts once every connected human is ready. This is only a
 * safety net for a stalled client (replay ~3-5 s + 4 s countdown + latency).
 */
const NEXT_BALL_FALLBACK_MS = 14_000;

interface Room {
  code: string;
  isPrivate: boolean;
  hostId: string;
  settings: MpRoomSettings;
  players: RoomPlayer[];
  state: 'lobby' | 'playing' | 'finished';
  matchSeed: number;
  currentOver: number;
  ballInOver: number;
  ballIndex: number;
  legalBalls: number;
  lastWasWide: boolean;
  overPlan: OverPlan | null;
  currentTarget?: LbwTruth;
  currentBallSeed: number;
  currentVerdict: LbwVerdict | null;
  ballTimer?: NodeJS.Timeout;
  nextBallTimer?: NodeJS.Timeout;
  /** Between a ball's result and the next delivery. */
  awaitingNext: boolean;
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

  constructor(server: http.Server) {
    this.wss = new WebSocketServer({ server, path: '/ws' });
    // listen errors (e.g. port in use) are reported by the HTTP server's handler
    this.wss.on('error', () => undefined);
    this.wss.on('connection', (ws, req) => this.handleConnection(ws, req));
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
    const cookies = parseCookies(req.headers.cookie);
    let token = cookies[COOKIE_NAME];
    if (!token && req.url) {
      const url = new URL(req.url, 'http://localhost');
      token = url.searchParams.get('token') ?? '';
    }
    const auth = token ? verifyToken(token) : null;
    if (!auth) {
      this.send(ws, { type: 'error', message: 'Authentication required' });
      ws.close();
      return;
    }

    this.send(ws, { type: 'connected', userId: auth.userId, email: auth.email });

    ws.on('message', (raw) => {
      try {
        const msg = JSON.parse(raw.toString()) as Record<string, unknown>;
        this.handleMessage(ws, auth.userId, auth.email, msg);
      } catch {
        this.send(ws, { type: 'error', message: 'Invalid message' });
      }
    });

    ws.on('close', () => this.handleDisconnect(ws));
  }

  private handleMessage(
    ws: WebSocket,
    userId: string,
    email: string,
    msg: Record<string, unknown>
  ): void {
    const type = String(msg.type ?? '');
    const displayName = email.split('@')[0];

    if (type === 'join_random') {
      this.removeFromRandomQueue(ws);
      this.randomQueue.push({ ws, userId, email: displayName });
      this.send(ws, {
        type: 'matchmaking_status',
        playersFound: this.randomQueue.length,
        maxWaitSec: 20,
      });

      if (this.randomQueue.length >= 6) {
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
      const code = generateRoomCode();
      const settings: MpRoomSettings = {
        conditions: s.conditions ?? 'day',
        pitch: s.pitch ?? 'flat',
        format: s.format ?? 'test',
        overs: s.overs ?? 3,
        camera: s.camera ?? 'fpv',
        callMode: s.callMode ?? 'lbw_wides',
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
        readyAfterBallIndex: 0,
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
        ballInOver: 0,
        ballIndex: 0,
        legalBalls: 0,
        lastWasWide: false,
        overPlan: null,
        currentBallSeed: 0,
        currentVerdict: null,
        awaitingNext: false,
      };
      this.rooms.set(code, room);
      this.clientRoom.set(ws, { roomCode: code, playerId: userId });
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
      if (room.players.length >= 6) {
        this.send(ws, { type: 'error', message: 'Room is full (max 6 players).' });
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
        readyAfterBallIndex: 0,
      };
      room.players.push(player);
      this.clientRoom.set(ws, { roomCode: code, playerId: userId });
      this.broadcastRoomState(room);
      return;
    }

    if (type === 'start_room' || type === 'rematch') {
      const ref = this.clientRoom.get(ws);
      if (!ref) return;
      const room = this.rooms.get(ref.roomCode);
      if (!room || room.hostId !== ref.playerId) return;
      this.startMatch(room);
      return;
    }

    if (type === 'ready_next') {
      const ref = this.clientRoom.get(ws);
      if (!ref) return;
      const room = this.rooms.get(ref.roomCode);
      if (!room || room.state !== 'playing' || Number(msg.ballIndex) !== room.ballIndex) return;
      const player = room.players.find((p) => p.id === ref.playerId);
      if (!player) return;
      player.readyAfterBallIndex = room.ballIndex;
      this.checkAllReady(room);
      return;
    }

    if (type === 'decision') {
      const ref = this.clientRoom.get(ws);
      if (!ref) return;
      const room = this.rooms.get(ref.roomCode);
      if (!room || room.state !== 'playing' || !room.currentVerdict) return;

      const ballIndex = Number(msg.ballIndex);
      if (ballIndex !== room.ballIndex) return;

      const player = room.players.find((p) => p.id === ref.playerId);
      if (!player || player.answeredBallIndex === ballIndex) return;

      const rawDecision = msg.decision as UmpireDecision | null;
      const rawTime = Number(msg.decisionTime ?? 5.0);
      // Plausibility check: within 5s + 0.5s latency allowance, not negative
      const validTime = rawTime >= 0 && rawTime <= 5.5;
      const decision = validTime ? rawDecision : null;
      const clampedTime = Math.min(5.0, Math.max(0, rawTime));

      this.applyPlayerDecision(room, player, decision, clampedTime);
      this.checkAllAnswered(room);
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

    const batch = this.randomQueue.splice(0, 6);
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
      readyAfterBallIndex: 0,
    }));

    // If only 1 human found after 20s, add 5 bots (accuracy 60-90%, reaction 1.5-4.5s)
    if (players.length === 1) {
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
          botReactionSec: 1.5 + Math.random() * 3.0,
          answeredBallIndex: 0,
          readyAfterBallIndex: 0,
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
      ballInOver: 0,
      ballIndex: 0,
      legalBalls: 0,
      lastWasWide: false,
      overPlan: null,
      currentBallSeed: 0,
      currentVerdict: null,
      awaitingNext: false,
    };

    this.rooms.set(code, room);
    for (const p of players) {
      if (p.ws) this.clientRoom.set(p.ws, { roomCode: code, playerId: p.id });
    }
    this.startMatch(room);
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
    clearTimeout(room.ballTimer);
    clearTimeout(room.nextBallTimer);
    room.state = 'playing';
    room.matchSeed = Math.floor(Math.random() * 900000) + 100000;
    room.currentOver = 1;
    room.ballInOver = 0;
    room.ballIndex = 0;
    room.legalBalls = 0;
    room.lastWasWide = false;
    for (const p of room.players) {
      p.points = 0;
      p.correct = 0;
      p.ballsJudged = 0;
      p.totalDecisionTime = 0;
      p.drsState = createInitialDrsState();
      p.answeredBallIndex = 0;
      p.readyAfterBallIndex = 0;
    }
    room.awaitingNext = false;
    this.broadcast(room, {
      type: 'match_start',
      matchSeed: room.matchSeed,
      settings: room.settings,
      players: this.toSummary(room.players),
    });
    this.nextBall(room);
  }

  private nextBall(room: Room): void {
    if (room.state !== 'playing') return;
    clearTimeout(room.nextBallTimer);
    room.awaitingNext = false;
    const totalBalls = room.settings.overs * 6;
    if (room.legalBalls >= totalBalls) {
      room.state = 'finished';
      this.broadcast(room, {
        type: 'match_end',
        standings: this.toSummary(room.players),
      });
      return;
    }

    room.ballIndex++;
    if (!room.lastWasWide) {
      room.ballInOver++;
    }
    if (room.ballInOver > 6) {
      room.currentOver++;
      room.ballInOver = 1;
      for (const p of room.players) {
        p.drsState = createInitialDrsState();
      }
    }
    if (!room.overPlan || (room.ballInOver === 1 && !room.lastWasWide)) {
      room.overPlan = planOver(hashSeed(room.matchSeed, room.currentOver));
    }

    const swapped =
      room.overPlan.switchAtBall !== null && room.ballInOver >= room.overPlan.switchAtBall;
    const bowlingSide = swapped
      ? room.overPlan.initialSide === 'over'
        ? 'around'
        : 'over'
      : room.overPlan.initialSide;

    room.currentBallSeed = hashSeed(room.matchSeed, room.currentOver, room.ballInOver, room.ballIndex);
    room.currentTarget = targetForBall(room.overPlan, room.ballInOver, 'realistic');
    const callMode = room.settings.callMode ?? 'lbw_wides';
    const gen = generateDelivery({
      seed: room.currentBallSeed,
      bowler: room.overPlan.bowler,
      bowlingSide,
      batsmanHand: room.overPlan.batsmanHand,
      conditions: room.settings.conditions,
      pitch: room.settings.pitch,
      format: room.settings.format,
      difficulty: 'realistic',
      forcedTarget: room.currentTarget,
      callMode,
    });
    room.currentVerdict = gen.verdict;
    room.lastWasWide = gen.verdict.truth === 'WIDE';
    if (!room.lastWasWide) {
      room.legalBalls++;
    }

    // Resolve bots immediately for their reaction time
    for (const p of room.players) {
      if (p.isBot) {
        const acc = p.botAccuracy ?? 0.75;
        const rTime = p.botReactionSec ?? 2.8;
        const pickCorrect = Math.random() < acc;
        let botDec: UmpireDecision;
        if (gen.verdict.truth === 'UMPIRES_CALL') {
          botDec = Math.random() < 0.5 ? 'OUT' : 'NOT_OUT';
        } else if (pickCorrect) {
          botDec = gen.verdict.truth;
        } else if (gen.verdict.truth === 'WIDE') {
          botDec = 'FAIR';
        } else if (gen.verdict.truth === 'FAIR') {
          botDec = 'WIDE';
        } else {
          botDec = gen.verdict.truth === 'OUT' ? 'NOT_OUT' : 'OUT';
        }
        this.applyPlayerDecision(room, p, botDec, rTime);
      }
    }

    this.broadcast(room, {
      type: 'ball_start',
      ballIndex: room.ballIndex,
      over: room.currentOver,
      ballInOver: room.ballInOver,
      totalBalls,
      ballSeed: room.currentBallSeed,
      bowler: room.overPlan.bowler,
      bowlingSide,
      batsmanHand: room.overPlan.batsmanHand,
      switchNotice: room.overPlan.switchAtBall === room.ballInOver,
      target: room.currentTarget,
      callMode,
    });

    // Timeout safety if a human takes too long (runup up to 2.6s + flight/ball-dead ~1.8s + 5s decision + latency)
    room.ballTimer = setTimeout(() => this.finishBall(room), 10500);
  }

  private applyPlayerDecision(
    room: Room,
    player: RoomPlayer,
    decision: UmpireDecision | null,
    decisionTime: number
  ): void {
    if (!room.currentVerdict) return;
    player.answeredBallIndex = room.ballIndex;

    const drs = resolveDRS({
      seed: room.currentBallSeed,
      decision,
      verdict: room.currentVerdict,
      drsState: player.drsState,
    });
    player.drsState = drs.nextDrsState;

    const res = scoreDecision(decision, decisionTime, room.currentVerdict.truth, drs);
    player.ballsJudged++;
    if (res.correct) player.correct++;
    player.points += res.points;
    player.totalDecisionTime += decisionTime;

    if (player.ws) {
      this.send(player.ws, {
        type: 'your_ball_outcome',
        ballIndex: room.ballIndex,
        points: res.points,
        correct: res.correct,
        timedOut: res.timedOut,
        drs,
        verdict: room.currentVerdict,
      });
    }
  }

  private checkAllAnswered(room: Room): void {
    const allHumansDone = room.players
      .filter((p) => !p.isBot && !p.disconnected)
      .every((p) => p.answeredBallIndex === room.ballIndex);
    if (allHumansDone) {
      this.finishBall(room);
    }
  }

  private finishBall(room: Room): void {
    clearTimeout(room.ballTimer);
    if (room.state !== 'playing') return;

    // Score 0 for any connected human who didn't answer in time
    for (const p of room.players) {
      if (!p.isBot && !p.disconnected && p.answeredBallIndex !== room.ballIndex) {
        this.applyPlayerDecision(room, p, null, 5.0);
      }
    }

    this.broadcast(room, {
      type: 'leaderboard',
      ballIndex: room.ballIndex,
      players: this.toSummary(room.players),
    });

    // Wait for every umpire's "Bowl next" (tap, or their 4 s countdown after the replay)
    room.awaitingNext = true;
    clearTimeout(room.nextBallTimer);
    room.nextBallTimer = setTimeout(() => this.nextBall(room), NEXT_BALL_FALLBACK_MS);
    this.checkAllReady(room);
  }

  private checkAllReady(room: Room): void {
    if (!room.awaitingNext) return;
    const humans = room.players.filter((p) => !p.isBot && !p.disconnected);
    if (humans.every((p) => p.readyAfterBallIndex === room.ballIndex)) this.nextBall(room);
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
      clearTimeout(room.ballTimer);
      clearTimeout(room.nextBallTimer);
      this.rooms.delete(room.code);
      return;
    }

    if (room.state === 'lobby') {
      this.broadcastRoomState(room);
    } else if (room.state === 'playing') {
      if (room.awaitingNext) this.checkAllReady(room);
      else this.checkAllAnswered(room);
    }
  }
}

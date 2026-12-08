import crypto from 'crypto';
import { Request, Router } from 'express';
import { getIstDateKey } from '@shared/dailyChallenge';
import { AuthedRequest, COOKIE_NAME, requireAuth, verifyToken } from '../auth';
import { getDb, isEntryOwnedBy } from '../db';

export const statsRouter = Router();

statsRouter.get('/', requireAuth, async (req: AuthedRequest, res) => {
  try {
    const db = getDb();
    const stats = await db.getStats(req.user!.userId);
    res.json(stats);
  } catch (err) {
    console.error('[Stats] GET error:', err);
    res.status(500).json({ error: 'Failed to load stats' });
  }
});

statsRouter.post('/ball', requireAuth, async (req: AuthedRequest, res) => {
  try {
    const {
      correct,
      points,
      decisionTime,
      truth,
      overturned,
      pitch,
      conditions,
      matchCompleted,
      matchPoints,
    } = req.body ?? {};

    const db = getDb();
    const s = await db.getStats(req.user!.userId);

    s.ballsJudged += 1;
    if (correct) {
      s.correctCount += 1;
      s.currentStreak += 1;
      if (s.currentStreak > s.bestStreak) s.bestStreak = s.currentStreak;
    } else {
      s.currentStreak = 0;
    }

    if (truth === 'OUT') {
      s.outTotal += 1;
      if (correct) s.outCorrect += 1;
    } else if (truth === 'NOT_OUT') {
      s.notOutTotal += 1;
      if (correct) s.notOutCorrect += 1;
    }

    if (typeof decisionTime === 'number' && decisionTime >= 0) {
      s.totalDecisionTime += decisionTime;
    }
    if (typeof points === 'number') {
      s.totalPoints += points;
    }
    if (overturned) {
      s.overturnedByDrs += 1;
    }

    if (typeof pitch === 'string') {
      const p = s.byPitch[pitch] ?? { total: 0, correct: 0 };
      p.total += 1;
      if (correct) p.correct += 1;
      s.byPitch[pitch] = p;
    }

    if (typeof conditions === 'string') {
      const c = s.byCondition[conditions] ?? { total: 0, correct: 0 };
      c.total += 1;
      if (correct) c.correct += 1;
      s.byCondition[conditions] = c;
    }

    if (matchCompleted) {
      s.matches += 1;
      if (typeof matchPoints === 'number' && matchPoints > s.bestPoints) {
        s.bestPoints = matchPoints;
      }
    }

    await db.saveStats(req.user!.userId, s);
    res.json(s);
  } catch (err) {
    console.error('[Stats] POST error:', err);
    res.status(500).json({ error: 'Failed to update stats' });
  }
});

function resolveOwnerKey(req: Request, rawClientId?: unknown): string | undefined {
  const token = req.cookies?.[COOKIE_NAME] || req.headers.authorization?.replace(/^Bearer\s+/i, '') || '';
  const auth = token ? verifyToken(token) : null;
  if (auth) return `user_${auth.userId}`;
  const cleanClientId = String(rawClientId ?? '').trim().slice(0, 64);
  return cleanClientId ? `guest_${cleanClientId}` : undefined;
}

function toPublicStreakEntry<T extends { ownerKey?: string }>(
  entry: T
): Omit<T, 'ownerKey'> {
  const { ownerKey: _omit, ...publicEntry } = entry;
  return publicEntry;
}

statsRouter.post('/streak', async (req, res) => {
  try {
    const { name, streak, points, callMode, pitch, isGuest, lives_burnt, clientId } = req.body ?? {};
    const token = req.cookies?.[COOKIE_NAME] || req.headers.authorization?.replace(/^Bearer\s+/i, '') || '';
    const auth = token ? verifyToken(token) : null;
    const ownerKey = resolveOwnerKey(req, clientId);
    const cleanName = (auth?.name?.trim() || String(name ?? '').trim() || auth?.email.split('@')[0] || 'Umpire').slice(0, 24);
    const cleanStreak = Math.max(0, Math.floor(Number(streak ?? 0)));
    const cleanPoints = Math.max(0, Math.floor(Number(points ?? 0)));
    const cleanLivesBurnt = Math.max(0, Math.floor(Number(lives_burnt ?? 0)));
    const validPitches = new Set(['green', 'dusty', 'bouncy', 'flat']);
    const cleanPitch = validPitches.has(String(pitch)) ? String(pitch) : 'flat';
    if (cleanStreak <= 0) {
      res.status(400).json({ error: 'Streak must be at least 1' });
      return;
    }
    const entry = {
      id: crypto.randomUUID(),
      name: cleanName,
      streak: cleanStreak,
      points: cleanPoints,
      callMode: callMode === 'lbw_wides' ? 'lbw_wides' : 'lbw_only',
      pitch: cleanPitch,
      isGuest: Boolean(isGuest),
      lives_burnt: cleanLivesBurnt,
      ...(ownerKey ? { ownerKey } : {}),
      createdAt: new Date().toISOString(),
    };
    await getDb().saveStreakEntry(entry);
    res.json({ ok: true, entry: toPublicStreakEntry(entry) });
  } catch (err) {
    console.error('[Stats] POST /streak error:', err);
    res.status(500).json({ error: 'Failed to save streak' });
  }
});

statsRouter.get('/leaderboard', async (req, res) => {
  try {
    const rawPeriod = String(req.query.period ?? 'daily');
    const period =
      rawPeriod === 'monthly' || rawPeriod === 'weekly' || rawPeriod === 'all'
        ? rawPeriod
        : 'daily';
    const validPitches = new Set(['green', 'dusty', 'bouncy', 'flat']);
    const pitch = validPitches.has(String(req.query.pitch)) ? String(req.query.pitch) : 'green';
    const token = req.cookies?.[COOKIE_NAME] || req.headers.authorization?.replace(/^Bearer\s+/i, '') || '';
    const auth = token ? verifyToken(token) : null;
    const ownerKey = resolveOwnerKey(req, req.query.clientId);
    const legacyName = auth ? (auth.name?.trim() || auth.email.split('@')[0]) : undefined;
    const result =
      period === 'all'
        ? await getDb().getAllTimeTopStreaksWithSelf(10, pitch, ownerKey, legacyName)
        : await getDb().getTopStreaksWithSelf(
            new Date(
              Date.now() - (period === 'monthly' ? 30 : period === 'weekly' ? 7 : 1) * 86_400_000
            ).toISOString(),
            10,
            pitch,
            ownerKey,
            legacyName
          );
    const entries = result.entries.map((entry) => ({
      ...toPublicStreakEntry(entry),
      isMine: isEntryOwnedBy(entry, ownerKey, legacyName),
    }));
    const myBest = result.myBest
      ? { rank: result.myBest.rank, entry: toPublicStreakEntry(result.myBest.entry) }
      : null;
    res.json({ period, pitch, entries, myBest });
  } catch (err) {
    console.error('[Stats] GET /leaderboard error:', err);
    res.status(500).json({ error: 'Failed to load leaderboard' });
  }
});

statsRouter.get('/daily', async (req, res) => {
  try {
    const dateKey = String(req.query.dateKey ?? getIstDateKey()).slice(0, 10);
    const clientId = String(req.query.clientId ?? '').trim().slice(0, 64);
    const token = req.cookies?.[COOKIE_NAME] || req.headers.authorization?.replace(/^Bearer\s+/i, '') || '';
    const auth = token ? verifyToken(token) : null;
    const identity = auth ? `user_${auth.userId}` : clientId;
    const entries = await getDb().getDailyEntries(dateKey, 50);
    const myEntry = identity ? entries.find((e) => e.clientId === identity) ?? null : null;
    const completedByClient = Boolean(myEntry);
    res.json({ dateKey, entries, completedByClient, myEntry });
  } catch (err) {
    console.error('[Stats] GET /daily error:', err);
    res.status(500).json({ error: 'Failed to load daily leaderboard' });
  }
});

statsRouter.post('/daily', async (req, res) => {
  try {
    const { dateKey, clientId, name, points, streak, ballsJudged, isGuest } = req.body ?? {};
    const cleanDate = String(dateKey ?? getIstDateKey()).slice(0, 10);
    const token = req.cookies?.[COOKIE_NAME] || req.headers.authorization?.replace(/^Bearer\s+/i, '') || '';
    const auth = token ? verifyToken(token) : null;
    const rawClientId = String(clientId ?? '').trim().slice(0, 64);
    const cleanIdentity = auth ? `user_${auth.userId}` : rawClientId;
    if (!cleanIdentity) {
      res.status(400).json({ error: 'Missing clientId' });
      return;
    }
    const cleanName = (auth?.name?.trim() || String(name ?? '').trim() || auth?.email.split('@')[0] || 'Umpire').slice(0, 24);
    const entry = {
      id: crypto.randomUUID(),
      dateKey: cleanDate,
      clientId: cleanIdentity,
      name: cleanName,
      points: Math.max(0, Math.floor(Number(points ?? 0))),
      streak: Math.max(0, Math.floor(Number(streak ?? 0))),
      ballsJudged: Math.max(0, Math.floor(Number(ballsJudged ?? 0))),
      isGuest: Boolean(isGuest && !auth),
      completedAt: new Date().toISOString(),
    };
    const saved = await getDb().saveDailyEntry(entry);
    res.json({ ok: true, saved, entry });
  } catch (err) {
    console.error('[Stats] POST /daily error:', err);
    res.status(500).json({ error: 'Failed to save daily completion' });
  }
});

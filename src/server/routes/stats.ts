import { Router } from 'express';
import { AuthedRequest, requireAuth } from '../auth';
import { getDb } from '../db';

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

import { Router } from 'express';
import { CareerSaveState } from '@shared/career';
import { AuthedRequest, requireAuth } from '../auth';
import { getDb } from '../db';

export const careerRouter = Router();

careerRouter.get('/', requireAuth, async (req: AuthedRequest, res) => {
  try {
    const db = getDb();
    const state = await db.getCareer(req.user!.userId);
    res.json(state);
  } catch (err) {
    console.error('[Career] GET error:', err);
    res.status(500).json({ error: 'Failed to load career' });
  }
});

careerRouter.put('/', requireAuth, async (req: AuthedRequest, res) => {
  try {
    const body = req.body as CareerSaveState;
    if (typeof body?.tierIndex !== 'number' || typeof body?.umpireRating !== 'number') {
      res.status(400).json({ error: 'Invalid career payload' });
      return;
    }
    const db = getDb();
    await db.saveCareer(req.user!.userId, body);
    res.json({ ok: true });
  } catch (err) {
    console.error('[Career] PUT error:', err);
    res.status(500).json({ error: 'Failed to save career' });
  }
});

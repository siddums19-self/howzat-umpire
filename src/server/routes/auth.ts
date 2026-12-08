import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { Router } from 'express';
import {
  AuthedRequest,
  clearAuthCookie,
  loginRateLimiter,
  requireAuth,
  setAuthCookie,
  signToken,
} from '../auth';
import { getDb } from '../db';

export const authRouter = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

authRouter.post('/signup', async (req, res) => {
  try {
    const name = String(req.body?.name ?? '').trim().slice(0, 24);
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '');
    const clientId = String(req.body?.clientId ?? '').trim().slice(0, 64);

    if (!name) {
      res.status(400).json({ error: 'Please enter your name.' });
      return;
    }
    if (!EMAIL_RE.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (password.length < 8 || !/\d/.test(password)) {
      res.status(400).json({ error: 'Password must be at least 8 characters and include a number.' });
      return;
    }

    const db = getDb();
    const existing = await db.getUserByEmail(email);
    if (existing) {
      res.status(409).json({ error: 'Unable to create account with those details.' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const userId = crypto.randomUUID();
    await db.createUser({
      id: userId,
      name,
      email,
      passwordHash,
      createdAt: new Date().toISOString(),
    });
    if (clientId) {
      await db.claimGuestData(clientId, userId, name);
    }

    const token = signToken({ userId, email, name });
    setAuthCookie(res, token);
    res.status(201).json({ user: { id: userId, email, name }, token });
  } catch (err) {
    console.error('[Auth] Signup error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

authRouter.post('/login', loginRateLimiter, async (req, res) => {
  try {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '');

    const db = getDb();
    const user = await db.getUserByEmail(email);
    if (!user) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const displayName = user.name || user.email.split('@')[0];
    const token = signToken({ userId: user.id, email: user.email, name: displayName });
    setAuthCookie(res, token);
    res.json({ user: { id: user.id, email: user.email, name: displayName }, token });
  } catch (err) {
    console.error('[Auth] Login error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

authRouter.post('/logout', (_req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

authRouter.get('/me', requireAuth, async (req: AuthedRequest, res) => {
  const user = await getDb().getUserById(req.user!.userId);
  const name = user?.name || req.user!.name || req.user!.email.split('@')[0];
  res.json({ user: { id: req.user!.userId, email: req.user!.email, name } });
});

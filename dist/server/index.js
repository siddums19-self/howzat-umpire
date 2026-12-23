// src/server/index.ts
import compression from "compression";
import cookieParser from "cookie-parser";
import express from "express";
import http from "http";
import path from "path";

// src/server/auth.ts
import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt from "jsonwebtoken";

// src/server/db.ts
import { Firestore } from "@google-cloud/firestore";

// src/shared/career.ts
function createInitialCareerSave() {
  return {
    tierIndex: 0,
    assignmentIndex: 0,
    umpireRating: 1e3,
    completedAssignments: [],
    unlockedVenues: ["Oakfield Oval"],
    activeMatch: null
  };
}

// src/server/db.ts
function createEmptyStats() {
  return {
    matches: 0,
    ballsJudged: 0,
    correctCount: 0,
    outTotal: 0,
    outCorrect: 0,
    notOutTotal: 0,
    notOutCorrect: 0,
    totalDecisionTime: 0,
    totalPoints: 0,
    bestPoints: 0,
    currentStreak: 0,
    bestStreak: 0,
    overturnedByDrs: 0,
    byPitch: {},
    byCondition: {}
  };
}
function sortTopStreaks(entries, limit) {
  return [...entries].sort((a, b) => b.streak !== a.streak ? b.streak - a.streak : b.points - a.points).slice(0, limit);
}
function isBetterStreak(a, b) {
  return a.streak !== b.streak ? a.streak > b.streak : a.points > b.points;
}
function isEntryOwnedBy(e, ownerKey, legacyName) {
  if (ownerKey && e.ownerKey === ownerKey) return true;
  if (!e.ownerKey && !e.isGuest && legacyName) {
    return e.name.trim().toLowerCase() === legacyName.trim().toLowerCase();
  }
  return false;
}
function findMyBestInSorted(sorted, ownerKey, legacyName) {
  if (!ownerKey && !legacyName) return null;
  const idx = sorted.findIndex((e) => isEntryOwnedBy(e, ownerKey, legacyName));
  return idx >= 0 ? { rank: idx + 1, entry: sorted[idx] } : null;
}
var InMemoryDb = class {
  users = /* @__PURE__ */ new Map();
  careers = /* @__PURE__ */ new Map();
  stats = /* @__PURE__ */ new Map();
  matches = /* @__PURE__ */ new Map();
  streaks = [];
  dailies = [];
  async getUserByEmail(email) {
    const lower = email.toLowerCase();
    for (const u of this.users.values()) {
      if (u.email.toLowerCase() === lower) return u;
    }
    return null;
  }
  async getUserById(id) {
    return this.users.get(id) ?? null;
  }
  async createUser(user) {
    this.users.set(user.id, user);
  }
  async getCareer(userId) {
    return this.careers.get(userId) ?? createInitialCareerSave();
  }
  async saveCareer(userId, state) {
    this.careers.set(userId, state);
  }
  async getStats(userId) {
    return this.stats.get(userId) ?? createEmptyStats();
  }
  async saveStats(userId, stats) {
    this.stats.set(userId, stats);
  }
  async saveMatchRecord(matchId, data) {
    this.matches.set(matchId, data);
  }
  async saveStreakEntry(entry) {
    this.streaks.push(entry);
  }
  async getTopStreaks(sinceIso, limit, pitch) {
    return sortTopStreaks(
      this.streaks.filter((e) => e.createdAt >= sinceIso && (!pitch || pitch === "all" || e.pitch === pitch)),
      limit
    );
  }
  async getAllTimeTopStreaks(limit, pitch) {
    return sortTopStreaks(
      this.streaks.filter((e) => !pitch || pitch === "all" || e.pitch === pitch),
      limit
    );
  }
  async getTopStreaksWithSelf(sinceIso, limit, pitch, ownerKey, legacyName) {
    const sorted = sortTopStreaks(
      this.streaks.filter((e) => e.createdAt >= sinceIso && (!pitch || pitch === "all" || e.pitch === pitch)),
      this.streaks.length || limit
    );
    return { entries: sorted.slice(0, limit), myBest: findMyBestInSorted(sorted, ownerKey, legacyName) };
  }
  async getAllTimeTopStreaksWithSelf(limit, pitch, ownerKey, legacyName) {
    const sorted = sortTopStreaks(
      this.streaks.filter((e) => !pitch || pitch === "all" || e.pitch === pitch),
      this.streaks.length || limit
    );
    return { entries: sorted.slice(0, limit), myBest: findMyBestInSorted(sorted, ownerKey, legacyName) };
  }
  async saveDailyEntry(entry) {
    const exists = this.dailies.some((e) => e.dateKey === entry.dateKey && e.clientId === entry.clientId);
    if (exists) return false;
    this.dailies.push(entry);
    return true;
  }
  async getDailyEntries(dateKey, limit) {
    return this.dailies.filter((e) => e.dateKey === dateKey).sort((a, b) => a.completedAt.localeCompare(b.completedAt)).slice(0, limit);
  }
  async claimGuestData(guestClientId, userId, userName) {
    const guestOwnerKey = `guest_${guestClientId}`;
    const userOwnerKey = `user_${userId}`;
    for (const s of this.streaks) {
      if (s.ownerKey === guestOwnerKey) {
        s.ownerKey = userOwnerKey;
        s.isGuest = false;
        if (userName) s.name = userName;
      }
    }
    for (const d of this.dailies) {
      if (d.clientId === guestClientId) {
        d.clientId = userOwnerKey;
        d.isGuest = false;
        if (userName) d.name = userName;
      }
    }
  }
};
var FirestoreDb = class _FirestoreDb {
  fs;
  constructor(fs) {
    this.fs = fs;
  }
  async getUserByEmail(email) {
    const snap = await this.fs.collection("users").where("email", "==", email.toLowerCase()).limit(1).get();
    if (snap.empty) return null;
    return snap.docs[0].data();
  }
  async getUserById(id) {
    const doc = await this.fs.collection("users").doc(id).get();
    return doc.exists ? doc.data() : null;
  }
  async createUser(user) {
    await this.fs.collection("users").doc(user.id).set({
      ...user,
      email: user.email.toLowerCase()
    });
  }
  async getCareer(userId) {
    const doc = await this.fs.collection("careerSaves").doc(userId).get();
    return doc.exists ? doc.data() : createInitialCareerSave();
  }
  async saveCareer(userId, state) {
    await this.fs.collection("careerSaves").doc(userId).set(state);
  }
  async getStats(userId) {
    const doc = await this.fs.collection("stats").doc(userId).get();
    return doc.exists ? doc.data() : createEmptyStats();
  }
  async saveStats(userId, stats) {
    await this.fs.collection("stats").doc(userId).set(stats);
  }
  async saveMatchRecord(matchId, data) {
    await this.fs.collection("matches").doc(matchId).set(data);
  }
  allTimeCache = /* @__PURE__ */ new Map();
  playerBestCache = /* @__PURE__ */ new Map();
  allTimeRankCache = /* @__PURE__ */ new Map();
  static ALL_TIME_CACHE_TTL_MS = 5 * 60 * 1e3;
  static ALL_TIME_LIMIT = 10;
  qualifiesForTop10(entries, candidate) {
    if (entries.length < _FirestoreDb.ALL_TIME_LIMIT) return true;
    const last = entries[entries.length - 1];
    return isBetterStreak(candidate, last);
  }
  async getPlayerBestMap(ownerKey) {
    const cached = this.playerBestCache.get(ownerKey);
    if (cached) return cached;
    const doc = await this.fs.collection("player_bests").doc(ownerKey).get();
    const byPitch = doc.exists ? doc.data()?.byPitch ?? {} : {};
    this.playerBestCache.set(ownerKey, byPitch);
    return byPitch;
  }
  async saveStreakEntry(entry) {
    await this.fs.collection("streaks").doc(entry.id).set(entry);
    const pitchKey = entry.pitch || "green";
    if (entry.ownerKey) {
      const byPitch = await this.getPlayerBestMap(entry.ownerKey);
      const prev = byPitch[pitchKey];
      if (!prev || isBetterStreak(entry, prev)) {
        const nextMap = { ...byPitch, [pitchKey]: entry };
        this.playerBestCache.set(entry.ownerKey, nextMap);
        await this.fs.collection("player_bests").doc(entry.ownerKey).set({ byPitch: nextMap }, { merge: true });
      }
    }
    const cached = this.allTimeCache.get(pitchKey);
    if (cached && Date.now() - cached.fetchedAt < _FirestoreDb.ALL_TIME_CACHE_TTL_MS && !this.qualifiesForTop10(cached.entries, entry)) {
      return;
    }
    const summaryRef = this.fs.collection("leaderboards").doc(`all_time_${pitchKey}`);
    await this.fs.runTransaction(async (tx) => {
      const doc = await tx.get(summaryRef);
      if (!doc.exists) {
        return;
      }
      const existing = (doc.data()?.entries ?? []).filter(
        (e) => e.id !== entry.id
      );
      if (!this.qualifiesForTop10(existing, entry)) {
        this.allTimeCache.set(pitchKey, { entries: existing, fetchedAt: Date.now() });
        return;
      }
      const next = sortTopStreaks([...existing, entry], _FirestoreDb.ALL_TIME_LIMIT);
      tx.set(summaryRef, { entries: next, updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
      this.allTimeCache.set(pitchKey, { entries: next, fetchedAt: Date.now() });
    });
  }
  async getTopStreaks(sinceIso, limit, pitch) {
    const snap = await this.fs.collection("streaks").where("createdAt", ">=", sinceIso).get();
    return sortTopStreaks(
      snap.docs.map((d) => d.data()).filter((e) => !pitch || pitch === "all" || e.pitch === pitch),
      limit
    );
  }
  async getAllTimeTopStreaks(limit, pitch) {
    const pitchKey = !pitch || pitch === "all" ? "green" : pitch;
    const cached = this.allTimeCache.get(pitchKey);
    if (cached && Date.now() - cached.fetchedAt < _FirestoreDb.ALL_TIME_CACHE_TTL_MS) {
      return cached.entries.slice(0, limit);
    }
    const summaryRef = this.fs.collection("leaderboards").doc(`all_time_${pitchKey}`);
    const doc = await summaryRef.get();
    if (doc.exists) {
      const entries = doc.data()?.entries ?? [];
      this.allTimeCache.set(pitchKey, { entries, fetchedAt: Date.now() });
      return entries.slice(0, limit);
    }
    const snap = await this.fs.collection("streaks").where("pitch", "==", pitchKey).get();
    const top = sortTopStreaks(
      snap.docs.map((d) => d.data()),
      _FirestoreDb.ALL_TIME_LIMIT
    );
    await summaryRef.set({ entries: top, updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
    this.allTimeCache.set(pitchKey, { entries: top, fetchedAt: Date.now() });
    return top.slice(0, limit);
  }
  async getTopStreaksWithSelf(sinceIso, limit, pitch, ownerKey, legacyName) {
    const snap = await this.fs.collection("streaks").where("createdAt", ">=", sinceIso).get();
    const filtered = snap.docs.map((d) => d.data()).filter((e) => !pitch || pitch === "all" || e.pitch === pitch);
    const sorted = sortTopStreaks(filtered, Math.max(limit, filtered.length));
    return { entries: sorted.slice(0, limit), myBest: findMyBestInSorted(sorted, ownerKey, legacyName) };
  }
  async getAllTimeTopStreaksWithSelf(limit, pitch, ownerKey, legacyName) {
    const entries = await this.getAllTimeTopStreaks(limit, pitch);
    if (!ownerKey && !legacyName) return { entries, myBest: null };
    const inTop = findMyBestInSorted(entries, ownerKey, legacyName);
    if (inTop) return { entries, myBest: inTop };
    if (!ownerKey) return { entries, myBest: null };
    const byPitch = await this.getPlayerBestMap(ownerKey);
    const best = byPitch[pitch];
    if (!best) return { entries, myBest: null };
    const rankKey = `${pitch}:${best.streak}:${best.points}`;
    const cachedRank = this.allTimeRankCache.get(rankKey);
    if (cachedRank && Date.now() - cachedRank.fetchedAt < _FirestoreDb.ALL_TIME_CACHE_TTL_MS) {
      return { entries, myBest: { rank: cachedRank.rank, entry: best } };
    }
    try {
      const higherSnap = await this.fs.collection("streaks").where("pitch", "==", pitch).where("streak", ">", best.streak).count().get();
      const rank = Math.max(entries.length + 1, higherSnap.data().count + 1);
      this.allTimeRankCache.set(rankKey, { rank, fetchedAt: Date.now() });
      return { entries, myBest: { rank, entry: best } };
    } catch {
      return { entries, myBest: { rank: null, entry: best } };
    }
  }
  async saveDailyEntry(entry) {
    const docId = `${entry.dateKey}_${entry.clientId}`;
    const ref = this.fs.collection("dailyCompletions").doc(docId);
    const existing = await ref.get();
    if (existing.exists) return false;
    await ref.set(entry);
    return true;
  }
  async getDailyEntries(dateKey, limit) {
    const snap = await this.fs.collection("dailyCompletions").where("dateKey", "==", dateKey).get();
    return snap.docs.map((d) => d.data()).sort((a, b) => a.completedAt.localeCompare(b.completedAt)).slice(0, limit);
  }
  async claimGuestData(guestClientId, userId, userName) {
    const guestOwnerKey = `guest_${guestClientId}`;
    const userOwnerKey = `user_${userId}`;
    const streakSnap = await this.fs.collection("streaks").where("ownerKey", "==", guestOwnerKey).get();
    if (!streakSnap.empty) {
      const batch = this.fs.batch();
      for (const doc of streakSnap.docs) {
        batch.update(doc.ref, {
          ownerKey: userOwnerKey,
          isGuest: false,
          ...userName ? { name: userName } : {}
        });
      }
      await batch.commit();
    }
    const guestBestRef = this.fs.collection("player_bests").doc(guestOwnerKey);
    const guestBestDoc = await guestBestRef.get();
    if (guestBestDoc.exists) {
      const guestByPitch = guestBestDoc.data()?.byPitch ?? {};
      const userByPitch = await this.getPlayerBestMap(userOwnerKey);
      const merged = { ...userByPitch };
      for (const [pitchKey, entry] of Object.entries(guestByPitch)) {
        const claimed = {
          ...entry,
          ownerKey: userOwnerKey,
          isGuest: false,
          ...userName ? { name: userName } : {}
        };
        const prev = merged[pitchKey];
        if (!prev || isBetterStreak(claimed, prev)) {
          merged[pitchKey] = claimed;
        }
      }
      this.playerBestCache.set(userOwnerKey, merged);
      this.playerBestCache.delete(guestOwnerKey);
      await this.fs.collection("player_bests").doc(userOwnerKey).set({ byPitch: merged }, { merge: true });
      await guestBestRef.delete();
    }
    for (const pitchKey of ["green", "dusty", "bouncy", "flat"]) {
      const summaryRef = this.fs.collection("leaderboards").doc(`all_time_${pitchKey}`);
      const doc = await summaryRef.get();
      if (!doc.exists) continue;
      const entries = doc.data()?.entries ?? [];
      let changed = false;
      const next = entries.map((e) => {
        if (e.ownerKey !== guestOwnerKey) return e;
        changed = true;
        return {
          ...e,
          ownerKey: userOwnerKey,
          isGuest: false,
          ...userName ? { name: userName } : {}
        };
      });
      if (changed) {
        await summaryRef.set({ entries: next, updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
        this.allTimeCache.set(pitchKey, { entries: next, fetchedAt: Date.now() });
      }
    }
    const dailySnap = await this.fs.collection("dailyCompletions").where("clientId", "==", guestClientId).get();
    for (const doc of dailySnap.docs) {
      const data = doc.data();
      const newDocId = `${data.dateKey}_${userOwnerKey}`;
      await this.fs.collection("dailyCompletions").doc(newDocId).set({
        ...data,
        clientId: userOwnerKey,
        isGuest: false,
        ...userName ? { name: userName } : {}
      });
      if (doc.id !== newDocId) {
        await doc.ref.delete();
      }
    }
  }
};
var dbInstance = null;
function getDb() {
  if (dbInstance) return dbInstance;
  const useFirestore = Boolean(process.env.FIRESTORE_EMULATOR_HOST) || Boolean(process.env.GOOGLE_CLOUD_PROJECT) || Boolean(process.env.K_SERVICE);
  if (useFirestore) {
    const databaseId = process.env.FIRESTORE_DATABASE_ID || "howzat-umpire-dn";
    console.log(`[DB] Using Google Cloud Firestore (database: ${databaseId})`);
    dbInstance = new FirestoreDb(new Firestore({ databaseId }));
  } else {
    console.log("[DB] Using in-memory adapter (local dev)");
    dbInstance = new InMemoryDb();
  }
  return dbInstance;
}

// src/server/auth.ts
var COOKIE_NAME = "howzat_token";
var JWT_EXPIRES_SEC = 7 * 24 * 60 * 60;
function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET must be set in production");
  }
  return "dev-only-insecure-secret-change-in-prod";
}
function signToken(payload) {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: JWT_EXPIRES_SEC });
}
function verifyToken(token) {
  try {
    return jwt.verify(token, getJwtSecret());
  } catch {
    return null;
  }
}
function setAuthCookie(res, token) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: JWT_EXPIRES_SEC * 1e3,
    path: "/"
  });
}
function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, { path: "/" });
}
function extractBearerToken(authHeader) {
  if (!authHeader) return null;
  const parts = authHeader.split(" ");
  if (parts.length === 2 && parts[0].toLowerCase() === "bearer" && parts[1]) {
    return parts[1].trim();
  }
  return null;
}
function requireAuth(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME] || extractBearerToken(req.headers.authorization);
  if (!token) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }
  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({ error: "Invalid or expired session" });
    return;
  }
  req.user = payload;
  next();
}
var loginAttempts = /* @__PURE__ */ new Map();
function loginRateLimiter(req, res, next) {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + 6e4 });
    next();
    return;
  }
  if (entry.count >= 10) {
    res.status(429).json({ error: "Too many login attempts. Please try again in a minute." });
    return;
  }
  entry.count++;
  next();
}
async function ensureSeedUser() {
  const email = process.env.SEED_USER_EMAIL;
  const password = process.env.SEED_USER_PASSWORD;
  if (!email || !password) {
    console.log("[Seed] SEED_USER_EMAIL or SEED_USER_PASSWORD not set; skipping seed");
    return;
  }
  const db = getDb();
  const existing = await db.getUserByEmail(email);
  if (existing) {
    console.log(`[Seed] User ${email} already exists`);
    return;
  }
  const passwordHash = await bcrypt.hash(password, 10);
  await db.createUser({
    id: crypto.randomUUID(),
    email: email.toLowerCase(),
    passwordHash,
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  });
  console.log(`[Seed] Created seeded user ${email}`);
}

// src/server/routes/auth.ts
import bcrypt2 from "bcryptjs";
import crypto2 from "crypto";
import { Router } from "express";
var authRouter = Router();
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
authRouter.post("/signup", async (req, res) => {
  try {
    const name = String(req.body?.name ?? "").trim().slice(0, 24);
    const email = String(req.body?.email ?? "").trim().toLowerCase();
    const password = String(req.body?.password ?? "");
    const clientId = String(req.body?.clientId ?? "").trim().slice(0, 64);
    if (!name) {
      res.status(400).json({ error: "Please enter your name." });
      return;
    }
    if (!EMAIL_RE.test(email)) {
      res.status(400).json({ error: "Please enter a valid email address." });
      return;
    }
    if (password.length < 8 || !/\d/.test(password)) {
      res.status(400).json({ error: "Password must be at least 8 characters and include a number." });
      return;
    }
    const db = getDb();
    const existing = await db.getUserByEmail(email);
    if (existing) {
      res.status(409).json({ error: "Unable to create account with those details." });
      return;
    }
    const passwordHash = await bcrypt2.hash(password, 10);
    const userId = crypto2.randomUUID();
    await db.createUser({
      id: userId,
      name,
      email,
      passwordHash,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    if (clientId) {
      await db.claimGuestData(clientId, userId, name);
    }
    const token = signToken({ userId, email, name });
    setAuthCookie(res, token);
    res.status(201).json({ user: { id: userId, email, name }, token });
  } catch (err) {
    console.error("[Auth] Signup error:", err);
    res.status(500).json({ error: "Server error" });
  }
});
authRouter.post("/login", loginRateLimiter, async (req, res) => {
  try {
    const email = String(req.body?.email ?? "").trim().toLowerCase();
    const password = String(req.body?.password ?? "");
    const db = getDb();
    const user = await db.getUserByEmail(email);
    if (!user) {
      res.status(401).json({ error: "Invalid email or password." });
      return;
    }
    const ok = await bcrypt2.compare(password, user.passwordHash);
    if (!ok) {
      res.status(401).json({ error: "Invalid email or password." });
      return;
    }
    const displayName = user.name || user.email.split("@")[0];
    const token = signToken({ userId: user.id, email: user.email, name: displayName });
    setAuthCookie(res, token);
    res.json({ user: { id: user.id, email: user.email, name: displayName }, token });
  } catch (err) {
    console.error("[Auth] Login error:", err);
    res.status(500).json({ error: "Server error" });
  }
});
authRouter.post("/logout", (_req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});
authRouter.get("/me", requireAuth, async (req, res) => {
  const user = await getDb().getUserById(req.user.userId);
  const name = user?.name || req.user.name || req.user.email.split("@")[0];
  res.json({ user: { id: req.user.userId, email: req.user.email, name } });
});

// src/server/routes/career.ts
import { Router as Router2 } from "express";
var careerRouter = Router2();
careerRouter.get("/", requireAuth, async (req, res) => {
  try {
    const db = getDb();
    const state = await db.getCareer(req.user.userId);
    res.json(state);
  } catch (err) {
    console.error("[Career] GET error:", err);
    res.status(500).json({ error: "Failed to load career" });
  }
});
careerRouter.put("/", requireAuth, async (req, res) => {
  try {
    const body = req.body;
    if (typeof body?.tierIndex !== "number" || typeof body?.umpireRating !== "number") {
      res.status(400).json({ error: "Invalid career payload" });
      return;
    }
    const db = getDb();
    await db.saveCareer(req.user.userId, body);
    res.json({ ok: true });
  } catch (err) {
    console.error("[Career] PUT error:", err);
    res.status(500).json({ error: "Failed to save career" });
  }
});

// src/server/routes/stats.ts
import crypto3 from "crypto";
import { Router as Router3 } from "express";

// src/shared/prng.ts
function mulberry32(seed) {
  let a = seed >>> 0;
  return function() {
    a |= 0;
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function randRange(rng, min, max) {
  return min + rng() * (max - min);
}
function randInt(rng, min, maxInclusive) {
  return Math.floor(rng() * (maxInclusive - min + 1)) + min;
}
function randBool(rng, prob = 0.5) {
  return rng() < prob;
}
function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}
function hashSeed(baseSeed, ...parts) {
  let h = baseSeed >>> 0;
  for (const p of parts) {
    h ^= p >>> 0;
    h = Math.imul(h, 2246822507) >>> 0;
    h ^= h >>> 13;
    h = Math.imul(h, 3266489909) >>> 0;
    h ^= h >>> 16;
  }
  return h >>> 0;
}

// src/shared/dailyChallenge.ts
function getIstDateKey(now = /* @__PURE__ */ new Date()) {
  const istMs = now.getTime() + 5.5 * 36e5;
  return new Date(istMs).toISOString().slice(0, 10);
}

// src/server/routes/stats.ts
var statsRouter = Router3();
statsRouter.get("/", requireAuth, async (req, res) => {
  try {
    const db = getDb();
    const stats = await db.getStats(req.user.userId);
    res.json(stats);
  } catch (err) {
    console.error("[Stats] GET error:", err);
    res.status(500).json({ error: "Failed to load stats" });
  }
});
statsRouter.post("/ball", requireAuth, async (req, res) => {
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
      matchPoints
    } = req.body ?? {};
    const db = getDb();
    const s = await db.getStats(req.user.userId);
    s.ballsJudged += 1;
    if (correct) {
      s.correctCount += 1;
      s.currentStreak += 1;
      if (s.currentStreak > s.bestStreak) s.bestStreak = s.currentStreak;
    } else {
      s.currentStreak = 0;
    }
    if (truth === "OUT") {
      s.outTotal += 1;
      if (correct) s.outCorrect += 1;
    } else if (truth === "NOT_OUT") {
      s.notOutTotal += 1;
      if (correct) s.notOutCorrect += 1;
    }
    if (typeof decisionTime === "number" && decisionTime >= 0) {
      s.totalDecisionTime += decisionTime;
    }
    if (typeof points === "number") {
      s.totalPoints += points;
    }
    if (overturned) {
      s.overturnedByDrs += 1;
    }
    if (typeof pitch === "string") {
      const p = s.byPitch[pitch] ?? { total: 0, correct: 0 };
      p.total += 1;
      if (correct) p.correct += 1;
      s.byPitch[pitch] = p;
    }
    if (typeof conditions === "string") {
      const c = s.byCondition[conditions] ?? { total: 0, correct: 0 };
      c.total += 1;
      if (correct) c.correct += 1;
      s.byCondition[conditions] = c;
    }
    if (matchCompleted) {
      s.matches += 1;
      if (typeof matchPoints === "number" && matchPoints > s.bestPoints) {
        s.bestPoints = matchPoints;
      }
    }
    await db.saveStats(req.user.userId, s);
    res.json(s);
  } catch (err) {
    console.error("[Stats] POST error:", err);
    res.status(500).json({ error: "Failed to update stats" });
  }
});
function resolveOwnerKey(req, rawClientId) {
  const token = req.cookies?.[COOKIE_NAME] || req.headers.authorization?.replace(/^Bearer\s+/i, "") || "";
  const auth = token ? verifyToken(token) : null;
  if (auth) return `user_${auth.userId}`;
  const cleanClientId = String(rawClientId ?? "").trim().slice(0, 64);
  return cleanClientId ? `guest_${cleanClientId}` : void 0;
}
function toPublicStreakEntry(entry) {
  const { ownerKey: _omit, ...publicEntry } = entry;
  return publicEntry;
}
statsRouter.post("/streak", async (req, res) => {
  try {
    const { name, streak, points, callMode, pitch, isGuest, lives_burnt, clientId } = req.body ?? {};
    const token = req.cookies?.[COOKIE_NAME] || req.headers.authorization?.replace(/^Bearer\s+/i, "") || "";
    const auth = token ? verifyToken(token) : null;
    const ownerKey = resolveOwnerKey(req, clientId);
    const cleanName = (auth?.name?.trim() || String(name ?? "").trim() || auth?.email.split("@")[0] || "Umpire").slice(0, 24);
    const cleanStreak = Math.max(0, Math.floor(Number(streak ?? 0)));
    const cleanPoints = Math.max(0, Math.floor(Number(points ?? 0)));
    const cleanLivesBurnt = Math.max(0, Math.floor(Number(lives_burnt ?? 0)));
    const validPitches = /* @__PURE__ */ new Set(["green", "dusty", "bouncy", "flat"]);
    const cleanPitch = validPitches.has(String(pitch)) ? String(pitch) : "flat";
    if (cleanStreak <= 0) {
      res.status(400).json({ error: "Streak must be at least 1" });
      return;
    }
    const entry = {
      id: crypto3.randomUUID(),
      name: cleanName,
      streak: cleanStreak,
      points: cleanPoints,
      callMode: callMode === "lbw_wides" ? "lbw_wides" : "lbw_only",
      pitch: cleanPitch,
      isGuest: Boolean(isGuest),
      lives_burnt: cleanLivesBurnt,
      ...ownerKey ? { ownerKey } : {},
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    await getDb().saveStreakEntry(entry);
    res.json({ ok: true, entry: toPublicStreakEntry(entry) });
  } catch (err) {
    console.error("[Stats] POST /streak error:", err);
    res.status(500).json({ error: "Failed to save streak" });
  }
});
statsRouter.get("/leaderboard", async (req, res) => {
  try {
    const rawPeriod = String(req.query.period ?? "daily");
    const period = rawPeriod === "monthly" || rawPeriod === "weekly" || rawPeriod === "all" ? rawPeriod : "daily";
    const validPitches = /* @__PURE__ */ new Set(["green", "dusty", "bouncy", "flat"]);
    const pitch = validPitches.has(String(req.query.pitch)) ? String(req.query.pitch) : "green";
    const token = req.cookies?.[COOKIE_NAME] || req.headers.authorization?.replace(/^Bearer\s+/i, "") || "";
    const auth = token ? verifyToken(token) : null;
    const ownerKey = resolveOwnerKey(req, req.query.clientId);
    const legacyName = auth ? auth.name?.trim() || auth.email.split("@")[0] : void 0;
    const result = period === "all" ? await getDb().getAllTimeTopStreaksWithSelf(10, pitch, ownerKey, legacyName) : await getDb().getTopStreaksWithSelf(
      new Date(
        Date.now() - (period === "monthly" ? 30 : period === "weekly" ? 7 : 1) * 864e5
      ).toISOString(),
      10,
      pitch,
      ownerKey,
      legacyName
    );
    const entries = result.entries.map((entry) => ({
      ...toPublicStreakEntry(entry),
      isMine: isEntryOwnedBy(entry, ownerKey, legacyName)
    }));
    const myBest = result.myBest ? { rank: result.myBest.rank, entry: toPublicStreakEntry(result.myBest.entry) } : null;
    res.json({ period, pitch, entries, myBest });
  } catch (err) {
    console.error("[Stats] GET /leaderboard error:", err);
    res.status(500).json({ error: "Failed to load leaderboard" });
  }
});
statsRouter.get("/daily", async (req, res) => {
  try {
    const dateKey = String(req.query.dateKey ?? getIstDateKey()).slice(0, 10);
    const clientId = String(req.query.clientId ?? "").trim().slice(0, 64);
    const token = req.cookies?.[COOKIE_NAME] || req.headers.authorization?.replace(/^Bearer\s+/i, "") || "";
    const auth = token ? verifyToken(token) : null;
    const identity = auth ? `user_${auth.userId}` : clientId;
    const entries = await getDb().getDailyEntries(dateKey, 50);
    const myEntry = identity ? entries.find((e) => e.clientId === identity) ?? null : null;
    const completedByClient = Boolean(myEntry);
    res.json({ dateKey, entries, completedByClient, myEntry });
  } catch (err) {
    console.error("[Stats] GET /daily error:", err);
    res.status(500).json({ error: "Failed to load daily leaderboard" });
  }
});
statsRouter.post("/daily", async (req, res) => {
  try {
    const { dateKey, clientId, name, points, streak, ballsJudged, isGuest } = req.body ?? {};
    const cleanDate = String(dateKey ?? getIstDateKey()).slice(0, 10);
    const token = req.cookies?.[COOKIE_NAME] || req.headers.authorization?.replace(/^Bearer\s+/i, "") || "";
    const auth = token ? verifyToken(token) : null;
    const rawClientId = String(clientId ?? "").trim().slice(0, 64);
    const cleanIdentity = auth ? `user_${auth.userId}` : rawClientId;
    if (!cleanIdentity) {
      res.status(400).json({ error: "Missing clientId" });
      return;
    }
    const cleanName = (auth?.name?.trim() || String(name ?? "").trim() || auth?.email.split("@")[0] || "Umpire").slice(0, 24);
    const entry = {
      id: crypto3.randomUUID(),
      dateKey: cleanDate,
      clientId: cleanIdentity,
      name: cleanName,
      points: Math.max(0, Math.floor(Number(points ?? 0))),
      streak: Math.max(0, Math.floor(Number(streak ?? 0))),
      ballsJudged: Math.max(0, Math.floor(Number(ballsJudged ?? 0))),
      isGuest: Boolean(isGuest && !auth),
      completedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    const saved = await getDb().saveDailyEntry(entry);
    res.json({ ok: true, saved, entry });
  } catch (err) {
    console.error("[Stats] POST /daily error:", err);
    res.status(500).json({ error: "Failed to save daily completion" });
  }
});

// src/server/ws/MultiplayerServer.ts
import crypto4 from "crypto";
import { WebSocket, WebSocketServer } from "ws";

// src/shared/constants.ts
var PITCH_LENGTH = 20.12;
var WIDE_OFF_OFFSET = 0.89;
var WIDE_LEG_OFFSET = 0.22;
var WIDE_CHECK_Z = 1;
var STUMP_HEIGHT = 0.711;
var STUMP_WIDTH = 0.2286;
var HALF_STUMP_WIDTH = STUMP_WIDTH / 2;
var BALL_DIAMETER = 0.072;
var BALL_RADIUS = BALL_DIAMETER / 2;
var BALL_MASS = 0.16;
var GRAVITY = 9.81;
var AIR_DENSITY = 1.225;
var DRAG_COEFF = 0.47;
var BALL_CROSS_AREA = Math.PI * BALL_RADIUS * BALL_RADIUS;
var PHYSICS_HZ = 240;
var PHYSICS_DT = 1 / PHYSICS_HZ;
var DECISION_TIME_LIMIT = 3;
var FAST_DECISION_THRESHOLD = 1.5;
var BALL_DEAD_SPEED_THRESHOLD = 1.6;
var BALL_DEAD_MIN_DELAY = 0.6;
var BALL_DEAD_MAX_DELAY = 1;
var UMPIRE_Z = PITCH_LENGTH + 1.1;

// src/shared/drs.ts
function createInitialDrsState() {
  return { battingReviews: 1, fieldingReviews: 1 };
}
function isObviousCase(verdict, maxMargin = BALL_DIAMETER) {
  if (verdict.truth === "UMPIRES_CALL") return false;
  if (verdict.batFirst || verdict.batAfterPad) {
    return verdict.batFirst && verdict.minMargin >= maxMargin;
  }
  return verdict.minMargin >= maxMargin;
}
function resolveDRS(input) {
  const { seed, decision, verdict, drsState } = input;
  const nextDrsState = { ...drsState };
  if (decision === null || decision === "WIDE" || decision === "FAIR" || verdict.missesBody || verdict.truth === "WIDE" || verdict.truth === "FAIR") {
    return {
      reviewed: false,
      reviewingTeam: null,
      banner: null,
      overturned: false,
      nextDrsState
    };
  }
  if (isObviousCase(verdict, input.maxMargin ?? BALL_DIAMETER)) {
    return {
      reviewed: false,
      reviewingTeam: null,
      banner: null,
      overturned: false,
      nextDrsState
    };
  }
  const rng = mulberry32(hashSeed(seed, 202));
  const reviewingTeam = decision === "OUT" ? "batting" : "fielding";
  const reviewsLeft = Math.min(drsState.battingReviews, drsState.fieldingReviews);
  if (reviewsLeft <= 0 || rng() >= 0.4) {
    return {
      reviewed: false,
      reviewingTeam: null,
      banner: null,
      overturned: false,
      nextDrsState
    };
  }
  if (verdict.truth === "UMPIRES_CALL") {
    return {
      reviewed: true,
      reviewingTeam,
      banner: "Umpire's call",
      overturned: false,
      nextDrsState
    };
  }
  const overturned = verdict.truth !== decision;
  if (overturned) {
    return {
      reviewed: true,
      reviewingTeam,
      banner: "Decision overturned",
      overturned: true,
      nextDrsState
    };
  }
  nextDrsState.battingReviews = 0;
  nextDrsState.fieldingReviews = 0;
  return {
    reviewed: true,
    reviewingTeam,
    banner: "Decision stands",
    overturned: false,
    nextDrsState
  };
}

// src/shared/bowling.ts
var V = (v) => ({
  special: true,
  speedMult: 1,
  turnMult: 1,
  driftMult: 1,
  swingMult: 1,
  seamMult: 1,
  bounceDelta: 0,
  paceRetentionDelta: 0,
  ...v
});
var STOCK = {
  offBreak: V({ key: "off_break", name: "Off-break", special: false }),
  leftArmBreak: V({ key: "stock_turn", name: "Stock (turns away)", special: false }),
  legBreak: V({ key: "leg_break", name: "Leg-break", special: false }),
  chinaman: V({ key: "chinaman", name: "Chinaman", special: false }),
  seam: V({ key: "stock", name: "Stock ball", special: false })
};
var SPECIALS = {
  off_spin_right: [
    V({ key: "doosra", name: "Doosra", turnMult: -0.85, driftMult: -0.6 }),
    V({ key: "top_spinner", name: "Top-spinner", turnMult: 0.12, driftMult: 0.3, bounceDelta: 0.07, speedMult: 0.97 }),
    V({ key: "arm_ball", name: "Arm ball", turnMult: 0.05, driftMult: -1.4, speedMult: 1.08, bounceDelta: -0.04, paceRetentionDelta: 0.04 }),
    V({ key: "carrom_ball", name: "Carrom ball", turnMult: -0.7, driftMult: 0.2, speedMult: 1.04 })
  ],
  off_spin_left: [
    V({ key: "arm_ball", name: "Arm ball", turnMult: 0.05, driftMult: -1.4, speedMult: 1.08, bounceDelta: -0.04, paceRetentionDelta: 0.04 }),
    V({ key: "top_spinner", name: "Top-spinner", turnMult: 0.12, driftMult: 0.3, bounceDelta: 0.07, speedMult: 0.97 }),
    V({ key: "quicker_one", name: "Quicker one", turnMult: 0.4, speedMult: 1.12, bounceDelta: -0.03, paceRetentionDelta: 0.04 })
  ],
  leg_spin_right: [
    V({ key: "googly", name: "Googly", turnMult: -0.9, driftMult: -0.5 }),
    V({ key: "top_spinner", name: "Top-spinner", turnMult: 0.12, driftMult: 0.2, bounceDelta: 0.08, speedMult: 0.97 }),
    V({ key: "flipper", name: "Flipper", turnMult: 0.1, driftMult: 0, speedMult: 1.1, bounceDelta: -0.1, paceRetentionDelta: 0.06 }),
    V({ key: "slider", name: "Slider", turnMult: 0.15, driftMult: 0.4, speedMult: 1.06, bounceDelta: -0.05, paceRetentionDelta: 0.04 })
  ],
  leg_spin_left: [
    V({ key: "wrong_un", name: "Wrong'un", turnMult: -0.9, driftMult: -0.5 }),
    V({ key: "top_spinner", name: "Top-spinner", turnMult: 0.12, driftMult: 0.2, bounceDelta: 0.08, speedMult: 0.97 }),
    V({ key: "flipper", name: "Flipper", turnMult: 0.1, driftMult: 0, speedMult: 1.1, bounceDelta: -0.1, paceRetentionDelta: 0.06 })
  ],
  pace: [
    V({ key: "inswinging_yorker", name: "Inswinging yorker", swingMult: 1.2, swingDir: 1, length: "yorker", speedMult: 1.02 }),
    V({ key: "off_cutter", name: "Off-cutter", speedMult: 0.88, swingMult: 0.3, seamMult: 1.8, seamDir: 1 }),
    V({ key: "leg_cutter", name: "Leg-cutter", speedMult: 0.88, swingMult: 0.3, seamMult: 1.8, seamDir: -1 }),
    V({ key: "slower_ball", name: "Slower ball", speedMult: 0.8, swingMult: 0.5, seamMult: 0.6, bounceDelta: -0.03 }),
    V({ key: "reverse_swing", name: "Reverse swing", swingMult: 1.3, lateSwing: 0.8, swingDir: 1 })
  ]
};
function pickVariation(b, rng, difficulty) {
  const specialChance = difficulty === "easy" ? 0.12 : 0.2;
  const special = rng() < specialChance;
  let stock;
  let specials;
  if (b.style === "off_spin") {
    stock = b.arm === "right" ? STOCK.offBreak : STOCK.leftArmBreak;
    specials = SPECIALS[b.arm === "right" ? "off_spin_right" : "off_spin_left"];
  } else if (b.style === "leg_spin") {
    stock = b.arm === "right" ? STOCK.legBreak : STOCK.chinaman;
    specials = SPECIALS[b.arm === "right" ? "leg_spin_right" : "leg_spin_left"];
  } else {
    stock = STOCK.seam;
    specials = SPECIALS.pace;
  }
  if (!special) return stock;
  return specials[Math.floor(rng() * specials.length) % specials.length];
}
function intoBatsmanSign(hand) {
  return hand === "right" ? 1 : -1;
}
var LENGTH_LABEL = {
  yorker: "Yorker",
  full: "Full",
  good: "Good length",
  back_of_length: "Back of a length",
  short: "Short"
};
function lengthRange(key, spinner) {
  if (spinner) {
    switch (key) {
      case "yorker":
        return [1.55, 1.9];
      case "full":
        return [1.9, 3];
      case "good":
        return [3, 4.6];
      case "back_of_length":
      case "short":
        return [4.4, 5.2];
    }
  }
  switch (key) {
    case "yorker":
      return [1.55, 1.95];
    case "full":
      return [1.95, 3.4];
    case "good":
      return [3.4, 6];
    case "back_of_length":
      return [6, 7.6];
    case "short":
      return [7.6, 9.2];
  }
}
function pickLength(spinner, rng, difficulty) {
  const r = rng();
  if (difficulty === "easy") return r < 0.35 ? "full" : r < 0.85 ? "good" : "back_of_length";
  if (spinner) return r < 0.06 ? "yorker" : r < 0.31 ? "full" : r < 0.77 ? "good" : "back_of_length";
  return r < 0.08 ? "yorker" : r < 0.33 ? "full" : r < 0.67 ? "good" : r < 0.9 ? "back_of_length" : "short";
}

// src/shared/lbw.ts
function toLegSignedX(x, hand) {
  return hand === "right" ? x : -x;
}
function classifyPitching(bounceX, hand) {
  if (bounceX === null) {
    return { zone: "full_toss", margin: 1 };
  }
  const legX = toLegSignedX(bounceX, hand);
  if (legX > HALF_STUMP_WIDTH) {
    return { zone: "outside_leg", margin: legX - HALF_STUMP_WIDTH };
  }
  if (legX < -HALF_STUMP_WIDTH) {
    return { zone: "outside_off", margin: -HALF_STUMP_WIDTH - legX };
  }
  const margin = Math.min(HALF_STUMP_WIDTH - Math.abs(legX));
  return { zone: "in_line", margin };
}
function classifyImpact(impactX, hand, shotOffered) {
  const legX = toLegSignedX(impactX, hand);
  if (legX >= HALF_STUMP_WIDTH + BALL_RADIUS) {
    return { zone: "outside_leg", margin: legX - (HALF_STUMP_WIDTH + BALL_RADIUS) };
  }
  if (legX > HALF_STUMP_WIDTH) {
    const margin2 = Math.min(legX - HALF_STUMP_WIDTH, HALF_STUMP_WIDTH + BALL_RADIUS - legX);
    return { zone: "umpires_call", margin: margin2 };
  }
  if (legX < -HALF_STUMP_WIDTH) {
    const offDist = -legX - HALF_STUMP_WIDTH;
    if (offDist >= BALL_RADIUS) {
      return { zone: "outside_off", margin: offDist - BALL_RADIUS };
    }
    if (shotOffered) {
      const margin2 = Math.min(offDist, BALL_RADIUS - offDist);
      return { zone: "umpires_call", margin: margin2 };
    }
    return { zone: "outside_off", margin: offDist };
  }
  const margin = HALF_STUMP_WIDTH - Math.abs(legX);
  return { zone: "in_line", margin };
}
function classifyWickets(stumpsX, stumpsY) {
  const absX = Math.abs(stumpsX);
  const inX = absX <= HALF_STUMP_WIDTH;
  const inY = stumpsY >= 0 && stumpsY <= STUMP_HEIGHT;
  if (inX && inY) {
    const marginX = HALF_STUMP_WIDTH - absX;
    const marginY = Math.min(stumpsY, STUMP_HEIGHT - stumpsY);
    return { zone: "hitting", margin: Math.min(marginX, marginY) };
  }
  const dx = Math.max(0, absX - HALF_STUMP_WIDTH);
  const dy = stumpsY < 0 ? -stumpsY : Math.max(0, stumpsY - STUMP_HEIGHT);
  const dist = Math.hypot(dx, dy);
  if (dist < BALL_RADIUS) {
    return { zone: "umpires_call", margin: Math.min(dist, BALL_RADIUS - dist) };
  }
  return { zone: "missing", margin: dist - BALL_RADIUS };
}
function evaluateLBW(sim, params) {
  const shotOffered = params.shot !== "no_shot";
  const pitchRes = classifyPitching(sim.bouncePos ? sim.bouncePos.x : null, params.batsmanHand);
  const impactRes = classifyImpact(sim.impactPos.x, params.batsmanHand, shotOffered);
  const wicketRes = classifyWickets(sim.stumpsPos.x, sim.stumpsPos.y);
  const minMargin = Math.min(pitchRes.margin, impactRes.margin, wicketRes.margin);
  if (sim.batFirst) {
    return {
      truth: "NOT_OUT",
      pitching: pitchRes.zone,
      impact: impactRes.zone,
      wickets: wicketRes.zone,
      batFirst: true,
      batAfterPad: sim.batAfterPad,
      shotOffered,
      reason: "NOT OUT \u2014 bat before pad (inside edge)",
      minMargin
    };
  }
  if (pitchRes.zone === "outside_leg") {
    return {
      truth: "NOT_OUT",
      pitching: pitchRes.zone,
      impact: impactRes.zone,
      wickets: wicketRes.zone,
      batFirst: false,
      batAfterPad: sim.batAfterPad,
      shotOffered,
      reason: "NOT OUT \u2014 pitched outside leg",
      minMargin
    };
  }
  if (impactRes.zone === "outside_leg") {
    return {
      truth: "NOT_OUT",
      pitching: pitchRes.zone,
      impact: impactRes.zone,
      wickets: wicketRes.zone,
      batFirst: false,
      batAfterPad: sim.batAfterPad,
      shotOffered,
      reason: "NOT OUT \u2014 impact outside leg",
      minMargin
    };
  }
  if (impactRes.zone === "outside_off" && shotOffered) {
    return {
      truth: "NOT_OUT",
      pitching: pitchRes.zone,
      impact: impactRes.zone,
      wickets: wicketRes.zone,
      batFirst: false,
      batAfterPad: sim.batAfterPad,
      shotOffered,
      reason: "NOT OUT \u2014 impact outside off (shot offered)",
      minMargin
    };
  }
  if (wicketRes.zone === "missing") {
    return {
      truth: "NOT_OUT",
      pitching: pitchRes.zone,
      impact: impactRes.zone,
      wickets: wicketRes.zone,
      batFirst: false,
      batAfterPad: sim.batAfterPad,
      shotOffered,
      reason: "NOT OUT \u2014 missing the stumps",
      minMargin
    };
  }
  if (impactRes.zone === "umpires_call" || wicketRes.zone === "umpires_call") {
    const ucPart = impactRes.zone === "umpires_call" && wicketRes.zone === "umpires_call" ? "impact & wickets" : impactRes.zone === "umpires_call" ? "impact" : "wickets";
    return {
      truth: "UMPIRES_CALL",
      pitching: pitchRes.zone,
      impact: impactRes.zone,
      wickets: wicketRes.zone,
      batFirst: false,
      batAfterPad: sim.batAfterPad,
      shotOffered,
      reason: `UMPIRE'S CALL \u2014 marginal on ${ucPart}`,
      minMargin
    };
  }
  const pitchText = pitchRes.zone === "full_toss" ? "full toss" : pitchRes.zone === "outside_off" ? "pitched outside off" : "pitched in line";
  const impactText = impactRes.zone === "outside_off" && !shotOffered ? "impact outside off (no shot offered)" : "impact in line";
  const reason = `OUT \u2014 ${pitchText}, ${impactText}, hitting stumps`;
  return {
    truth: "OUT",
    pitching: pitchRes.zone,
    impact: impactRes.zone,
    wickets: wicketRes.zone,
    batFirst: false,
    batAfterPad: sim.batAfterPad,
    shotOffered,
    reason,
    minMargin
  };
}

// src/shared/physics.ts
function cloneVec3(v) {
  return { x: v.x, y: v.y, z: v.z };
}
function stepAirDrag(vel, dt) {
  const speed = Math.hypot(vel.x, vel.y, vel.z);
  if (speed < 1e-6) return { ax: 0, ay: -GRAVITY, az: 0 };
  const dragMag = 0.5 * AIR_DENSITY * DRAG_COEFF * BALL_CROSS_AREA * speed / BALL_MASS;
  void dt;
  return {
    ax: -dragMag * vel.x,
    ay: -GRAVITY - dragMag * vel.y,
    az: -dragMag * vel.z
  };
}
function simulateDelivery(params) {
  const samples = [];
  const pos = cloneVec3(params.releasePos);
  const vel = cloneVec3(params.releaseVel);
  let t = 0;
  let bounced = false;
  let bouncePos = null;
  let bounceTime = null;
  let impacted = false;
  let impactPos = cloneVec3(params.padTarget);
  let impactTime = 0;
  let preImpactVel = cloneVec3(vel);
  let edgeApplied = false;
  let ballDeadTime = 0;
  let deadRecorded = false;
  const maxSimTime = 5;
  const maxSteps = Math.ceil(maxSimTime / PHYSICS_DT);
  samples.push({ t, pos: cloneVec3(pos), vel: cloneVec3(vel) });
  for (let step = 0; step < maxSteps; step++) {
    const prevPos = cloneVec3(pos);
    const prevT = t;
    if (!edgeApplied && params.hasEdge && params.batFirst && pos.z <= params.padTarget.z + 0.35) {
      vel.x += params.edgeDeflection.x;
      vel.y += params.edgeDeflection.y;
      vel.z += params.edgeDeflection.z;
      edgeApplied = true;
    }
    const drag = stepAirDrag(vel, PHYSICS_DT);
    let ax = drag.ax;
    const ay = drag.ay;
    const az = drag.az;
    if (!impacted && !bounced) {
      const prog = Math.min(1, Math.max(0, (params.releasePos.z - pos.z) / Math.max(1, params.releasePos.z - params.padTarget.z)));
      const swingMult = 0.4 + 1.2 * prog * prog * (1 + params.lateSwingFactor);
      const driftMult = 0.5 + 1 * prog * prog;
      ax += params.swingAccel * swingMult + params.driftAccel * driftMult;
    }
    vel.x += ax * PHYSICS_DT;
    vel.y += ay * PHYSICS_DT;
    vel.z += az * PHYSICS_DT;
    pos.x += vel.x * PHYSICS_DT;
    pos.y += vel.y * PHYSICS_DT;
    pos.z += vel.z * PHYSICS_DT;
    t += PHYSICS_DT;
    if (pos.y <= BALL_RADIUS) {
      pos.y = BALL_RADIUS;
      if (vel.y < 0) {
        if (!bounced && !impacted && pos.z > 0.2 && pos.z < PITCH_LENGTH) {
          bounced = true;
          bouncePos = cloneVec3(pos);
          bounceTime = t;
          vel.y = Math.abs(vel.y) * params.restitution;
          vel.z *= params.paceRetention;
          vel.x = vel.x * params.paceRetention + params.seamDeviation + params.spinDeviation;
        } else {
          vel.y = Math.abs(vel.y) * 0.45;
          vel.x *= 0.85;
          vel.z *= 0.85;
        }
      }
      if (impacted) {
        vel.x *= 1 - 2.8 * PHYSICS_DT;
        vel.z *= 1 - 2.8 * PHYSICS_DT;
      }
    }
    if (!impacted && !params.missesBody && pos.z <= params.padTarget.z) {
      const denom = prevPos.z - pos.z;
      const alpha = denom > 1e-6 ? (prevPos.z - params.padTarget.z) / denom : 1;
      impactTime = prevT + alpha * PHYSICS_DT;
      impactPos = {
        x: prevPos.x + alpha * (pos.x - prevPos.x),
        y: Math.max(BALL_RADIUS, prevPos.y + alpha * (pos.y - prevPos.y)),
        z: params.padTarget.z
      };
      preImpactVel = cloneVec3(vel);
      impacted = true;
      const deflectSign = impactPos.x >= 0 ? 1 : -1;
      vel.x = deflectSign * (1.8 + Math.abs(vel.x) * 0.4);
      vel.y = Math.max(0.8, Math.abs(vel.y) * 0.25);
      vel.z = Math.abs(vel.z) * 0.14 + 0.8;
      if (!edgeApplied && params.hasEdge && params.batAfterPad) {
        vel.x += params.edgeDeflection.x;
        vel.y += params.edgeDeflection.y;
        edgeApplied = true;
      }
    } else if (!impacted && params.missesBody && pos.z <= 0) {
      const denom = prevPos.z - pos.z;
      const alpha = denom > 1e-6 ? prevPos.z / denom : 1;
      impactTime = prevT + alpha * PHYSICS_DT;
      impactPos = {
        x: prevPos.x + alpha * (pos.x - prevPos.x),
        y: Math.max(BALL_RADIUS, prevPos.y + alpha * (pos.y - prevPos.y)),
        z: 0
      };
      preImpactVel = cloneVec3(vel);
      impacted = true;
      ballDeadTime = impactTime + 0.35;
      deadRecorded = true;
    }
    if (step % 2 === 0 || impacted) {
      samples.push({ t, pos: cloneVec3(pos), vel: cloneVec3(vel) });
    }
    if (impacted && !deadRecorded) {
      const elapsedSinceImpact = t - impactTime;
      const speed = Math.hypot(vel.x, vel.y, vel.z);
      if (elapsedSinceImpact >= BALL_DEAD_MIN_DELAY && speed <= BALL_DEAD_SPEED_THRESHOLD || elapsedSinceImpact >= BALL_DEAD_MAX_DELAY) {
        ballDeadTime = t;
        deadRecorded = true;
        if (elapsedSinceImpact >= BALL_DEAD_MAX_DELAY) {
          break;
        }
      }
    }
    if (deadRecorded && t >= ballDeadTime + 0.25) {
      break;
    }
  }
  if (!deadRecorded) {
    ballDeadTime = impactTime + BALL_DEAD_MAX_DELAY;
  }
  const predictedSamples = [];
  const pPos = cloneVec3(impactPos);
  const pVel = cloneVec3(preImpactVel);
  let pt = impactTime;
  let pBounced = bounced;
  let stumpsPos = { x: pPos.x, y: pPos.y, z: 0 };
  let stumpsFound = false;
  predictedSamples.push({ t: pt, pos: cloneVec3(pPos), vel: cloneVec3(pVel) });
  for (let step = 0; step < 480; step++) {
    const prevP = cloneVec3(pPos);
    const drag = stepAirDrag(pVel, PHYSICS_DT);
    const ax = drag.ax + (pBounced ? 0 : params.swingAccel * (1.6 + 1.2 * params.lateSwingFactor) + params.driftAccel * 1.5);
    pVel.x += ax * PHYSICS_DT;
    pVel.y += drag.ay * PHYSICS_DT;
    pVel.z += drag.az * PHYSICS_DT;
    pPos.x += pVel.x * PHYSICS_DT;
    pPos.y += pVel.y * PHYSICS_DT;
    pPos.z += pVel.z * PHYSICS_DT;
    pt += PHYSICS_DT;
    if (pPos.y <= BALL_RADIUS) {
      pPos.y = BALL_RADIUS;
      if (pVel.y < 0) {
        pVel.y = Math.abs(pVel.y) * params.restitution;
        pVel.z *= params.paceRetention;
        pVel.x = pVel.x * params.paceRetention + (pBounced ? 0 : params.seamDeviation + params.spinDeviation);
        pBounced = true;
      }
    }
    if (pPos.z <= 0) {
      const denom = prevP.z - pPos.z;
      const alpha = denom > 1e-6 ? prevP.z / denom : 1;
      stumpsPos = {
        x: prevP.x + alpha * (pPos.x - prevP.x),
        y: Math.max(BALL_RADIUS, prevP.y + alpha * (pPos.y - prevP.y)),
        z: 0
      };
      predictedSamples.push({ t: pt, pos: cloneVec3(stumpsPos), vel: cloneVec3(pVel) });
      stumpsFound = true;
      break;
    }
    if (step % 2 === 0) {
      predictedSamples.push({ t: pt, pos: cloneVec3(pPos), vel: cloneVec3(pVel) });
    }
  }
  if (!stumpsFound) {
    stumpsPos = cloneVec3(pPos);
  }
  const naturalSamples = [];
  const nPos = cloneVec3(params.releasePos);
  const nVel = cloneVec3(params.releaseVel);
  let nt = 0;
  let nBounced = false;
  naturalSamples.push({ t: nt, pos: cloneVec3(nPos), vel: cloneVec3(nVel) });
  for (let step = 0; step < maxSteps; step++) {
    const drag = stepAirDrag(nVel, PHYSICS_DT);
    nVel.x += drag.ax * PHYSICS_DT;
    nVel.y += drag.ay * PHYSICS_DT;
    nVel.z += drag.az * PHYSICS_DT;
    nPos.x += nVel.x * PHYSICS_DT;
    nPos.y += nVel.y * PHYSICS_DT;
    nPos.z += nVel.z * PHYSICS_DT;
    nt += PHYSICS_DT;
    if (nPos.y <= BALL_RADIUS) {
      nPos.y = BALL_RADIUS;
      if (nVel.y < 0 && !nBounced) {
        nBounced = true;
        nVel.y = Math.abs(nVel.y) * params.restitution;
        nVel.z *= params.paceRetention;
        nVel.x *= params.paceRetention;
      }
    }
    if (step % 2 === 0) {
      naturalSamples.push({ t: nt, pos: cloneVec3(nPos), vel: cloneVec3(nVel) });
    }
    if (nPos.z <= params.padTarget.z || nt >= impactTime) {
      naturalSamples.push({ t: nt, pos: cloneVec3(nPos), vel: cloneVec3(nVel) });
      break;
    }
  }
  return {
    samples,
    naturalSamples,
    predictedSamples,
    bouncePos,
    bounceTime,
    impactPos,
    impactTime,
    ballDeadTime,
    stumpsPos,
    batFirst: params.batFirst,
    batAfterPad: params.batAfterPad
  };
}

// src/shared/generator.ts
var BOWLER_POOL = [
  { name: "M. Siddu", arm: "right", style: "fast", isSpinner: false },
  { name: "M. Vance", arm: "left", style: "fast", isSpinner: false },
  { name: "T. Sterling", arm: "right", style: "fast_medium", isSpinner: false },
  { name: "R. Kalyan", arm: "right", style: "medium_fast", isSpinner: false },
  { name: "D. Morales", arm: "left", style: "medium_fast", isSpinner: false },
  { name: "A. Perera", arm: "right", style: "off_spin", isSpinner: true },
  { name: "K. Thorne", arm: "left", style: "off_spin", isSpinner: true },
  { name: "S. Naidoo", arm: "right", style: "leg_spin", isSpinner: true },
  { name: "J. Vance-Kerr", arm: "left", style: "leg_spin", isSpinner: true }
];
function planOver(overSeed) {
  const rng = mulberry32(overSeed);
  const bowler = pick(rng, BOWLER_POOL);
  const initialSide = randBool(rng, 0.5) ? "over" : "around";
  const switchAtBall = randBool(rng, 0.25) ? randInt(rng, 2, 6) : null;
  const batsmanHand = randBool(rng, 0.72) ? "right" : "left";
  const balance = ["A", "A", "A", "B", "B", "B"];
  for (let i = balance.length - 1; i > 0; i--) {
    const j = randInt(rng, 0, i);
    [balance[i], balance[j]] = [balance[j], balance[i]];
  }
  const aIsOut = randBool(rng, 0.5);
  const ucBall = randInt(rng, 1, 6);
  return { bowler, initialSide, switchAtBall, batsmanHand, balance, aIsOut, ucBall };
}
function targetForBall(plan, ballInOver, difficulty) {
  const idx = Math.min(6, Math.max(1, ballInOver)) - 1;
  if (difficulty === "realistic" && ballInOver === plan.ucBall) return "UMPIRES_CALL";
  const sym = plan.balance[idx];
  return sym === "A" === plan.aIsOut ? "OUT" : "NOT_OUT";
}
function getPitchPhysics(pitch, isSpinner, rng, testDay) {
  let base;
  switch (pitch) {
    case "green":
      base = {
        restitution: randRange(rng, 0.5, 0.57),
        paceRetention: randRange(rng, 0.88, 0.93),
        seamMax: isSpinner ? 0.2 : 1.55,
        spinMult: 0.55
      };
      break;
    case "dusty":
      base = {
        // low and occasionally uneven
        restitution: randRange(rng, 0.42, 0.5) - (randBool(rng, 0.12) ? 0.08 : 0),
        paceRetention: randRange(rng, 0.78, 0.86),
        seamMax: isSpinner ? 0.25 : 0.6,
        spinMult: 1.35
      };
      break;
    case "bouncy":
      base = {
        restitution: randRange(rng, 0.64, 0.72),
        paceRetention: randRange(rng, 0.9, 0.95),
        seamMax: isSpinner ? 0.12 : 0.7,
        spinMult: 0.75
      };
      break;
    case "flat":
    default:
      base = {
        restitution: randRange(rng, 0.5, 0.55),
        paceRetention: randRange(rng, 0.86, 0.91),
        seamMax: isSpinner ? 0.1 : 0.35,
        spinMult: 0.7
      };
      break;
  }
  if (testDay === 1) {
    base.seamMax *= 1.25;
    base.spinMult *= 0.65;
    base.restitution += 0.02;
  } else if (testDay === 2) {
    base.spinMult *= 0.85;
  } else if (testDay === 3) {
    base.spinMult *= 1.25;
    base.seamMax *= 0.9;
  } else if (testDay === 4) {
    base.spinMult *= 1.48;
    base.seamMax *= 0.8;
    base.restitution -= 0.02;
  } else if (testDay === 5) {
    base.spinMult *= 1.65;
    base.seamMax *= 0.68;
    base.restitution -= 0.03;
    if (pitch === "dusty" || pitch === "flat") {
      base.paceRetention -= 0.02;
    }
  }
  base.restitution = Math.max(0.34, Math.min(0.76, base.restitution));
  base.paceRetention = Math.max(0.72, Math.min(0.96, base.paceRetention));
  return base;
}
function getSwingAccel(conditions, format, pitch, isSpinner, rng, difficulty = "easy", ballAge, testDay) {
  if (isSpinner) return { swingAccel: 0, lateSwingFactor: 0 };
  let baseMax = 1;
  if (conditions === "overcast") baseMax = 1.9;
  else if (conditions === "night") baseMax = 1.35;
  if (difficulty === "realistic") baseMax *= conditions === "overcast" ? 1.75 : conditions === "night" ? 1.6 : 1.45;
  const formatMult = format === "test" ? 1.15 : 0.85;
  const effectiveAge = ballAge ?? (testDay === 1 ? "new" : "semi");
  const ageSwingMult = effectiveAge === "new" ? 1.35 : effectiveAge === "old" ? 0.32 : 0.9;
  const ageLateBonus = effectiveAge === "new" ? 0.12 : effectiveAge === "old" ? -0.1 : 0;
  const daySwingMult = testDay === 5 && pitch === "flat" ? 0.65 : 1;
  const rawLate = format === "test" ? pitch === "dusty" || pitch === "flat" ? randBool(rng, 0.25) ? 0.5 : 0.25 : 0.25 : 0.12;
  const lateSwingFactor = Math.max(0.05, rawLate + ageLateBonus);
  const dir = randBool(rng, 0.5) ? 1 : -1;
  const maxSwing = baseMax * formatMult * ageSwingMult * daySwingMult;
  return {
    swingAccel: dir * randRange(rng, Math.min(0.15, maxSwing * 0.4), Math.max(0.2, maxSwing)),
    lateSwingFactor
  };
}
function getSpinParams(bowler, batsmanHand, pitchMult, rng) {
  if (!bowler.isSpinner) {
    return { spinDeviation: 0, driftAccel: 0, spinRpm: randRange(rng, 900, 1400) };
  }
  let turnSign = 1;
  if (bowler.arm === "right") {
    turnSign = bowler.style === "off_spin" ? 1 : -1;
  } else {
    turnSign = bowler.style === "off_spin" ? -1 : 1;
  }
  if (batsmanHand === "left") turnSign *= -1;
  const isSkidder = randBool(rng, 0.14);
  const mag = isSkidder ? randRange(rng, 0.15, 0.4) : randRange(rng, 0.75, 1.85) * pitchMult;
  const spinDeviation = turnSign * mag;
  const driftAccel = -turnSign * randRange(rng, 0.08, 0.28);
  const spinRpm = randRange(rng, 1800, 2600);
  return { spinDeviation, driftAccel, spinRpm };
}
function getReleaseX(arm, side, rng) {
  const mag = side === "over" ? randRange(rng, 0.55, 0.72) : randRange(rng, 0.68, 0.88);
  const sign = arm === "right" ? side === "over" ? -1 : 1 : side === "over" ? 1 : -1;
  return sign * mag;
}
function generateDelivery(options) {
  const {
    seed,
    bowler,
    bowlingSide,
    batsmanHand,
    conditions,
    pitch,
    format,
    difficulty,
    forcedTarget,
    callMode = "lbw_only",
    tighterCalls = false,
    testDay,
    ballAge
  } = options;
  const rng = mulberry32(seed);
  const legSign = batsmanHand === "right" ? 1 : -1;
  let missesBody = false;
  let isWide = false;
  let wideUmpiresCall = false;
  if (callMode === "lbw_wides") {
    const extraRng = mulberry32(hashSeed(seed, 777));
    const r = extraRng();
    if (r < 0.13) {
      missesBody = true;
      isWide = true;
    } else if (r < 0.22) {
      missesBody = true;
      isWide = false;
      if (difficulty === "realistic" && extraRng() < 0.25) {
        wideUmpiresCall = true;
      }
    }
  }
  let targetTruth;
  if (forcedTarget && forcedTarget !== "WIDE" && forcedTarget !== "FAIR") {
    targetTruth = forcedTarget;
  } else if (difficulty === "realistic" && randBool(rng, 0.17)) {
    targetTruth = "UMPIRES_CALL";
  } else {
    targetTruth = randBool(rng, 0.5) ? "OUT" : "NOT_OUT";
  }
  return solveForTarget({
    seed,
    bowler,
    bowlingSide,
    batsmanHand,
    conditions,
    pitch,
    format,
    difficulty,
    targetTruth,
    legSign,
    attempt: 0,
    missesBody,
    isWide,
    wideUmpiresCall,
    tighterCalls,
    testDay,
    ballAge
  });
}
function solveForTarget(ctx) {
  const {
    seed,
    bowler,
    bowlingSide,
    batsmanHand,
    conditions,
    pitch,
    format,
    difficulty,
    targetTruth,
    legSign,
    attempt,
    missesBody,
    isWide,
    wideUmpiresCall,
    tighterCalls = false,
    testDay,
    ballAge
  } = ctx;
  const rng = mulberry32(hashSeed(seed, attempt + 1));
  let notOutReason = "missing_off";
  if (targetTruth === "NOT_OUT") {
    const r = rng();
    if (r < 0.24) notOutReason = "missing_off";
    else if (r < 0.44) notOutReason = "missing_leg";
    else if (r < 0.66) notOutReason = "missing_high";
    else if (r < 0.84) notOutReason = "outside_leg_pitch";
    else notOutReason = "outside_off_impact";
  }
  const variation = pickVariation(bowler, rng, difficulty);
  let lengthKey = variation.length ?? pickLength(bowler.isSpinner, rng, difficulty);
  if (notOutReason === "missing_high") lengthKey = bowler.isSpinner ? "back_of_length" : rng() < 0.5 ? "back_of_length" : "short";
  else if (lengthKey === "short" && targetTruth !== "NOT_OUT") lengthKey = "back_of_length";
  const frontShots = bowler.isSpinner ? ["forward_defence", "sweep_miss", "slog_sweep_miss", "reverse_sweep_miss", "flick_miss", "drive_miss", "no_shot"] : ["forward_defence", "drive_miss", "flick_miss", "no_shot"];
  const goodShots = bowler.isSpinner ? ["forward_defence", "back_defence", "sweep_miss", "slog_sweep_miss", "reverse_sweep_miss", "flick_miss", "no_shot"] : ["forward_defence", "back_defence", "flick_miss", "pull_miss", "no_shot"];
  const backShots = bowler.isSpinner ? ["back_defence", "flick_miss", "no_shot"] : ["back_defence", "pull_miss", "flick_miss", "no_shot"];
  let shot = pick(
    rng,
    lengthKey === "yorker" ? backShots : lengthKey === "full" ? frontShots : lengthKey === "good" ? goodShots : backShots
  );
  if (notOutReason === "outside_off_impact" && shot === "no_shot") {
    shot = "forward_defence";
  }
  const baseKmh = bowler.style === "fast" ? randRange(rng, 138, 150) : bowler.style === "fast_medium" ? randRange(rng, 130, 140) : bowler.style === "medium_fast" ? randRange(rng, 120, 132) : randRange(rng, 78, 95);
  const speedKmh = bowler.isSpinner ? Math.min(94, Math.max(78.5, baseKmh * variation.speedMult)) : baseKmh * variation.speedMult;
  const speedMs = speedKmh / 3.6;
  const intoSign = intoBatsmanSign(batsmanHand);
  const damp = attempt >= 6 ? 0.35 : attempt >= 2 ? 0.65 : 1;
  const pitchPhys = getPitchPhysics(pitch, bowler.isSpinner, rng, testDay);
  pitchPhys.restitution += variation.bounceDelta;
  pitchPhys.paceRetention = Math.min(0.97, pitchPhys.paceRetention + variation.paceRetentionDelta);
  const swingRaw = getSwingAccel(
    conditions,
    format,
    pitch,
    bowler.isSpinner,
    rng,
    difficulty,
    ballAge,
    testDay
  );
  let swingAccel = swingRaw.swingAccel * variation.swingMult * damp;
  if (variation.swingDir) swingAccel = Math.abs(swingAccel) * variation.swingDir * intoSign;
  const lateSwingFactor = variation.lateSwing ?? swingRaw.lateSwingFactor;
  const realistic = difficulty === "realistic";
  let { spinDeviation, driftAccel, spinRpm } = getSpinParams(
    bowler,
    batsmanHand,
    pitchPhys.spinMult,
    rng
  );
  if (realistic) {
    spinDeviation *= 1.3;
  }
  if (testDay && testDay >= 4) {
    driftAccel *= testDay === 5 ? 1.15 : 1.08;
  }
  const maxTurn = testDay !== void 0 && testDay >= 4 ? 2.75 : 2.35;
  spinDeviation = Math.max(-maxTurn, Math.min(maxTurn, spinDeviation * variation.turnMult * damp));
  driftAccel = Math.max(-0.22, Math.min(0.22, driftAccel * variation.driftMult * damp));
  const ageSeamMult = ballAge === "new" ? 1.15 : ballAge === "old" ? 0.72 : 1;
  let seamDeviation = bowler.isSpinner ? 0 : (randBool(rng, 0.5) ? 1 : -1) * randRange(rng, 0.05, pitchPhys.seamMax * (realistic ? 1.5 : 1) * ageSeamMult) * damp;
  seamDeviation *= variation.seamMult;
  if (variation.seamDir && !bowler.isSpinner) seamDeviation = Math.abs(seamDeviation) * variation.seamDir * intoSign;
  const releasePos = {
    x: getReleaseX(bowler.arm, bowlingSide, rng),
    y: randRange(rng, 1.94, 2.12),
    z: PITCH_LENGTH - 1.05
  };
  let padZ = shot === "forward_defence" || shot === "drive_miss" || shot === "sweep_miss" || shot === "slog_sweep_miss" || shot === "reverse_sweep_miss" ? randRange(rng, 1.65, 2.05) : shot === "flick_miss" ? randRange(rng, 1.45, 1.75) : randRange(rng, 1.15, 1.5);
  const marginPad = difficulty === "easy" ? BALL_DIAMETER + 0.025 : 0.025;
  let targetStumpsX = 0;
  let wideLineX;
  const [lenLo, lenHi] = lengthRange(lengthKey, bowler.isSpinner);
  let targetBounceZ = randRange(rng, lenLo, lenHi);
  if (targetBounceZ < padZ + 0.22) padZ = Math.max(1.05, targetBounceZ - 0.22);
  const isFullToss = realistic && !missesBody && !(targetTruth === "NOT_OUT" && notOutReason === "outside_leg_pitch") && attempt < 4 && randBool(rng, 0.1);
  if (isFullToss && bowler.isSpinner && notOutReason === "missing_high") {
    notOutReason = randBool(rng, 0.5) ? "missing_off" : "missing_leg";
  }
  if (isFullToss) {
    targetBounceZ = -0.8;
    padZ = Math.min(padZ, 1.45);
    if (!bowler.isSpinner) {
      swingAccel = intoSign * randRange(rng, 2.2, 3.6) * damp;
    }
  }
  const bailClipUc = realistic && !missesBody && targetTruth === "UMPIRES_CALL" && randBool(rng, tighterCalls ? 0.42 : 0.35);
  const bailClipOut = realistic && !missesBody && targetTruth === "OUT" && randBool(rng, tighterCalls ? 0.28 : 0.22);
  if (missesBody) {
    const offSide = true;
    const baseLine = WIDE_OFF_OFFSET;
    wideLineX = -legSign * WIDE_OFF_OFFSET;
    const tight = randBool(rng, 0.8);
    let offset;
    if (wideUmpiresCall) {
      offset = baseLine + randRange(rng, -0.015, 0.015);
    } else if (offSide) {
      offset = isWide ? baseLine + (tight ? randRange(rng, 0.03, 0.11) : randRange(rng, 0.12, 0.22)) : baseLine - (tight ? randRange(rng, 0.03, 0.11) : randRange(rng, 0.12, 0.22));
    } else {
      offset = isWide ? baseLine + (tight ? randRange(rng, 0.03, 0.09) : randRange(rng, 0.09, 0.14)) : baseLine - (tight ? randRange(rng, 0.03, 0.08) : randRange(rng, 0.07, 0.1));
    }
    targetStumpsX = offSide ? -legSign * offset : legSign * offset;
    shot = "no_shot";
  } else if (targetTruth === "OUT") {
    const maxStumpX = difficulty === "easy" ? HALF_STUMP_WIDTH * 0.55 : HALF_STUMP_WIDTH * 0.92;
    targetStumpsX = randRange(rng, -maxStumpX, maxStumpX);
  } else if (targetTruth === "UMPIRES_CALL") {
    if (bailClipUc) {
      targetStumpsX = randRange(rng, -HALF_STUMP_WIDTH * 0.75, HALF_STUMP_WIDTH * 0.75);
    } else {
      const side = randBool(rng, 0.5) ? 1 : -1;
      targetStumpsX = side * (HALF_STUMP_WIDTH + randRange(rng, 8e-3, BALL_RADIUS * 0.7));
    }
  } else {
    switch (notOutReason) {
      case "missing_off":
        targetStumpsX = -legSign * randRange(rng, HALF_STUMP_WIDTH + marginPad, HALF_STUMP_WIDTH + marginPad + (realistic ? tighterCalls ? 0.055 : 0.09 : 0.14));
        break;
      case "missing_leg":
        targetStumpsX = legSign * randRange(rng, HALF_STUMP_WIDTH + marginPad, HALF_STUMP_WIDTH + marginPad + (realistic ? tighterCalls ? 0.055 : 0.09 : 0.14));
        break;
      case "missing_high":
        targetStumpsX = randRange(rng, -0.08, 0.08);
        break;
      case "outside_leg_pitch":
        targetStumpsX = legSign * randRange(rng, 0.08, tighterCalls ? 0.15 : 0.22);
        break;
      case "outside_off_impact":
        targetStumpsX = -legSign * randRange(rng, HALF_STUMP_WIDTH + marginPad + (tighterCalls ? 0.01 : 0.03), HALF_STUMP_WIDTH + marginPad + (tighterCalls ? 0.08 : 0.15));
        break;
    }
  }
  const batFirst = false;
  const batAfterPad = false;
  const hasEdge = false;
  const edgeDeflection = hasEdge ? {
    x: (randBool(rng, 0.5) ? 1 : -1) * (difficulty === "easy" ? 0.9 : 0.35),
    y: difficulty === "easy" ? 0.35 : 0.12,
    z: 0.4
  } : { x: 0, y: 0, z: 0 };
  const totalFlightTime = releasePos.z / speedMs;
  let vx = (targetStumpsX - releasePos.x) / totalFlightTime;
  const vz = -speedMs;
  const computeVyForBounceZ = (bZ) => {
    const tB = Math.max(0.15, (releasePos.z - bZ) / speedMs);
    return -(releasePos.y - BALL_RADIUS) / tB - 0.5 * 9.81 * tB;
  };
  const computeVyForFullToss = (targetY) => {
    const tF = totalFlightTime * 1.12;
    return (targetY - releasePos.y) / tF + 0.5 * 9.81 * tF;
  };
  let vy = isFullToss ? computeVyForFullToss(notOutReason === "missing_high" && targetTruth === "NOT_OUT" ? 0.78 : 0.36) : computeVyForBounceZ(targetBounceZ);
  let params = {
    seed,
    bowler,
    bowlingSide,
    batsmanHand,
    shot,
    conditions,
    pitch,
    format,
    difficulty,
    releasePos,
    releaseVel: { x: vx, y: vy, z: vz },
    swingAccel,
    lateSwingFactor,
    seamDeviation,
    spinDeviation,
    driftAccel,
    spinRpm,
    restitution: pitchPhys.restitution,
    paceRetention: pitchPhys.paceRetention,
    padTarget: { x: targetStumpsX, y: 0.35, z: padZ },
    batFirst,
    batAfterPad,
    hasEdge,
    edgeDeflection,
    appealIntensity: missesBody ? rng() * 0.2 : rng(),
    variation: variation.name,
    missesBody,
    isWide,
    wideLineX
  };
  let sim = simulateDelivery(params);
  if (targetBounceZ > 1) {
    for (let k = 0; k < 8; k++) {
      if (!sim.bouncePos) {
        vy -= 0.4;
      } else {
        const errZ = targetBounceZ - sim.bouncePos.z;
        if (Math.abs(errZ) < 0.05) break;
        vy -= errZ * 0.22;
      }
      vx += (targetStumpsX - sim.stumpsPos.x) / totalFlightTime * 0.6;
      params = { ...params, releaseVel: { x: vx, y: vy, z: vz } };
      sim = simulateDelivery(params);
    }
  } else if (isFullToss) {
    const desiredPadY = notOutReason === "missing_high" && targetTruth === "NOT_OUT" ? 0.78 : 0.42;
    for (let k = 0; k < 10; k++) {
      if (sim.bouncePos !== null) {
        vy += 0.8;
      } else {
        const errPadY = desiredPadY - sim.impactPos.y;
        if (Math.abs(errPadY) < 0.04) break;
        vy += Math.max(-0.6, Math.min(0.6, errPadY * 1.1));
      }
      vx += (targetStumpsX - sim.stumpsPos.x) / totalFlightTime * 0.6;
      params = { ...params, releaseVel: { x: vx, y: vy, z: vz } };
      sim = simulateDelivery(params);
    }
  }
  const natH = sim.stumpsPos.y;
  const highMin = STUMP_HEIGHT + BALL_RADIUS + (difficulty === "easy" ? BALL_DIAMETER + 0.04 : 0.06);
  const lowBand = isFullToss ? [0.22, STUMP_HEIGHT * 0.86] : difficulty === "easy" ? [0.14, STUMP_HEIGHT * 0.72] : [0.1, STUMP_HEIGHT * 0.86];
  const highMax = STUMP_HEIGHT + BALL_RADIUS + 0.04;
  const targetStumpsY = bailClipUc && !isFullToss ? STUMP_HEIGHT + randRange(rng, 6e-3, BALL_RADIUS * 0.72) : bailClipOut && !isFullToss ? STUMP_HEIGHT - randRange(rng, 0.012, 0.055) : notOutReason === "missing_high" && targetTruth === "NOT_OUT" ? isFullToss ? Math.min(highMax, Math.max(natH, highMin)) : Math.max(natH, highMin) : Math.min(Math.max(natH, lowBand[0]), lowBand[1]);
  for (let iter = 0; iter < 12; iter++) {
    const errX = targetStumpsX - sim.stumpsPos.x;
    const errY = targetStumpsY - sim.stumpsPos.y;
    if ((!isFullToss || sim.bouncePos === null) && Math.abs(errX) < 8e-3 && Math.abs(errY) < 0.025) break;
    vx += errX / totalFlightTime * 0.75;
    if (sim.bouncePos !== null) {
      if (isFullToss) {
        vy += 0.8;
      } else {
        const maxAllowedBounceZ = bowler.isSpinner ? 5.6 : 9.6;
        if (sim.bouncePos.z > maxAllowedBounceZ) {
          vy += Math.min(0.8, (sim.bouncePos.z - targetBounceZ) * 0.22);
        } else {
          const deltaVy = Math.max(-0.55, Math.min(0.55, errY * 1.1));
          vy -= deltaVy;
        }
      }
    } else {
      vy += Math.max(-0.4, Math.min(0.4, errY * 0.9));
    }
    params = {
      ...params,
      releaseVel: { x: vx, y: vy, z: vz },
      padTarget: { x: sim.impactPos.x, y: sim.impactPos.y, z: padZ }
    };
    sim = simulateDelivery(params);
  }
  if (!missesBody && targetTruth === "NOT_OUT" && notOutReason === "outside_leg_pitch") {
    const desiredBounceX = legSign * (HALF_STUMP_WIDTH + marginPad + 0.05);
    if (sim.bouncePos && sim.bouncePos.x * legSign <= HALF_STUMP_WIDTH + 0.01) {
      vx += (desiredBounceX - sim.bouncePos.x) / Math.max(0.2, sim.bounceTime || 0.35);
      params = { ...params, releaseVel: { x: vx, y: vy, z: vz } };
      sim = simulateDelivery(params);
    }
  }
  let verdict = evaluateLBW(sim, params);
  if (missesBody) {
    let wideCheckX = sim.stumpsPos.x;
    for (let i = 1; i < sim.samples.length; i++) {
      const a = sim.samples[i - 1].pos;
      const b = sim.samples[i].pos;
      if (a.z >= WIDE_CHECK_Z && b.z <= WIDE_CHECK_Z) {
        const denom = a.z - b.z;
        const alpha = denom > 1e-6 ? (a.z - WIDE_CHECK_Z) / denom : 0;
        wideCheckX = a.x + alpha * (b.x - a.x);
        break;
      }
    }
    const actualOffSide = wideCheckX * legSign <= 0;
    wideLineX = actualOffSide ? -legSign * WIDE_OFF_OFFSET : legSign * WIDE_LEG_OFFSET;
    const boundary = actualOffSide ? WIDE_OFF_OFFSET : WIDE_LEG_OFFSET;
    const dist = Math.abs(wideCheckX);
    const actualUc = wideUmpiresCall && Math.abs(dist - boundary) <= 0.025;
    const actualWide = !actualUc && dist > boundary;
    verdict = {
      truth: actualUc ? "UMPIRES_CALL" : actualWide ? "WIDE" : "FAIR",
      pitching: "outside_off",
      impact: "outside_off",
      wickets: "missing",
      batFirst: false,
      batAfterPad: false,
      shotOffered: false,
      reason: actualUc ? "UMPIRE'S CALL \u2014 ball clipped the wide line" : actualWide ? "WIDE \u2014 ball passed outside the wide guideline" : "FAIR DELIVERY \u2014 ball passed inside the wide guideline",
      minMargin: actualUc ? 0.01 : 0.15,
      missesBody: true,
      isWide: actualWide,
      wideLineX
    };
  } else {
    const tooShortBounce = !isFullToss && sim.bouncePos !== null && sim.bouncePos.z > (bowler.isSpinner ? 6 : 10.2);
    if ((verdict.truth !== targetTruth || isFullToss && sim.bouncePos !== null || tooShortBounce) && attempt < 12) {
      return solveForTarget({ ...ctx, attempt: attempt + 1 });
    }
    verdict = {
      ...verdict,
      missesBody: false,
      isWide: false
    };
  }
  let lengthLabel = "Full toss";
  if (sim.bouncePos) {
    const d = sim.bouncePos.z;
    const keys = ["yorker", "full", "good", "back_of_length", "short"];
    lengthLabel = LENGTH_LABEL.short;
    for (const k of keys) {
      if (d <= lengthRange(k, bowler.isSpinner)[1]) {
        lengthLabel = LENGTH_LABEL[k];
        break;
      }
    }
  }
  params = { ...params, lengthLabel };
  return { params, simulation: sim, verdict };
}

// src/shared/multiplayer.ts
function normalizeRoomCode(raw) {
  return raw.toUpperCase().replace(/\s/g, "");
}
var ROOM_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
function generateRoomCode(rng = Math.random) {
  let out = "";
  for (let i = 0; i < 6; i++) {
    out += ROOM_CHARS[Math.floor(rng() * ROOM_CHARS.length)];
  }
  return out;
}
function rankPlayers(players) {
  return [...players].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    const accA = a.ballsJudged > 0 ? a.correct / a.ballsJudged : 0;
    const accB = b.ballsJudged > 0 ? b.correct / b.ballsJudged : 0;
    if (Math.abs(accB - accA) > 1e-6) return accB - accA;
    const avgA = a.ballsJudged > 0 ? a.totalDecisionTime / a.ballsJudged : Infinity;
    const avgB = b.ballsJudged > 0 ? b.totalDecisionTime / b.ballsJudged : Infinity;
    return avgA - avgB;
  });
}

// src/shared/scoring.ts
var REVIEW_STANDS_BONUS = 2;
var REVIEW_OVERTURNED_PENALTY = 2;
function scoreDecision(decision, decisionTimeSec, truth, review = null) {
  if (decision === null || decisionTimeSec > DECISION_TIME_LIMIT || decisionTimeSec < 0) {
    return { points: 0, correct: false, timedOut: decision === null, reviewAdjust: 0 };
  }
  if (review?.reviewed && review.overturned) {
    return { points: -REVIEW_OVERTURNED_PENALTY, correct: false, timedOut: false, reviewAdjust: -REVIEW_OVERTURNED_PENALTY };
  }
  const isCorrect = truth === "UMPIRES_CALL" ? true : decision === truth;
  if (!isCorrect) {
    return { points: 0, correct: false, timedOut: false, reviewAdjust: 0 };
  }
  const base = decisionTimeSec <= FAST_DECISION_THRESHOLD ? 5 : 3;
  const reviewAdjust = review?.reviewed ? REVIEW_STANDS_BONUS : 0;
  return { points: base + reviewAdjust, correct: true, timedOut: false, reviewAdjust };
}

// src/server/ws/MultiplayerServer.ts
var OVER_DEADLINE_MS = 6e4;
var WIDE_EXTRA_TIME_MS = 1e4;
var SOLO_LOBBY_TIMEOUT_MS = 9e4;
var TEAM_JOIN_AUTO_START_MS = 75e3;
var WS_HEARTBEAT_INTERVAL_MS = 25e3;
var RANDOM_MATCH_START_DELAY_MS = 5e3;
var OVER_TRANSITION_MS = 4e3;
var DRS_EXTRA_TIME_MS = 3e3;
function parseCookies(raw) {
  if (!raw) return {};
  const out = {};
  for (const part of raw.split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}
var MultiplayerServer = class {
  wss;
  rooms = /* @__PURE__ */ new Map();
  clientRoom = /* @__PURE__ */ new Map();
  randomQueue = [];
  randomQueueTimer = null;
  aliveSockets = /* @__PURE__ */ new WeakMap();
  heartbeatTimer;
  constructor(server) {
    this.wss = new WebSocketServer({ server, path: "/ws" });
    this.wss.on("error", () => void 0);
    this.wss.on("connection", (ws, req) => this.handleConnection(ws, req));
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
    this.wss.on("close", () => clearInterval(this.heartbeatTimer));
  }
  send(ws, msg) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(msg));
    }
  }
  broadcast(room, msg) {
    const data = JSON.stringify(msg);
    for (const p of room.players) {
      if (p.ws && p.ws.readyState === WebSocket.OPEN) {
        p.ws.send(data);
      }
    }
  }
  handleConnection(ws, req) {
    this.aliveSockets.set(ws, true);
    ws.on("pong", () => this.aliveSockets.set(ws, true));
    const cookies = parseCookies(req.headers.cookie);
    let token = cookies[COOKIE_NAME];
    if (!token && req.url) {
      const url = new URL(req.url, "http://localhost");
      token = url.searchParams.get("token") ?? "";
    }
    const auth = token ? verifyToken(token) : null;
    const userId = auth ? auth.userId : `guest-${crypto4.randomUUID()}`;
    const defaultName = auth ? auth.name || auth.email.split("@")[0] : "Guest";
    this.send(ws, { type: "connected", userId, email: defaultName });
    ws.on("message", (raw) => {
      try {
        const msg = JSON.parse(raw.toString());
        this.handleMessage(ws, userId, defaultName, msg);
      } catch {
        this.send(ws, { type: "error", message: "Invalid message" });
      }
    });
    ws.on("close", () => this.handleDisconnect(ws));
  }
  handleMessage(ws, userId, defaultName, msg) {
    const type = String(msg.type ?? "");
    const customName = typeof msg.playerName === "string" ? msg.playerName.trim().slice(0, 24) : "";
    const displayName = customName || (defaultName.includes("@") ? defaultName.split("@")[0] : defaultName);
    if (type === "join_random") {
      this.removeFromRandomQueue(ws);
      this.randomQueue.push({ ws, userId, email: displayName });
      this.send(ws, {
        type: "matchmaking_status",
        playersFound: this.randomQueue.length,
        maxPlayers: 10,
        maxWaitSec: 20
      });
      if (this.randomQueue.length >= 10) {
        this.flushRandomQueue();
      } else if (!this.randomQueueTimer) {
        this.randomQueueTimer = setTimeout(() => this.flushRandomQueue(), 2e4);
      }
      return;
    }
    if (type === "cancel_random") {
      this.removeFromRandomQueue(ws);
      return;
    }
    if (type === "create_room") {
      const s = msg.settings ?? {};
      const rawCode = typeof msg.code === "string" ? normalizeRoomCode(msg.code) : "";
      if (rawCode && !/^[A-Z0-9]{4,10}$/.test(rawCode)) {
        this.send(ws, { type: "error", message: "Room ID must be 4-10 letters or numbers." });
        return;
      }
      if (rawCode && this.rooms.has(rawCode)) {
        this.send(ws, { type: "error", message: `Room "${rawCode}" is already in use. Choose another.` });
        return;
      }
      const code = rawCode || generateRoomCode();
      const mode = s.mode === "time_attack" ? "time_attack" : "overs";
      const durationMin = s.durationMin === 5 ? 5 : 3;
      const settings = {
        conditions: s.conditions ?? "day",
        pitch: s.pitch ?? "flat",
        format: s.format ?? "test",
        overs: s.overs ?? 3,
        camera: s.camera ?? "fpv",
        callMode: s.callMode ?? "lbw_wides",
        mode,
        durationMin: mode === "time_attack" ? durationMin : void 0
      };
      const host = {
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
        overDone: false
      };
      const room = {
        code,
        isPrivate: true,
        hostId: userId,
        settings,
        players: [host],
        state: "lobby",
        matchSeed: 0,
        currentOver: 1,
        ballIndex: 0,
        overPlan: null,
        overDeliveries: [],
        overDeadlineAt: 0,
        matchDeadlineAt: 0,
        overCache: /* @__PURE__ */ new Map()
      };
      this.rooms.set(code, room);
      this.clientRoom.set(ws, { roomCode: code, playerId: userId });
      this.updatePrivateLobbyTimers(room);
      this.broadcastRoomState(room);
      return;
    }
    if (type === "join_room") {
      const code = normalizeRoomCode(String(msg.code ?? ""));
      const room = this.rooms.get(code);
      if (!room || room.state !== "lobby") {
        this.send(ws, { type: "error", message: "Room not found or already started." });
        return;
      }
      if (room.players.length >= 8) {
        this.send(ws, { type: "error", message: "Room is full (max 8 players)." });
        return;
      }
      const nameTaken = room.players.some(
        (p) => !p.disconnected && p.name.toLowerCase() === displayName.toLowerCase()
      );
      if (nameTaken) {
        this.send(ws, {
          type: "error",
          message: `Name "${displayName}" is already taken in this room. Choose a different name.`
        });
        return;
      }
      const player = {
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
        overDone: false
      };
      room.players.push(player);
      this.clientRoom.set(ws, { roomCode: code, playerId: userId });
      this.updatePrivateLobbyTimers(room, true);
      this.broadcastRoomState(room);
      return;
    }
    if (type === "start_room" || type === "rematch") {
      const ref = this.clientRoom.get(ws);
      if (!ref) return;
      const room = this.rooms.get(ref.roomCode);
      if (!room || room.hostId !== ref.playerId) return;
      if (room.isPrivate && type === "start_room") {
        const activeCount = room.players.filter((p) => !p.isBot && !p.disconnected).length;
        if (activeCount < 2) {
          this.send(ws, { type: "error", message: "Need at least 2 players in the room to start." });
          return;
        }
      }
      this.startMatch(room);
      return;
    }
    if (type === "replay_done") {
      const ref = this.clientRoom.get(ws);
      if (!ref) return;
      const room = this.rooms.get(ref.roomCode);
      if (!room || room.state !== "playing") return;
      if (room.settings.mode === "time_attack") return;
      const player = room.players.find((p) => p.id === ref.playerId);
      if (!player || player.overDone) return;
      const cur = room.overDeliveries[player.overCursor];
      if (!cur || Number(msg.ballIndex) !== cur.ballIndex) return;
      if (player.answeredBallIndex === cur.ballIndex) {
        this.applyWideExtraTime(room, cur);
      }
      return;
    }
    if (type === "ready_next") {
      const ref = this.clientRoom.get(ws);
      if (!ref) return;
      const room = this.rooms.get(ref.roomCode);
      if (!room || room.state !== "playing") return;
      const player = room.players.find((p) => p.id === ref.playerId);
      if (!player || player.overDone) return;
      if (room.settings.mode === "time_attack") {
        const cached = this.getOrCreateCachedOver(room, player.currentOver);
        const cur2 = cached.deliveries[player.overCursor];
        if (!cur2 || Number(msg.ballIndex) !== cur2.ballIndex) return;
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
          type: "waiting_over",
          over: room.currentOver,
          overDeadlineAt: room.overDeadlineAt
        });
        this.checkAllOverDone(room);
      }
      return;
    }
    if (type === "decision") {
      const ref = this.clientRoom.get(ws);
      if (!ref) return;
      const room = this.rooms.get(ref.roomCode);
      if (!room) return;
      const isTimeAttack = room.settings.mode === "time_attack";
      if (room.state !== "playing" && !(isTimeAttack && room.state === "finished" && Date.now() <= room.matchDeadlineAt + 500)) {
        return;
      }
      const player = room.players.find((p) => p.id === ref.playerId);
      if (!player || player.overDone) return;
      const delivery = isTimeAttack ? this.getOrCreateCachedOver(room, player.currentOver).deliveries[player.overCursor] : room.overDeliveries[player.overCursor];
      const ballIndex = Number(msg.ballIndex);
      if (!delivery || ballIndex !== delivery.ballIndex || player.answeredBallIndex === ballIndex) return;
      const rawDecision = msg.decision;
      const rawTime = Number(msg.decisionTime ?? DECISION_TIME_LIMIT);
      const validTime = rawTime >= 0 && rawTime <= DECISION_TIME_LIMIT + 0.5;
      const decision = validTime ? rawDecision : null;
      const clampedTime = Math.min(DECISION_TIME_LIMIT, Math.max(0, rawTime));
      this.applyPlayerDecision(room, player, delivery, decision, clampedTime);
      this.broadcast(room, {
        type: "leaderboard",
        ballIndex,
        players: this.toSummary(room.players)
      });
      if (isTimeAttack && room.state === "finished") {
        this.broadcast(room, {
          type: "match_end",
          mode: "time_attack",
          standings: this.toSummary(room.players)
        });
      }
    }
  }
  removeFromRandomQueue(ws) {
    this.randomQueue = this.randomQueue.filter((q) => q.ws !== ws);
    if (this.randomQueue.length === 0 && this.randomQueueTimer) {
      clearTimeout(this.randomQueueTimer);
      this.randomQueueTimer = null;
    }
  }
  flushRandomQueue() {
    if (this.randomQueueTimer) {
      clearTimeout(this.randomQueueTimer);
      this.randomQueueTimer = null;
    }
    if (this.randomQueue.length === 0) return;
    const batch = this.randomQueue.splice(0, 10);
    const conditionsList = ["day", "night", "overcast"];
    const pitchList = ["green", "dusty", "bouncy", "flat"];
    const formatList = ["test", "limited"];
    const code = `RND-${crypto4.randomBytes(2).toString("hex").toUpperCase()}`;
    const settings = {
      conditions: conditionsList[Math.floor(Math.random() * conditionsList.length)],
      pitch: pitchList[Math.floor(Math.random() * pitchList.length)],
      format: formatList[Math.floor(Math.random() * formatList.length)],
      overs: 3,
      camera: "fpv",
      // Locked to Umpire FPV for random multiplayer
      callMode: "lbw_wides"
      // Online Random always mixes LBW and Wides
    };
    const players = batch.map((b) => ({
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
      overDone: false
    }));
    const withBots = players.length === 1;
    if (withBots) {
      const botNames = ["Umpire-A", "Umpire-B", "Umpire-C", "Umpire-D", "Umpire-E"];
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
          overDone: false
        });
      }
    }
    const room = {
      code,
      isPrivate: false,
      hostId: players[0].id,
      settings,
      players,
      state: "lobby",
      matchSeed: 0,
      currentOver: 1,
      ballIndex: 0,
      overPlan: null,
      overDeliveries: [],
      overDeadlineAt: 0,
      matchDeadlineAt: 0,
      overCache: /* @__PURE__ */ new Map()
    };
    this.rooms.set(code, room);
    for (const p of players) {
      if (p.ws) this.clientRoom.set(p.ws, { roomCode: code, playerId: p.id });
    }
    room.autoStartAt = Date.now() + RANDOM_MATCH_START_DELAY_MS;
    this.broadcast(room, {
      type: "random_match_found",
      code: room.code,
      withBots,
      players: this.toSummary(room.players),
      settings: room.settings,
      startAt: room.autoStartAt,
      serverNow: Date.now()
    });
    room.autoStartTimer = setTimeout(() => {
      if (room.state === "lobby") {
        this.startMatch(room);
      }
    }, RANDOM_MATCH_START_DELAY_MS);
  }
  clearLobbyTimers(room) {
    if (room.soloTimer) {
      clearTimeout(room.soloTimer);
      room.soloTimer = void 0;
    }
    if (room.autoStartTimer) {
      clearTimeout(room.autoStartTimer);
      room.autoStartTimer = void 0;
    }
    room.soloCloseAt = void 0;
    room.autoStartAt = void 0;
  }
  updatePrivateLobbyTimers(room, resetAutoStart = false) {
    if (!room.isPrivate || room.state !== "lobby") return;
    const activeCount = room.players.filter((p) => !p.isBot && !p.disconnected).length;
    if (activeCount < 2) {
      if (room.autoStartTimer) {
        clearTimeout(room.autoStartTimer);
        room.autoStartTimer = void 0;
        room.autoStartAt = void 0;
      }
      if (!room.soloTimer) {
        room.soloCloseAt = Date.now() + SOLO_LOBBY_TIMEOUT_MS;
        room.soloTimer = setTimeout(() => {
          if (room.state !== "lobby") return;
          const stillSolo = room.players.filter((p) => !p.isBot && !p.disconnected).length < 2;
          if (stillSolo) {
            this.broadcast(room, {
              type: "room_closed",
              reason: "Room closed: no other player joined within 90 seconds."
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
        room.soloTimer = void 0;
        room.soloCloseAt = void 0;
      }
      if (resetAutoStart && room.autoStartTimer) {
        clearTimeout(room.autoStartTimer);
        room.autoStartTimer = void 0;
      }
      if (!room.autoStartTimer) {
        room.autoStartAt = Date.now() + TEAM_JOIN_AUTO_START_MS;
        room.autoStartTimer = setTimeout(() => {
          if (room.state === "lobby") {
            this.startMatch(room);
          }
        }, TEAM_JOIN_AUTO_START_MS);
      }
    }
  }
  broadcastRoomState(room) {
    this.broadcast(room, {
      type: "room_state",
      code: room.code,
      isPrivate: room.isPrivate,
      hostId: room.hostId,
      settings: room.settings,
      state: room.state,
      players: this.toSummary(room.players),
      soloCloseAt: room.soloCloseAt ?? null,
      autoStartAt: room.autoStartAt ?? null,
      serverNow: Date.now()
    });
  }
  toSummary(players) {
    return rankPlayers(players).map((p) => ({
      id: p.id,
      name: p.name,
      isBot: p.isBot,
      disconnected: p.disconnected,
      points: p.points,
      correct: p.correct,
      ballsJudged: p.ballsJudged,
      totalDecisionTime: p.totalDecisionTime
    }));
  }
  startMatch(room) {
    this.clearLobbyTimers(room);
    clearTimeout(room.overTimer);
    clearTimeout(room.matchTimer);
    room.state = "playing";
    room.matchSeed = Math.floor(Math.random() * 9e5) + 1e5;
    room.currentOver = 1;
    room.ballIndex = 0;
    room.overCache.clear();
    const isTimeAttack = room.settings.mode === "time_attack";
    const durationMin = room.settings.durationMin === 5 ? 5 : 3;
    room.matchDeadlineAt = isTimeAttack ? Date.now() + durationMin * 6e4 : 0;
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
      type: "match_start",
      code: room.code,
      isPrivate: room.isPrivate,
      matchSeed: room.matchSeed,
      settings: room.settings,
      players: this.toSummary(room.players),
      matchDeadlineAt: room.matchDeadlineAt,
      serverNow: Date.now()
    });
    if (isTimeAttack) {
      const over1 = this.getOrCreateCachedOver(room, 1);
      room.matchTimer = setTimeout(() => this.finishTimeAttackMatch(room), durationMin * 6e4);
      for (const p of room.players) {
        if (!p.isBot && !p.disconnected && over1.deliveries.length > 0) {
          this.sendCachedBallToPlayer(room, p, over1, over1.deliveries[0]);
        }
      }
      return;
    }
    this.startOver(room, 1);
  }
  getOrCreateCachedOver(room, overNum) {
    const existing = room.overCache.get(overNum);
    if (existing) return existing;
    const plan = planOver(hashSeed(room.matchSeed, overNum));
    const deliveries = [];
    const callMode = room.settings.callMode ?? "lbw_wides";
    let legalCount = 0;
    let seq = 0;
    while (legalCount < 6 && seq < 12) {
      seq++;
      const ballInOver = legalCount + 1;
      const ballIndex = overNum * 100 + seq;
      const swapped = plan.switchAtBall !== null && ballInOver >= plan.switchAtBall;
      const bowlingSide = swapped ? plan.initialSide === "over" ? "around" : "over" : plan.initialSide;
      const ballSeed = hashSeed(room.matchSeed, overNum, ballInOver, ballIndex);
      const target = targetForBall(plan, ballInOver, "realistic");
      const gen = generateDelivery({
        seed: ballSeed,
        bowler: plan.bowler,
        bowlingSide,
        batsmanHand: plan.batsmanHand,
        conditions: room.settings.conditions,
        pitch: room.settings.pitch,
        format: room.settings.format,
        difficulty: "realistic",
        forcedTarget: target,
        callMode
      });
      deliveries.push({
        ballIndex,
        ballInOver,
        ballSeed,
        bowlingSide,
        target,
        verdict: gen.verdict,
        switchNotice: plan.switchAtBall === ballInOver
      });
      if (gen.verdict.truth !== "WIDE") {
        legalCount++;
      }
    }
    const cached = { overNum, plan, deliveries };
    room.overCache.set(overNum, cached);
    return cached;
  }
  sendCachedBallToPlayer(room, player, cached, d) {
    if (!player.ws) return;
    this.send(player.ws, {
      type: "ball_start",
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
      callMode: room.settings.callMode ?? "lbw_wides",
      overDeadlineAt: 0,
      matchDeadlineAt: room.matchDeadlineAt,
      serverNow: Date.now()
    });
  }
  finishTimeAttackMatch(room) {
    clearTimeout(room.matchTimer);
    if (room.state !== "playing") return;
    room.state = "finished";
    this.broadcast(room, {
      type: "match_end",
      mode: "time_attack",
      standings: this.toSummary(room.players)
    });
  }
  startOver(room, overNum) {
    if (room.state !== "playing") return;
    clearTimeout(room.overTimer);
    room.currentOver = overNum;
    room.overPlan = planOver(hashSeed(room.matchSeed, overNum));
    room.overDeliveries = [];
    const callMode = room.settings.callMode ?? "lbw_wides";
    let legalCount = 0;
    let safety = 0;
    while (legalCount < 6 && safety < 12) {
      safety++;
      const ballInOver = legalCount + 1;
      room.ballIndex++;
      const swapped = room.overPlan.switchAtBall !== null && ballInOver >= room.overPlan.switchAtBall;
      const bowlingSide = swapped ? room.overPlan.initialSide === "over" ? "around" : "over" : room.overPlan.initialSide;
      const ballSeed = hashSeed(room.matchSeed, overNum, ballInOver, room.ballIndex);
      const target = targetForBall(room.overPlan, ballInOver, "realistic");
      const gen = generateDelivery({
        seed: ballSeed,
        bowler: room.overPlan.bowler,
        bowlingSide,
        batsmanHand: room.overPlan.batsmanHand,
        conditions: room.settings.conditions,
        pitch: room.settings.pitch,
        format: room.settings.format,
        difficulty: "realistic",
        forcedTarget: target,
        callMode
      });
      room.overDeliveries.push({
        ballIndex: room.ballIndex,
        ballInOver,
        ballSeed,
        bowlingSide,
        target,
        verdict: gen.verdict,
        switchNotice: room.overPlan.switchAtBall === ballInOver
      });
      if (gen.verdict.truth !== "WIDE") {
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
        const perBallMs = 6800 + Math.random() * 2e3;
        const initialOffsetMs = 4500 + rTime * 600 + Math.random() * 1200;
        room.overDeliveries.forEach((d, idx) => {
          const delayMs = Math.round(initialOffsetMs + idx * perBallMs);
          const timer = setTimeout(() => {
            if (room.state !== "playing" || p.overCursor > idx) return;
            p.overCursor = idx + 1;
            const botDec = this.pickBotDecision(p, d);
            this.applyPlayerDecision(room, p, d, botDec, rTime);
            if (idx === room.overDeliveries.length - 1) {
              p.overDone = true;
            }
            this.broadcast(room, {
              type: "leaderboard",
              ballIndex: room.ballIndex,
              players: this.toSummary(room.players)
            });
          }, delayMs);
          room.botTimers.push(timer);
        });
      } else if (!p.disconnected && room.overDeliveries.length > 0) {
        this.sendBallToPlayer(room, p, room.overDeliveries[0]);
      }
    }
  }
  applyWideExtraTime(room, delivery) {
    if (delivery.verdict.truth !== "WIDE" || delivery.wideTimeAdded) return;
    if (room.state !== "playing" || room.overDeadlineAt <= 0) return;
    delivery.wideTimeAdded = true;
    room.overDeadlineAt += WIDE_EXTRA_TIME_MS;
    clearTimeout(room.overTimer);
    const remainingMs = Math.max(0, room.overDeadlineAt - Date.now());
    room.overTimer = setTimeout(() => this.finishOver(room), remainingMs);
    this.broadcast(room, {
      type: "over_deadline",
      overDeadlineAt: room.overDeadlineAt
    });
  }
  clearBotTimers(room) {
    if (room.botTimers) {
      for (const t of room.botTimers) clearTimeout(t);
      room.botTimers = [];
    }
  }
  pickBotDecision(p, d) {
    const acc = p.botAccuracy ?? 0.75;
    const pickCorrect = Math.random() < acc;
    if (d.verdict.truth === "UMPIRES_CALL") {
      return d.verdict.missesBody ? Math.random() < 0.5 ? "WIDE" : "FAIR" : Math.random() < 0.5 ? "OUT" : "NOT_OUT";
    }
    if (pickCorrect) return d.verdict.truth;
    if (d.verdict.truth === "WIDE") return "FAIR";
    if (d.verdict.truth === "FAIR") return "WIDE";
    return d.verdict.truth === "OUT" ? "NOT_OUT" : "OUT";
  }
  sendBallToPlayer(room, player, d) {
    if (!player.ws || !room.overPlan) return;
    this.send(player.ws, {
      type: "ball_start",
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
      callMode: room.settings.callMode ?? "lbw_wides",
      overDeadlineAt: room.overDeadlineAt
    });
  }
  applyPlayerDecision(room, player, delivery, decision, decisionTime) {
    player.answeredBallIndex = delivery.ballIndex;
    const drs = resolveDRS({
      seed: delivery.ballSeed,
      decision,
      verdict: delivery.verdict,
      drsState: player.drsState
    });
    player.drsState = drs.nextDrsState;
    if (room.settings.mode !== "time_attack" && !player.isBot && drs.reviewed && room.state === "playing" && room.overDeadlineAt > 0) {
      room.overDeadlineAt += DRS_EXTRA_TIME_MS;
      clearTimeout(room.overTimer);
      this.clearBotTimers(room);
      const remainingMs = Math.max(0, room.overDeadlineAt - Date.now());
      room.overTimer = setTimeout(() => this.finishOver(room), remainingMs);
      this.broadcast(room, {
        type: "over_deadline",
        overDeadlineAt: room.overDeadlineAt
      });
    }
    const res = scoreDecision(decision, decisionTime, delivery.verdict.truth, drs);
    player.ballsJudged++;
    if (res.correct) player.correct++;
    player.points += res.points;
    player.totalDecisionTime += decisionTime;
    if (player.ws) {
      this.send(player.ws, {
        type: "your_ball_outcome",
        ballIndex: delivery.ballIndex,
        points: res.points,
        correct: res.correct,
        timedOut: res.timedOut,
        drs,
        overDeadlineAt: room.overDeadlineAt,
        verdict: delivery.verdict
      });
    }
  }
  checkAllOverDone(room) {
    const allHumansDone = room.players.filter((p) => !p.isBot && !p.disconnected).every((p) => p.overDone);
    if (allHumansDone) {
      this.finishOver(room);
    }
  }
  finishOver(room) {
    clearTimeout(room.overTimer);
    this.clearBotTimers(room);
    if (room.state !== "playing") return;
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
      type: "leaderboard",
      ballIndex: room.ballIndex,
      players: this.toSummary(room.players)
    });
    if (room.currentOver >= room.settings.overs) {
      room.state = "finished";
      this.broadcast(room, {
        type: "match_end",
        standings: this.toSummary(room.players)
      });
    } else {
      const nextOver = room.currentOver + 1;
      const nextOverAt = Date.now() + OVER_TRANSITION_MS;
      this.broadcast(room, {
        type: "over_ended",
        completedOver: room.currentOver,
        nextOver,
        totalOvers: room.settings.overs,
        nextOverAt,
        serverNow: Date.now()
      });
      room.overTimer = setTimeout(() => {
        if (room.state === "playing") {
          this.startOver(room, nextOver);
        }
      }, OVER_TRANSITION_MS);
    }
  }
  handleDisconnect(ws) {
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
    if (room.state === "lobby") {
      this.updatePrivateLobbyTimers(room);
      this.broadcastRoomState(room);
    } else if (room.state === "playing" && room.settings.mode !== "time_attack") {
      this.checkAllOverDone(room);
    }
  }
};

// src/server/index.ts
function createApp() {
  const app = express();
  app.set("trust proxy", 1);
  const allowedOrigins = /* @__PURE__ */ new Set([
    "https://localhost",
    "capacitor://localhost",
    "http://localhost:5173"
  ]);
  app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (origin && allowedOrigins.has(origin)) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Access-Control-Allow-Credentials", "true");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    }
    if (req.method === "OPTIONS") {
      res.status(204).end();
      return;
    }
    next();
  });
  app.use(compression());
  app.use(express.json());
  app.use(cookieParser());
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, time: (/* @__PURE__ */ new Date()).toISOString() });
  });
  app.use("/api/auth", authRouter);
  app.use("/api/career", careerRouter);
  app.use("/api/stats", statsRouter);
  const clientDist = path.resolve(process.cwd(), "dist/client");
  app.use(
    "/assets",
    express.static(path.join(clientDist, "assets"), {
      maxAge: "1y",
      immutable: true
    })
  );
  app.use(express.static(clientDist, { maxAge: 0 }));
  app.get("*", (_req, res, next) => {
    if (_req.path.startsWith("/api/") || _req.path.startsWith("/ws")) {
      next();
      return;
    }
    res.sendFile(path.join(clientDist, "index.html"));
  });
  return app;
}
async function start() {
  if (process.env.NODE_ENV !== "production") {
    try {
      process.loadEnvFile(".env");
    } catch {
    }
  }
  await ensureSeedUser();
  const app = createApp();
  const server = http.createServer(app);
  new MultiplayerServer(server);
  const port = Number(process.env.PORT) || 8787;
  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(`[Server] Port ${port} is already in use by another program. Stop it or run with PORT=<free port> (and API_PORT=<same> for Vite).`);
      process.exit(1);
    }
    throw err;
  });
  server.listen(port, "0.0.0.0", () => {
    console.log(`[Server] Listening on http://0.0.0.0:${port}`);
  });
}
if (process.env.NODE_ENV !== "test") {
  start().catch((err) => {
    console.error("[Server] Startup failed:", err);
    process.exit(1);
  });
}
export {
  createApp
};

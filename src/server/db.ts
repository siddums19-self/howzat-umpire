import { Firestore } from '@google-cloud/firestore';
import { CareerSaveState, createInitialCareerSave } from '@shared/career';

export interface UserRecord {
  id: string;
  name?: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

export interface UserStatsRecord {
  matches: number;
  ballsJudged: number;
  correctCount: number;
  outTotal: number;
  outCorrect: number;
  notOutTotal: number;
  notOutCorrect: number;
  totalDecisionTime: number;
  totalPoints: number;
  bestPoints: number;
  currentStreak: number;
  bestStreak: number;
  overturnedByDrs: number;
  byPitch: Record<string, { total: number; correct: number }>;
  byCondition: Record<string, { total: number; correct: number }>;
}

export function createEmptyStats(): UserStatsRecord {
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
    byCondition: {},
  };
}

export interface StreakEntry {
  id: string;
  name: string;
  streak: number;
  points: number;
  callMode: string;
  pitch: string;
  isGuest: boolean;
  lives_burnt?: number;
  ownerKey?: string;
  createdAt: string;
}

export interface MyBestStreak {
  rank: number | null;
  entry: StreakEntry;
}

export interface DailyEntry {
  id: string;
  dateKey: string;
  clientId: string;
  name: string;
  points: number;
  streak: number;
  ballsJudged: number;
  isGuest: boolean;
  completedAt: string;
}

export interface DbAdapter {
  getUserByEmail(email: string): Promise<UserRecord | null>;
  getUserById(id: string): Promise<UserRecord | null>;
  createUser(user: UserRecord): Promise<void>;
  getCareer(userId: string): Promise<CareerSaveState>;
  saveCareer(userId: string, state: CareerSaveState): Promise<void>;
  getStats(userId: string): Promise<UserStatsRecord>;
  saveStats(userId: string, stats: UserStatsRecord): Promise<void>;
  saveMatchRecord(matchId: string, data: Record<string, unknown>): Promise<void>;
  saveStreakEntry(entry: StreakEntry): Promise<void>;
  getTopStreaks(sinceIso: string, limit: number, pitch?: string): Promise<StreakEntry[]>;
  getAllTimeTopStreaks(limit: number, pitch?: string): Promise<StreakEntry[]>;
  getTopStreaksWithSelf(
    sinceIso: string,
    limit: number,
    pitch: string,
    ownerKey?: string,
    legacyName?: string
  ): Promise<{ entries: StreakEntry[]; myBest: MyBestStreak | null }>;
  getAllTimeTopStreaksWithSelf(
    limit: number,
    pitch: string,
    ownerKey?: string,
    legacyName?: string
  ): Promise<{ entries: StreakEntry[]; myBest: MyBestStreak | null }>;
  saveDailyEntry(entry: DailyEntry): Promise<boolean>;
  getDailyEntries(dateKey: string, limit: number): Promise<DailyEntry[]>;
  claimGuestData(guestClientId: string, userId: string, userName: string): Promise<void>;
}

function sortTopStreaks(entries: StreakEntry[], limit: number): StreakEntry[] {
  return [...entries]
    .sort((a, b) => (b.streak !== a.streak ? b.streak - a.streak : b.points - a.points))
    .slice(0, limit);
}

function isBetterStreak(a: StreakEntry, b: StreakEntry): boolean {
  return a.streak !== b.streak ? a.streak > b.streak : a.points > b.points;
}

export function isEntryOwnedBy(e: StreakEntry, ownerKey?: string, legacyName?: string): boolean {
  if (ownerKey && e.ownerKey === ownerKey) return true;
  if (!e.ownerKey && !e.isGuest && legacyName) {
    return e.name.trim().toLowerCase() === legacyName.trim().toLowerCase();
  }
  return false;
}

function findMyBestInSorted(
  sorted: StreakEntry[],
  ownerKey?: string,
  legacyName?: string
): MyBestStreak | null {
  if (!ownerKey && !legacyName) return null;
  const idx = sorted.findIndex((e) => isEntryOwnedBy(e, ownerKey, legacyName));
  return idx >= 0 ? { rank: idx + 1, entry: sorted[idx] } : null;
}

class InMemoryDb implements DbAdapter {
  private users = new Map<string, UserRecord>();
  private careers = new Map<string, CareerSaveState>();
  private stats = new Map<string, UserStatsRecord>();
  private matches = new Map<string, Record<string, unknown>>();
  private streaks: StreakEntry[] = [];
  private dailies: DailyEntry[] = [];

  async getUserByEmail(email: string): Promise<UserRecord | null> {
    const lower = email.toLowerCase();
    for (const u of this.users.values()) {
      if (u.email.toLowerCase() === lower) return u;
    }
    return null;
  }

  async getUserById(id: string): Promise<UserRecord | null> {
    return this.users.get(id) ?? null;
  }

  async createUser(user: UserRecord): Promise<void> {
    this.users.set(user.id, user);
  }

  async getCareer(userId: string): Promise<CareerSaveState> {
    return this.careers.get(userId) ?? createInitialCareerSave();
  }

  async saveCareer(userId: string, state: CareerSaveState): Promise<void> {
    this.careers.set(userId, state);
  }

  async getStats(userId: string): Promise<UserStatsRecord> {
    return this.stats.get(userId) ?? createEmptyStats();
  }

  async saveStats(userId: string, stats: UserStatsRecord): Promise<void> {
    this.stats.set(userId, stats);
  }

  async saveMatchRecord(matchId: string, data: Record<string, unknown>): Promise<void> {
    this.matches.set(matchId, data);
  }

  async saveStreakEntry(entry: StreakEntry): Promise<void> {
    this.streaks.push(entry);
  }

  async getTopStreaks(sinceIso: string, limit: number, pitch?: string): Promise<StreakEntry[]> {
    return sortTopStreaks(
      this.streaks.filter((e) => e.createdAt >= sinceIso && (!pitch || pitch === 'all' || e.pitch === pitch)),
      limit
    );
  }

  async getAllTimeTopStreaks(limit: number, pitch?: string): Promise<StreakEntry[]> {
    return sortTopStreaks(
      this.streaks.filter((e) => !pitch || pitch === 'all' || e.pitch === pitch),
      limit
    );
  }

  async getTopStreaksWithSelf(
    sinceIso: string,
    limit: number,
    pitch: string,
    ownerKey?: string,
    legacyName?: string
  ): Promise<{ entries: StreakEntry[]; myBest: MyBestStreak | null }> {
    const sorted = sortTopStreaks(
      this.streaks.filter((e) => e.createdAt >= sinceIso && (!pitch || pitch === 'all' || e.pitch === pitch)),
      this.streaks.length || limit
    );
    return { entries: sorted.slice(0, limit), myBest: findMyBestInSorted(sorted, ownerKey, legacyName) };
  }

  async getAllTimeTopStreaksWithSelf(
    limit: number,
    pitch: string,
    ownerKey?: string,
    legacyName?: string
  ): Promise<{ entries: StreakEntry[]; myBest: MyBestStreak | null }> {
    const sorted = sortTopStreaks(
      this.streaks.filter((e) => !pitch || pitch === 'all' || e.pitch === pitch),
      this.streaks.length || limit
    );
    return { entries: sorted.slice(0, limit), myBest: findMyBestInSorted(sorted, ownerKey, legacyName) };
  }

  async saveDailyEntry(entry: DailyEntry): Promise<boolean> {
    const exists = this.dailies.some((e) => e.dateKey === entry.dateKey && e.clientId === entry.clientId);
    if (exists) return false;
    this.dailies.push(entry);
    return true;
  }

  async getDailyEntries(dateKey: string, limit: number): Promise<DailyEntry[]> {
    return this.dailies
      .filter((e) => e.dateKey === dateKey)
      .sort((a, b) => a.completedAt.localeCompare(b.completedAt))
      .slice(0, limit);
  }

  async claimGuestData(guestClientId: string, userId: string, userName: string): Promise<void> {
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
}

class FirestoreDb implements DbAdapter {
  private fs: Firestore;

  constructor(fs: Firestore) {
    this.fs = fs;
  }

  async getUserByEmail(email: string): Promise<UserRecord | null> {
    const snap = await this.fs
      .collection('users')
      .where('email', '==', email.toLowerCase())
      .limit(1)
      .get();
    if (snap.empty) return null;
    return snap.docs[0].data() as UserRecord;
  }

  async getUserById(id: string): Promise<UserRecord | null> {
    const doc = await this.fs.collection('users').doc(id).get();
    return doc.exists ? (doc.data() as UserRecord) : null;
  }

  async createUser(user: UserRecord): Promise<void> {
    await this.fs.collection('users').doc(user.id).set({
      ...user,
      email: user.email.toLowerCase(),
    });
  }

  async getCareer(userId: string): Promise<CareerSaveState> {
    const doc = await this.fs.collection('careerSaves').doc(userId).get();
    return doc.exists ? (doc.data() as CareerSaveState) : createInitialCareerSave();
  }

  async saveCareer(userId: string, state: CareerSaveState): Promise<void> {
    await this.fs.collection('careerSaves').doc(userId).set(state);
  }

  async getStats(userId: string): Promise<UserStatsRecord> {
    const doc = await this.fs.collection('stats').doc(userId).get();
    return doc.exists ? (doc.data() as UserStatsRecord) : createEmptyStats();
  }

  async saveStats(userId: string, stats: UserStatsRecord): Promise<void> {
    await this.fs.collection('stats').doc(userId).set(stats);
  }

  async saveMatchRecord(matchId: string, data: Record<string, unknown>): Promise<void> {
    await this.fs.collection('matches').doc(matchId).set(data);
  }

  private allTimeCache = new Map<string, { entries: StreakEntry[]; fetchedAt: number }>();
  private playerBestCache = new Map<string, Record<string, StreakEntry>>();
  private allTimeRankCache = new Map<string, { rank: number; fetchedAt: number }>();
  private static readonly ALL_TIME_CACHE_TTL_MS = 5 * 60 * 1000;
  private static readonly ALL_TIME_LIMIT = 10;

  private qualifiesForTop10(entries: StreakEntry[], candidate: StreakEntry): boolean {
    if (entries.length < FirestoreDb.ALL_TIME_LIMIT) return true;
    const last = entries[entries.length - 1];
    return isBetterStreak(candidate, last);
  }

  private async getPlayerBestMap(ownerKey: string): Promise<Record<string, StreakEntry>> {
    const cached = this.playerBestCache.get(ownerKey);
    if (cached) return cached;
    const doc = await this.fs.collection('player_bests').doc(ownerKey).get();
    const byPitch = doc.exists ? ((doc.data()?.byPitch as Record<string, StreakEntry> | undefined) ?? {}) : {};
    this.playerBestCache.set(ownerKey, byPitch);
    return byPitch;
  }

  async saveStreakEntry(entry: StreakEntry): Promise<void> {
    await this.fs.collection('streaks').doc(entry.id).set(entry);

    const pitchKey = entry.pitch || 'green';
    if (entry.ownerKey) {
      const byPitch = await this.getPlayerBestMap(entry.ownerKey);
      const prev = byPitch[pitchKey];
      if (!prev || isBetterStreak(entry, prev)) {
        const nextMap = { ...byPitch, [pitchKey]: entry };
        this.playerBestCache.set(entry.ownerKey, nextMap);
        await this.fs.collection('player_bests').doc(entry.ownerKey).set({ byPitch: nextMap }, { merge: true });
      }
    }

    const cached = this.allTimeCache.get(pitchKey);
    if (
      cached &&
      Date.now() - cached.fetchedAt < FirestoreDb.ALL_TIME_CACHE_TTL_MS &&
      !this.qualifiesForTop10(cached.entries, entry)
    ) {
      return;
    }

    const summaryRef = this.fs.collection('leaderboards').doc(`all_time_${pitchKey}`);
    await this.fs.runTransaction(async (tx) => {
      const doc = await tx.get(summaryRef);
      if (!doc.exists) {
        // First All-Time read will bootstrap from `streaks` (which already includes `entry`).
        return;
      }
      const existing = ((doc.data()?.entries as StreakEntry[] | undefined) ?? []).filter(
        (e) => e.id !== entry.id
      );
      if (!this.qualifiesForTop10(existing, entry)) {
        this.allTimeCache.set(pitchKey, { entries: existing, fetchedAt: Date.now() });
        return;
      }
      const next = sortTopStreaks([...existing, entry], FirestoreDb.ALL_TIME_LIMIT);
      tx.set(summaryRef, { entries: next, updatedAt: new Date().toISOString() });
      this.allTimeCache.set(pitchKey, { entries: next, fetchedAt: Date.now() });
    });
  }

  async getTopStreaks(sinceIso: string, limit: number, pitch?: string): Promise<StreakEntry[]> {
    const snap = await this.fs
      .collection('streaks')
      .where('createdAt', '>=', sinceIso)
      .get();
    return sortTopStreaks(
      snap.docs
        .map((d) => d.data() as StreakEntry)
        .filter((e) => !pitch || pitch === 'all' || e.pitch === pitch),
      limit
    );
  }

  async getAllTimeTopStreaks(limit: number, pitch?: string): Promise<StreakEntry[]> {
    const pitchKey = !pitch || pitch === 'all' ? 'green' : pitch;
    const cached = this.allTimeCache.get(pitchKey);
    if (cached && Date.now() - cached.fetchedAt < FirestoreDb.ALL_TIME_CACHE_TTL_MS) {
      return cached.entries.slice(0, limit);
    }

    const summaryRef = this.fs.collection('leaderboards').doc(`all_time_${pitchKey}`);
    const doc = await summaryRef.get();
    if (doc.exists) {
      const entries = (doc.data()?.entries as StreakEntry[] | undefined) ?? [];
      this.allTimeCache.set(pitchKey, { entries, fetchedAt: Date.now() });
      return entries.slice(0, limit);
    }

    // One-time bootstrap from existing streaks for this pitch.
    const snap = await this.fs.collection('streaks').where('pitch', '==', pitchKey).get();
    const top = sortTopStreaks(
      snap.docs.map((d) => d.data() as StreakEntry),
      FirestoreDb.ALL_TIME_LIMIT
    );
    await summaryRef.set({ entries: top, updatedAt: new Date().toISOString() });
    this.allTimeCache.set(pitchKey, { entries: top, fetchedAt: Date.now() });
    return top.slice(0, limit);
  }

  async getTopStreaksWithSelf(
    sinceIso: string,
    limit: number,
    pitch: string,
    ownerKey?: string,
    legacyName?: string
  ): Promise<{ entries: StreakEntry[]; myBest: MyBestStreak | null }> {
    const snap = await this.fs
      .collection('streaks')
      .where('createdAt', '>=', sinceIso)
      .get();
    const filtered = snap.docs
      .map((d) => d.data() as StreakEntry)
      .filter((e) => !pitch || pitch === 'all' || e.pitch === pitch);
    const sorted = sortTopStreaks(filtered, Math.max(limit, filtered.length));
    return { entries: sorted.slice(0, limit), myBest: findMyBestInSorted(sorted, ownerKey, legacyName) };
  }

  async getAllTimeTopStreaksWithSelf(
    limit: number,
    pitch: string,
    ownerKey?: string,
    legacyName?: string
  ): Promise<{ entries: StreakEntry[]; myBest: MyBestStreak | null }> {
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
    if (cachedRank && Date.now() - cachedRank.fetchedAt < FirestoreDb.ALL_TIME_CACHE_TTL_MS) {
      return { entries, myBest: { rank: cachedRank.rank, entry: best } };
    }

    try {
      const higherSnap = await this.fs
        .collection('streaks')
        .where('pitch', '==', pitch)
        .where('streak', '>', best.streak)
        .count()
        .get();
      const rank = Math.max(entries.length + 1, higherSnap.data().count + 1);
      this.allTimeRankCache.set(rankKey, { rank, fetchedAt: Date.now() });
      return { entries, myBest: { rank, entry: best } };
    } catch {
      // Fallback gracefully if composite index (pitch, streak) is not yet created.
      return { entries, myBest: { rank: null, entry: best } };
    }
  }

  async saveDailyEntry(entry: DailyEntry): Promise<boolean> {
    const docId = `${entry.dateKey}_${entry.clientId}`;
    const ref = this.fs.collection('dailyCompletions').doc(docId);
    const existing = await ref.get();
    if (existing.exists) return false;
    await ref.set(entry);
    return true;
  }

  async getDailyEntries(dateKey: string, limit: number): Promise<DailyEntry[]> {
    const snap = await this.fs
      .collection('dailyCompletions')
      .where('dateKey', '==', dateKey)
      .get();
    return snap.docs
      .map((d) => d.data() as DailyEntry)
      .sort((a, b) => a.completedAt.localeCompare(b.completedAt))
      .slice(0, limit);
  }

  async claimGuestData(guestClientId: string, userId: string, userName: string): Promise<void> {
    const guestOwnerKey = `guest_${guestClientId}`;
    const userOwnerKey = `user_${userId}`;

    // 1. Transfer guest streak entries
    const streakSnap = await this.fs
      .collection('streaks')
      .where('ownerKey', '==', guestOwnerKey)
      .get();
    if (!streakSnap.empty) {
      const batch = this.fs.batch();
      for (const doc of streakSnap.docs) {
        batch.update(doc.ref, {
          ownerKey: userOwnerKey,
          isGuest: false,
          ...(userName ? { name: userName } : {}),
        });
      }
      await batch.commit();
    }

    // 2. Transfer cached per-pitch personal bests
    const guestBestRef = this.fs.collection('player_bests').doc(guestOwnerKey);
    const guestBestDoc = await guestBestRef.get();
    if (guestBestDoc.exists) {
      const guestByPitch = (guestBestDoc.data()?.byPitch as Record<string, StreakEntry> | undefined) ?? {};
      const userByPitch = await this.getPlayerBestMap(userOwnerKey);
      const merged: Record<string, StreakEntry> = { ...userByPitch };
      for (const [pitchKey, entry] of Object.entries(guestByPitch)) {
        const claimed: StreakEntry = {
          ...entry,
          ownerKey: userOwnerKey,
          isGuest: false,
          ...(userName ? { name: userName } : {}),
        };
        const prev = merged[pitchKey];
        if (!prev || isBetterStreak(claimed, prev)) {
          merged[pitchKey] = claimed;
        }
      }
      this.playerBestCache.set(userOwnerKey, merged);
      this.playerBestCache.delete(guestOwnerKey);
      await this.fs.collection('player_bests').doc(userOwnerKey).set({ byPitch: merged }, { merge: true });
      await guestBestRef.delete();
    }

    // 3. Update any matching guest rows in All-Time Top 10 summary docs
    for (const pitchKey of ['green', 'dusty', 'bouncy', 'flat']) {
      const summaryRef = this.fs.collection('leaderboards').doc(`all_time_${pitchKey}`);
      const doc = await summaryRef.get();
      if (!doc.exists) continue;
      const entries = (doc.data()?.entries as StreakEntry[] | undefined) ?? [];
      let changed = false;
      const next = entries.map((e) => {
        if (e.ownerKey !== guestOwnerKey) return e;
        changed = true;
        return {
          ...e,
          ownerKey: userOwnerKey,
          isGuest: false,
          ...(userName ? { name: userName } : {}),
        };
      });
      if (changed) {
        await summaryRef.set({ entries: next, updatedAt: new Date().toISOString() });
        this.allTimeCache.set(pitchKey, { entries: next, fetchedAt: Date.now() });
      }
    }

    // 4. Transfer guest daily challenge completions
    const dailySnap = await this.fs
      .collection('dailyCompletions')
      .where('clientId', '==', guestClientId)
      .get();
    for (const doc of dailySnap.docs) {
      const data = doc.data() as DailyEntry;
      const newDocId = `${data.dateKey}_${userOwnerKey}`;
      await this.fs.collection('dailyCompletions').doc(newDocId).set({
        ...data,
        clientId: userOwnerKey,
        isGuest: false,
        ...(userName ? { name: userName } : {}),
      });
      if (doc.id !== newDocId) {
        await doc.ref.delete();
      }
    }
  }
}

let dbInstance: DbAdapter | null = null;

export function getDb(): DbAdapter {
  if (dbInstance) return dbInstance;

  const useFirestore =
    Boolean(process.env.FIRESTORE_EMULATOR_HOST) ||
    Boolean(process.env.GOOGLE_CLOUD_PROJECT) ||
    Boolean(process.env.K_SERVICE); // Cloud Run env var

  if (useFirestore) {
    const databaseId = process.env.FIRESTORE_DATABASE_ID || 'howzat-umpire-dn';
    console.log(`[DB] Using Google Cloud Firestore (database: ${databaseId})`);
    dbInstance = new FirestoreDb(new Firestore({ databaseId }));
  } else {
    console.log('[DB] Using in-memory adapter (local dev)');
    dbInstance = new InMemoryDb();
  }
  return dbInstance;
}

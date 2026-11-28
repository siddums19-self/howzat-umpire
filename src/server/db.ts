import { Firestore } from '@google-cloud/firestore';
import { CareerSaveState, createInitialCareerSave } from '@shared/career';

export interface UserRecord {
  id: string;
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

export interface DbAdapter {
  getUserByEmail(email: string): Promise<UserRecord | null>;
  getUserById(id: string): Promise<UserRecord | null>;
  createUser(user: UserRecord): Promise<void>;
  getCareer(userId: string): Promise<CareerSaveState>;
  saveCareer(userId: string, state: CareerSaveState): Promise<void>;
  getStats(userId: string): Promise<UserStatsRecord>;
  saveStats(userId: string, stats: UserStatsRecord): Promise<void>;
  saveMatchRecord(matchId: string, data: Record<string, unknown>): Promise<void>;
}

class InMemoryDb implements DbAdapter {
  private users = new Map<string, UserRecord>();
  private careers = new Map<string, CareerSaveState>();
  private stats = new Map<string, UserStatsRecord>();
  private matches = new Map<string, Record<string, unknown>>();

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
}

let dbInstance: DbAdapter | null = null;

export function getDb(): DbAdapter {
  if (dbInstance) return dbInstance;

  const useFirestore =
    Boolean(process.env.FIRESTORE_EMULATOR_HOST) ||
    Boolean(process.env.GOOGLE_CLOUD_PROJECT) ||
    Boolean(process.env.K_SERVICE); // Cloud Run env var

  if (useFirestore) {
    console.log('[DB] Using Google Cloud Firestore');
    dbInstance = new FirestoreDb(new Firestore());
  } else {
    console.log('[DB] Using in-memory adapter (local dev)');
    dbInstance = new InMemoryDb();
  }
  return dbInstance;
}

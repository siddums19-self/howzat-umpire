import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { CareerSaveState } from '@shared/career';

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
}

export interface UserStats {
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

const TOKEN_KEY = 'howzat_jwt';
const API_BASE = ((import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_BASE_URL || '').replace(/\/+$/, '');

let cachedToken: string | null = null;

export function getApiBaseUrl(): string {
  return API_BASE;
}

export async function getAuthToken(): Promise<string | null> {
  if (!Capacitor.isNativePlatform()) return null;
  if (cachedToken) return cachedToken;
  const { value } = await Preferences.get({ key: TOKEN_KEY });
  cachedToken = value;
  return value;
}

async function setAuthToken(token?: string): Promise<void> {
  if (!Capacitor.isNativePlatform() || !token) return;
  cachedToken = token;
  await Preferences.set({ key: TOKEN_KEY, value: token });
}

async function clearAuthToken(): Promise<void> {
  cachedToken = null;
  if (Capacitor.isNativePlatform()) {
    await Preferences.remove({ key: TOKEN_KEY });
  }
}

async function req<T>(url: string, init?: RequestInit): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((init?.headers as Record<string, string>) || {}),
  };

  if (Capacitor.isNativePlatform()) {
    const token = await getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  let res: Response;
  try {
    res = await fetch(`${API_BASE}${url}`, {
      credentials: Capacitor.isNativePlatform() ? 'omit' : 'include',
      ...init,
      headers,
    });
  } catch {
    throw new Error("Can't reach the HOWZAT server. Check your connection, or play as Guest.");
  }

  const data = await res.json().catch(() => null);
  if (data === null && !res.ok) {
    // not our API answering (server not running, or another app on its port)
    throw new Error("Can't reach the HOWZAT server. Make sure it is running (npm run dev:server), or play as Guest.");
  }
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  }
  return (data ?? {}) as T;
}

export const ApiClient = {
  me: () => req<{ user: AuthUser }>('/api/auth/me'),
  login: async (email: string, password: string) => {
    const res = await req<{ user: AuthUser; token?: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    await setAuthToken(res.token);
    return res;
  },
  signup: async (name: string, email: string, password: string) => {
    const res = await req<{ user: AuthUser; token?: string }>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    await setAuthToken(res.token);
    return res;
  },
  logout: async () => {
    await clearAuthToken();
    return req<{ ok: boolean }>('/api/auth/logout', { method: 'POST' });
  },
  getCareer: () => req<CareerSaveState>('/api/career'),
  saveCareer: (state: CareerSaveState) =>
    req<{ ok: boolean }>('/api/career', {
      method: 'PUT',
      body: JSON.stringify(state),
    }),
  getStats: () => req<UserStats>('/api/stats'),
  recordBallStat: (payload: {
    correct: boolean;
    points: number;
    decisionTime: number;
    truth: string;
    overturned: boolean;
    pitch: string;
    conditions: string;
    matchCompleted: boolean;
    matchPoints: number;
  }) =>
    req<UserStats>('/api/stats/ball', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  submitStreak: (payload: {
    name: string;
    streak: number;
    points: number;
    callMode: string;
    pitch: string;
    isGuest: boolean;
    lives_burnt?: number;
  }) =>
    req<{ ok: boolean }>('/api/stats/streak', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getStreakLeaderboard: (period: 'daily' | 'weekly' | 'monthly' = 'daily', pitch: string = 'green') =>
    req<{
      period: string;
      pitch: string;
      entries: { id: string; name: string; streak: number; points: number; callMode: string; pitch: string; isGuest: boolean; createdAt: string }[];
    }>(`/api/stats/leaderboard?period=${period}&pitch=${encodeURIComponent(pitch)}`),
  getDailyLeaderboard: (dateKey: string, clientId: string) =>
    req<{
      dateKey: string;
      completedByClient: boolean;
      myEntry: { id: string; dateKey: string; name: string; points: number; streak: number; ballsJudged: number; isGuest: boolean; completedAt: string } | null;
      entries: { id: string; dateKey: string; name: string; points: number; streak: number; ballsJudged: number; isGuest: boolean; completedAt: string }[];
    }>(`/api/stats/daily?dateKey=${encodeURIComponent(dateKey)}&clientId=${encodeURIComponent(clientId)}`),
  submitDailyCompletion: (payload: {
    dateKey: string;
    clientId: string;
    name: string;
    points: number;
    streak: number;
    ballsJudged: number;
    isGuest: boolean;
  }) =>
    req<{ ok: boolean; saved: boolean }>('/api/stats/daily', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};

export function getClientId(): string {
  const key = 'howzat_client_id';
  let id = localStorage.getItem(key);
  if (!id) {
    id = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `c-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(key, id);
  }
  return id;
}

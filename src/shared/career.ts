import { Conditions, Difficulty, MatchFormat, PitchType } from './types';

export type CareerTier = 'Club' | 'Domestic' | 'International' | 'Elite Panel';

export interface CareerAssignment {
  id: string;
  tier: CareerTier;
  title: string;
  venue: string;
  conditions: Conditions;
  pitch: PitchType;
  format: MatchFormat;
  overs: 1 | 3 | 5;
  difficulty: Difficulty;
  requiredAccuracy: number; // percentage 60, 70, 80, 88
}

export interface CareerSaveState {
  tierIndex: number; // 0..3
  assignmentIndex: number; // 0..3
  umpireRating: number;
  completedAssignments: string[];
  unlockedVenues: string[];
  activeMatch: {
    assignmentId: string;
    seed: number;
    over: number;
    ballInOver: number;
    points: number;
    correct: number;
    ballsJudged: number;
    battingReviews: number;
    fieldingReviews: number;
  } | null;
}

export const TIER_THRESHOLDS: Record<CareerTier, number> = {
  Club: 60,
  Domestic: 70,
  International: 80,
  'Elite Panel': 88,
};

export const CAREER_ASSIGNMENTS: CareerAssignment[] = [
  // Club (60%)
  { id: 'club-1', tier: 'Club', title: 'Village Green Cup', venue: 'Oakfield Oval', conditions: 'day', pitch: 'flat', format: 'limited', overs: 1, difficulty: 'easy', requiredAccuracy: 60 },
  { id: 'club-2', tier: 'Club', title: 'County Shield', venue: 'Meadowbrook Park', conditions: 'overcast', pitch: 'green', format: 'test', overs: 1, difficulty: 'easy', requiredAccuracy: 60 },
  { id: 'club-3', tier: 'Club', title: 'Harbour Twilight', venue: 'Portside Ground', conditions: 'night', pitch: 'bouncy', format: 'limited', overs: 1, difficulty: 'easy', requiredAccuracy: 60 },
  { id: 'club-4', tier: 'Club', title: 'Dustbowl Derby', venue: 'Redstone Club', conditions: 'day', pitch: 'dusty', format: 'test', overs: 1, difficulty: 'realistic', requiredAccuracy: 60 },
  // Domestic (70%)
  { id: 'dom-1', tier: 'Domestic', title: 'Metro T20 Trophy', venue: 'Apex Arena', conditions: 'night', pitch: 'flat', format: 'limited', overs: 3, difficulty: 'realistic', requiredAccuracy: 70 },
  { id: 'dom-2', tier: 'Domestic', title: 'Highland Four-Day', venue: 'Lochside Oval', conditions: 'overcast', pitch: 'green', format: 'test', overs: 3, difficulty: 'realistic', requiredAccuracy: 70 },
  { id: 'dom-3', tier: 'Domestic', title: 'Southern Blast', venue: 'Velox Stadium', conditions: 'day', pitch: 'bouncy', format: 'limited', overs: 3, difficulty: 'realistic', requiredAccuracy: 70 },
  { id: 'dom-4', tier: 'Domestic', title: 'Plateau Championship', venue: 'Deccan Bowl', conditions: 'day', pitch: 'dusty', format: 'test', overs: 3, difficulty: 'realistic', requiredAccuracy: 70 },
  // International (80%)
  { id: 'int-1', tier: 'International', title: 'Emerald Isle Test', venue: 'Gale Park', conditions: 'overcast', pitch: 'green', format: 'test', overs: 3, difficulty: 'realistic', requiredAccuracy: 80 },
  { id: 'int-2', tier: 'International', title: 'Monsoon Cup ODI', venue: 'Lotus Dome', conditions: 'night', pitch: 'dusty', format: 'limited', overs: 3, difficulty: 'realistic', requiredAccuracy: 80 },
  { id: 'int-3', tier: 'International', title: 'Outback Series', venue: 'Sunburst Oval', conditions: 'day', pitch: 'bouncy', format: 'test', overs: 3, difficulty: 'realistic', requiredAccuracy: 80 },
  { id: 'int-4', tier: 'International', title: 'Capital Clash', venue: 'Crown Pavilion', conditions: 'night', pitch: 'flat', format: 'limited', overs: 5, difficulty: 'realistic', requiredAccuracy: 80 },
  // Elite Panel (88%)
  { id: 'elite-1', tier: 'Elite Panel', title: 'World Test Final', venue: 'Sovereign Ground', conditions: 'overcast', pitch: 'green', format: 'test', overs: 5, difficulty: 'realistic', requiredAccuracy: 88 },
  { id: 'elite-2', tier: 'Elite Panel', title: 'Champions Night Final', venue: 'Aurora Stadium', conditions: 'night', pitch: 'flat', format: 'limited', overs: 5, difficulty: 'realistic', requiredAccuracy: 88 },
  { id: 'elite-3', tier: 'Elite Panel', title: 'Desert Decider', venue: 'Mirage Arena', conditions: 'day', pitch: 'dusty', format: 'test', overs: 5, difficulty: 'realistic', requiredAccuracy: 88 },
  { id: 'elite-4', tier: 'Elite Panel', title: 'Grand Slam Trophy', venue: 'Solaris Oval', conditions: 'day', pitch: 'bouncy', format: 'test', overs: 5, difficulty: 'realistic', requiredAccuracy: 88 },
];

export function createInitialCareerSave(): CareerSaveState {
  return {
    tierIndex: 0,
    assignmentIndex: 0,
    umpireRating: 1000,
    completedAssignments: [],
    unlockedVenues: ['Oakfield Oval'],
    activeMatch: null,
  };
}

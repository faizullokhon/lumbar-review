import type { T } from '../content/types';
import type { DateKey } from './time';

export type BreakKind = 'move' | 'walk' | 'meal' | 'desk' | 'checkin' | 'water' | 'mobility' | 'exercise' | 'winddown' | 'light';
export type Side = 'left' | 'right' | 'both' | 'centre';
export type Lang = 'en' | 'ru';

export interface RoutineItem { id: string; title: string; kind: BreakKind; offsetMin: number; durationMin: number; enabled: boolean }

export interface Settings {
  onboarded: boolean;
  name: string;
  lang: Lang;
  theme: 'system' | 'light' | 'dark';
  motion: 'system' | 'reduced';
  tz: string;
  workDays: number[];              // 1 = Monday ... 7 = Sunday
  shiftStart: string;
  shiftEnd: string;
  overrides: Record<DateKey, { start: string; end: string } | 'off'>;
  sleepStart: string | null;       // null until the person sets it
  sleepEnd: string | null;
  breakEvery: 20 | 30 | 45 | 60;
  walkEvery: number;               // every nth break is a walk
  mealAfterMin: number;            // minutes after shift start
  routine: RoutineItem[];
  notifications: boolean;
  sound: boolean;
  walkGoalMin: number;             // minutes per day
  goals: string[];
  activityLevel: '' | 'low' | 'some' | 'regular';
  experience: '' | 'new' | 'some' | 'regular';
  equipment: string[];
  minutesPerDay: number;
  restrictions: string;            // written by the person from what their clinician said
  approved: string[];              // exercise ids a clinician approved
  favourites: string[];
  plan: string[];                  // ordered exercise ids for today's session
  savedVideos: string[];
  privacy: boolean;                // blur sensitive values
  demo: boolean;                   // sample data is loaded
  emergency: string;               // local emergency number chosen by the person
  setup: Record<string, boolean>;  // workstation checklist
  flagged: { ids: string[]; at: number } | null; // warning signs reported without finishing a check-in
  flagsClearedAt: number;          // signs reported before this were assessed by a professional
}

export interface Shift {
  id: DateKey;                     // the date the shift STARTED on
  plannedStart: number;
  plannedEnd: number;
  startedAt: number;
  endedAt: number | null;
  pauses: { from: number; to: number | null }[];
  breaks: { at: number; kind: BreakKind; status: 'done' | 'skipped'; minutes: number; itemId?: string }[];
  positions: { at: number; pos: 'sit' | 'stand' }[];
  snoozeUntil: number | null;
  quietUntil: number | null;       // meeting mode
  note: string;
}

export type CheckMoment = 'waking' | 'before' | 'during' | 'after' | 'exercise' | 'other';
export interface CheckIn {
  id: string; at: number; day: DateKey; moment: CheckMoment;
  back: number; leg: number; side: Side | null;
  stiffness: number | null; numb: boolean; tingling: boolean; weak: boolean;
  spots: string[];                 // body map regions
  legReach: '' | 'none' | 'buttock' | 'thigh' | 'calf' | 'foot';
  better: string[]; worse: string[];
  sitTolerance: number | null; walkTolerance: number | null; // minutes
  limits: string; note: string; flags: string[];
}
export interface Session {
  id: string; at: number; day: DateKey; minutes: number;
  items: { exerciseId: string; done: boolean; sets: number }[];
  legChange: 'better' | 'same' | 'worse' | null; back: number | null; leg: number | null; note: string;
}
export interface Walk { id: string; at: number; day: DateKey; minutes: number }
export interface Sleep {
  id: DateKey; day: DateKey; bed: string; wake: string; minutes: number; quality: number;
  interruptions: number; fatigue: number | null; lastCaffeine: string; position: '' | 'side' | 'back' | 'front' | 'mixed';
}
export interface Journal { id: string; at: number; day: DateKey; text: string; tags: string[] }
export interface Appointment {
  id: string; when: number; title: string; who: string; place: string; status: 'planned' | 'done' | 'cancelled';
  questions: string[]; advice: string; notes: string;
}
export interface Med { id: string; at: number; day: DateKey; name: string; dose: string; note: string }
export interface Tried { id: string; name: string; from: DateKey; to: DateKey | ''; effect: 'helped' | 'none' | 'worse' | 'unsure'; note: string }
export interface Doc { id: string; name: string; type: string; size: number; date: DateKey; kind: 'mri' | 'letter' | 'lab' | 'other'; note: string; blob: Blob }
export interface VideoState { id: string; watched: boolean; at: number }
export interface Questionnaire { id: string; at: number; day: DateKey; tool: 'rmdq' | 'psfs'; answers: number[]; labels?: string[]; score: number }

export const SETUP_KEYS = ['name', 'tz', 'workDays', 'shiftStart', 'shiftEnd', 'goals', 'emergency', 'lang'] as const;
/** The private medical record. It never ships with the app: it is imported by the person. */
export interface HealthRecord {
  format: 'lumbar-record'; version: 1; demo: boolean;
  label: T;
  about: { sex?: string; birthYear?: number };
  scans: {
    id: string; date: DateKey; title: T; coverage: T; provenance: T; conclusion: T; recommendation?: T;
    items: { label: T; value: T }[];
    originalText?: string;
  }[];
  levels: {
    level: string;
    findings: Record<string, { text: T; mm?: number; side?: T }>;
    change: T; meaning: T; status: 'similar' | 'undetermined' | 'persistent';
  }[];
  canal?: { scanId: string; mm: number; label: T }[];
  conflicts: { title: T; text: T }[];
  limits: T[];
  history: { date: DateKey; text: T }[];
  roots: { finding: T; root: string; match: T; confidence: T }[];
  questions: T[];
  archive?: { title: string; preparedOn: DateKey; markdown: string };
  /** Optional schedule and preferences that travel with the private file. */
  setup?: Partial<Pick<Settings, 'name' | 'tz' | 'workDays' | 'shiftStart' | 'shiftEnd' | 'goals' | 'emergency' | 'lang'>>;
}

export const defaultSettings: Settings = {
  onboarded: false, name: '', lang: 'en', theme: 'system', motion: 'system',
  tz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC', workDays: [1, 2, 3, 4, 5, 6], shiftStart: '17:00', shiftEnd: '03:00', overrides: {},
  sleepStart: null, sleepEnd: null,
  breakEvery: 30, walkEvery: 4, mealAfterMin: 240,
  routine: [
    { id: 'desk', title: '', kind: 'desk', offsetMin: 5, durationMin: 2, enabled: true },
    { id: 'meal', title: '', kind: 'meal', offsetMin: 240, durationMin: 30, enabled: true },
    { id: 'checkin', title: '', kind: 'checkin', offsetMin: -15, durationMin: 1, enabled: true },
  ],
  notifications: false, sound: true, walkGoalMin: 20, goals: [], activityLevel: '', experience: '', equipment: [],
  minutesPerDay: 15, restrictions: '', approved: [], favourites: [], plan: [], savedVideos: [], privacy: false, demo: false, emergency: '', setup: {}, flagged: null, flagsClearedAt: 0,
};
export const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`);

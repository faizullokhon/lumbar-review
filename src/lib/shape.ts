import type { StoreName } from './db';
import { defaultSettings, type Settings } from './model';
/** Checks and repairs rows from files and storage. A row is used only if every field has the right kind of value. */
type Check = (v: unknown) => boolean;
const num: Check = (v) => typeof v === 'number' && Number.isFinite(v);
const str: Check = (v) => typeof v === 'string';
const bool: Check = (v) => typeof v === 'boolean';
const id: Check = (v) => typeof v === 'string' && v.length > 0;
const day: Check = (v) => typeof v === 'string' && /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(v);
const hm: Check = (v) => typeof v === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const between = (a: number, b: number): Check => (v) => num(v) && (v as number) >= a && (v as number) <= b;
const one = (...xs: unknown[]): Check => (v) => xs.includes(v);
const or = (...cs: Check[]): Check => (v) => cs.some((c) => c(v));
const nul = (c: Check): Check => or(one(null), c);
const list = (c: Check): Check => (v) => Array.isArray(v) && v.every(c);
const obj = (s: Record<string, Check>): Check => (v) => !!v && typeof v === 'object' && !Array.isArray(v) && Object.entries(s).every(([k, c]) => c((v as Record<string, unknown>)[k]));
const kind = one('move', 'walk', 'meal', 'desk', 'checkin', 'water', 'mobility', 'exercise', 'winddown', 'light');
const score = between(0, 10);

const rows: Record<StoreName, { need: Record<string, Check>; fill?: Record<string, unknown> }> = {
  shifts: { need: { id: (v) => str(v) && day((v as string).slice(0, 10)) && /^.{10}(\.x\d+)?$/.test(v as string), plannedStart: num, plannedEnd: num, startedAt: num, endedAt: nul(num), pauses: list(obj({ from: num, to: nul(num) })), breaks: list(obj({ at: num, kind, status: one('done', 'skipped'), minutes: num })), positions: list(obj({ at: num, pos: one('sit', 'stand') })), snoozeUntil: nul(num), quietUntil: nul(num), note: str }, fill: { snoozeUntil: null, quietUntil: null, note: '' } },
  checkins: { need: { id, at: num, day, moment: one('waking', 'before', 'during', 'after', 'exercise', 'other'), back: score, leg: score, side: nul(one('left', 'right', 'both', 'centre')), stiffness: nul(score), numb: bool, tingling: bool, weak: bool, spots: list(str), legReach: one('', 'none', 'buttock', 'thigh', 'calf', 'foot'), better: list(str), worse: list(str), sitTolerance: nul(num), walkTolerance: nul(num), limits: str, note: str, flags: list(str) }, fill: { moment: 'other', side: null, stiffness: null, numb: false, tingling: false, weak: false, spots: [], legReach: '', better: [], worse: [], sitTolerance: null, walkTolerance: null, limits: '', note: '', flags: [] } },
  sessions: { need: { id, at: num, day, minutes: num, items: list(obj({ exerciseId: str, done: bool, sets: num })), legChange: nul(one('better', 'same', 'worse')), back: nul(num), leg: nul(num), note: str }, fill: { at: 0, minutes: 0, legChange: null, back: null, leg: null, note: '' } },
  walks: { need: { id, at: num, day, minutes: num }, fill: { at: 0 } },
  sleep: { need: { id, day, bed: hm, wake: hm, minutes: num, quality: num, interruptions: num, fatigue: nul(num), lastCaffeine: str, position: one('', 'side', 'back', 'front', 'mixed') }, fill: { interruptions: 0, fatigue: null, lastCaffeine: '', position: '' } },
  journal: { need: { id, at: num, day, text: str, tags: list(str) }, fill: { at: 0, tags: [] } },
  appointments: { need: { id, when: num, title: str, who: str, place: str, status: one('planned', 'done', 'cancelled'), questions: list(str), advice: str, notes: str }, fill: { who: '', place: '', status: 'planned', questions: [], advice: '', notes: '' } },
  meds: { need: { id, at: num, day, name: str, dose: str, note: str }, fill: { at: 0, dose: '', note: '' } },
  tried: { need: { id, name: str, from: day, to: or(one(''), day), effect: one('helped', 'none', 'worse', 'unsure'), note: str }, fill: { to: '', effect: 'unsure', note: '' } },
  docs: { need: { id, name: str, type: str, size: num, date: day, kind: one('mri', 'letter', 'lab', 'other'), note: str, blob: (v) => !!v && typeof v === 'object' }, fill: { kind: 'other', note: '' } },
  videos: { need: { id, watched: bool, at: num }, fill: { watched: false, at: 0 } },
  questionnaires: { need: { id, at: num, day, tool: one('rmdq', 'psfs'), answers: list(num), labels: or(one(undefined), list(str)), score: num }, fill: { at: 0 } },
};
/** Returns the row with missing optional fields filled in, or null if it cannot be trusted. */
export function cleanRow(store: StoreName, r: unknown): Record<string, unknown> | null {
  if (!r || typeof r !== 'object' || Array.isArray(r)) return null;
  const x = { ...rows[store].fill, ...r }; return obj(rows[store].need)(x) ? x : null;
}
const zone: Check = (v) => { if (!id(v)) return false; try { new Intl.DateTimeFormat('en', { timeZone: v as string }); return true; } catch { return false; } };
const settings: Record<keyof Settings, Check> = {
  onboarded: bool, name: str, lang: one('en', 'ru'), theme: one('system', 'light', 'dark'), motion: one('system', 'reduced'), tz: zone, workDays: list(one(1, 2, 3, 4, 5, 6, 7)), shiftStart: hm, shiftEnd: hm,
  overrides: (v) => !!v && typeof v === 'object' && !Array.isArray(v) && Object.entries(v).every(([k, x]) => day(k) && (x === 'off' || obj({ start: hm, end: hm })(x))),
  sleepStart: nul(hm), sleepEnd: nul(hm), breakEvery: one(20, 30, 45, 60), walkEvery: between(0, 50), mealAfterMin: num, routine: list(obj({ id, title: str, kind, offsetMin: num, durationMin: num, enabled: bool })),
  notifications: bool, sound: bool, walkGoalMin: between(0, 600), goals: list(str), activityLevel: one('', 'low', 'some', 'regular'), experience: one('', 'new', 'some', 'regular'), equipment: list(str), minutesPerDay: num, restrictions: str,
  approved: list(str), favourites: list(str), plan: list(str), savedVideos: list(str), privacy: bool, demo: bool, emergency: str, setup: (v) => !!v && typeof v === 'object' && Object.values(v).every((x) => typeof x === 'boolean'),
  flagged: nul(obj({ ids: list(str), at: num })), flagsClearedAt: num,
};
/** Saved values win when they are usable. Anything missing or of the wrong kind falls back to the default. */
export function cleanSettings(saved: unknown): Settings {
  const out = { ...defaultSettings } as Record<string, unknown>;
  if (saved && typeof saved === 'object') for (const [k, ok] of Object.entries(settings)) { const v = (saved as Record<string, unknown>)[k]; if (v !== undefined && ok(v)) out[k] = v; }
  return out as unknown as Settings;
}

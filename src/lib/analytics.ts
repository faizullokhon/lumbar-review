import type { Settings } from './model';
import type { State } from './store';
import { currentDay, plannedShift, posture, shiftDay, workedMs } from './shift';
import { addDays, HOUR, MIN, range, type DateKey } from './time';

export interface Day {
  day: DateKey; work: boolean; back: number | null; leg: number | null; backStart: number | null; backEnd: number | null;
  worked: number; sit: number; stand: number; breaks: number; walk: number; sessions: number; exercises: number;
  sleep: number | null; quality: number | null; entries: number;
}
const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
export const round1 = (n: number | null) => (n === null ? null : Math.round(n * 10) / 10);

/** One row per tracking day. A day with nothing recorded stays null: missing is never zero. */
export function days(s: Pick<State, 'checkins' | 'shifts' | 'walks' | 'sessions' | 'sleep'>, set: Settings, from: DateKey, to: DateKey, now = Date.now()): Day[] {
  return range(from, to).map((day) => {
    const c = s.checkins.filter((x) => x.day === day).sort((a, b) => a.at - b.at);
    const sh = s.shifts.filter((x) => shiftDay(x) === day); const sum = (f: (x: State['shifts'][number]) => number) => sh.reduce((n, x) => n + f(x), 0);
    const w = s.walks.filter((x) => x.day === day).reduce((n, x) => n + x.minutes, 0)
      + sum((x) => x.breaks.filter((b) => b.kind === 'walk' && b.status === 'done').reduce((n, b) => n + b.minutes, 0));
    const se = s.sessions.filter((x) => x.day === day);
    const sl = s.sleep.find((x) => x.day === day);
    return {
      day, work: sh.length ? true : !!plannedShift(set, day),
      back: round1(avg(c.map((x) => x.back))), leg: round1(avg(c.map((x) => x.leg))),
      backStart: c.find((x) => x.moment === 'before' || x.moment === 'waking')?.back ?? null,
      backEnd: [...c].reverse().find((x) => x.moment === 'after')?.back ?? null,
      worked: sum((x) => workedMs(x, now)) / HOUR, sit: sum((x) => posture(x, now).sit) / MIN, stand: sum((x) => posture(x, now).stand) / MIN,
      breaks: sum((x) => x.breaks.filter((b) => b.status === 'done' && (b.kind === 'move' || b.kind === 'walk')).length),
      walk: w, sessions: se.length, exercises: se.reduce((n, x) => n + x.items.filter((i) => i.done).length, 0),
      sleep: sl ? sl.minutes / 60 : null, quality: sl?.quality ?? null, entries: c.length,
    };
  });
}

export interface Comparison { id: string; a: { n: number; mean: number }; b: { n: number; mean: number }; diff: number }
export const MIN_GROUP = 5;
/** Two-group comparison shown only with enough days on each side. */
export function compare(rows: Day[], split: (d: Day) => boolean | null, value: (d: Day) => number | null, id: string): Comparison | { id: string; need: [number, number] } {
  const a: number[] = [], b: number[] = [];
  for (const d of rows) { const g = split(d), v = value(d); if (g === null || v === null) continue; (g ? a : b).push(v); }
  if (a.length < MIN_GROUP || b.length < MIN_GROUP) return { id, need: [Math.max(0, MIN_GROUP - a.length), Math.max(0, MIN_GROUP - b.length)] };
  const ma = avg(a)!, mb = avg(b)!;
  return { id, a: { n: a.length, mean: ma }, b: { n: b.length, mean: mb }, diff: ma - mb };
}
export function median(xs: number[]) { if (!xs.length) return null; const s = [...xs].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
/** Compares the newer half of a period with the older half. Needs 4 recorded days in each. */
export function trend(rows: Day[], value: (d: Day) => number | null): { older: number; newer: number; n: number } | null {
  const h = Math.floor(rows.length / 2);
  const o = rows.slice(0, h).map(value).filter((v): v is number => v !== null), n = rows.slice(h).map(value).filter((v): v is number => v !== null);
  return o.length >= 4 && n.length >= 4 ? { older: avg(o)!, newer: avg(n)!, n: o.length + n.length } : null;
}
export function lastDays(set: Settings, n: number, now = Date.now(), shifts: State['shifts'] = []): [DateKey, DateKey] { const t = currentDay(now, set, shifts); return [addDays(t, 1 - n), t]; }

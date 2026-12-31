import type { RoutinePeriod } from '../content/routines';
import type { BreakKind, Settings, Shift } from './model';
import { addDays, at, dateKey, MIN, HOUR, parseHM, weekday, type DateKey } from './time';

export interface Planned { id: DateKey; start: number; end: number }
export interface PlanItem { id: string; at: number; kind: BreakKind; minutes: number; title: string; generated: boolean }
export type Phase = 'sleep' | 'before' | 'shift' | 'after' | 'off';

/** The shift that starts on this date, or null on a day off. Crossing midnight never splits it. */
export function plannedShift(s: Settings, key: DateKey): Planned | null {
  const o = s.overrides[key];
  if (o === 'off') return null;
  if (!o && !s.workDays.includes(weekday(key))) return null;
  const start = o ? o.start : s.shiftStart, end = o ? o.end : s.shiftEnd;
  const from = at(key, start, s.tz);
  const crosses = parseHM(end) <= parseHM(start);
  return { id: key, start: from, end: at(crosses ? addDays(key, 1) : key, end, s.tz) };
}

/** Minutes after midnight at which "today" becomes the next day for tracking.
 *  Middle of the sleep window if set, otherwise halfway between shift end and next start. */
export function rolloverMinutes(s: Settings): number {
  const mid = (a: number, b: number) => (a + (((b - a) % 1440) + 1440) % 1440 / 2) % 1440;
  const crosses = parseHM(s.shiftEnd) <= parseHM(s.shiftStart);
  let m = s.sleepStart && s.sleepEnd ? mid(parseHM(s.sleepStart), parseHM(s.sleepEnd))
    : crosses ? mid(parseHM(s.shiftEnd), parseHM(s.shiftStart)) : 4 * 60;
  if (m > 16 * 60) m = 0;           // an evening value would label a whole day wrongly
  return Math.round(m);
}
/** The tracking day: 2 AM on Sunday still belongs to Saturday's shift. */
export function trackingDay(now: number, s: Settings): DateKey {
  return dateKey(now - rolloverMinutes(s) * MIN, s.tz);
}

export const openShift = (shifts: Shift[]) => shifts.find((x) => x.endedAt === null) ?? null;
export const isPaused = (x: Shift) => x.pauses.some((p) => p.to === null);
export const isQuiet = (x: Shift, now: number) => (x.quietUntil ?? 0) > now;

/** The shift the screen should talk about: the open one, else the current or next planned one. */
export function relevantShift(now: number, s: Settings): Planned | null {
  const today = trackingDay(now, s);
  for (let i = 0; i <= 14; i++) {
    const p = plannedShift(s, addDays(today, i));
    if (p && p.end > now) return p;
  }
  return null;
}

export function phase(now: number, s: Settings, shifts: Shift[]): Phase {
  if (openShift(shifts)) return 'shift';
  const today = trackingDay(now, s);
  const p = plannedShift(s, today);
  if (s.sleepStart && s.sleepEnd) {
    const mins = (() => { const k = dateKey(now, s.tz); return Math.floor((now - at(k, '00:00', s.tz)) / MIN); })();
    const a = parseHM(s.sleepStart), b = parseHM(s.sleepEnd);
    if (a <= b ? mins >= a && mins < b : mins >= a || mins < b) return 'sleep';
  }
  if (!p) return 'off';
  if (now < p.start) return 'before';
  const rec = shifts.find((x) => x.id === today);
  if (rec?.endedAt || now >= p.end) return 'after';
  return 'shift';
}

/** Which part of the routine fits now. Uses planned hours when a shift is due but was not started. */
export function dayPeriod(now: number, s: Settings, shifts: Shift[]): RoutinePeriod {
  const ph = phase(now, s, shifts), open = openShift(shifts), p = plannedShift(s, trackingDay(now, s));
  if (ph === 'off') return 'day-off';
  if (ph === 'sleep') return 'before-sleep';
  if (ph === 'after') return 'after-work';
  if (ph === 'before') return p && p.start - now < 3 * HOUR ? 'before-work' : 'after-waking';
  const start = open?.plannedStart ?? p!.start, end = open?.plannedEnd ?? p!.end;
  const h = (now - start) / HOUR, len = (end - start) / HOUR;
  return h < 1 ? 'start' : h > len - 2 ? 'final' : h > len * 0.4 && h < len * 0.7 ? 'middle' : 'during';
}

export function startShift(s: Settings, now: number): Shift {
  // Starting within 6 hours of a planned start attaches to it; otherwise it is an extra shift.
  const day = trackingDay(now, s);
  const p = plannedShift(s, day);
  const near = p && now < p.end && now > p.start - 6 * HOUR ? p : null;
  const length = parseHM(s.shiftEnd) - parseHM(s.shiftStart);
  const dur = ((length + 1440) % 1440 || 1440) * MIN;
  return {
    id: day, plannedStart: near?.start ?? now, plannedEnd: near?.end ?? now + dur,
    startedAt: now, endedAt: null, pauses: [], breaks: [], positions: [{ at: now, pos: 'sit' }],
    snoozeUntil: null, quietUntil: null, note: '',
  };
}

const MOVING: BreakKind[] = ['move', 'walk', 'meal', 'mobility', 'exercise'];
/** Last time the person left the chair. Setting up the desk or checking in does not count. */
export const lastReset = (x: Shift) => Math.max(
  x.startedAt, ...x.breaks.filter((b) => MOVING.includes(b.kind)).map((b) => b.at), ...x.pauses.map((p) => p.to ?? 0),
);

/** Projected plan. Movement breaks are counted from the last time the person actually moved,
 *  so doing one early pushes the next one back and nothing piles up as "missed". */
export function buildPlan(s: Settings, from: number, start: number, end: number, breaksSoFar = 0): PlanItem[] {
  const fixed: PlanItem[] = s.routine.filter((r) => r.enabled).map((r) => ({
    id: r.id, kind: r.kind, minutes: r.durationMin, title: r.title, generated: false,
    at: r.offsetMin >= 0 ? start + r.offsetMin * MIN : end + r.offsetMin * MIN,
  })).filter((i) => i.at >= start && i.at < end);
  const gap = s.breakEvery * MIN;
  const out: PlanItem[] = [];
  let n = breaksSoFar;
  let t = from + gap;
  while (t < end - 5 * MIN) {
    const clash = fixed.find((f) => f.kind !== 'desk' && Math.abs(f.at - t) < 12 * MIN);
    if (clash) { t = Math.max(t, clash.at + clash.minutes * MIN) + gap; continue; }
    n += 1;
    const isWalk = s.walkEvery > 0 && n % s.walkEvery === 0;
    out.push({ id: `b${n}`, at: t, kind: isWalk ? 'walk' : 'move', minutes: isWalk ? 8 : 2, title: '', generated: true });
    t += gap;
  }
  return [...fixed, ...out].sort((a, b) => a.at - b.at);
}
export function livePlan(s: Settings, x: Shift, now: number): PlanItem[] {
  const end = Math.max(x.plannedEnd, now + 2 * HOUR * Number(now > x.plannedEnd));
  const moved = x.breaks.filter((b) => b.kind === 'move' || b.kind === 'walk').length;
  const handled = new Set(x.breaks.map((b) => b.itemId));
  return buildPlan(s, lastReset(x), x.plannedStart, end, moved)
    .filter((i) => !handled.has(i.id) || i.generated)
    // A fixed item that passed more than 45 minutes ago is dropped quietly.
    .filter((i) => i.generated || i.at > now - 45 * MIN);
}

export interface Due { item: PlanItem; since: number }
/** What should be on screen now: an item that is due and not snoozed, paused or in a meeting. */
export function dueItem(s: Settings, x: Shift, now: number): Due | null {
  if (x.endedAt || isPaused(x) || isQuiet(x, now) || (x.snoozeUntil ?? 0) > now) return null;
  const item = livePlan(s, x, now).find((i) => i.at <= now);
  return item ? { item, since: item.at } : null;
}
export function nextItem(s: Settings, x: Shift, now: number): PlanItem | null {
  const floor = Math.max(now, x.snoozeUntil ?? 0, x.quietUntil ?? 0);
  const items = livePlan(s, x, now);
  const overdue = items.find((i) => i.at <= now);
  if (overdue) return { ...overdue, at: floor };
  return items.find((i) => i.at > now) ?? null;
}

export function pausedMs(x: Shift, now: number) {
  return x.pauses.reduce((n, p) => n + ((p.to ?? Math.min(now, x.endedAt ?? now)) - p.from), 0);
}
export function workedMs(x: Shift, now: number) {
  return Math.max(0, (x.endedAt ?? now) - x.startedAt - pausedMs(x, now));
}
/** Estimated from the sit/stand switch and logged breaks. It is an estimate, not a sensor. */
export function posture(x: Shift, now: number): { sit: number; stand: number; move: number } {
  const end = x.endedAt ?? now;
  let sit = 0, stand = 0;
  x.positions.forEach((p, i) => {
    const to = Math.min(x.positions[i + 1]?.at ?? end, end);
    const paused = x.pauses.reduce((n, q) => n + Math.max(0, Math.min(to, q.to ?? end) - Math.max(p.at, q.from)), 0);
    const ms = Math.max(0, to - p.at - paused);
    if (p.pos === 'sit') sit += ms; else stand += ms;
  });
  const move = x.breaks.filter((b) => b.status === 'done' && b.kind !== 'checkin' && b.kind !== 'desk').reduce((n, b) => n + b.minutes * MIN, 0);
  return { sit: Math.max(0, sit - move), stand, move };
}
export const looksForgotten = (x: Shift, now: number) => x.endedAt === null && now > x.plannedEnd + 5 * HOUR;

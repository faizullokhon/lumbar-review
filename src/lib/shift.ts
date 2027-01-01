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

/** The date a shift started on. An extra shift on the same day carries a suffix, such as 2026-01-05.x1. */
export const shiftDay = (x: Pick<Shift, 'id'>): DateKey => x.id.slice(0, 10);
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

/** In the morning the tracking day is still yesterday, but a shift on tonight's date is today's shift, not the one after a day off. */
export const isTodays = (p: Planned, now: number, s: Settings) => p.id === trackingDay(now, s) || p.id === dateKey(now, s.tz);

export function inSleep(now: number, s: Settings): boolean {
  if (!s.sleepStart || !s.sleepEnd) return false;
  const mins = Math.floor((now - at(dateKey(now, s.tz), '00:00', s.tz)) / MIN), a = parseHM(s.sleepStart), b = parseHM(s.sleepEnd);
  return a <= b ? mins >= a && mins < b : mins >= a || mins < b;
}
export function phase(now: number, s: Settings, shifts: Shift[]): Phase {
  if (openShift(shifts)) return 'shift';
  if (inSleep(now, s)) return 'sleep';
  const due = relevantShift(now, s);
  if (due && now >= due.start) return shifts.some((x) => x.id === due.id && x.endedAt) ? 'after' : 'shift';
  const p = plannedShift(s, trackingDay(now, s));
  return !p ? 'off' : now < p.start ? 'before' : 'after';
}

/** Which part of the routine fits now. Uses planned hours when a shift is due but was not started. */
export function dayPeriod(now: number, s: Settings, shifts: Shift[]): RoutinePeriod {
  const ph = phase(now, s, shifts), open = openShift(shifts), p = relevantShift(now, s);
  if (ph === 'off') return 'day-off';
  if (ph === 'sleep') return 'before-sleep';
  if (ph === 'after') return 'after-work';
  if (ph === 'before') return p && p.start - now < 3 * HOUR ? 'before-work' : 'after-waking';
  const start = open?.plannedStart ?? p!.start, end = open?.plannedEnd ?? p!.end;
  const h = (now - start) / HOUR, len = (end - start) / HOUR;
  return h < 1 ? 'start' : h > len - 2 ? 'final' : h > len * 0.4 && h < len * 0.7 ? 'middle' : 'during';
}

/** Starting within 6 hours of a planned start attaches to that shift. Anything else is an extra shift with its own id. */
export const START_WINDOW = 6 * HOUR;
export function startShift(s: Settings, now: number, shifts: Shift[] = []): Shift {
  const taken = (id: string) => shifts.some((x) => x.id === id);
  const p = relevantShift(now, s), near = p && now > p.start - START_WINDOW && !taken(p.id) ? p : null;
  const day = trackingDay(now, s);
  let id = near?.id ?? day;
  if (!near && (taken(day) || plannedShift(s, day))) for (let n = 1; ; n++) { id = `${day}.x${n}`; if (!taken(id)) break; }
  const length = parseHM(s.shiftEnd) - parseHM(s.shiftStart);
  const dur = ((length + 1440) % 1440 || 1440) * MIN;
  return {
    id, plannedStart: near?.start ?? now, plannedEnd: near?.end ?? now + dur,
    startedAt: now, endedAt: null, pauses: [], breaks: [], positions: [{ at: now, pos: 'sit' }],
    snoozeUntil: null, quietUntil: null, note: '',
  };
}

const MOVING: BreakKind[] = ['move', 'walk', 'meal', 'mobility', 'exercise'];
const lastBreak = (x: Shift, skipped: boolean) => Math.max(
  x.startedAt, ...x.breaks.filter((b) => MOVING.includes(b.kind) && (skipped || b.status === 'done')).map((b) => b.at), ...x.pauses.map((p) => p.to ?? 0),
);
/** Last time the person left the chair. Skipping, setting up the desk or checking in does not count. */
export const lastReset = (x: Shift) => lastBreak(x, false);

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
  return buildPlan(s, lastBreak(x, true), x.plannedStart, end, moved)
    .filter((i) => !handled.has(i.id) || i.generated)
    // A fixed item that passed more than 45 minutes ago is dropped quietly.
    .filter((i) => i.generated || i.at > now - 45 * MIN);
}

export interface Due { item: PlanItem; since: number }
/** What should be on screen now: an item that is due and not snoozed, paused or in a meeting. */
export function dueItem(s: Settings, x: Shift, now: number): Due | null {
  if (x.endedAt || isPaused(x) || isQuiet(x, now) || (x.snoozeUntil ?? 0) > now) return null;
  if (now > x.plannedEnd && inSleep(now, s)) return null; // a forgotten shift must not wake anyone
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
  const end = x.endedAt ?? now;
  return x.pauses.reduce((n, p) => n + Math.max(0, Math.min(p.to ?? end, end) - Math.max(p.from, x.startedAt)), 0);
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
/** The day a new entry belongs to: the open shift's day, or that of a shift ended within the last hour. A shift left open by mistake does not count. */
export const currentDay = (now: number, s: Settings, shifts: Shift[]): DateKey => {
  const o = openShift(shifts);
  if (o) return looksForgotten(o, now) ? trackingDay(now, s) : shiftDay(o);
  const just = shifts.find((x) => x.endedAt !== null && now >= x.endedAt && now - x.endedAt < HOUR && x.endedAt - x.plannedEnd < 5 * HOUR);
  return just ? shiftDay(just) : trackingDay(now, s);
};

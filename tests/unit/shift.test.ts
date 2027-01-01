import { describe, expect, it } from 'vitest';
import { defaultSettings, type Settings, type Shift } from '../../src/lib/model';
import { buildPlan, currentDay, dayPeriod, dueItem, isTodays, lastReset, livePlan, nextItem, openShift, phase, plannedShift, posture, relevantShift, shiftDay, startShift, trackingDay, workedMs } from '../../src/lib/shift';
import { days } from '../../src/lib/analytics';
import { at, clock, dateKey, HOUR, MIN, weekday } from '../../src/lib/time';
const tz = 'Asia/Dushanbe'; const s: Settings = { ...defaultSettings, tz }; const T = (d: string, h: string) => at(d, h, tz);
// 2026-01-05 is a Monday, 2026-01-10 a Saturday, 2026-01-11 a Sunday.
const begin = (d: string, h = '17:00') => startShift(s, T(d, h)); const act = (x: Shift, p: Partial<Shift>): Shift => ({ ...x, ...p });
describe('a shift that crosses midnight', () => {
  it('runs 17:00 to 03:00 as one ten hour shift dated on its first day', () => { const p = plannedShift(s, '2026-01-05')!; expect(clock(p.start, tz)).toBe('17:00'); expect(clock(p.end, tz)).toBe('03:00'); expect(dateKey(p.end, tz)).toBe('2026-01-06'); expect((p.end - p.start) / HOUR).toBe(10); });
  it('keeps 02:30 on Tuesday inside Monday', () => { expect(trackingDay(T('2026-01-06', '02:30'), s)).toBe('2026-01-05'); expect(trackingDay(T('2026-01-06', '09:30'), s)).toBe('2026-01-05'); expect(trackingDay(T('2026-01-06', '12:00'), s)).toBe('2026-01-06'); });
  it('starts at 17:00 and ends at 03:00 with one record', () => { const x = act(begin('2026-01-05'), { endedAt: T('2026-01-06', '03:00') }); expect(x.id).toBe('2026-01-05'); expect(workedMs(x, 0) / HOUR).toBe(10); });
  it('puts Saturday night into Saturday and leaves Sunday off', () => { expect(weekday('2026-01-11')).toBe(7); expect(plannedShift(s, '2026-01-10')).not.toBeNull(); expect(trackingDay(T('2026-01-11', '02:59'), s)).toBe('2026-01-10'); expect(plannedShift(s, '2026-01-11')).toBeNull(); expect(phase(T('2026-01-11', '14:00'), s, [])).toBe('off'); expect(relevantShift(T('2026-01-11', '14:00'), s)!.id).toBe('2026-01-12'); });
  it('handles an early finish and overtime', () => { const x = begin('2026-01-05'); expect(workedMs(act(x, { endedAt: T('2026-01-06', '02:00') }), 0) / HOUR).toBe(9); const late = T('2026-01-06', '04:10'); expect(workedMs(x, late) / HOUR).toBeCloseTo(11.17, 1); expect(nextItem(s, x, late)).not.toBeNull(); });
  it('honours holidays, extra shifts and changed hours', () => { expect(plannedShift({ ...s, overrides: { '2026-01-05': 'off' } }, '2026-01-05')).toBeNull(); const p = plannedShift({ ...s, overrides: { '2026-01-11': { start: '18:00', end: '02:00' } } }, '2026-01-11')!; expect((p.end - p.start) / HOUR).toBe(8); });
  it('supports a daytime shift', () => { const d = { ...s, shiftStart: '09:00', shiftEnd: '18:00' }; const p = plannedShift(d, '2026-01-05')!; expect((p.end - p.start) / HOUR).toBe(9); expect(trackingDay(T('2026-01-05', '23:30'), d)).toBe('2026-01-05'); });
  it('follows the chosen zone even when the device is elsewhere', () => { expect(new Date(plannedShift(s, '2026-01-05')!.start).toISOString()).toBe('2026-01-05T12:00:00.000Z'); expect(new Date(plannedShift({ ...s, tz: 'America/Chicago' }, '2026-01-05')!.start).toISOString()).toBe('2026-01-05T23:00:00.000Z'); });
  it('survives a clock change in zones that have one', () => { const c = { ...s, tz: 'America/Chicago' }; const p = plannedShift(c, '2026-03-07')!; expect(clock(p.end, c.tz)).toBe('03:00'); expect((p.end - p.start) / HOUR).toBe(9); });
  it('uses sleep hours for the day change when they are set', () => { const z = { ...s, sleepStart: '04:00', sleepEnd: '12:00' }; expect(trackingDay(T('2026-01-06', '07:59'), z)).toBe('2026-01-05'); expect(trackingDay(T('2026-01-06', '08:01'), z)).toBe('2026-01-06'); expect(phase(T('2026-01-06', '05:00'), z, [])).toBe('sleep'); });
});
describe('whether the next shift is today', () => {
  const on = (now: number) => { const p = relevantShift(now, s)!; return [p.id, isTodays(p, now, s)]; };
  it('calls tonight\'s shift today\'s from the morning on', () => { expect(on(T('2026-01-09', '06:28'))).toEqual(['2026-01-09', true]); expect(on(T('2026-01-09', '15:00'))).toEqual(['2026-01-09', true]); });
  it('keeps the running night, and still sees Sunday as off', () => { expect(on(T('2026-01-10', '01:00'))).toEqual(['2026-01-09', true]); expect(on(T('2026-01-11', '06:00'))).toEqual(['2026-01-12', false]); expect(on(T('2026-01-11', '18:00'))).toEqual(['2026-01-12', false]); });
});
describe('advice for the part of the day', () => {
  const z = { ...s, sleepStart: '04:30', sleepEnd: '11:45' };
  it.each([
    ['2026-01-05', '12:00', 'after-waking'], ['2026-01-05', '14:30', 'before-work'], ['2026-01-05', '17:20', 'start'], ['2026-01-05', '19:24', 'during'],
    ['2026-01-05', '22:00', 'middle'], ['2026-01-06', '02:00', 'final'], ['2026-01-06', '03:30', 'after-work'], ['2026-01-06', '05:00', 'before-sleep'], ['2026-01-11', '14:00', 'day-off'],
  ])('%s %s is %s even when the shift was never started', (d, h, want) => { expect(dayPeriod(T(d, h), z, [])).toBe(want); });
  it('follows the open shift once it is started', () => { const x = begin('2026-01-05'); expect(dayPeriod(T('2026-01-05', '19:24'), z, [x])).toBe('during'); expect(dayPeriod(T('2026-01-06', '04:40'), z, [x])).toBe('final'); });
});
describe('reminders', () => {
  const start = T('2026-01-05', '17:00'), end = T('2026-01-06', '03:00');
  it('continue across midnight every 30 minutes', () => { const p = buildPlan(s, start, start, end); const after = p.filter((i) => i.at > T('2026-01-06', '00:00')); expect(after.length).toBeGreaterThan(4); for (let i = 1; i < p.length; i++) expect(p[i].at).toBeGreaterThanOrEqual(p[i - 1].at); expect(p.every((i) => i.at >= start && i.at < end)).toBe(true); });
  it('do not crowd the meal break', () => { const p = buildPlan(s, start, start, end); const meal = p.find((i) => i.kind === 'meal')!; expect(clock(meal.at, tz)).toBe('21:00'); expect(p.filter((i) => i.generated && Math.abs(i.at - meal.at) < 12 * MIN)).toHaveLength(0); });
  it('come due, snooze, skip and restart from the last movement', () => {
    let x = act(begin('2026-01-05'), { breaks: [{ at: start + MIN, kind: 'desk', status: 'done', minutes: 2, itemId: 'desk' }] }); const t = start + 32 * MIN; expect(dueItem(s, x, t)?.item.kind).toBe('move');
    expect(dueItem(s, act(x, { snoozeUntil: t + 10 * MIN }), t + 5 * MIN)).toBeNull(); expect(dueItem(s, act(x, { snoozeUntil: t + 10 * MIN }), t + 11 * MIN)).not.toBeNull();
    x = act(x, { breaks: [...x.breaks, { at: t, kind: 'move', status: 'done', minutes: 2 }] }); expect(dueItem(s, x, t + 10 * MIN)).toBeNull(); expect(nextItem(s, x, t + 10 * MIN)!.at).toBe(t + 30 * MIN);
  });
  it('stay silent while paused, in a meeting or after the end', () => { const x = act(begin('2026-01-05'), { breaks: [{ at: start, kind: 'desk', status: 'done', minutes: 2, itemId: 'desk' }] }), t = start + HOUR; expect(dueItem(s, act(x, { pauses: [{ from: start + 5 * MIN, to: null }] }), t)).toBeNull(); expect(dueItem(s, act(x, { quietUntil: t + MIN }), t)).toBeNull(); expect(dueItem(s, act(x, { endedAt: t }), t)).toBeNull(); });
  it('never pile up when breaks were missed', () => { const x = begin('2026-01-05'); const now = start + 3 * HOUR; const overdue = livePlan(s, x, now).filter((i) => i.at <= now && i.generated); expect(dueItem(s, x, now)).not.toBeNull(); const y = act(x, { breaks: [{ at: now, kind: 'move', status: 'done', minutes: 2 }] }); expect(overdue.length).toBeGreaterThan(1); expect(livePlan(s, y, now + MIN).filter((i) => i.generated && i.at <= now + MIN)).toHaveLength(0); });
});
describe('sitting estimate', () => { it('splits time between sitting, standing and moving without pauses', () => { const x = act(begin('2026-01-05'), { positions: [{ at: T('2026-01-05', '17:00'), pos: 'sit' }, { at: T('2026-01-05', '19:00'), pos: 'stand' }, { at: T('2026-01-05', '20:00'), pos: 'sit' }], pauses: [{ from: T('2026-01-05', '20:30'), to: T('2026-01-05', '21:00') }], endedAt: T('2026-01-05', '22:00') }); const p = posture(x, 0); expect(p.stand / HOUR).toBe(1); expect(p.sit / HOUR).toBe(3.5); expect(openShift([x])).toBeNull(); }); });

describe('two shifts close together', () => {
  const early: Settings = { ...s, overrides: { '2026-01-06': { start: '08:00', end: '16:00' } } };
  const monday = act(begin('2026-01-05'), { endedAt: T('2026-01-06', '03:00') });
  it('starts Tuesday morning as its own shift after a Monday night', () => {
    const now = T('2026-01-06', '08:05'), x = startShift(early, now, [monday]);
    expect(x.id).toBe('2026-01-06'); expect(clock(x.plannedEnd, tz)).toBe('16:00'); expect(phase(now, early, [monday])).toBe('shift'); expect(dayPeriod(now, early, [monday])).toBe('start');
  });
  it('lets the planned shift start after an extra one on the same day', () => {
    const extra = act(startShift(s, T('2026-01-05', '10:30'), []), { endedAt: T('2026-01-05', '14:00') });
    expect(extra.id).not.toBe('2026-01-05'); expect(shiftDay(extra)).toBe('2026-01-05');
    const main = startShift(s, T('2026-01-05', '17:00'), [extra]); expect(main.id).toBe('2026-01-05'); expect(clock(main.plannedEnd, tz)).toBe('03:00');
    expect(startShift(s, T('2026-01-05', '10:40'), [extra]).id).not.toBe(extra.id);
  });
  it('counts both in the same day', () => {
    const extra = act(startShift(s, T('2026-01-05', '10:30'), []), { endedAt: T('2026-01-05', '14:00') });
    const [d] = days({ checkins: [], walks: [], sessions: [], sleep: [], shifts: [extra, monday] }, s, '2026-01-05', '2026-01-05'); expect(d.worked).toBeCloseTo(13.5, 5);
  });
});
describe('shift arithmetic at the edges', () => {
  it('stays quiet in sleep hours once the planned end has passed', () => { const z = { ...s, sleepStart: '04:00', sleepEnd: '12:00' }, x = begin('2026-01-05'); expect(dueItem(z, x, T('2026-01-06', '06:00'))).toBeNull(); expect(dueItem(z, x, T('2026-01-06', '02:00'))).not.toBeNull(); });
  it('clips pauses to the shift', () => {
    const x = act(begin('2026-01-05'), { endedAt: T('2026-01-06', '03:00') });
    expect(workedMs(act(x, { pauses: [{ from: T('2026-01-06', '03:10'), to: null }] }), 0) / HOUR).toBe(10);
    expect(workedMs(act(x, { pauses: [{ from: T('2026-01-06', '02:00'), to: T('2026-01-06', '09:00') }] }), 0) / HOUR).toBe(9);
  });
  it('does not count a skipped break as moving, but does not repeat it at once', () => {
    const t = T('2026-01-05', '18:00'), x = act(begin('2026-01-05'), { breaks: [{ at: t, kind: 'move', status: 'skipped', minutes: 0 }] });
    expect(lastReset(x)).toBe(x.startedAt); expect(dueItem(s, x, t + 5 * MIN)).toBeNull();
  });
  it('files the check-in after a late finish under the shift that just ended', () => { const z = { ...s, sleepStart: '04:00', sleepEnd: '11:00' }, x = act(begin('2026-01-05'), { endedAt: T('2026-01-06', '07:40') }); expect(currentDay(T('2026-01-06', '07:41'), z, [x])).toBe('2026-01-05'); expect(currentDay(T('2026-01-06', '09:00'), z, [x])).toBe('2026-01-06'); });
  it('keeps overtime entries on the day of the open shift', () => { const z = { ...s, sleepStart: '04:00', sleepEnd: '12:00' }, x = begin('2026-01-05'), late = T('2026-01-06', '08:01') - 2 * MIN; expect(currentDay(late, z, [x])).toBe('2026-01-05'); const over = T('2026-01-06', '07:55'); expect(currentDay(over, { ...z, sleepStart: '03:00', sleepEnd: '11:00' }, [x])).toBe('2026-01-05'); expect(currentDay(T('2026-01-06', '12:00'), z, [x])).toBe('2026-01-06'); });
});

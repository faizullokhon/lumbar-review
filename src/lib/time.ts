/** Time helpers. All scheduling is done in epoch milliseconds; wall-clock values are
 *  resolved in the user's own time zone so a trip or a VPN never moves the shift. */
export type DateKey = string; // YYYY-MM-DD
export const MIN = 60_000;
export const HOUR = 60 * MIN;
export const DAY = 24 * HOUR;

const cache = new Map<string, Intl.DateTimeFormat>();
function fmt(tz: string) {
  let f = cache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
    cache.set(tz, f);
  }
  return f;
}

export interface Wall { y: number; m: number; d: number; h: number; min: number; s: number }
export function wall(ms: number, tz: string): Wall {
  const p: Record<string, number> = {};
  for (const part of fmt(tz).formatToParts(ms)) if (part.type !== 'literal') p[part.type] = Number(part.value);
  return { y: p.year, m: p.month, d: p.day, h: p.hour, min: p.minute, s: p.second };
}
const pad = (n: number) => String(n).padStart(2, '0');
export const toKey = (y: number, m: number, d: number): DateKey => `${y}-${pad(m)}-${pad(d)}`;
export function dateKey(ms: number, tz: string): DateKey { const w = wall(ms, tz); return toKey(w.y, w.m, w.d); }
export function clock(ms: number, tz: string): string { const w = wall(ms, tz); return `${pad(w.h)}:${pad(w.min)}`; }

export function parseHM(hm: string): number { const [h, m] = hm.split(':').map(Number); return h * 60 + m; }
export function hm(minutes: number): string { const t = ((minutes % 1440) + 1440) % 1440; return `${pad(Math.floor(t / 60))}:${pad(Math.round(t % 60))}`; }

/** Epoch ms for a wall-clock time in a zone. Two passes settle DST edges. */
export function at(key: DateKey, time: string, tz: string): number {
  const [y, m, d] = key.split('-').map(Number);
  const [h, mi] = time.split(':').map(Number);
  const target = Date.UTC(y, m - 1, d, h, mi);
  let guess = target;
  for (let i = 0; i < 2; i++) {
    const w = wall(guess, tz);
    guess += target - Date.UTC(w.y, w.m - 1, w.d, w.h, w.min);
  }
  return guess;
}

export function addDays(key: DateKey, n: number): DateKey {
  const [y, m, d] = key.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return toKey(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
}
export function diffDays(a: DateKey, b: DateKey): number {
  const p = (k: DateKey) => { const [y, m, d] = k.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((p(b) - p(a)) / DAY);
}
/** 1 = Monday ... 7 = Sunday */
export function weekday(key: DateKey): number {
  const [y, m, d] = key.split('-').map(Number);
  return ((new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7) + 1;
}
export function range(from: DateKey, to: DateKey): DateKey[] {
  const out: DateKey[] = [];
  for (let k = from; diffDays(k, to) >= 0; k = addDays(k, 1)) out.push(k);
  return out;
}
export function duration(ms: number, lang: 'en' | 'ru' = 'en'): string {
  const total = Math.max(0, Math.round(ms / MIN));
  const h = Math.floor(total / 60), m = total % 60;
  const H = lang === 'ru' ? 'ч' : 'h', M = lang === 'ru' ? 'мин' : 'min';
  if (!h) return `${m} ${M}`;
  return m ? `${h} ${H} ${m} ${M}` : `${h} ${H}`;
}
export function formatDate(key: DateKey, lang: 'en' | 'ru', style: 'short' | 'long' | 'weekday' = 'long'): string {
  const [y, m, d] = key.split('-').map(Number);
  const o: Intl.DateTimeFormatOptions = style === 'short' ? { day: 'numeric', month: 'short' }
    : style === 'weekday' ? { weekday: 'long', day: 'numeric', month: 'long' }
    : { day: 'numeric', month: 'long', year: 'numeric' };
  const s = new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'en-GB', { ...o, timeZone: 'UTC' }).format(Date.UTC(y, m - 1, d));
  return style === 'weekday' ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

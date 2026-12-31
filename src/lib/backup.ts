import { mergeSettings, type State, type Tables } from './store';
import { STORES } from './db';
import { recordProblems } from './record';
import type { Doc, HealthRecord, Settings } from './model';

export interface Backup { format: 'lumbar-backup'; version: 2; exportedAt: string; settings: Settings; record: HealthRecord | null; tables: Record<string, unknown[]> }
export interface Sealed { format: 'lumbar-sealed'; version: 1; salt: string; iv: string; iterations: number; data: string }

const b64 = (u: Uint8Array) => { let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(s); };
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

export async function makeBackup(s: State, includeDocs = true): Promise<Backup> {
  const tables: Record<string, unknown[]> = {};
  for (const k of STORES) tables[k] = s[k] as unknown[];
  tables.docs = includeDocs ? await Promise.all(s.docs.map(async (d) => ({ ...d, blob: undefined, base64: b64(new Uint8Array(await d.blob.arrayBuffer())) }))) : [];
  return { format: 'lumbar-backup', version: 2, exportedAt: new Date().toISOString(), settings: s.settings, record: s.record, tables };
}
async function key(pass: string, salt: Uint8Array, iterations: number) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt as BufferSource, iterations, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
export async function seal(value: unknown, pass: string): Promise<Sealed> {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), iterations = 600_000;
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key(pass, salt, iterations), new TextEncoder().encode(JSON.stringify(value)));
  return { format: 'lumbar-sealed', version: 1, salt: b64(salt), iv: b64(iv), iterations, data: b64(new Uint8Array(data)) };
}
export async function unseal(x: Sealed, pass: string): Promise<unknown> {
  const it = Math.min(Math.max(x.iterations, 1), 5_000_000);
  const raw = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(x.iv) as BufferSource }, await key(pass, unb64(x.salt), it), unb64(x.data) as BufferSource);
  return JSON.parse(new TextDecoder().decode(raw));
}

export type Parsed =
  | { kind: 'record'; record: HealthRecord }
  | { kind: 'backup'; settings: Settings; record: HealthRecord | null; tables: Tables; exportedAt: string; dropped: number }
  | { kind: 'sealed'; sealed: Sealed }
  | { kind: 'error'; problems: string[] };

const has = (r: unknown, ...ks: string[]) => !!r && typeof r === 'object' && ks.every((k) => k in r);
const required: Record<string, string[]> = {
  shifts: ['id', 'startedAt', 'plannedStart', 'plannedEnd', 'pauses', 'breaks', 'positions'], checkins: ['id', 'day', 'back', 'leg'],
  sessions: ['id', 'day', 'items'], walks: ['id', 'day', 'minutes'], sleep: ['id', 'day', 'minutes'], journal: ['id', 'day', 'text'],
  appointments: ['id', 'when', 'title'], meds: ['id', 'day', 'name'], tried: ['id', 'name'], docs: ['id', 'name', 'base64'],
  videos: ['id'], questionnaires: ['id', 'day', 'score'],
};
/** Reads any Lumbar file. Unknown or damaged rows are counted and left out, never guessed. */
export function parseFile(text: string): Parsed {
  let x: unknown;
  try { x = JSON.parse(text); } catch { return { kind: 'error', problems: ['This is not a JSON file.'] }; }
  return parseValue(x);
}
export function parseValue(x: unknown): Parsed {
  const f = (x as { format?: string })?.format;
  if (f === 'lumbar-sealed') return { kind: 'sealed', sealed: x as Sealed };
  if (f === 'lumbar-record') {
    const problems = recordProblems(x);
    return problems.length ? { kind: 'error', problems } : { kind: 'record', record: x as HealthRecord };
  }
  if (f === 'lumbar-backup') {
    const b = x as Backup;
    if (b.version !== 2 || !b.tables) return { kind: 'error', problems: ['This backup version is not supported.'] };
    if (b.record) { const pr = recordProblems(b.record); if (pr.length) return { kind: 'error', problems: pr }; }
    let dropped = 0;
    const tables = Object.fromEntries(STORES.map((k) => {
      const rows = Array.isArray(b.tables[k]) ? b.tables[k] : [];
      const ok = rows.filter((r) => has(r, ...required[k]));
      dropped += rows.length - ok.length;
      return [k, k === 'docs' ? ok.map((r) => {
        const { base64, ...d } = r as Doc & { base64: string };
        return { ...d, blob: new Blob([unb64(base64) as BlobPart], { type: d.type }) };
      }) : ok];
    })) as unknown as Tables;
    return { kind: 'backup', settings: mergeSettings(b.settings), record: b.record ?? null, tables, exportedAt: b.exportedAt, dropped };
  }
  return { kind: 'error', problems: ['This file was not made by Lumbar.'] };
}

/** Cells that a spreadsheet could run as a formula are prefixed with an apostrophe. */
export function csv(rows: Record<string, unknown>[]): string {
  if (!rows.length) return '';
  const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  const cell = (v: unknown) => {
    let s = v === null || v === undefined ? '' : Array.isArray(v) ? v.join('; ') : typeof v === 'object' ? JSON.stringify(v) : String(v);
    if (typeof v === 'string' && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return '\ufeff' + [cols.join(','), ...rows.map((r) => cols.map((c) => cell(r[c])).join(','))].join('\r\n');
}
export function download(name: string, content: BlobPart, type: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
}

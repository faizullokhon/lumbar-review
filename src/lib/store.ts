import { useSyncExternalStore } from 'react';
import * as db from './db';
import { recordProblems } from './record';
import { cleanRow, cleanSettings } from './shape';
import { defaultSettings, type Appointment, type CheckIn, type Doc, type HealthRecord, type Journal, type Med, type Questionnaire, type Session, type Settings, type Shift, type Sleep, type Tried, type VideoState, type Walk } from './model';

export interface Tables {
  shifts: Shift[]; checkins: CheckIn[]; sessions: Session[]; walks: Walk[]; sleep: Sleep[]; journal: Journal[];
  appointments: Appointment[]; meds: Med[]; tried: Tried[]; docs: Doc[]; videos: VideoState[]; questionnaires: Questionnaire[];
}
export interface State extends Tables { ready: boolean; error: string | null; /** damaged rows that are stored but not shown */ hidden: number; /** the first read failed, so what is stored is unknown */ broken: boolean; settings: Settings; record: HealthRecord | null; toast: { id: number; text: string; undo?: () => void } | null }

const empty: Tables = { shifts: [], checkins: [], sessions: [], walks: [], sleep: [], journal: [], appointments: [], meds: [], tried: [], docs: [], videos: [], questionnaires: [] };
let state: State = { ...empty, ready: false, error: null, hidden: 0, broken: false, settings: defaultSettings, record: null, toast: null };
const subs = new Set<() => void>();
const set = (p: Partial<State>) => { state = { ...state, ...p }; subs.forEach((f) => f()); };
export const getState = () => state;
export function useStore<R>(sel: (s: State) => R): R {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => sel(state));
}

const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('lumbar');
channel?.addEventListener('message', () => { void load(); });
const changed = () => channel?.postMessage('changed');

/** Settings saved by an older version keep their values and gain new defaults. */
export const mergeSettings = cleanSettings;
export async function load() {
  try {
    const all = await db.readAll(); let hidden = 0;
    const tables = Object.fromEntries(db.STORES.map((s) => { const raw = (all[s] ?? []) as unknown[], ok = raw.map((r) => cleanRow(s, r)).filter(Boolean); hidden += raw.length - ok.length; return [s, ok]; })) as unknown as Tables;
    const record = all.record && recordProblems(all.record).length === 0 ? (all.record as HealthRecord) : null;
    set({ ...tables, settings: cleanSettings(all.settings), record, ready: true, broken: false, error: null, hidden: hidden + Number(!!all.record && !record) });
  } catch (e) {
    // A failed read is not an empty device. Keep what is on screen, or refuse to open at all.
    set({ error: e instanceof Error ? e.message : String(e), broken: !state.ready || state.broken, ready: true });
  }
}
const touched = (s: Settings) => !!(s.name || s.restrictions || s.approved.length || s.plan.length || s.favourites.length || s.savedVideos.length || s.flagged.length || Object.keys(s.overrides).length || Object.keys(s.setup).length);
/** True when this browser holds entries, choices or a medical record of a real person, not samples. */
export const hasOwnData = (s: State) => s.broken || !s.settings.demo && (s.hidden > 0 || touched(s.settings) || db.STORES.some((k) => s[k].length > 0) || (!!s.record && !s.record.demo));
const trError = () => (state.settings.lang === 'ru' ? 'В записи не хватает даты или значения.' : 'The entry has a missing date or value.');
async function guard(work: Promise<unknown>) {
  try { await work; changed(); } catch (e) {
    set({ error: e instanceof Error ? e.message : String(e) });
  }
}
type Row<K extends keyof Tables> = Tables[K][number];
export function put<K extends keyof Tables>(table: K, row: Row<K>) {
  // Refuse a row that could not be read back later, for example one with an empty date.
  if (!cleanRow(table, row)) { set({ error: trError() }); return Promise.resolve(); }
  const rows = state[table] as Row<K>[];
  const i = rows.findIndex((r) => r.id === row.id);
  const next = i < 0 ? [...rows, row] : rows.map((r, j) => (j === i ? row : r));
  set({ [table]: next } as Partial<State>);
  return guard(db.putItem(table, row));
}
export function remove<K extends keyof Tables>(table: K, id: string) {
  set({ [table]: (state[table] as Row<K>[]).filter((r) => r.id !== id) } as Partial<State>);
  return guard(db.removeItem(table, id));
}
export function saveSettings(p: Partial<Settings>) {
  const settings = { ...state.settings, ...p };
  set({ settings });
  return guard(db.putKv('settings', settings));
}
export function saveRecord(record: HealthRecord | null) { set({ record }); return guard(db.putKv('record', record)); }
export async function replaceEverything(tables: Partial<Tables>, settings: Settings, record: HealthRecord | null) {
  await db.replaceAll(tables as Record<string, unknown[]>, { settings, record: record ?? undefined });
  await load(); changed();
}
export async function wipeEverything() { await db.wipe(); await load(); changed(); }

let toastId = 0;
export function toast(text: string, undo?: () => void) {
  const id = ++toastId;
  set({ toast: { id, text, undo } });
  setTimeout(() => { if (state.toast?.id === id) set({ toast: null }); }, undo ? 8000 : 4000);
}
export const dismissToast = () => set({ toast: null });
export const clearError = () => set({ error: null });

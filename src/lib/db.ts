import { openDB, type IDBPDatabase } from 'idb';
export const STORES = ['shifts', 'checkins', 'sessions', 'walks', 'sleep', 'journal', 'appointments', 'meds', 'tried', 'docs', 'videos', 'questionnaires'] as const;
export type StoreName = (typeof STORES)[number];
const VERSION = 1;
let dbp: Promise<IDBPDatabase> | null = null;
let conn: IDBPDatabase | null = null;
export const DB_NAME = 'lumbar';

export function db() {
  dbp ??= openDB(DB_NAME, VERSION, {
    // Add a new `if (from < n)` step for every schema change; never edit an old one.
    upgrade(d, from) {
      if (from < 1) {
        for (const s of STORES) d.createObjectStore(s, { keyPath: 'id' });
        d.createObjectStore('kv');
      }
    },
    blocking() { dbp?.then((d) => d.close()); dbp = null; conn = null; },
    terminated() { dbp = null; conn = null; },
  }).then((d) => { conn = d; return d; });
  return dbp;
}
export async function readAll() {
  const d = await db();
  const out: Record<string, unknown> = {};
  await Promise.all(STORES.map(async (s) => { out[s] = await d.getAll(s); }));
  out.settings = await d.get('kv', 'settings');
  out.record = await d.get('kv', 'record');
  return out;
}
/** Starts the write in the same tick and commits it at once, so closing the tab right after a tap does not lose it. */
async function write(store: StoreName | 'kv', run: (o: { put(v: unknown, k?: string): Promise<unknown>; delete(k: string): Promise<unknown> }) => Promise<unknown>) {
  const d = conn ?? await db();
  const tx = d.transaction(store, 'readwrite'), work = run(tx.objectStore(store));
  tx.commit?.();
  await Promise.all([work, tx.done]);
}
export const putItem = (store: StoreName, value: unknown) => write(store, (o) => o.put(value));
export const removeItem = (store: StoreName, id: string) => write(store, (o) => o.delete(id));
export const putKv = (key: 'settings' | 'record', value: unknown) => write('kv', (o) => (value === undefined || value === null ? o.delete(key) : o.put(value, key)));
export async function replaceAll(data: Record<string, unknown[]>, kv: { settings?: unknown; record?: unknown }) {
  const d = await db();
  const tx = d.transaction([...STORES, 'kv'], 'readwrite');
  // All or nothing: a bad row must not leave the old data deleted and the new data half written.
  try {
    for (const s of STORES) {
      await tx.objectStore(s).clear();
      for (const v of data[s] ?? []) await tx.objectStore(s).put(v);
    }
    await tx.objectStore('kv').clear();
    if (kv.settings) await tx.objectStore('kv').put(kv.settings, 'settings');
    if (kv.record) await tx.objectStore('kv').put(kv.record, 'record');
  } catch (e) {
    try { tx.abort(); } catch { /* already aborted by the browser */ }
    await tx.done.catch(() => undefined);
    throw e;
  }
  await tx.done;
}
export async function wipe() { await replaceAll({}, {}); }

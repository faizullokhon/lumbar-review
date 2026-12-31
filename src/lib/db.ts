import { openDB, type IDBPDatabase } from 'idb';
export const STORES = ['shifts', 'checkins', 'sessions', 'walks', 'sleep', 'journal', 'appointments', 'meds', 'tried', 'docs', 'videos', 'questionnaires'] as const;
export type StoreName = (typeof STORES)[number];
const VERSION = 1;
let dbp: Promise<IDBPDatabase> | null = null;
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
    blocking() { dbp?.then((d) => d.close()); dbp = null; },
  });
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
export async function putItem(store: StoreName, value: unknown) { await (await db()).put(store, value); }
export async function removeItem(store: StoreName, id: string) { await (await db()).delete(store, id); }
export async function putKv(key: 'settings' | 'record', value: unknown) {
  const d = await db();
  if (value === undefined || value === null) await d.delete('kv', key); else await d.put('kv', value, key);
}
export async function replaceAll(data: Record<string, unknown[]>, kv: { settings?: unknown; record?: unknown }) {
  const d = await db();
  const tx = d.transaction([...STORES, 'kv'], 'readwrite');
  for (const s of STORES) {
    await tx.objectStore(s).clear();
    for (const v of data[s] ?? []) await tx.objectStore(s).put(v);
  }
  await tx.objectStore('kv').clear();
  if (kv.settings) await tx.objectStore('kv').put(kv.settings, 'settings');
  if (kv.record) await tx.objectStore('kv').put(kv.record, 'record');
  await tx.done;
}
export async function wipe() { await replaceAll({}, {}); }

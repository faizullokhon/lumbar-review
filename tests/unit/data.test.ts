import { beforeEach, describe, expect, it } from 'vitest';
import { demoRecord, demoTables } from '../../src/content/demo';
import { compare, days, trend, type Day } from '../../src/lib/analytics';
import { csv, makeBackup, parseFile, parseValue, seal, unseal } from '../../src/lib/backup';
import { defaultSettings } from '../../src/lib/model';
import { recordProblems } from '../../src/lib/record';
import { getState, load, mergeSettings, put, remove, replaceEverything, saveSettings, wipeEverything } from '../../src/lib/store';
import { addDays } from '../../src/lib/time';
const settings = { ...defaultSettings, tz: 'Asia/Dushanbe', onboarded: true }; const now = Date.UTC(2026, 0, 20, 9);
beforeEach(async () => { await wipeEverything(); });
describe('storage', () => {
  it('keeps entries after a reload', async () => { await put('walks', { id: 'w', at: 1, day: '2026-01-05', minutes: 12 }); await saveSettings({ name: 'Test' }); await load(); expect(getState().walks).toHaveLength(1); expect(getState().settings.name).toBe('Test'); await remove('walks', 'w'); await load(); expect(getState().walks).toHaveLength(0); });
  it('keeps old values and adds new defaults after an update', () => { const m = mergeSettings({ name: 'Old', shiftStart: '18:00' }); expect(m.name).toBe('Old'); expect(m.shiftStart).toBe('18:00'); expect(m.breakEvery).toBe(30); expect(mergeSettings(null)).toEqual(defaultSettings); });
});
describe('backup', () => {
  it('restores everything it saved, files included', async () => {
    await replaceEverything({ ...demoTables(settings, now), docs: [{ id: 'd', name: 'a.pdf', type: 'application/pdf', size: 3, date: '2026-01-01', kind: 'mri', note: '', blob: new Blob([new Uint8Array([1, 2, 3])], { type: 'application/pdf' }) }] }, settings, demoRecord);
    const before = getState(); const n = before.checkins.length; const file = await makeBackup({ ...before, docs: before.docs.map((d) => ({ ...d, blob: { arrayBuffer: async () => new Uint8Array([1, 2, 3]).buffer } as Blob })) }); const text = JSON.stringify(file);
    await wipeEverything(); expect(getState().checkins).toHaveLength(0); const p = parseFile(text); expect(p.kind).toBe('backup'); if (p.kind !== 'backup') return; expect(p.dropped).toBe(0); expect(p.tables.docs[0].blob.size).toBe(3);
    await replaceEverything({ ...p.tables, docs: [] }, p.settings, p.record); expect(getState().checkins).toHaveLength(n); expect(getState().shifts).toEqual(before.shifts); expect(getState().record?.levels).toHaveLength(5);
  });
  it('opens an encrypted file only with the right passphrase', async () => { const x = await seal({ a: 1 }, 'four random words here'); expect(JSON.stringify(x)).not.toContain('"a"'); expect(await unseal(x, 'four random words here')).toEqual({ a: 1 }); await expect(unseal(x, 'wrong')).rejects.toThrow(); expect(parseValue(x).kind).toBe('sealed'); });
  it('refuses foreign, broken and damaged files without guessing', () => { expect(parseFile('nope').kind).toBe('error'); expect(parseFile('{}').kind).toBe('error'); expect(parseFile('null').kind).toBe('error'); expect(parseValue({ format: 'lumbar-record', version: 1 }).kind).toBe('error'); const p = parseValue({ format: 'lumbar-backup', version: 2, exportedAt: '2026-01-01', settings: {}, record: null, tables: { walks: [{ id: 'a', day: '2026-01-01', minutes: 5 }, { nope: 1 }, null] } }); expect(p.kind === 'backup' && p.dropped).toBe(2); });
  it('writes CSV that a spreadsheet will not run as a formula', () => { const t = csv([{ a: '=1+1', b: 'x,"y"', c: -3 }]); expect(t).toContain("'=1+1"); expect(t).toContain('"x,""y"""'); expect(t).toContain(',-3'); });
});
describe('medical record', () => {
  it('needs all sections and known levels', () => { expect(recordProblems(demoRecord)).toEqual([]); expect(recordProblems({ ...demoRecord, levels: [{ ...demoRecord.levels[0], level: 'L9-S9' }] }).length).toBeGreaterThan(0); expect(recordProblems({ ...demoRecord, scans: [demoRecord.scans[0], demoRecord.scans[0]] }).join()).toContain('share an id'); });
  it('demo data is marked as invented and lists five levels', () => { expect(demoRecord.demo).toBe(true); expect(demoRecord.levels.map((l) => l.level)).toEqual(['L1-L2', 'L2-L3', 'L3-L4', 'L4-L5', 'L5-S1']); });
});
describe('analytics', () => {
  const t = demoTables(settings, now); const rows = days(t, settings, addDays('2026-01-20', -59), '2026-01-20', now);
  it('leaves missing days empty instead of zero', () => { expect(rows).toHaveLength(60); expect(rows.some((d) => d.back === null)).toBe(true); expect(rows.filter((d) => d.entries === 0).every((d) => d.back === null && d.leg === null)).toBe(true); });
  const mk = (n: number, back: number, work: boolean): Day[] => Array.from({ length: n }, (_, i) => ({ day: `2026-01-${i}`, work, back, leg: 0, backStart: null, backEnd: null, worked: 0, sit: 0, stand: 0, breaks: 0, walk: 0, sessions: 0, exercises: 0, sleep: null, quality: null, entries: 1 }));
  it('compares only with enough days on both sides', () => { expect('need' in compare([...mk(9, 5, true), ...mk(4, 2, false)], (d) => d.work, (d) => d.back, 'x')).toBe(true); const c = compare([...mk(9, 5, true), ...mk(5, 2, false)], (d) => d.work, (d) => d.back, 'x'); expect('diff' in c && c.diff).toBe(3); });
  it('shows a trend only with four recorded days in each half', () => { expect(trend(mk(6, 3, true), (d) => d.back)).toBeNull(); expect(trend(mk(8, 3, true), (d) => d.back)).not.toBeNull(); });
});

import { beforeEach, describe, expect, it } from 'vitest';
import { demoRecord, demoTables } from '../../src/content/demo';
import { compare, days, trend, type Day } from '../../src/lib/analytics';
import { csv, makeBackup, parseFile, parseValue, seal, unseal } from '../../src/lib/backup';
import { defaultSettings } from '../../src/lib/model';
import { recordProblems } from '../../src/lib/record';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { putItem } from '../../src/lib/db';
import { activeWarning, reportSign, signsAssessed, withdrawSign } from '../../src/lib/safety';
import { getState, hasOwnData, load, mergeSettings, put, remove, replaceEverything, saveSettings, wipeEverything } from '../../src/lib/store';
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
  it('refuses foreign, broken and damaged files without guessing', () => { expect(parseFile('nope').kind).toBe('error'); expect(parseFile('{}').kind).toBe('error'); expect(parseFile('null').kind).toBe('error'); expect(parseValue({ format: 'lumbar-record', version: 1, demo: true }).kind).toBe('error'); const p = parseValue({ format: 'lumbar-backup', version: 2, exportedAt: '2026-01-01', settings: {}, record: null, tables: { walks: [{ id: 'a', day: '2026-01-01', minutes: 5 }, { nope: 1 }, null] } }); expect(p.kind === 'backup' && p.dropped).toBe(2); });
  it('writes CSV that a spreadsheet will not run as a formula', () => { const t = csv([{ a: '=1+1', b: 'x,"y"', c: -3 }]); expect(t).toContain("'=1+1"); expect(t).toContain('"x,""y"""'); expect(t).toContain(',-3'); });
});
describe('damaged data', () => {
  const file = (tables: Record<string, unknown>, set: unknown = {}) => parseValue({ format: 'lumbar-backup', version: 2, exportedAt: '2026-01-01T00:00:00Z', settings: set, record: null, tables });
  const shift = { id: '2026-01-05', plannedStart: 1, plannedEnd: 2, startedAt: 1, endedAt: null, pauses: [], breaks: [], positions: [] };
  it('leaves out rows with wrong values and counts them', () => {
    const p = file({ checkins: [{ id: null, day: '2026-01-05', at: 1, back: 3, leg: 1 }, { id: 'ok', day: '2026-01-05', at: 1, back: 3, leg: 1 }, { id: 'x', day: '2026-01-05', at: 1, back: 'high', leg: 1 }], shifts: [{ ...shift, pauses: null }, { ...shift, breaks: [{ at: 'late' }] }], docs: [{ id: 'd', name: 'a.pdf', type: 'application/pdf', size: 1, date: '2026-01-01', base64: '%%%' }] });
    expect(p.kind).toBe('backup'); if (p.kind !== 'backup') return; expect(p.dropped).toBe(5); expect(p.tables.checkins).toHaveLength(1); expect(p.tables.checkins[0].flags).toEqual([]); expect(p.tables.shifts).toHaveLength(0); expect(p.tables.docs).toHaveLength(0);
  });
  it('ignores settings of the wrong type', () => { const m = mergeSettings({ shiftStart: 17, workDays: 'all', tz: 'Mars/Base', overrides: null, plan: [1], sleepStart: '04:00', name: 'Ok' }); expect(m).toMatchObject({ shiftStart: '17:00', workDays: [1, 2, 3, 4, 5, 6], overrides: {}, plan: [], sleepStart: '04:00', name: 'Ok' }); expect(m.tz).toBe(defaultSettings.tz); });
  it('keeps everything when a restore fails half way', async () => { await put('walks', { id: 'mine', at: 1, day: '2026-01-05', minutes: 12 }); await expect(replaceEverything({ walks: [{ id: 'new', at: 1, day: '2026-01-05', minutes: 1 }, { id: null as unknown as string, at: 1, day: '2026-01-05', minutes: 1 }] }, settings, null)).rejects.toThrow(); await load(); expect(getState().walks.map((w) => w.id)).toEqual(['mine']); });
  it('opens even if a damaged row is already stored', async () => { await putItem('shifts', { ...shift, pauses: null }); await load(); expect(getState().shifts).toHaveLength(0); expect(getState().ready).toBe(true); });
  it('knows when the device holds real entries', async () => { expect(hasOwnData(getState())).toBe(false); await put('walks', { id: 'mine', at: 1, day: '2026-01-05', minutes: 12 }); expect(hasOwnData(getState())).toBe(true); await saveSettings({ demo: true }); expect(hasOwnData(getState())).toBe(false); });
  it('counts choices and hidden rows as real data', async () => { await saveSettings({ restrictions: 'No deadlifts' }); expect(hasOwnData(getState())).toBe(true); await wipeEverything(); expect(hasOwnData(getState())).toBe(false); await putItem('walks', { id: 'bad', at: 1, day: '', minutes: 1 }); await load(); expect(getState().hidden).toBe(1); expect(hasOwnData(getState())).toBe(true); });
  it('refuses to store a row that could not be read back', async () => { await put('tried', { id: 't', name: 'Swimming', from: '', to: '', effect: 'unsure', note: '' }); expect(getState().tried).toHaveLength(0); expect(getState().error).toMatch(/missing date/); await load(); expect(getState().hidden).toBe(0); });
});
describe('reported warning signs', () => {
  it('add up, and stay until they are assessed', async () => {
    expect(activeWarning([])).toBeNull(); expect(activeWarning(['weeks', 'unknown'])).toBeNull();
    expect(reportSign('saddle')).toBe(true); expect(reportSign('numb-new')).toBe(true); expect(reportSign('numb-new')).toBe(false); expect(reportSign('weeks')).toBe(false);
    expect(activeWarning(getState().settings.flagged)).toEqual({ tier: 'emergency', ids: ['saddle', 'numb-new'] }); await load(); expect(activeWarning(getState().settings.flagged)?.tier).toBe('emergency');
    await withdrawSign('saddle'); expect(activeWarning(getState().settings.flagged)?.tier).toBe('urgent'); await signsAssessed(); expect(activeWarning(getState().settings.flagged)).toBeNull();
  });
});
describe('privacy check', () => {
  const run = (name: string, text: string) => { const d = mkdtempSync(join(tmpdir(), 'pc-')); writeFileSync(join(d, name), text); try { return spawnSync('node', ['scripts/privacy-check.mjs', d]).status; } finally { rmSync(d, { recursive: true }); } };
  it('finds a pasted record or patient notes in any text file', () => { expect(run('a.ts', `export const r = { ${'for'}mat: 'lumbar-record', version: 1, demo: false };`)).toBe(1); expect(run('notes.md', ['Patient name', ' Test Person'].join(':'))).toBe(1); expect(run('b.ts', `export const r = { ${'for'}mat: 'lumbar-record', version: 1, label: 'x' };`)).toBe(1); expect(run('c.md', ['Patient', ' T. Person'].join(':'))).toBe(1); expect(run('mri.txt', ['ФИО', ' Тест'].join(':'))).toBe(1); expect(run('ok.md', 'Lumbar keeps a record on the device.')).toBe(0); });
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

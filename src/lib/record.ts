import type { HealthRecord } from './model';
const isT = (v: unknown) => !!v && typeof v === 'object' && typeof (v as { en?: unknown }).en === 'string' && typeof (v as { ru?: unknown }).ru === 'string';
const isKey = (v: unknown) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
export const LEVELS = ['L1-L2', 'L2-L3', 'L3-L4', 'L4-L5', 'L5-S1'];

/** Checks an imported medical record. Returns a list of problems; empty means it is usable. */
export function recordProblems(x: unknown): string[] {
  const p: string[] = [];
  if (!x || typeof x !== 'object') return ['The file is not a record.'];
  const r = x as Partial<HealthRecord>;
  if (r.format !== 'lumbar-record') p.push('The file is not a Lumbar medical record.');
  if (r.version !== 1) p.push('The record version is not supported.');
  if (!isT(r.label)) p.push('The record has no label.');
  if (!Array.isArray(r.scans)) p.push('Scans are missing.');
  else {
    r.scans.forEach((s, i) => {
      if (!s?.id || !isKey(s.date) || !isT(s.title) || !isT(s.conclusion) || !Array.isArray(s.items)) p.push(`Scan ${i + 1} is incomplete.`);
    });
    if (new Set(r.scans.map((s) => s?.id)).size !== r.scans.length) p.push('Two scans share an id.');
  }
  if (!Array.isArray(r.levels)) p.push('Levels are missing.');
  else r.levels.forEach((l) => {
    if (!LEVELS.includes(l?.level)) p.push(`Unknown level ${String(l?.level)}.`);
    if (!l?.findings || !isT(l.change) || !isT(l.meaning)) p.push(`Level ${String(l?.level)} is incomplete.`);
    for (const f of Object.values(l?.findings ?? {})) if (!isT(f?.text) || (f.mm !== undefined && !(f.mm >= 0 && f.mm < 60))) p.push(`Level ${l.level} has an invalid finding.`);
  });
  for (const k of ['conflicts', 'limits', 'history', 'roots', 'questions'] as const) if (!Array.isArray(r[k])) p.push(`Section "${k}" is missing.`);
  return p;
}

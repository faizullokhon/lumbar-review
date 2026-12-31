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
  const each = (k: 'conflicts' | 'limits' | 'history' | 'roots' | 'questions', ok: (v: never) => boolean) => { if (Array.isArray(r[k]) && !(r[k] as never[]).every((v) => { try { return ok(v); } catch { return false; } })) p.push(`Section "${k}" has an incomplete entry.`); };
  each('conflicts', (v: { title: unknown; text: unknown }) => isT(v.title) && isT(v.text)); each('limits', isT); each('questions', isT);
  each('history', (v: { date: unknown; text: unknown }) => isKey(v.date) && isT(v.text));
  each('roots', (v: { finding: unknown; root: unknown; match: unknown; confidence: unknown }) => isT(v.finding) && typeof v.root === 'string' && isT(v.match) && isT(v.confidence));
  if (r.archive && (typeof r.archive.markdown !== 'string' || typeof r.archive.title !== 'string' || !isKey(r.archive.preparedOn))) p.push('The archived review is incomplete.');
  return p;
}

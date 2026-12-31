import { flags } from '../content/warnings';
import type { CheckIn, Settings } from './model';
export interface ActiveWarning { tier: 'emergency' | 'urgent'; ids: string[] }
const tierOf = new Map(flags.map((f) => [f.id, f.tier]));
/** Warning signs reported and not yet marked as checked. They stay until the person says a professional has looked at them. */
export function activeWarning(checkins: CheckIn[], s: Pick<Settings, 'flagged' | 'flagsClearedAt'>): ActiveWarning | null {
  const from = [...checkins, ...(s.flagged ? [s.flagged] : [])].filter((c) => c.at > s.flagsClearedAt);
  const ids = [...new Set(from.flatMap((c) => ('flags' in c ? c.flags : c.ids)))].filter((i) => tierOf.has(i) && tierOf.get(i) !== 'routine');
  return ids.length ? { tier: ids.some((i) => tierOf.get(i) === 'emergency') ? 'emergency' : 'urgent', ids } : null;
}

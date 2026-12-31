import { flags } from '../content/warnings';
import { getState, saveSettings } from './store';
export interface ActiveWarning { tier: 'emergency' | 'urgent'; ids: string[] }
const tierOf = new Map(flags.map((f) => [f.id, f.tier]));
/** Signs reported and not yet assessed. They are kept apart from the diary, so editing, undoing or deleting an entry never hides one. */
export function activeWarning(flagged: string[]): ActiveWarning | null {
  const ids = flagged.filter((i) => tierOf.has(i) && tierOf.get(i) !== 'routine');
  return ids.length ? { tier: ids.some((i) => tierOf.get(i) === 'emergency') ? 'emergency' : 'urgent', ids } : null;
}
/** Records a sign at once, before the check-in is finished. Returns false if it was already on the list. */
export function reportSign(id: string): boolean {
  const { flagged } = getState().settings; if (flagged.includes(id) || tierOf.get(id) === 'routine') return false;
  void saveSettings({ flagged: [...flagged, id] }); return true;
}
/** For a sign ticked by mistake, or one that is not new and was already checked. */
export const withdrawSign = (id: string) => saveSettings({ flagged: getState().settings.flagged.filter((x) => x !== id) });
export const signsAssessed = () => saveSettings({ flagged: [] });

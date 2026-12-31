import { currentDay } from './shift';
import { getState } from './store';
/** The day a new diary entry belongs to right now. */
export const entryDay = () => { const s = getState(); return currentDay(Date.now(), s.settings, s.shifts); };

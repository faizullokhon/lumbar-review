import refsJson from '../content/references.json';
import type { Reference } from '../content/types';
import { useI18n } from '../lib/i18n';
export const references = refsJson as Reference[];
export const refById = new Map(references.map((r) => [r.id, r]));
/** Shorten at a word, never inside one, and show a year only when the source gives one. */
const short = (r: Reference) => {
  const name = r.source.length < 42 ? r.source : r.title.length < 48 ? r.title : `${r.title.slice(0, 45).replace(/[\s,:;(]+\S*$/, '')}…`;
  const year = /^\d{4}/.exec(String(r.year))?.[0];
  return year ? `${name}, ${year}` : name;
};
/** Short source line. Every id must exist; tests fail the build otherwise. */
export function Refs({ ids }: { ids: string[] }) {
  const { tr } = useI18n(); const list = ids.map((i) => refById.get(i)).filter((r): r is Reference => !!r);
  if (!list.length) return null;
  return <p className="small muted">{tr('Sources: ', 'Источники: ')}{list.map((r, i) => <span key={r.id}>{i > 0 && '; '}<a href={r.url} target="_blank" rel="noopener noreferrer">{short(r)}</a></span>)}</p>;
}

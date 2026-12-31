import refsJson from '../content/references.json';
import type { Reference } from '../content/types';
import { useI18n } from '../lib/i18n';
export const references = refsJson as Reference[];
export const refById = new Map(references.map((r) => [r.id, r]));
/** Short source line. Every id must exist; tests fail the build otherwise. */
export function Refs({ ids }: { ids: string[] }) {
  const { tr } = useI18n(); const list = ids.map((i) => refById.get(i)).filter((r): r is Reference => !!r);
  if (!list.length) return null;
  return <p className="small muted">{tr('Sources: ', 'Источники: ')}{list.map((r, i) => <span key={r.id}>{i > 0 && '; '}<a href={r.url} target="_blank" rel="noopener noreferrer">{r.source.length < 42 ? r.source : r.title.slice(0, 40)}, {r.year}</a></span>)}</p>;
}

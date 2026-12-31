import type { GuideTopic } from '../content/types';
import { useI18n } from '../lib/i18n';
import { Refs } from './Refs';
import { Fold, GradeTag } from './ui';
export function Guide({ topics, open }: { topics: GuideTopic[]; open?: string }) {
  const { t } = useI18n();
  return <div>{topics.map((g) => <Fold key={g.id} title={t(g.title)} open={g.id === open}><p>{t(g.lead)}</p><ul>{g.points.map((p, i) => <li key={i}>{t(p)}</li>)}</ul><p className="small"><GradeTag grade={g.grade} /></p><p className="small muted">{t(g.basis)}</p><Refs ids={g.refs} /></Fold>)}</div>;
}

import { useMemo, useState } from 'react';
import { Dialog, Empty } from '../components/ui';
import { activities } from '../content/activities';
import { ergonomics } from '../content/ergonomics';
import { evidence } from '../content/evidence';
import { exercises } from '../content/exercises';
import { glossary } from '../content/glossary';
import { sleepGuide } from '../content/sleep';
import { treatments } from '../content/treatments';
import type { T } from '../content/types';
import { flags } from '../content/warnings';
import { useI18n } from '../lib/i18n';
import { href } from '../lib/router';
import { videos } from './Videos';
interface Hit { to: string; title: string; group: T; hay: string }
const h = (to: string, title: T | string, group: T, ...more: (T | string)[]): Hit => ({ to, title: '', group, hay: [title, ...more].map((x) => (typeof x === 'string' ? x : `${x.en} ${x.ru}`)).join(' ').toLowerCase() });
export function SearchDialog({ onClose }: { onClose: () => void }) {
  const { t, tr } = useI18n(); const [q, setQ] = useState('');
  const index = useMemo<Hit[]>(() => { const add = (to: string, title: T | string, g: T, ...m: (T | string)[]) => ({ ...h(to, title, g, ...m), title: t(title) }); return [
    ...flags.map((f) => add('warning', f.short, { en: 'Warning sign', ru: 'Тревожный признак' }, f.text)), ...exercises.map((e) => add(`exercises/${e.id}`, e.name, { en: 'Exercise', ru: 'Упражнение' }, e.muscles, e.purpose)), ...activities.map((a) => add(`activities/${a.id}`, a.name, { en: 'Activity', ru: 'Повседневное' }, a.summary)),
    ...glossary.map((g) => add(`glossary/${g.id}`, g.term, { en: 'Term', ru: 'Термин' }, ...(g.also ?? []))), ...treatments.map((x) => add('treatments', x.name, { en: 'Treatment', ru: 'Лечение' }, x.what)), ...evidence.map((e) => add('evidence', e.claim, { en: 'Evidence', ru: 'Доказательства' })), ...ergonomics.map((g) => add('desk', g.title, { en: 'Workstation', ru: 'Рабочее место' }, g.lead)), ...sleepGuide.map((g) => add('sleep', g.title, { en: 'Sleep', ru: 'Сон' }, g.lead)), ...videos.map((v) => add(`videos/${v.id}`, v.title, { en: 'Video', ru: 'Видео' }, v.channel, v.why))]; }, [t]);
  const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean); const hits = words.length ? index.filter((x) => words.every((w) => x.hay.includes(w))).sort((a, b) => Number(b.title.toLowerCase().startsWith(words[0])) - Number(a.title.toLowerCase().startsWith(words[0]))).slice(0, 40) : [];
  return <Dialog title={tr('Search', 'Поиск')} onClose={onClose}><div className="stack"><label className="sr" htmlFor="gs">{tr('Search everything', 'Поиск по приложению')}</label><input id="gs" autoFocus type="search" className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr('Exercise, term, symptom', 'Упражнение, термин, симптом')} />
    <p className="small muted" role="status">{words.length ? tr(`${hits.length} results`, `Найдено: ${hits.length}`) : tr('Searches the guides in English and Russian. Your diary is not included.', 'Ищет по справочникам на русском и английском. Дневник в поиск не входит.')}</p>
    {hits.length > 0 ? <ul className="list">{hits.map((x, i) => <li key={i}><a className="item" href={href(x.to)} onClick={onClose}><span className="grow">{x.title}</span><span className="muted small nowrap">{t(x.group)}</span></a></li>)}</ul> : words.length > 0 && <Empty title={tr('No match', 'Ничего не найдено')} text={tr('Try one shorter word.', 'Попробуйте одно короткое слово.')} />}</div></Dialog>;
}

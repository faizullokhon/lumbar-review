import { Check, ChevronDown, ChevronUp, Heart, Lock, Minus, Play, Plus, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Figure } from '../components/Figure';
import { Refs } from '../components/Refs';
import { Tabs } from '../components/Tabs';
import { Btn, Dialog, Empty, Head, IconBtn, LinkBtn, Notice, Section } from '../components/ui';
import { exercises } from '../content/exercises';
import type { Dose, Exercise, T, Video } from '../content/types';
import videosJson from '../content/videos.json';
import { afterStop } from '../content/warnings';
import { useI18n } from '../lib/i18n';
import { categoryWords, equipmentWords } from '../lib/labels';
import { href } from '../lib/router';
import { saveSettings, toast, useStore } from '../lib/store';

export const byId = new Map(exercises.map((e) => [e.id, e]));
export function doseText(d: Dose, tr: (e: string, r: string) => string) {
  const side = d.perSide ? tr(' each side', ' на каждую сторону') : '';
  if (d.kind === 'time') { const m = d.seconds ?? 60; const l = m >= 60 ? `${Math.round(m / 6) / 10} ${tr('min', 'мин')}` : `${m} ${tr('s', 'с')}`; return d.sets > 1 ? `${d.sets} × ${l}${side}` : `${l}${side}`; }
  if (d.kind === 'hold') return `${d.sets > 1 ? `${d.sets} × ` : ''}${d.reps ?? 1} ${tr(`holds of ${d.holdSec} s`, `удерж. по ${d.holdSec} с`)}${side}`;
  return `${d.sets} × ${d.reps}${side}`;
}
const levelName: T[] = [{ en: 'Gentle', ru: 'Лёгкий' }, { en: 'Moderate', ru: 'Средний' }, { en: 'Demanding', ru: 'Сложный' }];
export const isLocked = (e: Exercise, approved: string[]) => e.needsAssessment && !approved.includes(e.id);

function PlanButton({ e, small }: { e: Exercise; small?: boolean }) {
  const { tr } = useI18n(); const { plan, approved } = useStore((s) => s.settings); const [ask, setAsk] = useState(false); const inPlan = plan.includes(e.id); const locked = isLocked(e, approved);
  const flip = () => { if (inPlan) return void saveSettings({ plan: plan.filter((x) => x !== e.id) }); if (locked) return setAsk(true); void saveSettings({ plan: [...plan, e.id] }); if (!small) toast(tr('Added to your session.', 'Добавлено в тренировку.')); };
  return <>{small ? <IconBtn label={inPlan ? tr('Remove from session', 'Убрать из тренировки') : tr('Add to session', 'Добавить в тренировку')} pressed={inPlan} onClick={flip}>{inPlan ? <Check size={20} /> : locked ? <Lock size={18} /> : <Plus size={20} />}</IconBtn>
    : <Btn kind={inPlan ? '' : 'primary'} onClick={flip}>{inPlan ? <Minus size={18} /> : locked ? <Lock size={18} /> : <Plus size={18} />}{inPlan ? tr('Remove from session', 'Убрать из тренировки') : tr('Add to session', 'Добавить в тренировку')}</Btn>}
    {ask && <Dialog title={tr('Ask first about this one', 'Об этом упражнении сначала спросите')} onClose={() => setAsk(false)}><div className="stack"><p>{tr('This movement suits some backs and irritates others. An examination is the way to know which. Mark it approved only if a clinician who examined you agreed to it.', 'Одним это движение подходит, у других усиливает симптомы. Понять это можно на осмотре. Отметьте как разрешённое, только если с ним согласился врач или физиотерапевт, который вас осматривал.')}</p>
      <div className="row"><Btn kind="primary" onClick={() => { void saveSettings({ approved: [...approved, e.id], plan: [...plan, e.id] }); setAsk(false); toast(tr('Marked as approved and added.', 'Отмечено как разрешённое и добавлено.')); }}><ShieldCheck size={18} />{tr('My clinician approved it', 'Специалист разрешил')}</Btn><Btn onClick={() => setAsk(false)}>{tr('Not yet', 'Пока нет')}</Btn></div></div></Dialog>}</>;
}
function Card({ e }: { e: Exercise }) {
  const { lang, t, tr } = useI18n();
  return <li><a className="ex" href={href(`exercises/${e.id}`)}><span className="plate"><Figure pose={e.pose} static lang={lang} /></span><span className="strong">{t(e.name)}</span></a><div className="row between" style={{ flexWrap: 'nowrap' }}><span className="muted small">{doseText(e.dose, tr)}{e.needsAssessment && `, ${tr('ask first', 'сначала спросить')}`}</span><PlanButton e={e} small /></div></li>;
}
function Library() {
  const { t, tr } = useI18n(); const s = useStore((x) => x.settings); const [cat, setCat] = useState('all'); const [q, setQ] = useState('');
  const cats = [...new Set(exercises.map((e) => e.category))];
  const list = exercises.filter((e) => (cat === 'all' || (cat === 'desk' ? e.quiet : cat === 'saved' ? s.favourites.includes(e.id) : cat === 'approved' ? s.approved.includes(e.id) : cat === 'nokit' ? e.equipment.every((x) => ['none', 'mat', 'wall', 'chair'].includes(x)) && !e.needsAssessment : e.category === cat)) && (!q || `${e.name.en} ${e.name.ru} ${e.muscles.en} ${e.muscles.ru}`.toLowerCase().includes(q.toLowerCase())));
  const chips: [string, string][] = [['all', tr('All', 'Все')], ['nokit', tr('Start here', 'С чего начать')], ['desk', tr('At the desk', 'За столом')], ...cats.map((c) => [c, t(categoryWords[c])] as [string, string]), ['saved', tr('Saved', 'Избранное')], ['approved', tr('Approved', 'Разрешённые')]];
  return <div className="stack"><label className="sr" htmlFor="exq">{tr('Search exercises', 'Поиск упражнений')}</label><input id="exq" type="search" className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr('Search by name or muscle', 'Название или мышца')} />
    <div className="chips" role="group" aria-label={tr('Filter', 'Фильтр')}>{chips.map(([k, l]) => <button key={k} type="button" className="chip" aria-pressed={cat === k} onClick={() => setCat(k)}>{l}</button>)}</div>
    <p className="small muted" aria-live="polite">{tr(`${list.length} of ${exercises.length} exercises`, `Упражнений: ${list.length} из ${exercises.length}`)}</p>
    {list.length ? <ul className="ex-grid">{list.map((e) => <Card key={e.id} e={e} />)}</ul> : <Empty title={tr('Nothing here', 'Здесь пусто')} text={cat === 'saved' ? tr('Tap the heart on an exercise to keep it here.', 'Нажмите на сердечко у упражнения, чтобы сохранить его.') : cat === 'approved' ? tr('Exercises your clinician agreed to will appear here.', 'Здесь появятся упражнения, которые разрешил специалист.') : tr('Try a shorter word.', 'Попробуйте слово короче.')} />}</div>;
}
export const starter = ['cat-camel', 'glute-bridge', 'bird-dog'];
function MySession() {
  const { t, tr } = useI18n(); const s = useStore((x) => x.settings); const list = s.plan.map((i) => byId.get(i)).filter((e): e is Exercise => !!e); const move = (i: number, d: number) => { const p = [...s.plan]; [p[i], p[i + d]] = [p[i + d], p[i]]; void saveSettings({ plan: p }); };
  if (!list.length) return <Empty title={tr('Your session is empty', 'Тренировка пока пустая')} text={tr('Two or three movements are enough to begin. This starter set needs only a mat and no equipment. It is a general example, so keep whatever already helps you.', 'Для начала хватит двух-трёх движений. Для этого набора нужен только коврик. Это общий пример, сохраняйте то, что вам уже помогает.')}><Btn kind="primary" onClick={() => saveSettings({ plan: starter })}>{tr('Use the starter set', 'Взять стартовый набор')}</Btn><LinkBtn to="exercises">{tr('Choose my own', 'Выбрать самому')}</LinkBtn></Empty>;
  return <div className="stack"><p>{tr('About', 'Примерно')} <strong>{list.reduce((n, e) => n + e.minutes, 0)} {tr('min', 'мин')}</strong>. {s.restrictions && <>{tr('Your clinician said:', 'Рекомендации специалиста:')} <span className="private">{s.restrictions}</span></>}</p>
    <ul className="list">{list.map((e, i) => <li key={e.id}><div className="item"><a className="grow" href={href(`exercises/${e.id}`)} style={{ color: 'inherit', textDecoration: 'none' }}><span className="strong">{t(e.name)}</span><span className="muted small" style={{ display: 'block' }}>{doseText(e.dose, tr)}</span></a>
      <IconBtn label={tr(`Move ${t(e.name)} up`, `Выше: ${t(e.name)}`)} disabled={i === 0} onClick={() => move(i, -1)}><ChevronUp size={20} /></IconBtn><IconBtn label={tr(`Move ${t(e.name)} down`, `Ниже: ${t(e.name)}`)} disabled={i === list.length - 1} onClick={() => move(i, 1)}><ChevronDown size={20} /></IconBtn><PlanButton e={e} small /></div></li>)}</ul>
    <div className="row"><LinkBtn to="session" kind="primary big"><Play size={20} />{tr('Start session', 'Начать тренировку')}</LinkBtn></div>
    <p className="small muted">{tr('Lumbar never raises the difficulty for you. When a movement has felt easy for two or three sessions, change one thing: a few more repetitions, or the harder version.', 'Lumbar не повышает сложность сам. Если две-три тренировки подряд легко, измените что-то одно: добавьте несколько повторов или возьмите вариант сложнее.')}</p></div>;
}
function Detail({ e }: { e: Exercise }) {
  const { lang, t, tr } = useI18n(); const s = useStore((x) => x.settings); const [play, setPlay] = useState(true); const fav = s.favourites.includes(e.id); const vids = useMemo(() => (videosJson as Video[]).filter((v) => v.exercises.includes(e.id)), [e.id]);
  return <article><p className="small"><a href={href('exercises')}>{tr('All exercises', 'Все упражнения')}</a></p><Head title={t(e.name)} lead={t(e.purpose)} />
    {isLocked(e, s.approved) && <div style={{ marginBottom: 20 }}><Notice kind="warn"><p><strong>{tr('Ask a clinician first.', 'Сначала спросите специалиста.')}</strong> {t(e.caution)}</p></Notice></div>}
    <div className="split"><div className="stack"><div className="plate"><Figure pose={e.pose} playing={play} lang={lang} /></div><div className="row"><Btn kind="quiet" onClick={() => setPlay(!play)}>{play ? tr('Pause the drawing', 'Остановить рисунок') : tr('Play the drawing', 'Запустить рисунок')}</Btn></div>
      <div className="row"><PlanButton e={e} />{!isLocked(e, s.approved) && <LinkBtn to={`session?one=${e.id}`}><Play size={18} />{tr('Do it now', 'Сделать сейчас')}</LinkBtn>}<IconBtn label={fav ? tr('Remove from saved', 'Убрать из избранного') : tr('Save', 'В избранное')} pressed={fav} onClick={() => saveSettings({ favourites: fav ? s.favourites.filter((x) => x !== e.id) : [...s.favourites, e.id] })}><Heart size={21} fill={fav ? 'currentColor' : 'none'} /></IconBtn></div>
      {e.needsAssessment && s.approved.includes(e.id) && <p className="row small"><ShieldCheck size={18} aria-hidden />{tr('You marked this as approved by your clinician.', 'Вы отметили, что специалист это разрешил.')} <button type="button" className="linkish" onClick={() => saveSettings({ approved: s.approved.filter((x) => x !== e.id), plan: s.plan.filter((x) => x !== e.id) })}>{tr('Undo', 'Отменить')}</button></p>}</div>
      <div className="stack"><dl className="facts"><div><dt>{tr('Start with', 'Начните с')}</dt><dd>{doseText(e.dose, tr)}</dd></div><div><dt>{tr('Takes about', 'Займёт около')}</dt><dd>{e.minutes} {tr('min', 'мин')}</dd></div><div><dt>{tr('Effort', 'Нагрузка')}</dt><dd>{t(levelName[e.level - 1])}</dd></div><div><dt>{tr('You need', 'Понадобится')}</dt><dd>{e.equipment.map((x) => t(equipmentWords[x])).join(', ')}</dd></div><div><dt>{tr('Works', 'Работают')}</dt><dd>{t(e.muscles)}</dd></div></dl><p className="small muted">{t(e.doseNote)}</p></div></div>
    <div className="split"><Section title={tr('How to do it', 'Как выполнять')}><p style={{ marginBottom: 12 }}>{t(e.setup)}</p><ol>{e.steps.map((x, i) => <li key={i}>{t(x)}</li>)}</ol><p style={{ marginTop: 12 }}><strong>{tr('Breathing:', 'Дыхание:')}</strong> {t(e.breathing)}</p></Section>
      <Section title={tr('Adjust it', 'Подберите под себя')}><dl className="stack"><div><dt className="strong">{tr('Easier', 'Проще')}</dt><dd>{t(e.easier)}</dd></div><div><dt className="strong">{tr('Harder', 'Сложнее')}</dt><dd>{t(e.harder)}</dd></div><div><dt className="strong">{tr('Common mistakes', 'Частые ошибки')}</dt><dd><ul>{e.mistakes.map((x, i) => <li key={i}>{t(x)}</li>)}</ul></dd></div></dl></Section></div>
    <Section title={tr('Safety', 'Безопасность')}><div className="stack"><Notice kind="danger"><p><strong>{tr('Stop if:', 'Остановитесь, если:')}</strong> {t(e.stop)} {t(afterStop)} <a href={href('warning')}>{tr('Warning signs', 'Тревожные признаки')}</a></p></Notice><p><strong>{tr('Take care:', 'Осторожно:')}</strong> {t(e.caution)}</p></div></Section>
    <Section title={tr('What the evidence says', 'Что говорят исследования')}><p>{t(e.evidenceNote)}</p><Refs ids={e.refs} /></Section>
    {vids.length > 0 && <Section title={tr('Watch it', 'Посмотреть')}><ul className="list">{vids.map((v) => <li key={v.id}><a className="item" href={href(`videos/${v.id}`)}><Play size={20} aria-hidden /><span className="grow"><span className="strong">{v.title}</span><span className="muted small" style={{ display: 'block' }}>{v.channel}</span></span></a></li>)}</ul></Section>}
  </article>;
}
export function Exercises({ id }: { id: string }) {
  const { tr } = useI18n(); const e = byId.get(id); if (e) return <Detail key={e.id} e={e} />;
  if (id && id !== 'mine') return <Empty title={tr('Exercise not found', 'Упражнение не найдено')} text={tr('It may have been renamed.', 'Возможно, его переименовали.')}><LinkBtn to="exercises" kind="primary">{tr('All exercises', 'Все упражнения')}</LinkBtn></Empty>;
  return <div><Head title={tr('Exercises', 'Упражнения')} lead={tr('No single exercise has been shown to be best for a disc protrusion. The useful one is the one you tolerate and keep doing.', 'Ни одно упражнение не признано лучшим при протрузии. Полезно то, которое вы хорошо переносите и продолжаете делать.')} />
    <Tabs base="exercises" current={id} label={tr('Exercise sections', 'Разделы упражнений')} items={[['', tr('Library', 'Библиотека')], ['mine', tr('My session', 'Моя тренировка')]]} />{id === 'mine' ? <MySession /> : <Library />}</div>;
}

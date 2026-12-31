import { ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { BodyMap, spots } from '../components/BodyMap';
import { Tabs } from '../components/Tabs';
import { Area, Btn, Chips, Dialog, Empty, Fold, Head, IconBtn, LinkBtn, Notice, Scale, Section, Switch, Text } from '../components/ui';
import { flags } from '../content/warnings';
import { useI18n } from '../lib/i18n';
import { activityWords, momentName, reachWords, sideWords } from '../lib/labels';
import { uid, type CheckIn, type CheckMoment, type Questionnaire } from '../lib/model';
import { go, href, useRoute } from '../lib/router';
import { entryDay } from '../lib/day';
import { phase, trackingDay } from '../lib/shift';
import { functionScore, suggestions } from '../lib/rmdq';
import { reportSign, withdrawSign } from '../lib/safety';
import { put, remove, toast, useStore } from '../lib/store';
import { addDays, clock, diffDays, formatDate, toKey, weekday } from '../lib/time';
import { dayShort } from '../lib/labels';

function Form({ existing, onDone }: { existing?: CheckIn; onDone?: () => void }) {
  const { t, tr } = useI18n(); const s = useStore((x) => x); const route = useRoute();
  const guess = (): CheckMoment => { const q = route.query.get('moment') as CheckMoment | null; if (q && q in momentName) return q; const p = phase(Date.now(), s.settings, s.shifts); return p === 'shift' ? 'during' : p === 'after' ? 'after' : p === 'before' ? (s.checkins.some((c) => c.day === trackingDay(Date.now(), s.settings)) ? 'before' : 'waking') : 'other'; };
  const [c, set] = useState<CheckIn>(() => existing ?? { id: uid(), at: Date.now(), day: entryDay(), moment: guess(), back: -1, leg: -1, side: null, stiffness: null, numb: false, tingling: false, weak: false, spots: [], legReach: '', better: [], worse: [], sitTolerance: null, walkTolerance: null, limits: '', note: '', flags: [] });
  const up = (p: Partial<CheckIn>) => set((x) => ({ ...x, ...p })); const [warn, setWarn] = useState<string | null>(null);
  const ready = c.back >= 0 && c.leg >= 0; const num = (v: string) => (v === '' ? null : Math.max(0, Math.min(600, Math.round(Number(v) || 0))));
  /** Signs this form put on the list, or that the edited entry held. Only these may be taken off again from here. */
  const mine = useRef(new Set(existing?.flags ?? [])); const report = (id: string) => { if (reportSign(id)) mine.current.add(id); }; const withdraw = (id: string) => { if (mine.current.delete(id)) void withdrawSign(id); };
  const setFlags = (f: string[]) => { up({ flags: f }); c.flags.filter((x) => !f.includes(x)).forEach(withdraw); const added = f.find((x) => !c.flags.includes(x)); if (added && flags.find((x) => x.id === added)?.tier !== 'routine') { report(added); setWarn(added); } };
  /** An answer that is itself a warning sign is recorded as one, so it cannot slip past in the details. */
  const raise = (id: string, p: Partial<CheckIn>) => { up({ ...p, flags: [...new Set([...c.flags, id])] }); report(id); setWarn(id); };
  const drop = (id: string, p: Partial<CheckIn>) => { up({ ...p, flags: c.flags.filter((x) => x !== id) }); withdraw(id); };
  const undoOf: Record<string, Partial<CheckIn>> = { 'both-legs': c.side === 'both' ? { side: null } : {}, 'numb-new': { numb: false }, weakness: { weak: false } };
  const see = () => { if (ready) save(); else go('warning'); };
  const save = () => {
    const clean: CheckIn = { ...c, side: c.leg > 0 ? c.side : null, legReach: c.leg > 0 ? c.legReach : '' };
    void put('checkins', clean); toast(existing ? tr('Entry updated.', 'Запись обновлена.') : tr('Saved. Thank you for checking in.', 'Сохранено. Спасибо за отметку.'), existing ? undefined : () => { void remove('checkins', clean.id); });
    if (clean.flags.some((f) => flags.find((x) => x.id === f)?.tier !== 'routine')) go('warning'); else if (onDone) onDone(); else go('today');
  };
  const w = flags.find((x) => x.id === warn);
  return <div className="stack" style={{ '--gap': '24px' } as React.CSSProperties}>
    <Chips single label={tr('When', 'Когда')} value={[c.moment]} onChange={(v) => v[0] && up({ moment: v[0] })} options={(Object.keys(momentName) as CheckMoment[]).map((k) => [k, t(momentName[k])])} />
    <Scale label={tr('Low back pain right now', 'Боль в пояснице сейчас')} value={c.back < 0 ? null : c.back} onChange={(back) => up({ back })} low={tr('none', 'нет')} high={tr('worst imaginable', 'худшая возможная')} />
    <Scale label={tr('Leg pain right now', 'Боль в ноге сейчас')} value={c.leg < 0 ? null : c.leg} onChange={(leg) => up({ leg })} low={tr('none', 'нет')} high={tr('worst imaginable', 'худшая возможная')} />
    {c.leg > 0 && <div className="two"><Chips single label={tr('Which leg', 'Какая нога')} value={c.side ? [c.side as 'left'] : []} onChange={(v) => (v[0] === 'both' ? raise('both-legs', { side: 'both' }) : c.side === 'both' ? drop('both-legs', { side: v[0] ?? null }) : up({ side: v[0] ?? null }))} options={sideWords.map(([k, l]) => [k, t(l)])} />
      <Chips single label={tr('How far down it goes', 'Докуда доходит')} value={c.legReach ? [c.legReach] : []} onChange={(v) => up({ legReach: v[0] ?? '' })} options={reachWords.map(([k, l]) => [k, t(l)])} /></div>}
    <Fold title={tr('Is anything new or unusual?', 'Есть что-то новое или необычное?')} open={c.flags.length > 0}><p className="muted">{tr('Tap anything that is true now. If nothing fits, leave it.', 'Отметьте то, что есть сейчас. Если ничего не подходит, пропустите.')}</p>
      <Chips label={tr('Warning signs', 'Тревожные признаки')} value={c.flags} onChange={setFlags} options={flags.filter((f) => f.tier !== 'routine').map((f) => [f.id, t(f.short)])} /></Fold>
    <Fold title={tr('Add more detail (optional)', 'Подробнее (необязательно)')} open={!!existing && (c.spots.length > 0 || !!c.note)}><div className="stack" style={{ '--gap': '24px' } as React.CSSProperties}>
      <div className="field"><span className="label">{tr('Where is it? Left and right are your own.', 'Где болит? Лево и право считаются от вас.')}</span><BodyMap value={c.spots} onChange={(v) => up({ spots: v })} /></div>
      <Scale label={tr('Stiffness', 'Скованность')} value={c.stiffness} onChange={(stiffness) => up({ stiffness })} low={tr('none', 'нет')} high={tr('very stiff', 'очень сильная')} />
      <div><Switch label={tr('Tingling or pins and needles', 'Покалывание, мурашки')} checked={c.tingling} onChange={(tingling) => up({ tingling })} /><Switch label={tr('Numb patch', 'Онемевший участок')} checked={c.numb} onChange={(numb) => (numb ? raise('numb-new', { numb }) : drop('numb-new', { numb }))} /><Switch label={tr('Weak leg or foot', 'Слабость в ноге или стопе')} checked={c.weak} onChange={(weak) => (weak ? raise('weakness', { weak }) : drop('weakness', { weak }))} /></div>
      <Chips label={tr('What eased it', 'Что облегчало')} value={c.better} onChange={(better) => up({ better })} options={activityWords.map(([k, l]) => [k, t(l)])} />
      <Chips label={tr('What set it off', 'Что усиливало')} value={c.worse} onChange={(worse) => up({ worse })} options={activityWords.map(([k, l]) => [k, t(l)])} />
      <div className="two"><Text label={tr('Comfortable sitting, minutes', 'Комфортно сидеть, минут')} type="number" inputMode="numeric" min={0} max={600} value={c.sitTolerance ?? ''} onChange={(v) => up({ sitTolerance: num(v) })} /><Text label={tr('Comfortable walking, minutes', 'Комфортно ходить, минут')} type="number" inputMode="numeric" min={0} max={600} value={c.walkTolerance ?? ''} onChange={(v) => up({ walkTolerance: num(v) })} /></div>
      <Text label={tr('What was hard to do', 'Что было трудно делать')} value={c.limits} maxLength={300} onChange={(limits) => up({ limits })} /><Area label={tr('Note', 'Заметка')} value={c.note} onChange={(note) => up({ note })} /></div></Fold>
    <div className="row"><Btn kind="primary big" disabled={!ready} onClick={save}>{tr('Save', 'Сохранить')}</Btn>{!ready && <span className="muted small">{tr('Choose a number for back and leg. Zero is a useful answer.', 'Выберите число для спины и ноги. Ноль тоже полезный ответ.')}</span>}</div>
    <p className="small muted">{tr('This is a diary. It cannot tell you what is causing a symptom.', 'Это дневник. Он не определяет причину симптома.')}</p>
    {w && <Dialog title={w.tier === 'emergency' ? tr('This needs emergency care', 'Нужна экстренная помощь') : tr('Get this checked today', 'Это нужно проверить сегодня')} onClose={() => setWarn(null)}><div className="stack"><Notice kind="danger"><p className="strong">{t(w.text)}</p></Notice>
      <p>{w.tier === 'emergency' ? tr('If this is new for you, go to an emergency department now or call an ambulance. Do not wait for the end of the shift and do not drive yourself.', 'Если это появилось недавно, поезжайте в приёмное отделение сейчас или вызовите скорую. Не ждите конца смены и не ведите машину сами.') : tr('Contact a doctor today, or go to urgent care if you cannot reach one. Pause exercises until you have been examined.', 'Свяжитесь с врачом сегодня, а если не получается, обратитесь в неотложную помощь. До осмотра приостановите упражнения.')}</p>
      <div className="row"><Btn kind="danger primary" onClick={see}>{ready ? tr('Save and see what to do', 'Сохранить и узнать, что делать') : tr('See what to do', 'Что делать')}</Btn>{(w.tier === 'urgent' || w.id === 'both-legs') && <Btn onClick={() => { drop(w.id, {}); setWarn(null); }}>{tr('Not new, a doctor has checked it', 'Не новое, врач это уже смотрел')}</Btn>}<Btn onClick={() => { drop(w.id, undoOf[w.id] ?? {}); setWarn(null); }}>{tr('I tapped this by mistake', 'Нажато по ошибке')}</Btn></div></div></Dialog>}
  </div>;
}
function HistoryList() {
  const { lang, t, tr } = useI18n(); const list = useStore((s) => s.checkins); const settings = useStore((s) => s.settings); const today = trackingDay(Date.now(), settings);
  const [month, setMonth] = useState(today.slice(0, 7)); const [edit, setEdit] = useState<CheckIn | null>(null);
  const [y, m] = month.split('-').map(Number); const first = toKey(y, m, 1), next = m === 12 ? toKey(y + 1, 1, 1) : toKey(y, m + 1, 1), count = diffDays(first, next), lead = weekday(first) - 1;
  const byDay = useMemo(() => { const x = new Map<string, CheckIn[]>(); for (const c of list) x.set(c.day, [...(x.get(c.day) ?? []), c]); return x; }, [list]); const [sel, setSel] = useState(today);
  const step = (n: number) => { const d = new Date(Date.UTC(y, m - 1 + n, 1)); setMonth(`${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`); };
  const worst = (k: string) => { const c = byDay.get(k); return c ? Math.max(...c.map((x) => Math.max(x.back, x.leg))) : null; };
  if (!list.length) return <Empty title={tr('No entries yet', 'Записей пока нет')} text={tr('Check in once or twice a day and a calendar builds up here.', 'Отмечайтесь один-два раза в день, и здесь появится календарь.')}><LinkBtn to="check" kind="primary">{tr('Check in now', 'Отметиться')}</LinkBtn></Empty>;
  const rows = (byDay.get(sel) ?? []).sort((a, b) => a.at - b.at);
  return <div className="split"><div className="stack">
    <div className="row between"><IconBtn label={tr('Previous month', 'Предыдущий месяц')} onClick={() => step(-1)}><ChevronLeft /></IconBtn><h2>{new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(y, m - 1, 1))}</h2><IconBtn label={tr('Next month', 'Следующий месяц')} disabled={month >= today.slice(0, 7)} onClick={() => step(1)}><ChevronRight /></IconBtn></div>
    <div className="cal">{dayShort.map((d, i) => <span key={i} className="small muted" style={{ textAlign: 'center' }}>{t(d)}</span>)}{Array.from({ length: lead }, (_, i) => <span key={`e${i}`} />)}
      {Array.from({ length: count }, (_, i) => { const k = addDays(first, i), v = worst(k); return <button type="button" key={k} disabled={k > today} aria-pressed={k === sel} onClick={() => setSel(k)} className="cal-day" style={v === null ? undefined : { background: `color-mix(in srgb, var(--disc) ${10 + v * 7}%, var(--surface))` }}><span>{i + 1}</span>{v !== null ? <strong className="private">{v}<span className="sr"> {tr('highest score', 'максимальный балл')}</span></strong> : <span className="sr"> {tr('no entry', 'нет записи')}</span>}</button>; })}</div>
    <p className="small muted">{tr('The number is the highest back or leg score that day. Empty means not recorded.', 'Число: самый высокий балл за день, спина или нога. Пусто: записи нет.')}</p></div>
    <div className="stack"><h2>{formatDate(sel, lang, 'weekday')}</h2>{rows.length ? <ul className="list">{rows.map((c) => <li key={c.id}><div className="item" style={{ alignItems: 'flex-start' }}><div className="grow private"><p className="strong">{t(momentName[c.moment])}, {clock(c.at, settings.tz)}</p><p>{tr('Back', 'Спина')} {c.back}, {tr('leg', 'нога')} {c.leg}{c.side && ` (${t(sideWords.find(([k]) => k === c.side)?.[1] ?? c.side)})`}{c.legReach && c.legReach !== 'none' && `, ${t(reachWords.find(([k]) => k === c.legReach)![1]).toLowerCase()}`}</p>
      <p className="small muted">{[...spots.filter((x) => c.spots.includes(x.id)).map((x) => t(x.name)), c.tingling && tr('tingling', 'покалывание'), c.numb && tr('numbness', 'онемение'), c.weak && tr('weakness', 'слабость'), ...c.flags.map((f) => t(flags.find((x) => x.id === f)?.short ?? f)), c.note].filter(Boolean).join('. ')}</p></div>
      <Btn kind="quiet" onClick={() => setEdit(c)}>{tr('Edit', 'Изменить')}</Btn><IconBtn label={tr('Delete entry', 'Удалить запись')} onClick={() => { void remove('checkins', c.id); toast(tr('Entry deleted.', 'Запись удалена.'), () => { void put('checkins', c); }); }}><Trash2 size={19} /></IconBtn></div></li>)}</ul> : <p className="muted">{tr('Nothing recorded on this day.', 'В этот день записей нет.')}</p>}</div>
    {edit && <Dialog title={tr('Edit entry', 'Изменить запись')} onClose={() => setEdit(null)}><Form existing={edit} onDone={() => setEdit(null)} /></Dialog>}</div>;
}
function FunctionCheck() {
  const { lang, t, tr } = useI18n(); const questionnaires = useStore((s) => s.questionnaires); const mine = questionnaires.filter((q) => q.tool === 'psfs').sort((a, b) => b.at - a.at); const last = mine[0];
  const [labels, setLabels] = useState<string[]>(last?.labels ?? ['', '', '']); const [vals, setVals] = useState<(number | null)[]>(labels.map(() => null)); const rows = labels.map((l, i) => [l.trim(), vals[i]] as const).filter(([l]) => l); const ok = rows.length > 0 && rows.every(([, v]) => v !== null);
  const save = () => { const a = rows.map(([, v]) => v as number); const q: Questionnaire = { id: uid(), at: Date.now(), day: entryDay(), tool: 'psfs', labels: rows.map(([l]) => l), answers: a, score: functionScore(a) }; void put('questionnaires', q); setVals(labels.map(() => null)); toast(tr('Saved. Repeat it in about two weeks.', 'Сохранено. Повторите примерно через две недели.')); };
  return <div className="stack" style={{ '--gap': '20px' } as React.CSSProperties}><p>{tr('Name up to three things your back makes hard, then rate each one. What you can do often changes before pain does, and it is what a clinician will ask about.', 'Назовите до трёх дел, которым мешает спина, и оцените каждое. Возможности часто меняются раньше, чем боль, и именно о них спросит врач.')}</p>
    {labels.map((l, i) => <div key={i} className="panel stack"><Text label={tr(`Activity ${i + 1}`, `Дело ${i + 1}`)} value={l} maxLength={80} onChange={(v) => setLabels(labels.map((x, j) => (j === i ? v : x)))} />{!l && <div className="chips">{suggestions.filter((x) => !labels.includes(t(x))).slice(i * 2, i * 2 + 2).map((x) => <button key={x.en} type="button" className="chip" onClick={() => setLabels(labels.map((y, j) => (j === i ? t(x) : y)))}>{t(x)}</button>)}</div>}
      {l.trim() && <Scale label={tr('How well can you do it today?', 'Насколько хорошо получается сегодня?')} value={vals[i]} onChange={(v) => setVals(vals.map((x, j) => (j === i ? v : x)))} low={tr('unable', 'не могу')} high={tr('as before the problem', 'как до проблемы')} />}</div>)}
    <div className="row"><Btn kind="primary" disabled={!ok} onClick={save}>{tr('Save', 'Сохранить')}</Btn></div>
    {mine.length > 0 && <Section title={tr('Earlier results', 'Прошлые результаты')}><ul className="list">{mine.map((q) => <li key={q.id}><div className="item"><span className="grow private"><span className="strong">{q.score} / 10</span> <span className="muted small">{q.labels?.map((x, i) => `${x}: ${q.answers[i]}`).join(', ')}</span></span><span className="muted small nowrap">{formatDate(q.day, lang, 'short')}</span><IconBtn label={tr('Delete result', 'Удалить результат')} onClick={() => { void remove('questionnaires', q.id); toast(tr('Deleted.', 'Удалено.'), () => { void put('questionnaires', q); }); }}><Trash2 size={18} /></IconBtn></div></li>)}</ul><p className="small muted">{tr('A higher score means doing better. A change of about 2 points is usually treated as meaningful; your clinician can put it in context.', 'Чем выше балл, тем лучше. Заметным обычно считают изменение примерно на 2 балла, врач поможет его оценить.')}</p></Section>}</div>;
}
function Meds() {
  const { lang, tr } = useI18n(); const { meds, settings } = useStore((s) => s); const [name, setName] = useState(''); const [dose, setDose] = useState(''); const [note, setNote] = useState(''); const list = [...meds].sort((a, b) => b.at - a.at).slice(0, 100);
  return <div className="stack"><p>{tr('A plain log of what you took, to show your doctor. Lumbar gives no advice on medicines or doses.', 'Простой список того, что вы принимали, чтобы показать врачу. Lumbar не советует лекарства и дозы.')}</p>
    <form className="stack panel" onSubmit={(e) => { e.preventDefault(); if (!name.trim()) return; void put('meds', { id: uid(), at: Date.now(), day: entryDay(), name: name.trim(), dose: dose.trim(), note: note.trim() }); setName(''); setDose(''); setNote(''); toast(tr('Logged.', 'Записано.')); }}>
      <div className="two"><Text label={tr('Medicine', 'Лекарство')} value={name} maxLength={80} onChange={setName} /><Text label={tr('Amount, as on the pack', 'Количество, как на упаковке')} value={dose} maxLength={60} onChange={setDose} /></div><Text label={tr('Note (optional)', 'Заметка (необязательно)')} value={note} maxLength={200} onChange={setNote} /><div><Btn kind="primary" type="submit" disabled={!name.trim()}>{tr('Add', 'Добавить')}</Btn></div></form>
    {list.length ? <ul className="list">{list.map((m) => <li key={m.id}><div className="item"><span className="grow private"><span className="strong">{m.name}</span> {m.dose}<span className="muted small" style={{ display: 'block' }}>{m.note}</span></span><span className="muted small nowrap">{formatDate(m.day, lang, 'short')}, {clock(m.at, settings.tz)}</span><IconBtn label={tr(`Delete ${m.name}`, `Удалить: ${m.name}`)} onClick={() => { void remove('meds', m.id); toast(tr('Deleted.', 'Удалено.'), () => { void put('meds', m); }); }}><Trash2 size={18} /></IconBtn></div></li>)}</ul> : <p className="muted">{tr('Nothing logged.', 'Записей нет.')}</p>}</div>;
}
export function Symptoms({ id }: { id: string }) {
  const { tr } = useI18n();
  return <div><Head title={tr('How are you feeling?', 'Как самочувствие?')} />
    <Tabs base="check" current={id} label={tr('Symptom sections', 'Разделы самочувствия')} items={[['', tr('Check in', 'Отметка')], ['history', tr('Calendar', 'Календарь')], ['function', tr('What I can do', 'Что получается')], ['medicines', tr('Medicines', 'Лекарства')]]} />
    {id === 'history' ? <HistoryList /> : id === 'function' ? <FunctionCheck /> : id === 'medicines' ? <Meds /> : <div style={{ maxWidth: 680 }}><Form /></div>}
    <p className="small no-print" style={{ marginTop: 32 }}><a href={href('warning')}>{tr('Warning signs that need a doctor', 'Признаки, при которых нужен врач')}</a></p></div>;
}

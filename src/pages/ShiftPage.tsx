import { Check, Minus, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { ShiftPanel } from '../components/ShiftPanel';
import { Tabs } from '../components/Tabs';
import { Btn, Empty, Fold, Head, IconBtn, Notice, Section, Seg, Select, Switch, Text } from '../components/ui';
import { routineTemplates, type RoutinePeriod, type RoutineTemplate } from '../content/routines';
import { exercises } from '../content/exercises';
import { useI18n } from '../lib/i18n';
import { dayShort, kindHint, kindName } from '../lib/labels';
import { uid, type BreakKind, type Settings } from '../lib/model';
import { canNotify, chime, shiftActions as act, useNow } from '../lib/reminders';
import { href } from '../lib/router';
import { buildPlan, livePlan, openShift, plannedShift, posture, relevantShift, trackingDay, workedMs, shiftDay } from '../lib/shift';
import { put, saveSettings, toast, useStore } from '../lib/store';
import { addDays, clock, duration, formatDate, HOUR, hm, MIN, parseHM } from '../lib/time';
import type { T } from '../content/types';
import { Refs } from '../components/Refs';

export const periodName: Record<RoutinePeriod, T> = {
  'after-waking': { en: 'After waking', ru: 'После пробуждения' }, 'before-work': { en: 'Before work', ru: 'Перед работой' }, start: { en: 'Start of the shift', ru: 'Начало смены' }, during: { en: 'During work', ru: 'Во время работы' }, meal: { en: 'Meal break', ru: 'Перерыв на еду' },
  middle: { en: 'Middle of the shift', ru: 'Середина смены' }, final: { en: 'Final hours', ru: 'Последние часы' }, 'after-work': { en: 'After work', ru: 'После работы' }, 'before-sleep': { en: 'Before sleep', ru: 'Перед сном' }, 'day-off': { en: 'Day off', ru: 'Выходной' },
};
function Timeline() {
  const { t, tr } = useI18n(); const now = useNow(); const s = useStore((x) => x.settings); const shifts = useStore((x) => x.shifts); const open = openShift(shifts); const tz = s.tz;
  const plan = open ? { id: open.id, start: open.plannedStart, end: Math.max(open.plannedEnd, now) } : relevantShift(now, s);
  if (!plan) return <Empty title={tr('No shift planned', 'Смена не запланирована')} text={tr('Set your working days in the schedule tab.', 'Укажите рабочие дни на вкладке «График».')} />;
  const items = open ? livePlan(s, open, now) : buildPlan(s, plan.start, plan.start, plan.end);
  type Row = { at: number; hour?: number; label?: string; sub?: string; state: string; el?: React.ReactNode };
  const rows: Row[] = [];
  for (let h = plan.start, i = 0; h < plan.end; h += HOUR, i++) rows.push({ at: h, hour: i, state: h + HOUR <= now ? 'past' : h <= now ? 'now' : '' });
  open?.breaks.forEach((b) => rows.push({ at: b.at, label: t(kindName[b.kind]), sub: b.status === 'done' ? tr('done', 'сделано') : tr('skipped', 'пропущено'), state: b.status }));
  open?.pauses.forEach((p) => rows.push({ at: p.from, label: tr('Pause', 'Пауза'), sub: p.to ? duration(p.to - p.from) : tr('now', 'сейчас'), state: 'skipped' }));
  items.forEach((i) => rows.push({ at: i.at, label: i.title || t(kindName[i.kind]), sub: `${i.minutes} ${tr('min', 'мин')}`, state: 'next', el: open && i.at <= now + 5 * MIN ? <IconBtn label={tr('Mark done', 'Отметить')} onClick={() => act.done(open, i)}><Check size={20} /></IconBtn> : null }));
  rows.push({ at: plan.end, label: tr('Shift ends', 'Конец смены'), state: 'end' });
  rows.sort((a, b) => a.at - b.at || (a.hour !== undefined ? -1 : 1));
  return <div className="stack"><p className="muted">{tr('Each bone is a working hour. The discs between them are your breaks. They are counted from the last time you moved, so a late one never stacks up.', 'Каждый позвонок обозначает рабочий час, диски между ними обозначают перерывы. Отсчёт идёт от последней разминки, поэтому пропущенные не накапливаются.')}</p>
    <ol className="timeline panel">{rows.map((r, i) => <li key={i} className={`${r.hour !== undefined ? 'hour' : ''} ${r.state}`}><time>{clock(r.at, tz)}</time>{r.hour !== undefined ? <span className="body" aria-hidden /> : r.state === 'end' ? <span aria-hidden /> : <span className="disc" aria-hidden />}
      <span className="row between" style={{ flexWrap: 'nowrap' }}>{r.hour !== undefined ? <span className="muted">{tr(`Hour ${r.hour + 1}`, `Час ${r.hour + 1}`)}{r.state === 'now' && <strong style={{ color: 'var(--accent)' }}> {tr('now', 'сейчас')}</strong>}</span> : <span><span className="strong">{r.label}</span> <span className="muted small">{r.sub}</span></span>}{r.el}</span></li>)}</ol></div>;
}
function Schedule() {
  const { lang, t, tr } = useI18n(); const s = useStore((x) => x.settings); const now = Date.now(); const today = trackingDay(now, s); const save = (p: Partial<Settings>) => saveSettings(p);
  const upcoming = Array.from({ length: 14 }, (_, i) => addDays(today, i)); const same = s.shiftStart === s.shiftEnd;
  const zones = (() => { try { return Intl.supportedValuesOf('timeZone'); } catch { return [s.tz]; } })(); const device = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const [busy, setBusy] = useState(false);
  const ask = async (on: boolean) => {
    if (!on) return save({ notifications: false });
    if (!canNotify()) return toast(tr('This browser cannot show notifications.', 'Этот браузер не показывает уведомления.'));
    setBusy(true); const r = await Notification.requestPermission(); setBusy(false);
    if (r === 'granted') { await save({ notifications: true }); toast(tr('Notifications are on.', 'Уведомления включены.')); } else toast(tr('The browser blocked notifications. You can allow them in its site settings.', 'Браузер заблокировал уведомления. Разрешить можно в настройках сайта.'));
  };
  return <div>
    <section className="stack"><h2>{tr('Working hours', 'Рабочие часы')}</h2>
      <fieldset><legend>{tr('Working days', 'Рабочие дни')}</legend><div className="chips">{dayShort.map((d, i) => { const on = s.workDays.includes(i + 1); return <button type="button" key={i} className="chip" aria-pressed={on} onClick={() => save({ workDays: on ? s.workDays.filter((x) => x !== i + 1) : [...s.workDays, i + 1].sort() })}>{t(d)}</button>; })}</div><p className="small muted" style={{ marginTop: 8 }}>{tr('Pick the day a shift starts. A Saturday night shift that ends on Sunday morning belongs to Saturday.', 'Отмечайте день начала смены. Смена с субботы на воскресенье относится к субботе.')}</p></fieldset>
      <div className="two"><Text label={tr('Starts', 'Начало')} type="time" value={s.shiftStart} onChange={(v) => v && save({ shiftStart: v })} /><Text label={tr('Ends', 'Конец')} type="time" value={s.shiftEnd} onChange={(v) => v && save({ shiftEnd: v })} hint={same ? undefined : tr(`${duration((((parseHM(s.shiftEnd) - parseHM(s.shiftStart)) + 1440) % 1440) * MIN, lang)} long`, `Длительность ${duration((((parseHM(s.shiftEnd) - parseHM(s.shiftStart)) + 1440) % 1440) * MIN, lang)}`)} error={same ? tr('Start and end are the same, so this counts as 24 hours.', 'Начало и конец совпадают: это считается как 24 часа.') : null} /></div>
      <Select label={tr('Time zone of your shift', 'Часовой пояс смены')} value={s.tz} onChange={(tz) => save({ tz })} options={[...new Set([s.tz, device, ...zones])].map((z) => [z, z.replace(/_/g, ' ')])} hint={s.tz !== device ? tr(`This device is set to ${device}. Your shift follows ${s.tz}.`, `На устройстве установлен ${device}. Смена считается по ${s.tz}.`) : undefined} />
    </section>
    <Section title={tr('Breaks', 'Перерывы')} lead={tr('Every 30 minutes is the gap tested most often in office studies. Longer gaps are easier to keep on busy nights.', 'Интервал в 30 минут чаще всего проверяли в офисных исследованиях. Более длинный легче соблюдать в загруженные ночи.')}>
      <div className="stack"><div className="field"><span className="label">{tr('Remind me to move every', 'Напоминать о разминке каждые')}</span><Seg label={tr('Break interval', 'Интервал')} value={s.breakEvery} onChange={(v) => save({ breakEvery: v })} options={[[20, `20 ${tr('min', 'мин')}`], [30, `30 ${tr('min', 'мин')}`], [45, `45 ${tr('min', 'мин')}`], [60, `60 ${tr('min', 'мин')}`]]} /></div>
        <Select label={tr('Make it a short walk', 'Делать прогулкой')} value={String(s.walkEvery)} onChange={(v) => save({ walkEvery: Number(v) })} options={[['0', tr('Never', 'Никогда')], ['2', tr('Every 2nd break', 'Каждый 2-й перерыв')], ['3', tr('Every 3rd break', 'Каждый 3-й перерыв')], ['4', tr('Every 4th break', 'Каждый 4-й перерыв')], ['6', tr('Every 6th break', 'Каждый 6-й перерыв')]]} />
        <Refs ids={['radwan-2022', 'waongenngarm-2018']} /></div></Section>
    <Section title={tr('Fixed moments', 'Постоянные события')} lead={tr('Times are counted from the start or the end of the shift, so they move with it.', 'Время считается от начала или конца смены и сдвигается вместе с ней.')}>
      <ul className="list">{s.routine.map((r) => { const set = (p: Partial<typeof r>) => save({ routine: s.routine.map((x) => (x.id === r.id ? { ...x, ...p } : x)) }); const name = r.title || t(kindName[r.kind]); const base = r.offsetMin >= 0 ? parseHM(s.shiftStart) : parseHM(s.shiftEnd);
        return <li key={r.id} style={{ padding: '10px 0' }}><Switch label={name} hint={`${hm(base + r.offsetMin)}, ${r.durationMin} ${tr('min', 'мин')}`} checked={r.enabled} onChange={(enabled) => set({ enabled })} />
          <div className="row"><IconBtn label={tr(`${name}: 15 minutes earlier`, `${name}: на 15 минут раньше`)} onClick={() => set({ offsetMin: r.offsetMin >= 0 ? Math.max(0, r.offsetMin - 15) : r.offsetMin - 15 })}><Minus size={20} /></IconBtn><IconBtn label={tr(`${name}: 15 minutes later`, `${name}: на 15 минут позже`)} onClick={() => set({ offsetMin: r.offsetMin >= 0 ? r.offsetMin + 15 : Math.min(-5, r.offsetMin + 15) })}><Plus size={20} /></IconBtn><span className="small muted grow">{tr('Move by 15 minutes', 'Сдвинуть на 15 минут')}</span><IconBtn label={tr(`Remove ${name}`, `Удалить: ${name}`)} onClick={() => { const before = s.routine; void save({ routine: before.filter((x) => x.id !== r.id) }); toast(tr('Removed.', 'Удалено.'), () => { void save({ routine: before }); }); }}><Trash2 size={19} /></IconBtn></div></li>; })}</ul>
      <AddItem /></Section>
    <Section title={tr('Reminders', 'Напоминания')}><Switch label={tr('Browser notifications', 'Уведомления браузера')} disabled={busy} hint={!canNotify() ? tr('Not available in this browser.', 'В этом браузере недоступны.') : Notification.permission === 'denied' ? tr('Blocked in the browser settings.', 'Заблокированы в настройках браузера.') : undefined} checked={s.notifications && canNotify() && Notification.permission === 'granted'} onChange={(v) => void ask(v)} />
      <Switch label={tr('Soft sound', 'Тихий звук')} checked={s.sound} onChange={(sound) => { void save({ sound }); if (sound) chime(); }} />
      <Notice><p><strong>{tr('Keep Lumbar open in a tab.', 'Держите Lumbar открытым во вкладке.')}</strong> {tr('A web app can only remind you while it is running. If you close the tab, the laptop sleeps, or a phone freezes the page, reminders stop. On iPhone, notifications work only after you add Lumbar to the Home Screen, and only while it is open. For a guaranteed alarm, use your phone clock.', 'Веб-приложение напоминает, только пока запущено. Если закрыть вкладку, ноутбук уснёт или телефон заморозит страницу, напоминаний не будет. На iPhone уведомления работают только после добавления Lumbar на экран «Домой» и пока приложение открыто. Для гарантированного сигнала используйте будильник телефона.')}</p></Notice></Section>
    <Section title={tr('Next 14 days', 'Ближайшие 14 дней')} lead={tr('Change one day without touching the rest: a holiday, an early finish, an extra shift.', 'Можно изменить один день, не трогая остальные: праздник, ранний уход, доп. смена.')}>
      <ul className="list">{upcoming.map((k) => { const p = plannedShift(s, k), o = s.overrides[k]; const set = (v: Settings['overrides'][string] | null) => { const n = { ...s.overrides }; if (v === null) delete n[k]; else n[k] = v; void save({ overrides: n }); };
        return <li key={k}><Fold title={<span><span className="strong">{formatDate(k, lang, 'weekday')}</span> <span className="muted" style={{ fontWeight: 400 }}>{p ? `${clock(p.start, s.tz)} – ${clock(p.end, s.tz)}` : tr('off', 'выходной')}{o && ` (${tr('changed', 'изменено')})`}</span></span>}>
          <div className="row">{p ? <Btn onClick={() => set('off')}>{tr('Take it off', 'Сделать выходным')}</Btn> : <Btn onClick={() => set({ start: s.shiftStart, end: s.shiftEnd })}>{tr('Add a shift', 'Добавить смену')}</Btn>}{o && <Btn kind="quiet" onClick={() => set(null)}>{tr('Back to normal', 'Вернуть обычный график')}</Btn>}</div>
          {p && <div className="two"><Text label={tr('Starts', 'Начало')} type="time" value={clock(p.start, s.tz)} onChange={(v) => v && set({ start: v, end: clock(p.end, s.tz) })} /><Text label={tr('Ends', 'Конец')} type="time" value={clock(p.end, s.tz)} onChange={(v) => v && set({ start: clock(p.start, s.tz), end: v })} /></div>}</Fold></li>; })}</ul></Section>
  </div>;
}
function AddItem() {
  const { t, tr } = useI18n(); const s = useStore((x) => x.settings); const [open, setOpen] = useState(false); const [title, setTitle] = useState(''); const [kind, setKind] = useState<BreakKind>('water'); const [time, setTime] = useState(hm(parseHM(s.shiftStart) + 120));
  if (!open) return <Btn onClick={() => setOpen(true)}><Plus size={18} />{tr('Add a moment', 'Добавить событие')}</Btn>;
  const off = ((parseHM(time || '00:00') - parseHM(s.shiftStart)) + 1440) % 1440, len = ((parseHM(s.shiftEnd) - parseHM(s.shiftStart)) + 1440) % 1440 || 1440, bad = !time || off >= len;
  return <form className="stack panel" onSubmit={(e) => { e.preventDefault(); if (bad) return; void saveSettings({ routine: [...s.routine, { id: uid(), title: title.trim(), kind, offsetMin: off, durationMin: kind === 'exercise' ? 10 : kind === 'meal' ? 30 : 3, enabled: true }].sort((a, b) => a.offsetMin - b.offsetMin) }); setOpen(false); setTitle(''); toast(tr('Added to your shift.', 'Добавлено в смену.')); }}>
    <Select label={tr('What', 'Что')} value={kind} onChange={setKind} options={(['water', 'mobility', 'exercise', 'walk', 'meal', 'desk', 'light', 'winddown'] as BreakKind[]).map((k) => [k, t(kindName[k])])} hint={t(kindHint[kind])} />
    <Text label={tr('Your own name for it (optional)', 'Своё название (необязательно)')} value={title} maxLength={60} onChange={setTitle} /><Text label={tr('Time', 'Время')} type="time" value={time} onChange={setTime} error={bad ? tr('Choose a time inside the shift.', 'Выберите время в пределах смены.') : null} />
    <div className="row"><Btn kind="primary" type="submit" disabled={bad}>{tr('Add', 'Добавить')}</Btn><Btn onClick={() => setOpen(false)}>{tr('Cancel', 'Отмена')}</Btn></div></form>;
}
function Guide() {
  const { t, tr } = useI18n(); const s = useStore((x) => x.settings); const periods = Object.keys(periodName) as RoutinePeriod[]; const names = new Map(exercises.map((e) => [e.id, e.name]));
  const wake = s.sleepEnd, bed = s.sleepStart;
  const time = (r: RoutineTemplate) => { const a = { wake, shiftStart: s.shiftStart, shiftEnd: s.shiftEnd, sleep: bed }[r.anchor]; return a && r.period !== 'day-off' ? hm(parseHM(a) + r.offsetMin) : null; };
  const add = (r: RoutineTemplate) => { const len = ((parseHM(s.shiftEnd) - parseHM(s.shiftStart)) + 1440) % 1440 || 1440; const off = r.anchor === 'shiftEnd' ? r.offsetMin : Math.max(0, Math.min(len - 5, r.offsetMin)); void saveSettings({ routine: [...s.routine, { id: uid(), title: t(r.title), kind: r.kind as BreakKind, offsetMin: off, durationMin: r.durationMin, enabled: true }] }); toast(tr('Added to your shift.', 'Добавлено в смену.')); };
  return <div>{!bed && <Notice><p>{tr('Times around sleep appear once you set your sleep hours.', 'Время вокруг сна появится, когда вы укажете часы сна.')} <a href={href('sleep')}>{tr('Set them', 'Указать')}</a></p></Notice>}
    {periods.map((p) => <Section key={p} title={t(periodName[p])}>{routineTemplates.filter((r) => r.period === p).map((r) => <Fold key={r.id} title={<>{time(r) && <span className="muted" style={{ fontWeight: 400, marginRight: 10 }}>{time(r)}</span>}{t(r.title)}</>}>
      <p>{t(r.detail)}</p><p className="muted">{t(r.why)}</p>{r.exerciseIds.length > 0 && <p>{r.exerciseIds.map((x, i) => <span key={x}>{i > 0 && ', '}<a href={href(`exercises/${x}`)}>{t(names.get(x) ?? x)}</a></span>)}</p>}<Refs ids={r.refs} />
      {(r.anchor === 'shiftStart' || (r.anchor === 'shiftEnd' && r.offsetMin < 0)) && r.offsetMin !== 0 && !(r.anchor === 'shiftStart' && r.offsetMin < 0) && !['during'].includes(r.period) && <Btn onClick={() => add(r)}><Plus size={18} />{tr('Add to my shift', 'Добавить в смену')}</Btn>}</Fold>)}</Section>)}</div>;
}
function History() {
  const { lang, tr } = useI18n(); const shifts = useStore((x) => x.shifts); const tz = useStore((x) => x.settings.tz); const list = [...shifts].filter((x) => x.endedAt).sort((a, b) => b.startedAt - a.startedAt).slice(0, 60);
  if (!list.length) return <Empty title={tr('No finished shifts yet', 'Завершённых смен пока нет')} text={tr('Start and end a shift to see worked hours, breaks and sitting time here.', 'Начните и завершите смену, чтобы увидеть здесь часы, перерывы и время сидя.')} />;
  return <ul className="list">{list.map((x) => { const p = posture(x, x.endedAt!); const early = x.plannedEnd - x.endedAt!; return <li key={x.id}><Fold title={<span>{formatDate(shiftDay(x), lang, 'weekday')} <span className="muted" style={{ fontWeight: 400 }}>{clock(x.startedAt, tz)} – {clock(x.endedAt!, tz)}</span></span>}>
    <p>{tr('Worked', 'Отработано')} {duration(workedMs(x, x.endedAt!), lang)}. {early > 10 * MIN ? tr(`Finished ${duration(early, lang)} early.`, `Закончили раньше на ${duration(early, lang)}.`) : early < -10 * MIN ? tr(`${duration(-early, lang)} of overtime.`, `Переработка ${duration(-early, lang)}.`) : ''}</p>
    <p className="muted">{tr('Breaks done', 'Перерывов')}: {x.breaks.filter((b) => b.status === 'done').length}. {tr('Sitting about', 'Сидя около')} {duration(p.sit, lang)}, {tr('standing', 'стоя')} {duration(p.stand, lang)}, {tr('moving', 'в движении')} {duration(p.move, lang)}.</p>
    <Text label={tr('Note', 'Заметка')} value={x.note} maxLength={300} onChange={(note) => put('shifts', { ...x, note })} /></Fold></li>; })}</ul>;
}
export function ShiftPage({ id }: { id: string }) {
  const { tr } = useI18n(); const now = useNow();
  return <div><Head title={tr('Shift and routine', 'Смена и режим')} />
    <Tabs base="shift" current={id} label={tr('Shift sections', 'Разделы смены')} items={[['', tr('Tonight', 'Сейчас')], ['schedule', tr('Schedule', 'График')], ['guide', tr('Day guide', 'План дня')], ['history', tr('History', 'История')]]} />
    {id === 'schedule' ? <Schedule /> : id === 'guide' ? <Guide /> : id === 'history' ? <History /> : <div className="stack"><ShiftPanel now={now} /><Section title={tr('Timeline', 'Лента смены')}><Timeline /></Section></div>}</div>;
}

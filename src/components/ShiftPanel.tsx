import { Armchair, Bell, BellOff, Check, Clock3, Footprints, Pause, PersonStanding, Play, SkipForward, Square } from 'lucide-react';
import { useState } from 'react';
import { useI18n } from '../lib/i18n';
import { kindHint, kindName } from '../lib/labels';
import type { Shift } from '../lib/model';
import { shiftActions as act } from '../lib/reminders';
import { dueItem, isPaused, isQuiet, isTodays, lastReset, looksForgotten, nextItem, openShift, posture, relevantShift, shiftDay, START_WINDOW, startShift, trackingDay, workedMs } from '../lib/shift';
import { put, remove, toast, useStore } from '../lib/store';
import { at, clock, duration, formatDate, HOUR, MIN } from '../lib/time';
import { go } from '../lib/router';
import { ShiftSpine } from './ShiftSpine';
import { Btn, Dialog, LinkBtn, Notice, Seg, Text } from './ui';

export function EndDialog({ shift, onClose }: { shift: Shift; onClose: () => void }) {
  const { lang, tr } = useI18n(); const tz = useStore((s) => s.settings.tz); const now = Date.now();
  const [t, setT] = useState(clock(Math.min(now, looksForgotten(shift, now) ? shift.plannedEnd : now), tz));
  // The typed time is read as the first such clock time after the shift began, so 02:00 means the night, not the day before.
  let when = at(shiftDay(shift), t || '00:00', tz); while (when <= shift.startedAt) when += 24 * 60 * MIN;
  const bad = !t || when > now + MIN || when - shift.startedAt > 24 * 60 * MIN;
  return <Dialog title={tr('End this shift', 'Закончить смену')} onClose={onClose}><div className="stack">
    <p>{tr(`Started ${formatDate(shiftDay(shift), lang, 'weekday')} at ${clock(shift.startedAt, tz)}. It stays one shift, even past midnight.`, `Начало: ${formatDate(shiftDay(shift), lang, 'weekday')}, ${clock(shift.startedAt, tz)}. Это одна смена, даже если она закончилась после полуночи.`)}</p>
    <Text label={tr('Finished at', 'Время окончания')} type="time" value={t} onChange={setT} error={bad ? tr('Choose a time between the start and now.', 'Укажите время между началом смены и текущим моментом.') : null} />
    <div className="row"><Btn kind="primary" disabled={bad} onClick={() => { void act.end(shift, Math.min(when, Date.now())); onClose(); toast(tr('Shift ended. A quick check-in now shows how the night went.', 'Смена закончена. Короткая отметка сейчас покажет, как прошла ночь.')); go('check?moment=after'); }}>{tr('End shift', 'Закончить смену')}</Btn><Btn onClick={onClose}>{tr('Keep working', 'Продолжить')}</Btn></div>
  </div></Dialog>;
}

export function ShiftPanel({ now }: { now: number }) {
  const { lang, t, tr } = useI18n(); const settings = useStore((s) => s.settings); const shifts = useStore((s) => s.shifts); const [ending, setEnding] = useState(false);
  const tz = settings.tz, open = openShift(shifts), today = trackingDay(now, settings);
  if (!open) {
    const up = relevantShift(now, settings), taken = !!up && shifts.some((x) => x.id === up.id), soon = !!up && !taken && now > up.start - START_WINDOW;
    const last = shifts.filter((x) => x.endedAt && shiftDay(x) === today).sort((a, b) => a.startedAt - b.startedAt).at(-1);
    const doneToday = soon ? undefined : last, resumable = !!doneToday && now - doneToday.endedAt! < 4 * HOUR;
    const next = up, isToday = !!up && (isTodays(up, now, settings) || soon);
    const begin = () => {
      if (resumable) { const old = doneToday!; void put('shifts', { ...old, endedAt: null, pauses: [...old.pauses, { from: old.endedAt!, to: Date.now() }] }); toast(tr('Shift reopened. The gap counts as a pause.', 'Смена продолжена. Перерыв записан как пауза.')); return; }
      const s = startShift(settings, Date.now(), shifts);
      void put('shifts', s); toast(tr('Shift started. First movement break is on its way.', 'Смена началась. Скоро напомню о первой разминке.'), () => { void remove('shifts', s.id); });
    };
    return <section className="panel stack" aria-label={tr('Shift', 'Смена')}>
      {doneToday ? <><h2>{tr('Shift done', 'Смена закончена')}</h2><p>{tr(`You worked ${duration(workedMs(doneToday, now), lang)} and took ${doneToday.breaks.filter((b) => b.status === 'done').length} breaks.`, `Вы отработали ${duration(workedMs(doneToday, now), lang)}, перерывов: ${doneToday.breaks.filter((b) => b.status === 'done').length}.`)}</p><ShiftSpine plan={{ id: doneToday.id, start: doneToday.plannedStart, end: doneToday.plannedEnd }} shift={doneToday} now={now} tz={tz} /></>
        : next ? <><div><h2>{isToday ? (now < next.start ? tr(`Shift starts in ${duration(next.start - now, lang)}`, `Смена через ${duration(next.start - now, lang)}`) : tr('Your shift time has begun', 'Время смены началось')) : tr('Day off', 'Выходной')}</h2>
          <p className="muted">{isToday ? `${clock(next.start, tz)} – ${clock(next.end, tz)}` : tr(`Next shift: ${formatDate(next.id, lang, 'weekday')}, ${clock(next.start, tz)}`, `Следующая смена: ${formatDate(next.id, lang, 'weekday')}, ${clock(next.start, tz)}`)}</p></div>
          <ShiftSpine plan={next} shift={null} now={isToday ? now : 0} tz={tz} /></>
        : <><h2>{tr('No shifts planned', 'Смен не запланировано')}</h2><p className="muted">{tr('Choose your working days in the schedule.', 'Выберите рабочие дни в расписании.')}</p></>}
      <div className="row"><Btn kind={`${soon ? 'primary big' : ''}`} onClick={begin}><Play size={20} />{resumable ? tr('Continue this shift', 'Продолжить смену') : soon ? tr('Start shift', 'Начать смену') : tr('Start an extra shift', 'Начать доп. смену')}</Btn><LinkBtn to="shift/schedule" kind="quiet">{tr('Change schedule', 'Изменить график')}</LinkBtn></div>
    </section>;
  }
  const paused = isPaused(open), quiet = isQuiet(open, now), due = dueItem(settings, open, now), next = nextItem(settings, open, now), pos = open.positions.at(-1)?.pos ?? 'sit';
  const left = open.plannedEnd - now, since = now - lastReset(open), p = posture(open, now);
  return <section className="panel stack" aria-label={tr('Shift', 'Смена')}>
    <div className="row between"><div><h2>{paused ? tr('Shift paused', 'Смена на паузе') : left > 0 ? tr(`${duration(left, lang)} left`, `Осталось ${duration(left, lang)}`) : tr(`Overtime ${duration(-left, lang)}`, `Переработка ${duration(-left, lang)}`)}</h2>
      <p className="muted">{clock(open.startedAt, tz)} – {clock(open.plannedEnd, tz)}</p></div>
      <Seg label={tr('Position', 'Положение')} value={pos} onChange={(v) => act.position(open, v)} options={[['sit', tr('Sitting', 'Сижу')], ['stand', tr('Standing', 'Стою')]]} /></div>
    <ShiftSpine plan={{ id: open.id, start: open.plannedStart, end: open.plannedEnd }} shift={open} now={now} tz={tz} />
    {looksForgotten(open, now) && <Notice kind="warn"><p>{tr('This shift is still open long after its planned end. If you finished earlier, set the real time.', 'Смена всё ещё открыта, хотя по графику давно закончилась. Если вы ушли раньше, укажите настоящее время.')}</p></Notice>}
    {due ? <div className="stack" style={{ background: 'var(--disc-soft)', borderRadius: 'var(--r2)', padding: 16, '--gap': '12px' } as React.CSSProperties} role="status">
      <div className="row" style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}>{due.item.kind === 'walk' ? <Footprints aria-hidden /> : <PersonStanding aria-hidden />}<div><p className="strong" style={{ fontSize: 'var(--t-l)' }}>{due.item.title || t(kindName[due.item.kind])}{due.item.minutes > 1 && `, ${due.item.minutes} ${tr('min', 'мин')}`}</p><p>{t(kindHint[due.item.kind])}</p></div></div>
      <div className="row"><Btn kind="primary" onClick={() => { void act.done(open, due.item); if (due.item.kind === 'checkin') go('check?moment=after'); }}><Check size={20} />{due.item.kind === 'checkin' ? tr('Check in', 'Отметить') : tr('Done', 'Готово')}</Btn>
        <Btn onClick={() => act.snooze(open, 10)}><Clock3 size={18} />{tr('In 10 min', 'Через 10 мин')}</Btn><Btn kind="quiet" onClick={() => act.skip(open, due.item)}><SkipForward size={18} />{tr('Skip', 'Пропустить')}</Btn></div></div>
      : !paused && next && <div className="row between"><p>{quiet ? <><strong>{tr('Meeting mode', 'Режим встречи')}</strong> {tr(`until ${clock(open.quietUntil!, tz)}`, `до ${clock(open.quietUntil!, tz)}`)}</> : <><strong>{next.title || t(kindName[next.kind])}</strong> {tr(`at ${clock(next.at, tz)}, in ${duration(next.at - now, lang)}`, `в ${clock(next.at, tz)}, через ${duration(next.at - now, lang)}`)}</>}</p>
        <Btn kind="quiet" onClick={() => { void act.done(open, { id: 'now', at: now, kind: 'move', minutes: 2, title: '', generated: true }); toast(tr('Logged. The next break is counted from now.', 'Записано. Следующий перерыв отсчитан от этого момента.')); }}><Check size={18} />{tr('I just moved', 'Я только что подвигался')}</Btn></div>}
    {since > 90 * MIN && !paused && <p className="small muted">{tr(`${duration(since, lang)} since you last logged moving. No need to catch up: one short break now is enough.`, `С последней разминки прошло ${duration(since, lang)}. Навёрстывать не нужно: хватит одного короткого перерыва сейчас.`)}</p>}
    <div className="row" style={{ '--gap': '8px' } as React.CSSProperties}>
      {paused ? <Btn kind="primary" onClick={() => act.resume(open)}><Play size={18} />{tr('Resume', 'Продолжить')}</Btn> : <Btn onClick={() => act.pause(open)}><Pause size={18} />{tr('Pause', 'Пауза')}</Btn>}
      {!paused && (quiet ? <Btn onClick={() => act.quiet(open, null)}><Bell size={18} />{tr('Meeting over', 'Встреча закончилась')}</Btn> : <Btn onClick={() => act.quiet(open, 60)}><BellOff size={18} />{tr('Meeting, 1 h', 'Встреча, 1 ч')}</Btn>)}
      <Btn onClick={() => setEnding(true)}><Square size={16} />{tr('End shift', 'Закончить')}</Btn></div>
    <p className="small muted row" style={{ '--gap': '6px 14px' } as React.CSSProperties}><Armchair size={16} aria-hidden /><span>{tr('Sitting about', 'Сидя около')} {duration(p.sit, lang)}</span><span>{tr('standing', 'стоя')} {duration(p.stand, lang)}</span><span>{tr('moving', 'в движении')} {duration(p.move, lang)}</span></p>
    {ending && <EndDialog shift={open} onClose={() => setEnding(false)} />}
  </section>;
}

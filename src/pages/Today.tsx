import { CalendarHeart, Check, ChevronRight, CircleAlert, Footprints, HeartPulse, MoonStar } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LineChart } from '../components/charts';
import { ShiftPanel } from '../components/ShiftPanel';
import { Btn, Dialog, Empty, Fold, LinkBtn, Section, Text } from '../components/ui';
import { routineTemplates } from '../content/routines';
import { days, lastDays } from '../lib/analytics';
import { plural, useI18n } from '../lib/i18n';
import { useNow } from '../lib/reminders';
import { href } from '../lib/router';
import { openShift, phase, plannedShift, trackingDay } from '../lib/shift';
import { put, remove, toast, useStore, type State } from '../lib/store';
import { uid } from '../lib/model';
import { clock, dateKey, DAY, diffDays, formatDate, HOUR } from '../lib/time';

export function WalkDialog({ onClose }: { onClose: () => void }) {
  const { tr } = useI18n(); const settings = useStore((s) => s.settings); const [m, setM] = useState('10'); const n = Number(m); const bad = !(n > 0 && n <= 600);
  return <Dialog title={tr('Add a walk', 'Добавить прогулку')} onClose={onClose}><form className="stack" onSubmit={(e) => { e.preventDefault(); if (bad) return; const id = uid(); void put('walks', { id, at: Date.now(), day: trackingDay(Date.now(), settings), minutes: Math.round(n) }); toast(tr(`${Math.round(n)} min walk saved.`, `Прогулка ${Math.round(n)} мин сохранена.`), () => { void remove('walks', id); }); onClose(); }}>
    <div className="chips">{[5, 10, 15, 20, 30].map((v) => <button key={v} type="button" className="chip" aria-pressed={n === v} onClick={() => setM(String(v))}>{v} {tr('min', 'мин')}</button>)}</div>
    <Text label={tr('Minutes', 'Минуты')} type="number" inputMode="numeric" min={1} max={600} value={m} onChange={setM} error={bad ? tr('Enter 1 to 600 minutes.', 'Введите от 1 до 600 минут.') : null} />
    <Btn kind="primary" type="submit" disabled={bad}>{tr('Save walk', 'Сохранить')}</Btn></form></Dialog>;
}

interface Alert { id: string; text: string; to: string; action: string }
function attention(s: State, now: number, tr: (e: string, r: string) => string, lang: 'en' | 'ru'): Alert[] {
  const out: Alert[] = []; const set = s.settings; const today = trackingDay(now, set);
  const lastFlag = [...s.checkins].reverse().find((c) => c.flags.length && diffDays(c.day, today) <= 3);
  if (lastFlag) out.push({ id: 'flag', text: tr('You reported a warning sign in the last few days. If you have not spoken to a professional yet, please do.', 'В последние дни вы отметили тревожный признак. Если ещё не обращались к специалисту, пожалуйста, обратитесь.'), to: 'warning', action: tr('What to do', 'Что делать') });
  const soon = s.appointments.filter((a) => a.status === 'planned' && a.when > now - HOUR && a.when < now + 14 * DAY).sort((a, b) => a.when - b.when)[0];
  if (soon) out.push({ id: 'visit', text: `${formatDate(dateKey(soon.when, set.tz), lang, 'weekday')}, ${clock(soon.when, set.tz)}. ${soon.title}`, to: 'doctor', action: tr('Prepare', 'Подготовиться') });
  const past = s.appointments.find((a) => a.status === 'planned' && a.when < now - HOUR);
  if (past) out.push({ id: 'past', text: tr(`“${past.title}” has passed. Write down what you were told while it is fresh.`, `Визит «${past.title}» прошёл. Запишите рекомендации, пока помните.`), to: 'doctor', action: tr('Add notes', 'Записать') });
  const rec = s.record;
  if (rec && !rec.demo && rec.archive) {
    const age = diffDays(rec.archive.preparedOn, today);
    if (age >= 90 && !s.appointments.some((a) => a.status !== 'cancelled')) out.push({ id: 'review', text: tr(`Your evidence review is ${Math.floor(age / 30)} months old and its 3-month check has passed. No examination is recorded since then.`, `Вашему обзору уже ${Math.floor(age / 30)} мес., срок контрольной проверки через 3 месяца прошёл. Осмотр врача с тех пор не записан.`), to: 'doctor', action: tr('Plan a visit', 'Запланировать визит') });
  }
  if (!rec) out.push({ id: 'record', text: tr('Your MRI record is not on this device yet.', 'Ваших данных МРТ на этом устройстве пока нет.'), to: 'settings/data', action: tr('Import it', 'Импортировать') });
  if (!set.sleepStart) out.push({ id: 'sleep', text: tr('Set your usual sleep hours so nothing reminds you while you sleep.', 'Укажите обычные часы сна, чтобы напоминания не приходили, пока вы спите.'), to: 'sleep', action: tr('Set hours', 'Указать') });
  return out;
}

export function Today() {
  const { lang, t, tr } = useI18n(); const now = useNow(); const s = useStore((x) => x); const { settings } = s; const [walk, setWalk] = useState(false);
  const day = trackingDay(now, settings), ph = phase(now, settings, s.shifts), hour = Number(clock(now, settings.tz).slice(0, 2)), open = openShift(s.shifts);
  const [from, to] = lastDays(settings, 14, now); const rows = useMemo(() => days(s, settings, from, to, now), [s, settings, from, to, now]); const d = rows.at(-1)!;
  const checks = s.checkins.filter((c) => c.day === day), plan = settings.plan.length, slept = s.sleep.find((x) => x.day === day);
  const hello = ph === 'sleep' ? tr('Rest time', 'Время отдыха') : ph === 'off' ? tr('Day off', 'Выходной') : hour >= 5 && hour < 12 ? tr('Good morning', 'Доброе утро') : hour < 17 && hour >= 12 ? tr('Good afternoon', 'Добрый день') : hour >= 17 && hour < 22 ? tr('Good evening', 'Добрый вечер') : tr('Night shift', 'Ночная смена');
  const alerts = attention(s, now, tr, lang);
  const period = ph === 'off' ? 'day-off' : ph === 'sleep' ? 'before-sleep' : ph === 'after' ? 'after-work' : open ? (() => { const h = (now - open.plannedStart) / HOUR, len = (open.plannedEnd - open.plannedStart) / HOUR; return h < 1 ? 'start' : h > len - 2 ? 'final' : h > len * 0.4 && h < len * 0.7 ? 'middle' : 'during'; })() : ph === 'before' && (plannedShift(settings, day)?.start ?? 0) - now < 3 * HOUR ? 'before-work' : 'after-waking';
  const ideas = routineTemplates.filter((r) => r.period === period).slice(0, 3);
  const item = (on: boolean, title: string, sub: string, action: React.ReactNode, sensitive?: boolean) => <li><div className="item"><span className={`tick ${on ? 'on' : ''}`} aria-hidden><Check size={17} strokeWidth={3} /></span><span className="grow"><span className="strong">{title}</span><span className={`muted small ${sensitive ? 'private' : ''}`} style={{ display: 'block' }}>{sub}</span></span>{action}</div></li>;
  return <div>
    <header className="head"><p className="small">{formatDate(dateKey(now, settings.tz), lang, 'weekday')}, {clock(now, settings.tz)}</p><h1>{hello}{settings.name && <span className="private">, {settings.name}</span>}</h1></header>
    <ShiftPanel now={now} />
    <div className="split">
      <Section title={tr('Today', 'На сегодня')}>
        <ul className="list">
          {item(checks.length > 0, tr('Check in', 'Отметить самочувствие'), checks.length ? tr(`Last: back ${checks.at(-1)!.back}, leg ${checks.at(-1)!.leg}`, `Последняя: спина ${checks.at(-1)!.back}, нога ${checks.at(-1)!.leg}`) : tr('Back and leg, about 10 seconds', 'Спина и нога, около 10 секунд'), <LinkBtn to="check" kind={checks.length ? 'quiet' : ''}><HeartPulse size={18} />{checks.length ? tr('Again', 'Ещё раз') : tr('Check in', 'Отметить')}</LinkBtn>, true)}
          {item(d.walk >= settings.walkGoalMin, tr('Walk', 'Пройтись'), tr(`${d.walk} of ${settings.walkGoalMin} min`, `${d.walk} из ${settings.walkGoalMin} мин`), <Btn kind="quiet" onClick={() => setWalk(true)}><Footprints size={18} />{tr('Add', 'Добавить')}</Btn>)}
          {item(d.sessions > 0, tr('Exercises', 'Упражнения'), d.sessions ? tr(`${d.exercises} done`, `Выполнено: ${d.exercises}`) : plan ? plural(plan, lang, ['exercise in your session', 'exercises in your session'], ['упражнение в тренировке', 'упражнения в тренировке', 'упражнений в тренировке']) : tr('Choose two or three to begin', 'Выберите два-три для начала'), <LinkBtn to={plan ? 'session' : 'exercises'} kind="quiet">{plan ? tr('Start', 'Начать') : tr('Choose', 'Выбрать')}<ChevronRight size={18} /></LinkBtn>)}
          {item(!!slept, tr('Sleep', 'Сон'), slept ? `${Math.floor(slept.minutes / 60)} ${tr('h', 'ч')} ${slept.minutes % 60} ${tr('min', 'мин')}` : tr('Not recorded today', 'Сегодня не записан'), <LinkBtn to="sleep" kind="quiet"><MoonStar size={18} />{slept ? tr('Edit', 'Изменить') : tr('Add', 'Добавить')}</LinkBtn>)}
        </ul>
        <p className="small muted" style={{ marginTop: 12 }}>{tr('These show what you did, not how your back is healing. A day off from them is fine.', 'Здесь видно, что вы сделали, а не как заживает спина. Пропустить день нормально.')}</p>
      </Section>
      <Section title={tr('Last 14 days', 'Последние 14 дней')}>
        {rows.some((r) => r.back !== null) ? <div className="private"><LineChart title={tr('Back and leg pain, 14 days', 'Боль в спине и ноге, 14 дней')} days={rows.map((r) => r.day)} max={10} unit="/10" height={190} series={[{ id: 'back', name: tr('Back', 'Спина'), color: 'var(--back)', values: rows.map((r) => r.back) }, { id: 'leg', name: tr('Leg', 'Нога'), color: 'var(--leg)', values: rows.map((r) => r.leg) }]} /><p><a href={href('progress')}>{tr('See all trends', 'Вся динамика')}</a></p></div>
          : <Empty title={tr('No entries yet', 'Записей пока нет')} text={tr('Your first check-in starts this chart. Back and leg are tracked apart because they can change differently.', 'График начнётся с первой отметки. Спину и ногу записываем отдельно: они могут меняться по-разному.')} />}
      </Section>
    </div>
    {alerts.length > 0 && <Section title={tr('Worth your attention', 'Стоит внимания')}><ul className="list">{alerts.map((a) => <li key={a.id}><a className="item" href={href(a.to)}>{a.id === 'visit' ? <CalendarHeart size={22} aria-hidden /> : <CircleAlert size={22} aria-hidden color={a.id === 'flag' ? 'var(--danger)' : 'var(--warn)'} />}<span className="grow private">{a.text}</span><span className="strong nowrap" style={{ color: 'var(--accent)' }}>{a.action}</span></a></li>)}</ul></Section>}
    {ideas.length > 0 && <Section title={tr('For this part of the day', 'Для этого времени дня')}>{ideas.map((r) => <Fold key={r.id} title={t(r.title)}><p>{t(r.detail)}</p><p className="muted">{t(r.why)}</p></Fold>)}<p style={{ marginTop: 12 }}><a href={href('shift/guide')}>{tr('See the whole day', 'Посмотреть весь день')}</a></p></Section>}
    {walk && <WalkDialog onClose={() => setWalk(false)} />}
  </div>;
}

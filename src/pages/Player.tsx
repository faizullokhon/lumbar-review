import { ChevronLeft, ChevronRight, Maximize, Minimize, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Figure } from '../components/Figure';
import { WarningBanner } from '../components/WarningBanner';
import { Btn, Empty, IconBtn, LinkBtn, Meter, Notice, Scale } from '../components/ui';
import type { Exercise } from '../content/types';
import { useI18n } from '../lib/i18n';
import { uid } from '../lib/model';
import { chime } from '../lib/reminders';
import { go, useRoute } from '../lib/router';
import { entryDay } from '../lib/day';
import { activeWarning } from '../lib/safety';
import { put, saveSettings, toast, useStore } from '../lib/store';
import { byId, doseText, isLocked } from './Exercises';

export interface Step { ex: number; kind: 'work' | 'rest'; seconds: number | null; set: number; sets: number; side?: 1 | 2; hold?: number; holds?: number; reps?: number }
/** Turns a dose into a flat list of steps: every hold is timed, repetitions wait for the person. */
export function buildSteps(list: Exercise[]): Step[] {
  const out: Step[] = [];
  list.forEach((e, ex) => {
    const d = e.dose, sides: (1 | 2 | undefined)[] = d.perSide ? [1, 2] : [undefined];
    for (let set = 1; set <= d.sets; set++) {
      for (const side of sides) {
        if (d.kind === 'hold') for (let h = 1; h <= (d.reps ?? 1); h++) { out.push({ ex, kind: 'work', seconds: d.holdSec ?? 10, set, sets: d.sets, side, hold: h, holds: d.reps ?? 1 }); if (h < (d.reps ?? 1)) out.push({ ex, kind: 'rest', seconds: 3, set, sets: d.sets, side }); }
        else out.push({ ex, kind: 'work', seconds: d.kind === 'time' ? d.seconds ?? 60 : null, set, sets: d.sets, side, reps: d.reps });
      }
      if (d.restSec > 0 && (set < d.sets || ex < list.length - 1)) out.push({ ex, kind: 'rest', seconds: d.restSec, set, sets: d.sets });
    }
  });
  return out;
}
export function Player() {
  const { lang, t, tr } = useI18n(); const route = useRoute(); const settings = useStore((s) => s.settings); const checkins = useStore((s) => s.checkins); const one = route.query.get('one');
  const list = useMemo(() => (one ? [one] : settings.plan).map((i) => byId.get(i)).filter((e): e is Exercise => !!e && !isLocked(e, settings.approved)), [one, settings.plan, settings.approved]);
  const steps = useMemo(() => buildSteps(list), [list]);
  const [stage, setStage] = useState<'ready' | 'run' | 'done'>('ready'); const [i, setI] = useState(0); const [left, setLeft] = useState<number | null>(null); const [run, setRun] = useState(true); const [reps, setReps] = useState(0); const [ok, setOk] = useState(false);
  const [done, setDone] = useState<Record<string, number>>({}); const [full, setFull] = useState(false); const start = useRef(0); const box = useRef<HTMLDivElement>(null); const until = useRef(0);
  const [leg, setLeg] = useState<'better' | 'same' | 'worse' | null>(null); const [back, setBack] = useState<number | null>(null); const [legPain, setLegPain] = useState<number | null>(null);
  const step = steps[i], e = step ? list[step.ex] : undefined; const sound = settings.sound;
  const goTo = useCallback((n: number, finished: boolean) => {
    const cur = steps[i]; if (finished && cur?.kind === 'work') { const nx = steps[i + 1]; if (!nx || nx.ex !== cur.ex || nx.set !== cur.set || (nx.kind === 'rest' && nx.seconds !== 3)) setDone((d) => ({ ...d, [list[cur.ex].id]: Math.max(d[list[cur.ex].id] ?? 0, cur.set) })); }
    if (n >= steps.length) { setStage('done'); if (document.fullscreenElement) void document.exitFullscreen(); if (sound) chime(520); return; }
    const k = Math.max(0, n); setI(k); setReps(0); setRun(true); setLeft(steps[k].seconds); if (steps[k].seconds) until.current = Date.now() + steps[k].seconds! * 1000; if (sound && finished) chime(steps[k].kind === 'rest' ? 520 : 700);
  }, [i, steps, list, sound]);
  useEffect(() => {
    if (stage !== 'run' || !run || left === null) return;
    until.current = Date.now() + left * 1000;
    const id = setInterval(() => { const l = Math.ceil((until.current - Date.now()) / 1000); if (l <= 0) { clearInterval(id); goTo(i + 1, true); } else setLeft(l); }, 200);
    return () => clearInterval(id);
    // Restart only when the step or the play state changes; the end time lives in a ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, run, i]);
  useEffect(() => { const f = () => setFull(!!document.fullscreenElement); document.addEventListener('fullscreenchange', f); return () => document.removeEventListener('fullscreenchange', f); }, []);
  useEffect(() => { if (stage !== 'run' || !('wakeLock' in navigator)) return; let l: WakeLockSentinel | null = null; navigator.wakeLock.request('screen').then((x) => { l = x; }).catch(() => undefined); return () => { void l?.release(); }; }, [stage]);
  useEffect(() => { if (stage === 'run') box.current?.focus(); }, [stage]);
  const jump = (d: 1 | -1) => { const cur = step!.ex; const n = d > 0 ? steps.findIndex((s) => s.ex === cur + 1) : steps.findIndex((s) => s.ex === (steps[i - 1]?.ex === cur ? cur : Math.max(0, cur - 1))); if (n < 0) goTo(steps.length, false); else goTo(n, false); };

  const wanted = one ? byId.get(one) : undefined;
  if (wanted && isLocked(wanted, settings.approved)) return <div className="stack"><h1>{tr('Ask a clinician first', 'Сначала спросите специалиста')}</h1><p>{tr('This movement suits some backs and irritates others, so it opens after a clinician who examined you has agreed to it.', 'Одним это движение подходит, у других усиливает симптомы. Оно откроется, когда с ним согласится специалист, который вас осматривал.')}</p><div className="row"><LinkBtn to={`exercises/${wanted.id}`} kind="primary">{tr('Back to the exercise', 'К упражнению')}</LinkBtn></div></div>;
  if (!list.length) return <div><h1>{tr('Session', 'Тренировка')}</h1><Empty title={tr('Nothing to run yet', 'Пока нечего выполнять')} text={tr('Add two or three exercises to your session first.', 'Сначала добавьте в тренировку два-три упражнения.')}><LinkBtn to="exercises/mine" kind="primary">{tr('Build my session', 'Собрать тренировку')}</LinkBtn></Empty></div>;
  if (stage === 'ready' && activeWarning(checkins, settings)) return <div className="stack"><h1>{tr('Not today', 'Не сегодня')}</h1><WarningBanner exercise /></div>;
  if (stage === 'ready') return <div className="stack" style={{ maxWidth: 640, '--gap': '20px' } as React.CSSProperties}><h1>{tr('Before you start', 'Перед началом')}</h1>
    <Notice kind="danger"><p className="strong">{tr('Do not exercise today if any of these is new:', 'Не занимайтесь сегодня, если появилось что-то из этого:')}</p><ul><li>{tr('numbness between your legs, or a change in bladder or bowel control', 'онемение в промежности, изменения мочеиспускания или стула')}</li><li>{tr('weakness or a numb patch in a leg or foot, or symptoms in both legs', 'слабость или онемевший участок в ноге или стопе, симптомы в обеих ногах')}</li><li>{tr('fever with back pain, or a recent serious fall', 'температура вместе с болью в спине, недавнее серьёзное падение')}</li></ul><p><a href="#/warning">{tr('What to do instead', 'Что делать')}</a></p></Notice>
    <ul className="list">{list.map((x) => <li key={x.id}><div className="item"><span className="grow strong">{t(x.name)}</span><span className="muted small">{doseText(x.dose, tr)}</span></div></li>)}</ul>
    <label className="row"><input type="checkbox" checked={ok} onChange={(v) => setOk(v.target.checked)} style={{ width: 24, height: 24 }} /><span className="grow">{tr('None of these is new for me today.', 'Ничего из этого у меня сегодня не появилось.')}</span></label>
    <div className="row"><Btn kind="primary big" disabled={!ok} onClick={() => { start.current = Date.now(); setStage('run'); setI(0); setLeft(steps[0].seconds); if (sound) chime(); }}><Play size={20} />{tr('Start', 'Начать')}</Btn><LinkBtn to="exercises/mine">{tr('Change exercises', 'Изменить набор')}</LinkBtn></div></div>;
  if (stage === 'done') {
    const minutes = Math.max(1, Math.round((Date.now() - start.current) / 60000)); const count = Object.keys(done).length;
    const save = () => { void put('sessions', { id: uid(), at: Date.now(), day: entryDay(), minutes, items: list.map((x) => ({ exerciseId: x.id, done: !!done[x.id], sets: done[x.id] ?? 0 })), legChange: leg, back, leg: legPain, note: '' }); toast(tr('Session saved.', 'Тренировка сохранена.')); go('today'); };
    return <div className="stack" style={{ maxWidth: 640, '--gap': '24px' } as React.CSSProperties}><h1>{tr('Session finished', 'Тренировка закончена')}</h1><p>{tr(`${count} of ${list.length} exercises, about ${minutes} min.`, `Упражнений: ${count} из ${list.length}, около ${minutes} мин.`)}</p>
      <ul className="list">{list.map((x) => <li key={x.id}><div className="item"><span className="grow">{t(x.name)}</span><span className="muted small">{done[x.id] ? tr(`${done[x.id]} of ${x.dose.sets} sets`, `подходов: ${done[x.id]} из ${x.dose.sets}`) : tr('not done', 'не сделано')}</span></div></li>)}</ul>
      <fieldset><legend>{tr('Leg symptoms compared with before', 'Симптомы в ноге по сравнению с началом')}</legend><div className="chips">{([['better', tr('Less, or higher up', 'Меньше или выше')], ['same', tr('Same, or none', 'Так же или нет')], ['worse', tr('More, or further down', 'Больше или ниже')]] as const).map(([k, l]) => <button type="button" key={k} className="chip" aria-pressed={leg === k} onClick={() => setLeg(k)}>{l}</button>)}</div></fieldset>
      {leg === 'worse' && <Notice kind="warn"><p>{tr('Leave out the movement that did it and go back to the easier version next time. If pain keeps travelling further down, book an examination. With new numbness or weakness in one leg, contact a doctor today. If both legs are affected, or you notice numbness between the legs or a change in bladder or bowel control, get emergency care now.', 'Уберите движение, которое это вызвало, и в следующий раз возьмите вариант проще. Если боль продолжает спускаться ниже, запишитесь на осмотр. При новом онемении или слабости в одной ноге свяжитесь с врачом сегодня. Если затронуты обе ноги, появилось онемение в промежности или изменились мочеиспускание либо стул, нужна экстренная помощь.')}</p></Notice>}
      <Scale label={tr('Back pain now', 'Боль в спине сейчас')} value={back} onChange={setBack} low={tr('none', 'нет')} high={tr('worst imaginable', 'худшая возможная')} /><Scale label={tr('Leg pain now', 'Боль в ноге сейчас')} value={legPain} onChange={setLegPain} low={tr('none', 'нет')} high={tr('worst imaginable', 'худшая возможная')} />
      <p className="small muted">{tr('Tomorrow matters more than right now. If you wake up clearly worse, do less next time.', 'Завтрашнее самочувствие важнее сегодняшнего. Если утром явно хуже, в следующий раз сделайте меньше.')}</p>
      <div className="row"><Btn kind="primary big" onClick={save}>{tr('Save session', 'Сохранить')}</Btn><Btn onClick={() => { go('today'); }}>{tr('Leave without saving', 'Выйти без сохранения')}</Btn></div></div>;
  }
  const rest = step!.kind === 'rest'; const nextEx = steps[i + 1] ? list[steps[i + 1].ex] : undefined; const show = rest && nextEx ? nextEx : e!;
  const sideText = step!.side ? (step!.side === 1 ? tr('first side', 'первая сторона') : tr('other side', 'другая сторона')) : '';
  return <div className="player" ref={box} tabIndex={-1} role="region" aria-label={tr('Exercise session', 'Тренировка')} onKeyDown={(k) => { if (k.key === ' ' && (k.target as HTMLElement).tagName !== 'BUTTON') { k.preventDefault(); if (step!.seconds !== null) setRun(!run); else goTo(i + 1, true); } if (k.key === 'ArrowRight') jump(1); if (k.key === 'ArrowLeft') jump(-1); }}>
    <div className="row" style={{ flexWrap: 'nowrap' }}><IconBtn label={tr('Finish now', 'Завершить')} onClick={() => goTo(steps.length, false)}><X size={24} /></IconBtn><div className="grow"><Meter value={i} max={steps.length} label={tr('Session progress', 'Ход тренировки')} /></div><span className="small muted nowrap">{step!.ex + 1} / {list.length}</span>
      <IconBtn label={sound ? tr('Turn sound off', 'Выключить звук') : tr('Turn sound on', 'Включить звук')} onClick={() => saveSettings({ sound: !sound })}>{sound ? <Volume2 size={21} /> : <VolumeX size={21} />}</IconBtn>{document.fullscreenEnabled && <IconBtn label={full ? tr('Leave full screen', 'Выйти из полного экрана') : tr('Full screen', 'Во весь экран')} onClick={() => { if (full) void document.exitFullscreen(); else void document.documentElement.requestFullscreen(); }}>{full ? <Minimize size={21} /> : <Maximize size={21} />}</IconBtn>}</div>
    <div className="player-mid"><div className="plate"><Figure pose={show.pose} playing={run} lang={lang} /></div>
      <div className="stack"><h1 aria-live="polite">{rest ? tr('Rest', 'Отдых') : t(e!.name)}</h1><p className="muted">{rest ? nextEx && nextEx !== e ? <>{tr('Next:', 'Дальше:')} {t(nextEx.name)}</> : tr('Same exercise again', 'То же упражнение ещё раз') : [step!.sets > 1 && tr(`set ${step!.set} of ${step!.sets}`, `подход ${step!.set} из ${step!.sets}`), sideText, step!.holds && step!.holds > 1 && tr(`hold ${step!.hold} of ${step!.holds}`, `удержание ${step!.hold} из ${step!.holds}`)].filter(Boolean).join(', ')}</p>
        {step!.seconds !== null ? <p className="player-count" role="timer">{left! >= 60 ? `${Math.floor(left! / 60)}:${String(left! % 60).padStart(2, '0')}` : left}</p>
          : <button type="button" className="counter" onClick={() => setReps((r) => r + 1)} aria-label={tr(`Repetitions: ${reps} of ${step!.reps}. Press to count one.`, `Повторы: ${reps} из ${step!.reps}. Нажмите, чтобы засчитать.`)}><span className="player-count">{reps}</span><span className="muted"> / {step!.reps}</span><span className="small muted" style={{ display: 'block' }}>{tr('tap to count', 'нажмите, чтобы считать')}</span></button>}
        {!rest && <><p>{t(e!.steps[Math.min(1, e!.steps.length - 1)])}</p><p className="muted"><strong>{tr('Breathing:', 'Дыхание:')}</strong> {t(e!.breathing)}</p></>}</div></div>
    <div className="player-foot"><IconBtn label={tr('Previous exercise', 'Предыдущее упражнение')} onClick={() => jump(-1)}><ChevronLeft size={28} /></IconBtn>
      {step!.seconds !== null ? <><Btn kind="primary big" onClick={() => setRun(!run)}>{run ? <Pause size={22} /> : <Play size={22} />}{run ? tr('Pause', 'Пауза') : tr('Resume', 'Продолжить')}</Btn><Btn onClick={() => goTo(i + 1, !rest)}>{rest ? tr('Skip rest', 'Без отдыха') : tr('Done early', 'Закончил раньше')}</Btn></> : <Btn kind="primary big" onClick={() => goTo(i + 1, true)}>{tr('Set done', 'Подход готов')}</Btn>}
      <IconBtn label={tr('Next exercise', 'Следующее упражнение')} onClick={() => jump(1)}><ChevronRight size={28} /></IconBtn></div>
  </div>;
}

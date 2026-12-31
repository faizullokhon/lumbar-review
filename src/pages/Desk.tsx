import { useState } from 'react';
import { DeskPlate, deskSpots } from '../components/DeskPlate';
import { Guide } from '../components/Guide';
import { Refs } from '../components/Refs';
import { Head, Meter, Notice, Section, Switch } from '../components/ui';
import { ergonomics } from '../content/ergonomics';
import { useI18n } from '../lib/i18n';
import { href } from '../lib/router';
import { saveSettings, useStore } from '../lib/store';
export function Desk() {
  const { t, tr } = useI18n(); const setup = useStore((s) => s.settings.setup); const [at, setAt] = useState<string>(deskSpots[0]); const g = ergonomics.find((x) => x.id === at)!; const done = deskSpots.filter((x) => setup[x]).length;
  return <div><Head title={tr('Workstation', 'Рабочее место')} lead={tr('There is no single perfect posture. Set things up so you can sit comfortably, then change position often.', 'Единственно правильной позы нет. Настройте место так, чтобы сидеть было удобно, и чаще меняйте положение.')} />
    <div className="split"><div className="panel" style={{ padding: 12 }}><DeskPlate active={at} onPick={setAt} /></div><div className="stack" aria-live="polite"><h2>{deskSpots.indexOf(at as 'keyboard') + 1}. {t(g.title)}</h2><p>{t(g.lead)}</p><ul>{g.points.map((p, i) => <li key={i}>{t(p)}</li>)}</ul><p className="small muted">{t(g.basis)}</p><Refs ids={g.refs} /></div></div>
    <Section title={tr('Set up in five minutes', 'Настройка за пять минут')} lead={tr('Go through it once, then again when you change a chair, a desk or a laptop.', 'Пройдите один раз и повторите, если сменили кресло, стол или ноутбук.')}><Meter value={done} max={deskSpots.length} label={tr('Checklist', 'Чек-лист')} /><p className="small muted" style={{ margin: '6px 0 8px' }}>{done} / {deskSpots.length}</p><ul className="list">{deskSpots.map((id, i) => { const x = ergonomics.find((e) => e.id === id)!; return <li key={id}><Switch label={`${i + 1}. ${t(x.title)}`} hint={t(x.lead)} checked={!!setup[id]} onChange={(v) => { void saveSettings({ setup: { ...setup, [id]: v } }); setAt(id); }} /></li>; })}</ul></Section>
    <Section title={tr('More detail', 'Подробнее')}><Guide topics={ergonomics.filter((x) => !(deskSpots as readonly string[]).includes(x.id))} /></Section>
    <div style={{ marginTop: 24 }}><Notice><p>{tr('Moving matters more than the chair.', 'Движение важнее кресла.')} <a href={href('shift/schedule')}>{tr('Set your break reminders', 'Настроить напоминания о перерывах')}</a></p></Notice></div></div>;
}

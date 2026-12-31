import { Phone } from 'lucide-react';
import { useState } from 'react';
import { flags } from '../content/warnings';
import { useI18n } from '../lib/i18n';
import { activeWarning } from '../lib/safety';
import { saveSettings, useStore } from '../lib/store';
import { Btn, Dialog, LinkBtn, Notice } from './ui';
/** Stays on Today and in front of exercise sessions until the person confirms that a professional has looked at it. */
export function WarningBanner({ exercise }: { exercise?: boolean }) {
  const { t, tr } = useI18n(); const { checkins, settings } = useStore((s) => s); const [ask, setAsk] = useState(false);
  const w = activeWarning(checkins, settings); if (!w) return null;
  const now = w.tier === 'emergency', num = settings.emergency;
  return <div className="no-print" style={{ marginBottom: 24 }}><Notice kind="danger"><div className="stack" style={{ '--gap': '12px' } as React.CSSProperties}>
    <h2>{now ? tr('You reported a sign that needs emergency care now', 'Вы отметили признак, при котором нужна экстренная помощь') : tr('You reported a sign to have checked today', 'Вы отметили признак, который нужно проверить сегодня')}</h2>
    <ul className="private">{flags.filter((f) => w.ids.includes(f.id)).map((f) => <li key={f.id}>{t(f.text)}</li>)}</ul>
    {exercise && <p className="strong">{tr('Exercise sessions are paused until a professional has looked at it.', 'Тренировки приостановлены, пока это не посмотрит специалист.')}</p>}
    <div className="row">{now && num && <a className="btn danger primary" href={`tel:${num.replace(/[^\d+]/g, '')}`}><Phone size={18} />{tr(`Call ${num}`, `Позвонить ${num}`)}</a>}<LinkBtn to="warning" kind={now && num ? '' : 'danger primary'}>{tr('See what to do', 'Что делать')}</LinkBtn><Btn kind="quiet" onClick={() => setAsk(true)}>{tr('It has been checked', 'Это уже проверили')}</Btn></div></div></Notice>
    {ask && <Dialog title={tr('Has a professional looked at this?', 'Это посмотрел специалист?')} onClose={() => setAsk(false)}><div className="stack"><p>{tr('Confirm only if a doctor or emergency team has assessed this sign. The message then goes away and exercise sessions open again. If the sign comes back or gets worse, report it again.', 'Подтвердите, только если этот признак оценил врач или бригада скорой помощи. Сообщение исчезнет, тренировки снова откроются. Если признак вернётся или усилится, отметьте его снова.')}</p>
      <div className="row"><Btn kind="primary" onClick={() => { void saveSettings({ flagsClearedAt: Date.now(), flagged: null }); setAsk(false); }}>{tr('Yes, it was assessed', 'Да, врач оценил')}</Btn><Btn onClick={() => setAsk(false)}>{tr('Not yet', 'Пока нет')}</Btn></div></div></Dialog>}</div>;
}

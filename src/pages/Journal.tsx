import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Area, Btn, Empty, Head, IconBtn } from '../components/ui';
import { useI18n } from '../lib/i18n';
import { uid } from '../lib/model';
import { trackingDay } from '../lib/shift';
import { put, remove, toast, useStore } from '../lib/store';
import { clock, formatDate } from '../lib/time';
export function JournalPage() {
  const { lang, tr } = useI18n(); const { journal, settings } = useStore((s) => s); const [text, setText] = useState(''); const [q, setQ] = useState(''); const prompts = [tr('What went better than expected?', 'Что получилось лучше, чем ожидали?'), tr('What set things off, and what did you do before it?', 'Что вызвало симптомы и что вы делали до этого?'), tr('What would you tell your doctor about this week?', 'Что бы вы рассказали врачу об этой неделе?')];
  const list = [...journal].sort((a, b) => b.at - a.at).filter((j) => !q || j.text.toLowerCase().includes(q.toLowerCase()));
  return <div><Head title={tr('Journal', 'Дневник')} lead={tr('Notes in your own words. They stay on this device.', 'Заметки своими словами. Они остаются на этом устройстве.')} />
    <form className="stack" style={{ maxWidth: 680 }} onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; void put('journal', { id: uid(), at: Date.now(), day: trackingDay(Date.now(), settings), text: text.trim(), tags: [] }); setText(''); toast(tr('Note saved.', 'Заметка сохранена.')); }}><Area label={tr('New note', 'Новая заметка')} value={text} onChange={setText} /><div className="chips">{prompts.map((p) => <button type="button" key={p} className="chip" onClick={() => setText((x) => `${x}${x ? '\n\n' : ''}${p}\n`)}>{p}</button>)}</div><div><Btn kind="primary" type="submit" disabled={!text.trim()}>{tr('Save note', 'Сохранить')}</Btn></div></form>
    <section className="section">{journal.length > 5 && <><label className="sr" htmlFor="jq">{tr('Search notes', 'Поиск по заметкам')}</label><input id="jq" className="input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr('Search notes', 'Поиск по заметкам')} /></>}
      {list.length ? <ul className="list">{list.map((j) => <li key={j.id}><div className="item" style={{ alignItems: 'flex-start' }}><div className="grow"><p className="small muted">{formatDate(j.day, lang, 'weekday')}, {clock(j.at, settings.tz)}</p><p className="private" style={{ whiteSpace: 'pre-wrap' }}>{j.text}</p></div><IconBtn label={tr('Delete note', 'Удалить заметку')} onClick={() => { void remove('journal', j.id); toast(tr('Note deleted.', 'Заметка удалена.'), () => { void put('journal', j); }); }}><Trash2 size={19} /></IconBtn></div></li>)}</ul> : <Empty title={q ? tr('No match', 'Ничего не найдено') : tr('No notes yet', 'Заметок пока нет')} text={q ? tr('Try another word.', 'Попробуйте другое слово.') : tr('A sentence after a shift is plenty.', 'После смены достаточно одного предложения.')} />}</section></div>;
}

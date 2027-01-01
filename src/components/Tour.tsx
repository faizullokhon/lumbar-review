import { useCallback, useId, useLayoutEffect, useRef, useState } from 'react';
import { useI18n } from '../lib/i18n';
import { placeCard, tourSteps, type Box } from '../lib/tour';
import { Btn } from './ui';
/** Finds what a step points at. Several visible parts with the same key are framed together. */
function find(keys: string[]) {
  for (const key of keys) {
    const els = [...document.querySelectorAll<HTMLElement>(`[data-tour~="${key}"]`)].filter((e) => e.getClientRects().length > 0);
    if (els.length) return { key, els };
  }
  return null;
}
/** A short walk over the real Today page. Modal, so a stray tap cannot start or change anything behind it. */
export function Tour({ onDone }: { onDone: () => void }) {
  const { t, tr } = useI18n(); const [i, setI] = useState(0); const [pos, setPos] = useState<{ box: Box | null; left: number; top: number; key: string } | null>(null);
  const dlg = useRef<HTMLDialogElement>(null), card = useRef<HTMLDivElement>(null), next = useRef<HTMLButtonElement>(null); const id = useId();
  const step = tourSteps[i], last = i === tourSteps.length - 1;
  const measure = useCallback(() => {
    const c = card.current; if (!c) return;
    const view = { width: document.documentElement.clientWidth, height: window.innerHeight }, size = { width: c.offsetWidth, height: c.offsetHeight }, hit = find(tourSteps[i].at);
    if (!hit) { setPos({ box: null, key: '', left: (view.width - size.width) / 2, top: (view.height - size.height) / 2 }); return; }
    const r = hit.els.map((e) => e.getBoundingClientRect()), pad = 6, l = Math.max(4, Math.min(...r.map((x) => x.left)) - pad), y = Math.max(4, Math.min(...r.map((x) => x.top)) - pad);
    const bar = document.querySelector('.tabbar'), floor = hit.els[0].closest('#main') && bar?.getClientRects().length ? bar.getBoundingClientRect().top : view.height;
    const box = { left: l, top: y, width: Math.min(view.width - 4, Math.max(...r.map((x) => x.right)) + pad) - l, height: Math.min(floor - 4, Math.max(...r.map((x) => x.bottom)) + pad) - y };
    setPos({ box, key: hit.key, ...placeCard(box, size, view, !!hit.els[0].closest('.side')) });
  }, [i]);
  // Opened before the step effect below measures anything.
  useLayoutEffect(() => { const d = dlg.current; if (d && !d.open) d.showModal(); return () => d?.close(); }, []);
  useLayoutEffect(() => {
    const hit = find(tourSteps[i].at), e = hit?.els[0];
    if (e?.closest('#main') && !e.closest('.desk-tools')) {
      // Scroll only when the part and its card do not already fit.
      const r = e.getBoundingClientRect(), room = window.innerHeight - (card.current?.offsetHeight ?? 0) - 40;
      if (r.top < 64 || r.bottom > room) window.scrollTo({ top: Math.max(0, r.top + window.scrollY - 84), behavior: 'instant' });
    }
    else if (e) { if (e.closest('.desk-tools')) window.scrollTo({ top: 0, behavior: 'instant' }); else e.scrollIntoView({ block: 'nearest', behavior: 'instant' }); }
    measure();
    const watch = new ResizeObserver(measure); watch.observe(document.body); if (card.current) watch.observe(card.current);
    addEventListener('resize', measure); addEventListener('scroll', measure, true);
    return () => { watch.disconnect(); removeEventListener('resize', measure); removeEventListener('scroll', measure, true); };
  }, [i, measure]);
  // The card stays hidden until it has a place, and a hidden button cannot take the focus.
  const placed = !!pos; useLayoutEffect(() => { if (placed) next.current?.focus({ preventScroll: true }); }, [i, placed]);
  const go = (to: number) => { if (to >= tourSteps.length) onDone(); else if (to >= 0) setI(to); };
  const px = (b: Box) => ({ left: b.left, top: b.top, width: b.width, height: b.height });
  return <dialog ref={dlg} className="tour" aria-labelledby={`${id}t`} aria-describedby={`${id}p`} onCancel={(e) => { e.preventDefault(); onDone(); }} onKeyDown={(e) => { if (e.key === 'ArrowRight') go(i + 1 < tourSteps.length ? i + 1 : i); if (e.key === 'ArrowLeft') go(i - 1); }}>
    <div className={`tour-frame ${pos?.box ? '' : 'none'}`} style={pos?.box ? px(pos.box) : undefined} aria-hidden />
    <div ref={card} className="tour-card" style={{ left: pos?.left ?? 0, top: pos?.top ?? 0, visibility: pos ? 'visible' : 'hidden' }}>
      <div className="row between"><p className="small muted">{tr(`Quick tour, ${i + 1} of ${tourSteps.length}`, `Короткий обзор, ${i + 1} из ${tourSteps.length}`)}</p><span className="tour-steps" aria-hidden>{tourSteps.map((_, k) => <i key={k} className={k <= i ? 'on' : ''} />)}</span></div>
      <div aria-live="polite"><h2 id={`${id}t`}>{t(step.title)}</h2><p id={`${id}p`}>{t(pos?.key === 'more' && step.viaMenu ? step.viaMenu : step.text)}</p></div>
      <div className="row between tour-buttons">{last ? <span /> : <Btn kind="quiet" onClick={onDone}>{tr('Skip', 'Пропустить')}</Btn>}<span className="row" style={{ '--gap': '8px' } as React.CSSProperties}>{i > 0 && <Btn onClick={() => go(i - 1)}>{tr('Back', 'Назад')}</Btn>}<button ref={next} type="button" className="btn primary" onClick={() => go(i + 1)}>{last ? tr('Got it', 'Понятно') : tr('Next', 'Дальше')}</button></span></div>
    </div>
  </dialog>;
}

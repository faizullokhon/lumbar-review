/** Label with a leader line, used by the side view and the view from above. Works as a real button. */
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { T } from '../content/types';
import { structures, type StructureId } from '../content/spine';
import type { P } from './spineShape';
import './spine.css';

export type SpineLang = keyof T;

/** Line breaks for narrow drawings. The full name from the content file is the accessible name. */
const SHORT: Record<StructureId, { en: string[]; ru: string[] }> = {
  vertebra: { en: ['Vertebra'], ru: ['Позвонок'] },
  disc: { en: ['Disc'], ru: ['Диск'] },
  nucleus: { en: ['Nucleus'], ru: ['Пульпозное', 'ядро'] },
  annulus: { en: ['Annulus'], ru: ['Фиброзное', 'кольцо'] },
  canal: { en: ['Spinal', 'canal'], ru: ['Позвоночный', 'канал'] },
  cauda: { en: ['Cauda', 'equina'], ru: ['Конский', 'хвост'] },
  root: { en: ['Nerve', 'root'], ru: ['Нервный', 'корешок'] },
  foramen: { en: ['Foramen'], ru: ['Межпозвонковое', 'отверстие'] },
  recess: { en: ['Lateral', 'recess'], ru: ['Латеральный', 'карман'] },
  facet: { en: ['Facet', 'joint'], ru: ['Фасеточный', 'сустав'] },
  spinous: { en: ['Spinous', 'process'], ru: ['Остистый', 'отросток'] },
  ligament: { en: ['Long', 'ligaments'], ru: ['Продольные', 'связки'] },
};
export const structureName = (id: StructureId, lang: SpineLang) => structures.find((s) => s.id === id)!.name[lang];

export const pressKey = (run: () => void) => (e: KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); run(); }
};

/** True when the drawing itself has room for one-line labels on both sides. */
export function useWide(min = 560) {
  const ref = useRef<HTMLElement>(null);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const o = new ResizeObserver(([e]) => setWide(e.contentRect.width >= min));
    o.observe(el);
    return () => o.disconnect();
  }, [min]);
  return [ref, wide] as const;
}

export interface LabelSpot { id: StructureId; x: number; y: number; to: P; end?: boolean; w?: number }

export function SpineLabel({ id, x, y, to, end, w = 98, wide, lang, on, onPick }: LabelSpot & {
  wide: boolean; lang: SpineLang; on: boolean; onPick: (id: StructureId) => void;
}) {
  const lines = wide ? [structureName(id, lang)] : SHORT[id][lang];
  const h = 49, left = end ? x - w : x - 4, span = Math.max(...lines.map((l) => l.length)) * (lang === 'ru' ? 7.8 : 6.9);
  const x0 = end ? x - span : x, x1 = end ? x : x + span, tall = lines.length > 1 ? 18 : 11;
  // The line leaves the label from the side that faces the target.
  const over = to[0] > x0 - 14 && to[0] < x1 + 14 && Math.abs(to[1] - y) > 24, near = Math.max(x0 + 5, Math.min(to[0], x1 - 5));
  const from: P = over ? [near, to[1] > y ? y + tall : y - tall] : [to[0] < x0 ? x0 - 5 : x1 + 5, y];
  return (
    <g className={`sp-btn sp-label${on ? ' is-on' : ''}`} role="button" tabIndex={0} aria-pressed={on} aria-label={structureName(id, lang)}
      onClick={() => onPick(id)} onKeyDown={pressKey(() => onPick(id))}>
      <path className="sp-halo" d={`M${from}L${to}`} />
      <path className="sp-lead" d={`M${from}L${to}`} />
      <circle className="sp-dot" cx={to[0]} cy={to[1]} r={2.4} />
      <rect className="sp-hit" x={left} y={y - h / 2} width={w + 4} height={h} />
      <rect className="sp-focus" x={left + 1} y={y - h / 2 + 2} width={w + 2} height={h - 4} rx={6} />
      {lines.map((l, i) => (
        <text key={l} x={x} y={y + 4.5 + (i - (lines.length - 1) / 2) * 14.5} textAnchor={end ? 'end' : 'start'}>{l}{i < lines.length - 1 ? ' ' : ''}</text>
      ))}
    </g>
  );
}

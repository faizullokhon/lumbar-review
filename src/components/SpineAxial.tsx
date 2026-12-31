/**
 * One generic lumbar level seen from above, front of the body at the top.
 * `shape` changes the outline of the disc to explain report words. Every shape is a generic illustration:
 * it has no size, side or level taken from a record, and the caption always says so.
 */
import { useState } from 'react';
import type { T } from '../content/types';
import type { StructureId } from '../content/spine';
import { smooth, type P } from './spineShape';
import { SpineLabel, useWide, type LabelSpot, type SpineLang } from './SpineLabel';

export type DiscShape = 'normal' | 'bulge' | 'protrusion' | 'extrusion';

const A = 26, B = 18, N = 2.3, SPOT = -6;                  // half width, half depth, squareness, where the focal shapes sit
const pow = (v: number, e: number) => Math.sign(v) * Math.abs(v) ** e;
const flip = (p: P[]): P[] => p.map(([x, y]) => [-x, y]);

/** Kidney-shaped outline with a slight hollow at the back. size < 1 gives the inner layers. */
function ring(size = 1, count = 112): P[] {
  return Array.from({ length: count }, (_, i) => {
    const t = (i / count) * Math.PI * 2, x = A * size * pow(Math.cos(t), 2 / N), y = B * size * pow(Math.sin(t), 2 / N);
    return [x, y - (y > 0 ? 2.8 * Math.exp(-((x / 10) ** 2)) * (y / (B * size)) : 0)];
  });
}
function outline(shape: DiscShape): P[] {
  const base = ring();
  if (shape === 'bulge') return base.map(([x, y]) => {
    const w = Math.min(1, Math.max(0, (y + 9) / 13)), r = Math.hypot(x / A, y / B) || 1, nx = x / A / A, ny = y / B / B, l = Math.hypot(nx, ny) || 1;
    return [x + (nx / l) * 2.7 * w * r, y + (ny / l) * 2.7 * w * r];
  });
  if (shape === 'protrusion') return base.map(([x, y]) => [x, y > 8 ? y + 4.6 * Math.exp(-(((x - SPOT) / 4.9) ** 2)) : y]);
  if (shape === 'extrusion') {
    const neck = (p: P) => p[1] > 8 && Math.abs(p[0] - SPOT) < 3, first = base.findIndex(neck);
    // The ring runs from right to left along the back, so the dome is listed in that order.
    const dome: P[] = [[2.4, 15.9], [2.3, 17.4], [4.3, 19], [4.9, 21.6], [3, 24], [0, 24.8], [-2.9, 24], [-4.7, 21.7], [-4.2, 19.2], [-2.3, 17.6], [-2.4, 16.2]];
    return [...base.slice(0, first), ...dome.map(([x, y]): P => [x + SPOT, y]), ...base.slice(first).filter((p) => !neck(p))];
  }
  return base;
}
const nucleusPath: Record<DiscShape, string> = (() => {
  const core = ring(0.54, 56).map(([x, y]): P => [x, y + 1]);
  const lean = (reach: number, wide: number): P[] => core.map(([x, y]) => [x + (y > 4 ? (SPOT - x) * 0.35 * Math.exp(-(((x - SPOT) / 6) ** 2)) : 0), y > 3 ? y + reach * Math.exp(-(((x - SPOT) / wide) ** 2)) : y]);
  return { normal: smooth(core, true), bulge: smooth(core.map(([x, y]) => [x * 1.05, y * 1.03]), true), protrusion: smooth(lean(6.5, 4), true), extrusion: smooth(lean(12.5, 2.6), true) };
})();

const canalPath = smooth([[-12.6, 16], [-6, 14], [0, 14], [6, 14], [12.6, 16], [13.6, 20], [11.4, 25], [8.6, 29.4], [4.4, 33.4], [0, 35.4], [-4.4, 33.4], [-8.6, 29.4], [-11.4, 25], [-13.6, 20]], true, 0.14);
const sac = (shape: DiscShape) => {
  const push = shape === 'protrusion' ? 1 : shape === 'extrusion' ? 1.9 : 0;
  return smooth([[0.8 + push * 0.9, 18 + push * 0.4], [5.4, 18.6], [8.2, 22], [7.4, 26.6], [4, 30.2], [0, 31.6], [-4, 30.4], [-7.4 + push * 0.6, 26.8 + push * 0.2], [-8.2 + push * 2.1, 22 + push * 1.9], [-4.6 + push * 2.2, 18.6 + push * 1.6]], true);
};
const nerves: P[] = [[-4.9, 25.4], [-2.6, 27.6], [0, 28.7], [2.6, 27.6], [4.9, 25.4], [-2.2, 24.6], [0.4, 25.6], [2.9, 24.2], [5.4, 22.4], [0.8, 22.4], [3.2, 21.2]];
/** Next root down, waiting in the lateral recess. */
const passing: Record<DiscShape, P> = { normal: [-10.6, 20.6], bulge: [-10.6, 21.4], protrusion: [-11.2, 22.4], extrusion: [-12.4, 21.7] };

const archHalf: P[] = [[4, 34], [8.4, 30], [11.4, 26.6], [13.6, 26], [15.7, 28.6], [16.9, 32], [17.2, 36], [14.4, 39.2], [9.8, 39.8], [5.6, 42.2], [3.5, 46.5], [2.9, 54], [3.7, 60.5], [2.7, 64.4]];
const arch = smooth([[0, 36], ...archHalf, [0, 65.4], ...flip(archHalf).reverse()], true, 0.15);
const sap: P[] = [[14.4, 22.2], [18, 21.4], [22.4, 23.8], [24.6, 28.6], [23, 33.4], [20, 34.2], [18.8, 30.6], [17, 26.8]];
const jointLine: P[] = [[14.4, 24], [16.6, 27.4], [18, 31], [18.6, 35]];
const flavum: P[] = [[1.4, 33.6], [5, 31.4], [8.4, 27.8], [11.4, 24.2]];
const leaving: P[] = [[16.6, 19.6], [21, 17], [26.6, 12], [32.5, 4.5]];
const recess: P[] = [[8.4, 18.4], [12.4, 17.6], [13.6, 20.4], [11.6, 24], [8.8, 24]];
const foramen: P[] = [[13.8, 18.4], [18, 15.6], [22.6, 11.8], [26.6, 14], [24, 19.6], [19, 20.6], [15, 21]];
const both = (p: P[]) => [smooth(p, true, 0.15), smooth(flip(p), true, 0.15)];
const bothOpen = (p: P[]) => [smooth(p, false), smooth(flip(p), false)];
const lamellae = [0.93, 0.86, 0.79, 0.72, 0.65].map((s) => smooth(ring(s, 56), true));

export const SHAPES: { id: DiscShape; name: T; text: T }[] = [
  { id: 'normal', name: { en: 'Ordinary', ru: 'Обычный' }, text: { en: 'The disc ends level with the edge of the bone.', ru: 'Край диска совпадает с краем кости.' } },
  { id: 'bulge', name: { en: 'Bulge', ru: 'Выбухание' }, text: { en: 'Bulge: a low, wide spread past the edge of the bone, over more than a quarter of the way round.', ru: 'Выбухание: край невысоко и широко выходит за край кости, больше чем на четверть окружности.' } },
  { id: 'protrusion', name: { en: 'Protrusion', ru: 'Протрузия' }, text: { en: 'Protrusion: a local bump with a base wider than its height.', ru: 'Протрузия: локальный выступ, основание которого шире его высоты.' } },
  { id: 'extrusion', name: { en: 'Extrusion', ru: 'Экструзия' }, text: { en: 'Extrusion: disc material reaches out through a narrow neck and is wider than that neck.', ru: 'Экструзия: ткань диска выходит через узкую шейку и становится шире неё.' } },
];
const TXT = {
  aria: { en: 'One lumbar level seen from above, front of the body at the top', ru: 'Один поясничный уровень, вид сверху, передняя сторона тела вверху' },
  pick: { en: 'Shape of the disc edge', ru: 'Форма края диска' },
  edge: { en: 'The dashed line is the ordinary edge.', ru: 'Пунктир показывает обычный край.' },
  cap: { en: 'Generic illustration, not your scan. Seen from above. MRI slices are usually shown from below, so left and right swap.', ru: 'Условный рисунок, не ваш снимок. Вид сверху. Срезы МРТ обычно показывают снизу, поэтому право и лево меняются местами.' },
  front: { en: 'front', ru: 'спереди' }, back: { en: 'back', ru: 'сзади' },
};

export interface SpineAxialProps {
  structure?: StructureId | null; onStructure: (id: StructureId) => void; lang: SpineLang;
  /** Leave out to let the drawing keep its own choice and show the switch. */
  shape?: DiscShape; onShape?: (shape: DiscShape) => void;
}

export function SpineAxial({ structure = null, onStructure, lang, shape, onShape }: SpineAxialProps) {
  const [ref, wide] = useWide(600);
  const [own, setOwn] = useState<DiscShape>('normal');
  const now = shape ?? own, change = onShape ?? (shape === undefined ? setOwn : undefined);
  const k = wide ? 3.55 : 3, ox = wide ? 298 : 160, oy = wide ? 98 : 106, W = wide ? 640 : 320, H = wide ? 366 : 356;
  const px = (p: P): P => [ox + p[0] * k, oy + p[1] * k];
  const hot = (...ids: StructureId[]) => (structure && ids.includes(structure) ? ' sp-hot' : '');
  const edge = outline(now), rim = smooth(edge, true);
  const pll = smooth(edge.filter((p) => p[1] > 11 && Math.abs(p[0]) < 11).map(([x, y]) => [x, y + 0.9]), false);
  const rootDots: P[] = [passing[now], [10.6, now === 'bulge' ? 21.4 : 20.6]];
  const spots = ([
    ['annulus', [4, 24], [146, 46], [-15, -13.2]], ['nucleus', [316, 24], [444, 46], [6, -1]],
    ['root', [4, 154], [146, 116], [-25, 13.6]], ['foramen', [316, 243], [444, 132], [18.6, 18.6]],
    ['facet', [4, 218], [146, 190], [-17.4, 29.4]], ['canal', [316, 291], [444, 204], [6.2, 30.4]],
    ['recess', [4, 265], [146, 254], [-10.6, 21.4]], ['spinous', [316, 337], [444, 296], [1.2, 57]],
    ['cauda', [4, 313], [146, 318], [-1.6, 28]],
  ] as [StructureId, P, P, P][]).map(([id, s, w, to]): LabelSpot => ({ id, x: (wide ? w : s)[0], y: (wide ? w : s)[1], to: px(to), end: wide ? w[0] < 300 : s[0] > 160, w: wide ? (w[0] < 300 ? 142 : 188) : id === 'root' ? 58 : 104 }));

  return (
    <figure className="sp-fig" ref={ref}>
      {change && (
        <div className="sp-shapes" role="group" aria-label={TXT.pick[lang]}>
          {SHAPES.map((s) => <button key={s.id} type="button" aria-pressed={now === s.id} onClick={() => change(s.id)}>{s.name[lang]}</button>)}
        </div>
      )}
      <svg className={`sp-svg${wide ? ' is-wide' : ''}`} viewBox={`0 0 ${W} ${H}`} role="group" aria-label={TXT.aria[lang]}>
        <g transform={`translate(${ox} ${oy}) scale(${k})`} className="sp-thin" aria-hidden="true">
          <path className={`sp-canal${hot('canal')}`} d={canalPath} />
          {both(foramen).map((d) => <path key={d} className={`sp-zone${hot('foramen')}`} d={d} />)}
          <path className="sp-sac sp-pick" d={sac(now)} onClick={() => onStructure('cauda')} />
          {nerves.map(([x, y], i) => <circle key={i} className={`sp-node${hot('cauda')}`} cx={x + (now === 'extrusion' && x < 2 ? 1.1 : 0)} cy={y + (now === 'extrusion' ? 0.5 : 0)} r={0.95} />)}
          {bothOpen(flavum).map((d) => <path key={d} className="sp-lig" d={d} />)}
          <g className="sp-pick" onClick={() => onStructure('disc')}>
            <path className={`sp-disc${hot('disc', 'annulus')}`} d={rim} />
            {lamellae.map((d) => <path key={d} className="sp-lamella" d={d} />)}
          </g>
          <path className={`sp-nucleus sp-pick${hot('nucleus')}`} d={nucleusPath[now]} onClick={() => onStructure('nucleus')} />
          {now !== 'normal' && <path className="sp-edge" d={smooth(ring(), true)} />}
          <path className={`sp-lig${hot('ligament')}`} d={pll} />
          {both(sap).map((d) => <path key={d} className={`sp-bone sp-pick${hot('vertebra')}`} d={d} onClick={() => onStructure('facet')} />)}
          <path className={`sp-bone sp-pick${hot('vertebra', 'spinous')}`} d={arch} onClick={() => onStructure('spinous')} />
          {bothOpen(jointLine).map((d) => <path key={d} className={`sp-joint sp-pick${hot('facet')}`} d={d} onClick={() => onStructure('facet')} />)}
          {both(recess).map((d) => <path key={d} className={`sp-zone${hot('recess')}`} d={d} />)}
          <g className="sp-pick" onClick={() => onStructure('root')}>
            {bothOpen(leaving).map((d, i) => (
              <g key={d}><path className="sp-rootline sp-thick" d={d} /><path className="sp-root sp-thick" d={d} />
                <ellipse className={`sp-node${hot('root')}`} rx={3.4} ry={2.1} transform={`translate(${i ? -21 : 21} 16.8) rotate(${i ? 38 : -38})`} /></g>
            ))}
            {rootDots.map(([x, y], i) => <circle key={i} className={`sp-node${hot('root')}`} cx={x} cy={y} r={1.75} />)}
          </g>
        </g>
        <g aria-hidden="true" className="sp-way"><text x={ox} y={wide ? 20 : 36} textAnchor="middle">{TXT.front[lang]}</text><text x={ox} y={px([0, 66])[1] + 17} textAnchor="middle">{TXT.back[lang]}</text></g>
        {spots.map((s) => <SpineLabel key={s.id} {...s} wide={wide} lang={lang} on={structure === s.id} onPick={onStructure} />)}
      </svg>
      <figcaption className="sp-cap" aria-live="polite">
        {SHAPES.find((s) => s.id === now)!.text[lang]} {now !== 'normal' && `${TXT.edge[lang]} `}{TXT.cap[lang]}
      </figcaption>
    </figure>
  );
}

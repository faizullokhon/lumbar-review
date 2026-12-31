/**
 * Side view of the lower back, L1 to S1, facing left.
 * It is a cut through the middle (bodies, discs, canal, spinous processes). The side joints and pedicles
 * nearest the viewer are laid over it as see-through bone, with the roots leaving between them.
 * Generic anatomy only. The discs are always drawn in their ordinary shape, whatever the record says.
 */
import type { LevelId, StructureId } from '../content/spine';
import { levels } from '../content/spine';
import { at, bones, discs, mix, mixP, sacrum, smooth, type P, type Plate } from './spineShape';
import { SpineLabel, pressKey, useWide, type LabelSpot, type SpineLang } from './SpineLabel';

const poly = (p: P[]) => 'M' + p.map((q) => `${q[0].toFixed(2)} ${q[1].toFixed(2)}`).join('L') + 'Z';

/** Outline between two plates. waist > 0 pulls the front and back walls in, waist < 0 lets them swell. */
function block(a: Plate, b: Plate, waist: [number, number], round: number, dish = 0, size = 1): string {
  const pts: P[] = [], n = 14, c = 5;
  const q = (u: number, v: number): P => {
    const s = Math.sin(Math.PI * Math.min(1, Math.max(0, v)));
    const pull = u < 0 ? waist[0] : waist[1], cup = Math.sin((Math.PI * (u + 1)) / 2) * dish;
    const h = mix(a.half, b.half, v) * size, tilt = mix(a.tilt, b.tilt, v);
    return at(mixP(a.c, b.c, v), tilt, u * h - Math.sign(u) * pull * s * Math.abs(u), v < 0.5 ? cup : -cup);
  };
  const len = Math.hypot(b.c[0] - a.c[0], b.c[1] - a.c[1]), ru = round / a.half, rv = round / len;
  const corner = (cu: number, cv: number, from: number) => {
    for (let i = 0; i <= c; i++) { const t = from + (i / c) * (Math.PI / 2); pts.push(q(cu + Math.cos(t) * ru, cv + Math.sin(t) * rv)); }
  };
  for (let i = 1; i < n; i++) pts.push(q(mix(-1 + ru, 1 - ru, i / n), 0));
  corner(1 - ru, rv, -Math.PI / 2);
  for (let i = 1; i < n; i++) pts.push(q(1, mix(rv, 1 - rv, i / n)));
  corner(1 - ru, 1 - rv, 0);
  for (let i = 1; i < n; i++) pts.push(q(mix(1 - ru, -1 + ru, i / n), 1));
  corner(-1 + ru, 1 - rv, Math.PI / 2);
  for (let i = 1; i < n; i++) pts.push(q(-1, mix(1 - rv, rv, i / n)));
  corner(-1 + ru, rv, Math.PI);
  return poly(pts);
}

/** Nucleus: a lens inside the disc, a little behind the middle. */
const core = (a: Plate, b: Plate) => {
  const cut = (v: number): Plate => ({ c: at(mixP(a.c, b.c, v), mix(a.tilt, b.tilt, v), 1.8, 0), tilt: mix(a.tilt, b.tilt, v), half: a.half });
  return block(cut(0.2), cut(0.8), [-1.6, -1.6], 1.6, -0.6, 0.5);
};

const H = 17, CANAL = 16;                                  // half depth of a body, depth of the canal
const T12: { top: Plate; bottom: Plate } = {
  top: { c: at(bones[0].top.c, -21, 0, -20), tilt: -22, half: 15.6 }, bottom: { c: at(bones[0].top.c, -21, 0, -6.2), tilt: -22, half: 16.2 },
};
const plates: Plate[] = [T12.top, T12.bottom, ...bones.flatMap((b) => [b.top, b.bottom]), ...sacrum.slice(0, 5)];
const sacralDepth = [15, 12.5, 10, 8, 6.5];
const canalAt = (i: number, f: number): P => {
  const p = plates[i], d = i < 12 ? CANAL : sacralDepth[i - 12];
  return at(p.c, p.tilt, p.half + d * f, 0);
};
const all = plates.map((_, i) => i);
const upToS2 = all.slice(0, 14);
const canalPath = smooth([...all.map((i) => canalAt(i, 0)), ...all.map((i) => canalAt(i, 1)).reverse()], true, 0.12);
const sacTip = at(sacrum[1].c, 38, sacrum[1].half + 6, 11);
const sacPath = smooth([...upToS2.map((i) => canalAt(i, 0.14)), sacTip, ...upToS2.map((i) => canalAt(i, 0.88)).reverse()], true, 0.13);
const allPath = smooth(plates.slice(0, 15).map((p) => at(p.c, p.tilt, -p.half - 0.9, 0)), false, 0.12);
const pllPath = smooth(plates.slice(0, 14).map((p) => at(p.c, p.tilt, p.half + 1, 0)), false, 0.12);

// The cord fills the upper canal and tapers to a point beside the L1-L2 disc.
const cordPath = smooth([canalAt(0, 0.3), canalAt(1, 0.3), canalAt(2, 0.33), mixP(canalAt(2, 0.42), canalAt(3, 0.42), 0.7), canalAt(4, 0.56),
  mixP(canalAt(2, 0.74), canalAt(3, 0.68), 0.7), canalAt(2, 0.8), canalAt(1, 0.8), canalAt(0, 0.8)], true, 0.14);
const strands = [0.24, 0.34, 0.45, 0.56, 0.67, 0.78].map((f, n) => {
  const start = mixP(canalAt(2, mix(0.42, 0.72, n / 5)), canalAt(3, mix(0.46, 0.66, n / 5)), 0.55 + (n % 3) * 0.12);
  const end = 13 - (n % 2);
  return smooth([start, ...all.slice(4, end + 1).map((i) => canalAt(i, mix(f, 0.52, i > 11 ? (i - 11) * 0.3 : 0)))], false, 0.14);
});

/** Midline cut of one spinous process, in the frame of its own vertebra. Lower ones are shorter and turned down more. */
const SPINE_LEN = [29, 31, 32, 29, 22], SPINE_DROP = [2, 6, 9, 16, 30];
const spinous = bones.map((b, i) => {
  const L = SPINE_LEN[i], base: P = at(b.c, b.tilt, H + CANAL + 0.5, 3), t = b.tilt - SPINE_DROP[i], h = i === 4 ? 0.8 : 1;
  const q = (x: number, y: number) => at(base, t, x, y * h);
  return smooth([q(0, -8), q(4, -9.5), q(L * 0.35, -7), q(L * 0.7, -7.5), q(L * 0.95, -8), q(L, -3), q(L, 5), q(L * 0.93, 10), q(L * 0.65, 9.5), q(L * 0.35, 7), q(5, 7), q(1, 9), q(-0.5, 3)], true, 0.15);
});
/** Outline of the near-side pedicle, pars and joint processes, tied to the joints above and below it. */
const JOINT = 14.5;
const jointAt = (d: { c: P; tilt: number; top: Plate }, x: number, y: number) => at(d.c, d.tilt, d.top.half + JOINT + x + y * 0.14, y);
const above = [{ c: at(bones[0].top.c, -21, 0, -3), tilt: -21, top: bones[0].top }, ...discs.slice(0, 4)];
const arches = bones.map((b, i) => {
  const u = above[i], d = discs[i], q = (x: number, y: number) => at(b.c, b.tilt, H + x, y);
  return smooth([q(-3, -11), q(2.5, -11), jointAt(u, -7, 1), jointAt(u, -5.6, -5), jointAt(u, -2.6, -9.5), jointAt(u, -0.8, -6), jointAt(u, -0.8, 1), jointAt(u, -0.4, 7),
    q(19.5, -1), q(20.5, 6), jointAt(d, 6.8, -4), jointAt(d, 6.6, 4), jointAt(d, 4.2, 9.5), jointAt(d, 1.4, 7), jointAt(d, 0.8, 0), jointAt(d, 0.2, -6),
    q(9.6, 6), q(6.5, 2.4), q(2, 2), q(-3, 2.6)], true, 0.15);
});
const sacralArch = (() => {
  const u = discs[4], s = sacrum[1];
  return smooth([jointAt(u, -6.5, 8), jointAt(u, -6.4, 0), jointAt(u, -3, -6.5), jointAt(u, -0.8, -3), jointAt(u, -0.7, 5), at(s.c, s.tilt, 30, 2), at(s.c, s.tilt, 26, 9), at(s.c, s.tilt, 19, 3)], true, 0.15);
})();
const joints = discs.map((d) => smooth([jointAt(d, 0, -6), jointAt(d, 0.3, 0), jointAt(d, 0.2, 6)], false));
const foramina = discs.map((d, i) => {
  const b = bones[i], u = (x: number, y: number) => at(b.c, b.tilt, H + x, y), l = (x: number, y: number) => at(d.c, d.tilt, H + x, y);
  const low = d.height / 2 + (i === 4 ? 3 : 2.2);
  return smooth([u(0.6, 6), u(2.6, 3), u(6, 3.4), u(8.4, 7), l(7.4, -3), l(6.4, low - 1.5), l(3.4, low), l(1.4, low - 2), l(1.6, -1)], true, 0.16);
});
const recesses = bones.map((b) => smooth([at(b.c, b.tilt, H + 1.5, -12), at(b.c, b.tilt, H + 6.5, -12), at(b.c, b.tilt, H + 6, 1), at(b.c, b.tilt, H + 1.5, 1)], true, 0.12));

/** Each root crosses the disc above, passes the inner side of its pedicle and leaves below it. */
const rootPts: P[][] = bones.map((b, i) => [at(above[i].c, above[i].tilt, H + 4.6, 0), at(b.c, b.tilt, H + 4.4, -7), at(b.c, b.tilt, H + 4.6, 1), at(b.c, b.tilt, H + 3.6, 7.5),
  at(discs[i].c, discs[i].tilt, H - 3, -1), at(discs[i].c, discs[i].tilt, H - 9.5, 7)]);
rootPts.push([at(discs[4].c, discs[4].tilt, H + 4.6, -1), at(sacrum[0].c, 40, H + 3.6, 7), at(sacrum[1].c, 38, sacrum[1].half + 1, 4), at(sacrum[2].c, 34, 4, 0), at(sacrum[2].c, 34, -4, 9)]);
const roots = rootPts.map((p) => smooth(p, false, 0.17));
const ganglia = rootPts.map((p, i) => (i < 5 ? p[3] : p[2]));

const sacrumPath = (() => {
  const s = sacrum.slice(0, 7);
  return smooth([at(s[0].c, 40, -16.2, 0.6), at(s[0].c, 40, -8, 0.4), at(s[0].c, 40, 8, 0.4), at(s[0].c, 40, 16.2, 0.6), ...s.slice(1).map((p) => at(p.c, p.tilt, p.half, 0)),
    ...s.slice(1).reverse().map((p) => at(p.c, p.tilt, -p.half, 0)), at(s[0].c, 40, -17, 3.5)], true, 0.14);
})();
const sacralBack = (() => {
  const s = sacrum.slice(0, 7), dep = [15, 12.5, 10, 8, 6.5, 5, 4], thick = [5, 9, 7, 9, 6, 7, 4];
  return smooth([...s.slice(1).map((p, i) => at(p.c, p.tilt, p.half + dep[i + 1], 0)), ...s.slice(1).map((p, i) => at(p.c, p.tilt, p.half + dep[i + 1] + thick[i + 1], 0)).reverse(), at(s[1].c, 39, s[1].half + 15, -5)], true, 0.15);
})();
const sacralScars = sacrum.slice(2, 6).filter((_, i) => i % 2 === 0).map((p) => smooth([at(p.c, p.tilt, -p.half * 0.8, 0), at(p.c, p.tilt, p.half * 0.8, 0)], false));

const TXT = {
  aria: { en: 'Side view of the lower back from L1 to the sacrum, front on the left', ru: 'Поясничный отдел сбоку, от L1 до крестца, передняя сторона слева' },
  cap: { en: 'General anatomy, facing left. The side joints are drawn see-through. This is not your scan.', ru: 'Общая анатомия, лицом влево. Боковые суставы показаны полупрозрачными. Это не ваш снимок.' },
  ring: { en: 'Level with a documented finding', ru: 'Уровень, по которому есть запись в заключении' },
  noted: { en: 'has a documented finding', ru: 'есть запись в заключении' },
  roots: { en: 'Leaves here', ru: 'Выходит здесь' }, passes: { en: 'Passes behind', ru: 'Проходит позади' },
};

export interface SpineSideProps {
  level?: LevelId | null; structure?: StructureId | null; lang: SpineLang; marked?: LevelId[];
  onLevel: (id: LevelId) => void; onStructure: (id: StructureId) => void;
}

export function SpineSide({ level = null, structure = null, onLevel, onStructure, marked = [], lang }: SpineSideProps) {
  const [ref, wide] = useWide(600);
  const k = wide ? 1.95 : 1.65, ox = wide ? 262 : 92, oy = wide ? 216 : 194, W = wide ? 640 : 320, HGT = wide ? 470 : 408;
  const px = (p: P): P => [ox + p[0] * k, oy + p[1] * k];
  const hot = (...ids: StructureId[]) => (structure && ids.includes(structure) ? ' sp-hot' : '');
  const pick = levels.findIndex((l) => l.id === level);
  const spots = ([
    ['ligament', [8, 20], [150, 40], at(bones[0].top.c, -20, -17.6, 4)],
    ['vertebra', [8, 66], [150, 96], at(bones[0].c, -20, -10, 5)],
    ['disc', [8, 385], [150, 430], at(discs[4].c, discs[4].tilt, -13, 0)],
    ['canal', [222, 38], [440, 60], at(bones[0].top.c, -20, H + 14.6, -2)],
    ['cauda', [222, 105], [440, 126], at(discs[1].c, discs[1].tilt, H + 10.5, -5)],
    ['spinous', [222, 158], [440, 186], at(bones[1].c, bones[1].tilt, 60, 9)],
    ['facet', [222, 215], [440, 246], jointAt(discs[2], 0.3, 2)],
    ['foramen', [210, 283], [440, 318], at(discs[3].c, discs[3].tilt, H + 4.6, 1.5)],
    ['root', [222, 352], [440, 392], rootPts[5][1]],
  ] as [StructureId, P, P, P][]).map(([id, s, w, to]): LabelSpot => ({ id, x: (wide ? w : s)[0], y: (wide ? w : s)[1], to: px(to), end: wide && w[0] < 300, w: wide ? 190 : s[0] < 100 ? 80 : 100 }));

  return (
    <figure className="sp-fig" ref={ref}>
      <svg className={`sp-svg${wide ? ' is-wide' : ''}`} viewBox={`0 0 ${W} ${HGT}`} role="group" aria-label={TXT.aria[lang]}>
        <defs>
          <linearGradient id="sp-fade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#000" /><stop offset=".085" stopColor="#fff" /><stop offset=".93" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
          <mask id="sp-side-mask" maskUnits="userSpaceOnUse" x="-60" y="-106" width="180" height="246"><rect x="-60" y="-106" width="180" height="246" fill="url(#sp-fade)" /></mask>
        </defs>
        <g transform={`translate(${ox} ${oy}) scale(${k})`} aria-hidden="true">
          <g mask="url(#sp-side-mask)" className="sp-thin">
            <path className={`sp-canal${hot('canal')}`} d={canalPath} />
            <path className="sp-sac sp-pick" d={sacPath} onClick={() => onStructure('cauda')} />
            {strands.map((d) => <path key={d} className={`sp-strand${hot('cauda')}`} d={d} />)}
            <path className="sp-cord" d={cordPath} />
            <path className="sp-disc" d={block(T12.bottom, bones[0].top, [-0.8, -0.3], 2)} />
            <path className="sp-bone" d={block(T12.top, T12.bottom, [1, 0.6], 2)} />
            <path className={`sp-bone${hot('vertebra')}`} d={sacrumPath} />
            <path className="sp-bone" d={sacralBack} />
            {sacralScars.map((d) => <path key={d} className="sp-grain" d={d} />)}
            {bones.map((b, i) => <path key={b.name} className={`sp-bone sp-pick${hot('vertebra')}`} d={block(b.top, b.bottom, [2.1, 1.3], 2.2, 0.7)} onClick={() => onStructure('vertebra')} data-i={i} />)}
            {spinous.map((d, i) => <path key={i} className={`sp-bone sp-pick${hot('vertebra', 'spinous')}`} d={d} onClick={() => onStructure('spinous')} />)}
          </g>
        </g>
        {discs.map((d, i) => {
          const on = level === d.id, l = levels[i], noted = marked.includes(d.id), front = px(at(d.c, d.tilt, -H - 1.5, 0)), end = px(at(d.c, d.tilt, H, 0));
          const tx = wide ? 150 : 20, hx = wide ? 78 : 0, y = front[1];
          return (
            <g key={d.id} className={`sp-btn sp-level${on ? ' is-on' : ''}`} role="button" tabIndex={0} aria-pressed={on}
              aria-label={`${d.id.replace('-', '–')}. ${l.name[lang]}${noted ? `, ${TXT.noted[lang]}` : ''}`} onClick={() => onLevel(d.id)} onKeyDown={pressKey(() => onLevel(d.id))}>
              <rect className="sp-hit" x={hx} y={y - 25} width={end[0] - hx} height={50} />
              <g transform={`translate(${ox} ${oy}) scale(${k})`} className="sp-thin">
                <path className={`sp-disc${hot('disc', 'annulus')}`} d={block(d.top, d.bottom, [-1.1, -0.5], 1.8, -0.7, 0.985)} />
                <path className={`sp-nucleus${hot('nucleus')}`} d={core(d.top, d.bottom)} />
              </g>
              <path className="sp-lead" d={`M${wide ? tx + 5 : tx + 37} ${y}L${front[0]} ${front[1]}`} />
              {noted && <circle className="sp-ring" cx={wide ? tx - 48 : 9} cy={y} r={5} />}
              <text x={tx} y={y + 4.5} textAnchor={wide ? 'end' : 'start'}>{d.id.replace('-', '–')}</text>
              <rect className="sp-focus" x={hx + 1.5} y={y - 23.5} width={end[0] - hx - 3} height={47} rx={7} />
            </g>
          );
        })}
        <g transform={`translate(${ox} ${oy}) scale(${k})`} className="sp-thin" aria-hidden="true">
          <path className={`sp-lig${hot('ligament')}`} d={allPath} pointerEvents="none" mask="url(#sp-side-mask)" />
          <path className={`sp-lig${hot('ligament')}`} d={pllPath} pointerEvents="none" mask="url(#sp-side-mask)" />
          <path className="sp-ghost" d={sacralArch} />
          {arches.map((d, i) => <path key={i} className={`sp-ghost${hot('vertebra')}`} d={d} />)}
          {joints.map((d, i) => <path key={i} className={`sp-joint sp-pick${hot('facet')}`} d={d} onClick={() => onStructure('facet')} />)}
          {foramina.map((d, i) => <path key={i} className={`sp-zone${hot('foramen')}`} d={d} />)}
          {recesses.map((d, i) => <path key={i} className={`sp-zone${hot('recess')}`} d={d} />)}
          {roots.map((d, i) => {
            const lit = pick < 0 || i === pick || i === pick + 1;
            return (
              <g key={i} opacity={lit ? 1 : 0.4} className="sp-pick" onClick={() => onStructure('root')}>
                <path className="sp-rootline" d={d} /><path className="sp-root" d={d} />
                <circle className="sp-node" cx={ganglia[i][0]} cy={ganglia[i][1]} r={2.5} />
                {structure === 'root' && <path className="sp-strand sp-hot" d={d} />}
              </g>
            );
          })}
        </g>
        <g aria-hidden="true" pointerEvents="none">
          {bones.map((b) => { const p = px(at(b.c, b.tilt, -6, 0)); return <text key={b.name} className="sp-onbone" x={p[0]} y={p[1] + 4}>{b.name}</text>; })}
          {(() => { const p = px(at(sacrum[1].c, 38, -4, -1)); return <text className="sp-onbone" x={p[0]} y={p[1] + 4}>S1</text>; })()}
          {pick >= 0 && [pick, pick + 1].map((i) => {
            const e = rootPts[i], p = px(e[e.length - 1]);
            return <g key={i} className="sp-tag"><rect x={p[0] - 13} y={p[1] - 6} width={26} height={17} rx={8.5} /><text x={p[0]} y={p[1] + 6.5}>{i < 5 ? `L${i + 1}` : 'S1'}</text></g>;
          })}
        </g>
        {spots.map((s) => <SpineLabel key={s.id} {...s} wide={wide} lang={lang} on={structure === s.id} onPick={onStructure} />)}
      </svg>
      <figcaption className="sp-cap">
        {pick >= 0 && <span>{TXT.roots[lang]}: {levels[pick].exitingRoot}. {TXT.passes[lang]}: {levels[pick].traversingRoot}. </span>}
        {TXT.cap[lang]}
        {marked.length > 0 && <><br /><span className="sp-key" aria-hidden="true" />{TXT.ring[lang]}</>}
      </figcaption>
    </figure>
  );
}

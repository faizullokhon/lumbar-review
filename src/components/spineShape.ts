/**
 * One sagittal model of L1 to S1, shared by the side view and the 3D view so both show the same curve.
 * Units are roughly millimetres. x grows towards the back, y grows downwards.
 * Tilt is in degrees: positive means the front edge of an endplate sits lower than its back edge.
 * The numbers are rounded, typical proportions for a generic adult. They are not anyone's measurements.
 */
import type { LevelId } from '../content/spine';

export type P = [number, number];
export interface Plate { c: P; tilt: number; half: number }       // endplate centre, tilt, half depth
export interface Bone { name: string; top: Plate; bottom: Plate; c: P; tilt: number; width: number }
export interface Disc { id: LevelId; top: Plate; bottom: Plate; c: P; tilt: number; height: number }

export const LEVEL_IDS: LevelId[] = ['L1-L2', 'L2-L3', 'L3-L4', 'L4-L5', 'L5-S1'];

const START_TILT = -20;
const BODIES = [
  { h: 26, half: 16.5, wedge: 0, width: 42 },
  { h: 27, half: 17, wedge: 0, width: 44 },
  { h: 27, half: 17.3, wedge: 1, width: 46 },
  { h: 27, half: 17.5, wedge: 2, width: 48.5 },
  { h: 27, half: 17.5, wedge: 9, width: 51 },
];
const DISCS = [
  { h: 6.6, wedge: 5 }, { h: 7.2, wedge: 7 }, { h: 7.8, wedge: 9 }, { h: 8.8, wedge: 13 }, { h: 8.2, wedge: 14 },
];
export const SACRUM_HALF = 16.5;

const rad = (d: number) => (d * Math.PI) / 180;
/** Direction towards the back along a plate. */
export const back = (tilt: number): P => [Math.cos(rad(tilt)), -Math.sin(rad(tilt))];
/** Direction down the column, at right angles to a plate. */
export const down = (tilt: number): P => [Math.sin(rad(tilt)), Math.cos(rad(tilt))];
export const at = (c: P, tilt: number, x: number, y: number): P => {
  const b = back(tilt), d = down(tilt);
  return [c[0] + b[0] * x + d[0] * y, c[1] + b[1] * x + d[1] * y];
};
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const mixP = (a: P, b: P, t: number): P => [mix(a[0], b[0], t), mix(a[1], b[1], t)];

function build() {
  const bones: Bone[] = [], discs: Disc[] = [];
  let c: P = [0, 0], tilt = START_TILT;
  BODIES.forEach((b, i) => {
    const top: Plate = { c, tilt, half: b.half };
    const mid = tilt + b.wedge / 2;
    const bottom: Plate = { c: at(c, mid, 0, b.h), tilt: tilt + b.wedge, half: b.half + 0.3 };
    bones.push({ name: `L${i + 1}`, top, bottom, c: mixP(top.c, bottom.c, 0.5), tilt: mid, width: b.width });
    const d = DISCS[i], dm = bottom.tilt + d.wedge / 2;
    const next: Plate = { c: at(bottom.c, dm, 0, d.h), tilt: bottom.tilt + d.wedge, half: BODIES[i + 1]?.half ?? SACRUM_HALF };
    discs.push({ id: LEVEL_IDS[i], top: bottom, bottom: next, c: mixP(bottom.c, next.c, 0.5), tilt: dm, height: d.h });
    c = next.c; tilt = next.tilt;
  });
  // Centre the column on L3 so both views can place it easily.
  const o = bones[2].c, shift = (p: P): P => [p[0] - o[0], p[1] - o[1]];
  const move = (q: Plate): Plate => ({ ...q, c: shift(q.c) });
  return {
    bones: bones.map((b) => ({ ...b, top: move(b.top), bottom: move(b.bottom), c: shift(b.c) })),
    discs: discs.map((d) => ({ ...d, top: move(d.top), bottom: move(d.bottom), c: shift(d.c) })),
  };
}
export const { bones, discs } = build();

/** Sacrum as a chain of plates: [distance along the bone, tilt, half depth, half width]. It curves forward again at the bottom. */
export interface SacralPlate extends Plate { half: number; wide: number; s: number }
export const sacrum: SacralPlate[] = (() => {
  const rows = [
    [0, 40, 16.5, 24], [14, 39, 14, 25], [28, 34, 11.8, 24], [42, 27, 9.6, 22], [56, 17, 7.8, 19],
    [70, 5, 6.4, 15], [83, -9, 5.4, 11], [95, -24, 4.2, 8], [106, -36, 3, 5], [115, -44, 1.8, 3],
  ];
  const out: SacralPlate[] = [];
  let c = discs[4].bottom.c;
  rows.forEach(([s, tilt, half, wide], i) => {
    if (i) { const p = rows[i - 1]; c = at(c, (p[1] + tilt) / 2, 0, s - p[0]); }
    // The front wall falls away faster than the back wall, so the plate centres drift back a little.
    out.push({ c: at(c, tilt, (16.5 - half) * 0.35, 0), tilt, half, wide, s });
  });
  return out;
})();

/** Smooth closed or open curve through points, as an SVG path. */
export function smooth(pts: P[], closed: boolean, k = 1 / 6): string {
  const n = pts.length, g = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  const f = (v: number) => Math.round(v * 100) / 100;
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
    d += `C${f(b[0] + (c[0] - a[0]) * k)} ${f(b[1] + (c[1] - a[1]) * k)} ${f(c[0] - (e[0] - b[0]) * k)} ${f(c[1] - (e[1] - b[1]) * k)} ${f(c[0])} ${f(c[1])}`;
  }
  return closed ? d + 'Z' : d;
}

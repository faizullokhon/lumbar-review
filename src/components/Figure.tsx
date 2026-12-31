import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  add, mix, pitch, poses, side, solve,
  type Anchor, type Chain, type Frame, type Keyframe, type Layer, type LimbName, type PoseSet, type Prop, type Skeleton, type V3,
} from '../content/poses';

/* A movement drawn as an anatomical plate. The skeleton comes from src/content/poses.ts;
   this file gives it flesh, a visible lumbar spine and equipment, and plays it. */

const W = 240, H = 180, GROUND = 162;
const C = {
  body: 'var(--fig-body, #3E5F6B)', far: 'var(--fig-far, #9DB4BC)', bone: 'var(--fig-bone, #E9E1CF)',
  disc: 'var(--fig-disc, #5C9DC4)', prop: 'var(--fig-prop, #B9C4C2)', line: 'var(--fig-line, #16242B)',
  /** Hairline between overlapping limbs. A theme with a pale body can set --fig-edge to a dark tone. */
  edge: 'var(--fig-edge, var(--fig-bone, #E9E1CF))',
};

/* ------------------------------------------------------------------- shapes */

/** An ellipse on the picture: centre and the matrix whose support function gives its outline. */
type Blob = readonly [x: number, y: number, xx: number, xy: number, yy: number];
type P2 = readonly [number, number];
interface Shape { id: string; d: string; fill?: string; stroke?: string; w?: number; o?: number; fo?: number; body?: boolean }

const STEPS = 22;
const NORMALS = Array.from({ length: STEPS }, (_, i) => [Math.cos((i / STEPS) * 2 * Math.PI), Math.sin((i / STEPS) * 2 * Math.PI)] as const);
const n2 = (v: number) => Math.round(v * 100) / 100;
const poly = (pts: readonly P2[], close = true) => (pts.length ? `M${pts.map((p) => `${n2(p[0])} ${n2(p[1])}`).join('L')}${close ? 'Z' : ''}` : '');

function edge(b: Blob, nx: number, ny: number): readonly [number, number, number] {
  const vx = b[2] * nx + b[3] * ny, vy = b[3] * nx + b[4] * ny, h = Math.sqrt(Math.max(1e-6, vx * nx + vy * ny));
  return [b[0] + vx / h, b[1] + vy / h, b[0] * nx + b[1] * ny + h];
}
/** Convex skin around two ellipses. */
function skin(a: Blob, b: Blob): string {
  return poly(NORMALS.map(([nx, ny]) => { const p = edge(a, nx, ny), q = edge(b, nx, ny); return p[2] >= q[2] ? p : q; }).map((p) => [p[0], p[1]] as const));
}
/** Skin along a chain of ellipses, with rounded steps in between when smooth. */
function loft(blobs: readonly Blob[], smooth = false): string {
  let chain = blobs;
  if (smooth) {
    const out: Blob[] = [];
    for (let i = 0; i < blobs.length - 1; i++) {
      const p0 = blobs[Math.max(0, i - 1)], p1 = blobs[i], p2 = blobs[i + 1], p3 = blobs[Math.min(blobs.length - 1, i + 2)];
      for (const t of [0, 0.5]) {
        out.push(p1.map((_, k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t)) as unknown as Blob);
      }
    }
    out.push(blobs[blobs.length - 1]);
    chain = out;
  }
  let d = '';
  for (let i = 0; i < chain.length - 1; i++) d += skin(chain[i], chain[i + 1]);
  return d;
}
function hull(points: readonly P2[]): P2[] {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const turn = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list: P2[]) => { const h: P2[] = []; for (const q of list) { while (h.length > 1 && turn(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
  return [...half(p), ...half(p.reverse())];
}

function camera(set: PoseSet) {
  const v = set.view ?? {}, k = v.zoom ?? 1, cx = v.cx ?? 120, gy = GROUND - (v.lift ?? 0);
  const ya = ((v.yaw ?? 0) * Math.PI) / 180, pi = ((v.pitch ?? 0) * Math.PI) / 180;
  const X: V3 = [Math.cos(ya) * k, 0, Math.sin(ya) * k];
  const Y: V3 = [-Math.sin(ya) * Math.sin(pi) * k, -Math.cos(pi) * k, Math.cos(ya) * Math.sin(pi) * k];
  const px = (p: V3) => X[0] * p[0] + X[2] * p[2], py = (p: V3) => Y[0] * p[0] + Y[1] * p[1] + Y[2] * p[2];
  const off = W / 2 - cx * k;
  const at = (p: V3): P2 => [px(p) + off, py(p) + gy];
  const ell = (c: V3, ...axes: V3[]): Blob => {
    let a = 0.02, b = 0, d = 0.02;
    for (const s of axes) { const x = px(s), y = py(s); a += x * x; b += x * y; d += y * y; }
    const [x, y] = at(c);
    return [x, y, a, b, d];
  };
  const ball = (c: V3, r: number): Blob => { const [x, y] = at(c), m = (r * k) ** 2; return [x, y, m, 0, m]; };
  const box = (x: readonly [number, number], y: readonly [number, number], z: readonly [number, number]) =>
    poly(hull([0, 1, 2, 3, 4, 5, 6, 7].map((i) => at([x[i & 1], y[(i >> 1) & 1], z[i >> 2]]))));
  return { k, at, ell, ball, box, ground: gy };
}
type Camera = ReturnType<typeof camera>;
const scale = (v: V3, k: number): V3 => [v[0] * k, v[1] * k, v[2] * k];

/* --------------------------------------------------------------------- body */

/** [along, radius, forward shift] from joint to joint. */
const FLESH = {
  thigh: [[0, 8.4, 0], [0.22, 8.4, 0.5], [0.5, 7.4, 0.8], [0.78, 5.9, 0.4], [1, 5.3, 0]],
  shank: [[0, 5.3, 0], [0.14, 4.9, -0.3], [0.32, 5.1, -1.3], [0.55, 4.3, -1], [0.8, 3.1, -0.2], [1, 2.9, 0]],
  upperArm: [[0, 5.1, 0], [0.18, 4.9, 0], [0.5, 4.2, 0], [1, 3.3, 0]],
  forearm: [[0, 3.3, 0], [0.25, 3.5, 0], [0.65, 2.7, 0], [1, 2.2, 0]],
} as const;

function limbPath(cam: Camera, c: Chain, leg: boolean): string {
  const segment = (a: V3, b: V3, flesh: readonly (readonly [number, number, number])[]) => {
    const line = add(b, a, -1);
    const len2 = line[0] ** 2 + line[1] ** 2 + line[2] ** 2;
    const along = (c.pole[0] * line[0] + c.pole[1] * line[1] + c.pole[2] * line[2]) / len2;
    const f = add(c.pole, line, -along), fl = Math.hypot(...f) || 1;
    return loft(flesh.map(([t, r, o]) => cam.ball(add(add(a, line, t), f, o / fl), r)));
  };
  let d = segment(c.root, c.mid, leg ? FLESH.thigh : FLESH.upperArm) + segment(c.mid, c.end, leg ? FLESH.shank : FLESH.forearm);
  if (leg) {
    const ankle = cam.ball(c.end, 2.9), heel = cam.ball(add(add(c.end, c.dir, -3.2), c.sole, 2.8), 2.5);
    const instep = cam.ball(add(add(c.end, c.dir, 4), c.sole, 1.2), 2.6);
    const b = add(add(c.end, c.dir, 9.8), c.sole, 3.2), ball = cam.ball(b, 2.1), toe = cam.ball(add(b, c.toe, 4.6), 1.6);
    d += skin(ankle, heel) + skin(heel, ball) + skin(ankle, instep) + skin(instep, ball) + skin(heel, instep) + skin(ball, toe);
  } else {
    d += loft([cam.ball(c.end, 2.2), cam.ball(add(c.end, c.dir, 3.4), 2.7), cam.ball(add(c.end, c.dir, 8), 1.7)]);
  }
  return d;
}

function torsoPath(cam: Camera, s: Skeleton): string {
  /** Slice of the trunk at a spine point: depth in front, depth behind, half width, half height. */
  const slice = (o: V3, f: Frame, front: number, back: number, half: number, tall: number): Blob =>
    cam.ell(add(o, f.front, (front - back) / 2), scale(f.front, (front + back) / 2), scale(side(f), half), scale(f.up, tall));
  const P = s.pelvis, Q = s.chest, t12 = s.lumbar[5], b = s.belly, r = s.ribs, k = s.round;
  const j = (i: number): Frame => pitch(s.lumbarFrames[Math.min(4, i)], 0);
  return loft([
    slice(add(s.hip, P.up, -5.5), P, 5.5, 8.5, 10.5, 2.5), slice(s.hip, P, 8.6, 11.2, 13.8, 3), slice(add(s.hip, P.up, 5), P, 9, 11.4, 14.4, 3),
    slice(s.lumbar[0], P, 13 + b * 0.2, 7.6, 13.2, 2.5), slice(s.lumbar[1], j(1), 13 + b * 0.75, 7, 12, 2), slice(s.lumbar[2], j(2), 12.4 + b, 6.6, 11.4, 2),
    slice(s.lumbar[3], j(3), 12.4 + b, 6.5, 11.4, 2), slice(s.lumbar[4], j(4), 12.9 + b * 0.8 + r * 0.4, 6.7, 12, 2),
    slice(t12, Q, 14 + b * 0.4 + r * 0.8, 7.2 + k * 0.4, 12.8, 2), slice(add(t12, Q.up, 6), Q, 15.4 + r, 8 + k * 0.7, 13.8, 2.5),
    slice(add(t12, Q.up, 12), Q, 14.6 + r, 8.4 + k * 0.6, 14.2, 2.5), slice(add(t12, Q.up, 16.5), Q, 10.6 + k * 0.3, 7.2, 13.2, 2.5), slice(add(s.c7, Q.up, -0.5), Q, 6, 3.6, 6.5, 2),
  ], true);
}
function headPath(cam: Camera, s: Skeleton): string {
  const f = s.headFrame, z = side(f), o = s.skull;
  const put = (front: number, up: number) => add(add(o, f.front, front), f.up, up);
  const egg = (c: V3, a: number, u: number, w: number) => cam.ell(c, scale(f.front, a), scale(f.up, u), scale(z, w));
  const skull = egg(put(-0.6, 1.2), 8.6, 8, 7), face = egg(put(2.4, -4), 5.4, 5.6, 5.2);
  return loft([cam.ball(add(s.c7, s.chest.front, 1.5), 5), cam.ball(add(s.neckTop, f.front, 0.6), 4.4), cam.ball(put(-1, -3), 4.6)])
    + skin(skull, face) + skin(egg(put(6.4, 1.6), 1.2, 1.4, 1.5), egg(put(8, -2), 1.3, 1.1, 1.2)) + skin(egg(put(3.8, -5.2), 4.2, 4.2, 4), egg(put(6, -7), 1.9, 1.9, 2.2));
}

/** Five vertebrae with their discs, the last one resting on the sacrum. */
function spinePaths(cam: Camera, s: Skeleton) {
  const plate = (o: V3, f: Frame, a: number, w: number) => cam.ell(o, scale(f.front, a), scale(side(f), w), scale(f.up, 0.55));
  const blocks: string[] = [];
  let discs = '', processes = '';
  const low: Blob[] = [], high: Blob[] = [];
  s.lumbarFrames.forEach((f, i) => {
    const mid = scale(add(s.lumbar[i], s.lumbar[i + 1]), 0.5), size = 4.5 - i * 0.12;
    const lo = plate(add(mid, f.up, -1.05), f, size, size * 0.98), hi = plate(add(mid, f.up, 1.05), f, size, size * 0.98), waist = plate(mid, f, size - 0.5, size - 0.5);
    blocks.push(skin(lo, waist) + skin(waist, hi));
    low.push(plate(add(mid, f.up, -1.4), f, size + 0.35, size + 0.3)); high.push(plate(add(mid, f.up, 1.4), f, size + 0.35, size + 0.3));
    processes += skin(cam.ball(add(mid, f.front, -size + 0.5), 1), cam.ball(add(add(mid, f.front, -size - 2), f.up, -1), 0.6));
  });
  const bed = plate(add(s.lumbar[0], s.pelvis.up, -0.2), pitch(s.pelvis, 24), 4.6, 4.6);
  discs += skin(bed, low[0]);
  for (let i = 0; i < 4; i++) discs += skin(high[i], low[i + 1]);
  for (let i = 0; i < 5; i++) discs += skin(low[i], high[i]);
  const p = s.pelvis;
  const sacrum = loft([plate(add(s.lumbar[0], p.up, -0.9), pitch(p, 24), 4.2, 5.4), cam.ball(add(add(s.lumbar[0], p.up, -5), p.front, -2.6), 2.3), cam.ball(add(add(s.lumbar[0], p.up, -10), p.front, -2.4), 1)]);
  const q = s.chest, t = s.lumbar[5];
  const thoracic = loft([cam.ball(add(t, q.up, 0.6), 2.5), cam.ball(add(add(t, q.up, 8), q.front, -2 - s.round * 0.6), 2), cam.ball(add(add(t, q.up, 15), q.front, -2 - s.round * 0.3), 1.6), cam.ball(s.c7, 1.3), cam.ball(s.neckTop, 1.1)], true);
  const z = side(q);
  let ribs = '';
  for (const [h, deep, wide, drop] of [[14.5, 8.6, 9, 2.5], [10.5, 11, 11.2, 4], [6.3, 12, 12, 5], [2.3, 9.6, 11.4, 4.6]] as const) {
    for (const sg of [1, -1]) {
      const pts: P2[] = [];
      for (let i = 0; i <= 8; i++) {
        const a = (i / 8) * Math.PI, f = -3.5 + ((1 - Math.cos(a)) / 2) * (deep + 3.5 + s.ribs), u = h + 1.5 - drop * Math.sin(a * 0.62);
        pts.push(cam.at(add(add(add(t, q.up, u), q.front, f), z, sg * wide * Math.sin(a))));
      }
      ribs += poly(pts, false);
    }
  }
  return { blocks: blocks.join(''), discs, processes, sacrum, thoracic, ribs };
}

/* -------------------------------------------------------------------- props */

function anchor(s: Skeleton, a: Anchor): V3 {
  if (typeof a !== 'string') return [a[0], a[1], a[2] ?? 0];
  if (a === 'sacrum') return s.lumbar[0];
  if (a === 'skull') return s.skull;
  if (a === 'waist') return s.lumbar[2];
  const near = a.endsWith('Near'), part = a.replace(/Near|Far/, '');
  const arm = s.limbs[near ? 'armNear' : 'armFar'], leg = s.limbs[near ? 'legNear' : 'legFar'];
  switch (part) {
    case 'hand': return add(arm.end, arm.dir, 4);
    case 'wrist': return arm.end;
    case 'sole': return add(add(leg.end, leg.dir, 8), leg.sole, 5.2);
    case 'ankle': return leg.end;
    case 'knee': return leg.mid;
    default: return add(leg.mid, add(leg.end, leg.mid, -1), 0.62);
  }
}

const SOLID = { fill: C.prop, stroke: C.line, w: 0.7, o: 1 } as const;

function propShapes(cam: Camera, s: Skeleton, p: Prop, i: number): { back: Shape[]; hand?: { limb: LimbName; shapes: Shape[] }; front: Shape[] } {
  const id = (n: string | number) => `p${i}-${n}`;
  const back: Shape[] = [], front: Shape[] = [];
  const solid = (n: string | number, d: string, list = back) => list.push({ id: id(n), d, ...SOLID });
  switch (p.k) {
    case 'mat': solid(0, cam.box(p.x, [0, 3], p.z ?? [0, 0])); break;
    case 'block':
      if (p.soft) back.push({ id: id(0), d: cam.box([p.x[0] + 2, p.x[1] - 2], [p.y[0] + 2, p.y[1] - 2], p.z ?? [0, 0]), fill: C.prop, stroke: C.prop, w: 4 * cam.k });
      else solid(0, cam.box(p.x, p.y, p.z ?? [0, 0]));
      break;
    case 'chair': {
      const x = (v: number): number => p.x + v * p.face, span = (a: number, b: number): [number, number] => (p.face === 1 ? [x(a), x(b)] : [x(b), x(a)]);
      const leg = (a: number, b: number) => poly([cam.at([x(a), p.h - 3, 0]), cam.at([x(a + 3), p.h - 3, 0]), cam.at([x(b + 2.4), 0, 0]), cam.at([x(b), 0, 0])]);
      solid('l1', leg(1.5, -1)); solid('l2', leg(31, 33)); solid('b', poly([cam.at([x(0.5), p.h, 0]), cam.at([x(4), p.h, 0]), cam.at([x(1), p.h + 43, 0]), cam.at([x(-3), p.h + 43, 0])]));
      solid('s', cam.box(span(0, 36), [p.h - 4, p.h], [0, 0]));
      break;
    }
    case 'desk': solid('l', cam.box([p.x[1] - 8, p.x[1] - 4], [0, p.h - 3], [0, 0])); solid('t', cam.box(p.x, [p.h - 3.5, p.h], [0, 0])); break;
    case 'laptop': {
      const [x, y] = p.at;
      solid('b', cam.box([x - 14, x + 4], [y, y + 1.6], [0, 0]));
      solid('s', poly([cam.at([x + 2, y + 1.6, 0]), cam.at([x + 4.2, y + 1.6, 0]), cam.at([x + 11.2, y + 21, 0]), cam.at([x + 9, y + 21, 0])]));
      break;
    }
    case 'doorway':
      for (const sg of [0, 1]) solid(sg, cam.box([p.x, p.x + 5], [0, p.h], sg ? [p.z[1], p.z[1] + 8] : [p.z[0] - 8, p.z[0]]));
      solid('top', cam.box([p.x, p.x + 5], [p.h, p.h + 7], [p.z[0] - 8, p.z[1] + 8]));
      break;
    case 'post': solid(0, cam.box([p.at[0] - 2, p.at[0] + 2], [0, p.h], [(p.at[2] ?? 0) - 2, (p.at[2] ?? 0) + 2])); solid('f', cam.box([p.at[0] - 9, p.at[0] + 9], [0, 2.5], [(p.at[2] ?? 0) - 9, (p.at[2] ?? 0) + 9])); break;
    case 'bike': {
      const at = (x: number, y: number) => cam.at([x, y, 0]), bar = (n: string, a: P2, b: P2, w: number) => {
        back.push({ id: id(n + 'e'), d: poly([a, b], false), stroke: C.line, w: w + 1.2, o: 0.75 }, { id: id(n), d: poly([a, b], false), stroke: C.prop, w });
      };
      const [cx, cy] = p.crank, [sx, sy] = p.saddle, [bx, by] = p.bars;
      bar('base', at(sx - 14, 2), at(bx + 18, 2), 4); bar('leg1', at(cx - 20, 3), at(cx - 14, cy + 8), 4); bar('seat', at(cx - 8, cy), at(sx + 1, sy - 2), 4);
      const wheel = cam.at([bx + 2, 26, 0]);
      const ring = (r: number) => poly(Array.from({ length: 40 }, (_, k) => [wheel[0] + r * Math.cos((k / 20) * Math.PI), wheel[1] + r * Math.sin((k / 20) * Math.PI)] as const));
      solid('wheel', ring(20)); back.push({ id: id('hub'), d: ring(15.5), stroke: C.line, w: 0.7, o: 0.45 });
      bar('frame', at(cx - 6, cy), at(bx - 2, 26), 5); bar('stem', at(bx, 30), at(bx - 4, by - 2), 4);
      bar('bars', at(bx - 5, by - 2), at(bx + 3, by + 1), 3.4);
      back.push({ id: id('saddle'), d: loft([cam.ball([sx - 7, sy, 0], 2.8), cam.ball([sx + 9, sy + 0.4, 0], 1.6)]), ...SOLID });
      const pedal = (l: LimbName) => cam.at(add(add(s.limbs[l].end, s.limbs[l].dir, 6), s.limbs[l].sole, 6));
      bar('crankF', at(cx, cy), pedal('legFar'), 2.4);
      front.push({ id: id('crankNe'), d: poly([at(cx, cy), pedal('legNear')], false), stroke: C.line, w: 3.4 }, { id: id('crankN'), d: poly([at(cx, cy), pedal('legNear')], false), stroke: C.prop, w: 2.2 });
      break;
    }
    case 'water': {
      const top = cam.at([0, p.y, 0])[1], bottom = cam.ground;
      let wave = `M0 ${n2(top)}`;
      for (let x = 0; x < W; x += 24) wave += `q6 -3 12 0t12 0`;
      front.push({ id: id('fill'), d: `${wave}V${bottom}H0Z`, fill: C.disc, fo: 0.26 }, { id: id('line'), d: wave, stroke: C.disc, w: 1.6 });
      break;
    }
    case 'band': case 'strap': {
      const d = poly(p.via.map((a) => cam.at(anchor(s, a))), false);
      back.push({ id: id(0), d, stroke: C.disc, w: p.k === 'band' ? 2.6 : 2.2 });
      break;
    }
    case 'loop': {
      const a = cam.at(anchor(s, p.around[0])), b = cam.at(anchor(s, p.around[1])), dx = Math.sign(b[0] - a[0]) || 1, r = p.r * cam.k;
      front.push({ id: id(0), d: `M${n2(a[0] - dx * r)} ${n2(a[1])}Q${n2((a[0] + b[0]) / 2)} ${n2((a[1] + b[1]) / 2 + 3)} ${n2(b[0] + dx * r)} ${n2(b[1])}`, stroke: C.disc, w: 4.2 });
      break;
    }
    case 'dumbbell': {
      const o = anchor(s, p.at), z = p.size ?? 1, end = (t: number) => cam.at(add(o, p.axis, t * z));
      const bar: Shape[] = [
        { id: id('h'), d: poly([end(-6), end(6)], false), stroke: C.line, w: 2 },
        ...[-1, 1].flatMap((sg): Shape[] => {
          const a = end(sg * 4.6), b = end(sg * 8.2), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (-(b[1] - a[1]) / l) * 4.4 * z * cam.k, ny = ((b[0] - a[0]) / l) * 4.4 * z * cam.k;
          return [{ id: id(`w${sg}`), d: poly([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]), fill: C.line, stroke: C.edge, w: 0.9 }];
        }),
      ];
      return { back, front, hand: { limb: p.over || p.at === 'handNear' ? 'armNear' : 'armFar', shapes: bar } };
    }
    case 'stick': {
      const lo = add(add(s.hip, s.pelvis.front, -12.8), s.pelvis.up, -14), hi = add(add(s.lumbar[5], s.chest.front, -10.4), s.chest.up, 49);
      const d = poly([cam.at(lo), cam.at(hi)], false);
      back.push({ id: id('e'), d, stroke: C.edge, w: 3.6 }, { id: id(0), d, stroke: C.line, w: 2.2 });
      break;
    }
    case 'brace': {
      const f = s.lumbarFrames[2], o = s.lumbar[2], out = 4.5 * (1 - s.mark);
      const chevron = (sg: number, reach: number, up: number) => {
        const tip = add(add(o, f.front, sg * (reach + out)), f.up, up), arm = (u: number) => cam.at(add(add(tip, f.front, sg * 4), f.up, u));
        return poly([arm(4), cam.at(tip), arm(-4)], false);
      };
      front.push({ id: id(0), d: chevron(1, 15.5, 5) + chevron(1, 15.5, -5) + chevron(-1, 10.5, 5) + chevron(-1, 10.5, -5), stroke: C.disc, w: 2.4, o: 0.25 + 0.75 * s.mark });
      break;
    }
  }
  return { back, front };
}

/* -------------------------------------------------------------------- plate */

const ORDER: readonly Layer[] = ['armFar', 'legFar', 'torso', 'head', 'legNear', 'armNear', 'spine'];

/** Every path of one moment, back to front. The list has the same ids at every moment of a movement. */
function paint(set: PoseSet, key: Keyframe, turn = 0): Shape[] {
  const cam = camera(set), s = solve(key, set.pin), out: Shape[] = [];
  if (!set.noFloor) {
    out.push({ id: 'floor', d: `M10 ${cam.ground}H230`, stroke: C.prop, w: 2 }, { id: 'floor2', d: `M10 ${cam.ground}H230`, stroke: C.line, w: 0.6, o: 0.55 });
    if (set.travel) {
      const gap = 20.5, shift = (((turn * set.travel) % gap) + gap) % gap;
      let d = '';
      for (let x = 10 + gap - shift; x < 228; x += gap) d += `M${n2(x)} ${cam.ground + 4}h7`;
      out.push({ id: 'marks', d, stroke: C.prop, w: 1.8 });
    }
  }
  const props = (set.props ?? []).map((p, i) => propShapes(cam, s, p, i));
  for (const p of props) out.push(...p.back);
  const flesh = (id: string, d: string, fill: string): Shape => ({ id, d, fill, stroke: C.edge, w: 1.5, body: true });
  const bones = spinePaths(cam, s);
  for (const layer of set.order ?? ORDER) {
    if (layer === 'torso') {
      out.push(flesh('torso', torsoPath(cam, s), C.body), { id: 'ribs', d: bones.ribs, stroke: C.bone, w: 0.8, o: 0.42 }, { id: 'thoracic', d: bones.thoracic, fill: C.bone, fo: 0.4 }, { id: 'sacrum', d: bones.sacrum, fill: C.bone, fo: 0.55 });
    } else if (layer === 'head') {
      out.push({ id: 'head', d: headPath(cam, s), fill: C.body, body: true });
    } else if (layer === 'spine') {
      out.push({ id: 'processes', d: bones.processes, fill: C.bone, fo: 0.9 }, { id: 'discs', d: bones.discs, fill: C.disc }, { id: 'vertebrae', d: bones.blocks, fill: C.bone });
    } else {
      for (const p of props) if (p.hand?.limb === layer) out.push(...p.hand.shapes);
      out.push(flesh(layer, limbPath(cam, s.limbs[layer], layer.startsWith('leg')), layer.endsWith('Near') ? C.body : C.far));
    }
  }
  for (const p of props) out.push(...p.front);
  return out;
}

/* ------------------------------------------------------------------- motion */

const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** The moment of a movement at a turn between 0 and 1. */
function moment(set: PoseSet, turn: number): Keyframe {
  const k = set.keyframes, n = k.length, u = ((turn % 1) + 1) % 1;
  if (set.mode === 'cycle') {
    const x = u * n, i = Math.floor(x) % n, t = x - Math.floor(x), at = (j: number) => k[(j + n) % n];
    // Catmull-Rom round the loop, written as blends of blends so any keyframe shape works.
    const a = mix(at(i - 1), at(i), t + 1), b = mix(at(i), at(i + 1), t), c = mix(at(i + 1), at(i + 2), t - 1);
    return mix(mix(a, b, (t + 1) / 2), mix(b, c, t / 2), t);
  }
  const legs = n - 1, hold = 0.16, path = u < 0.5 ? u * 2 : (1 - u) * 2;
  const x = Math.min(1, Math.max(0, (path - hold / 2) / (1 - hold))) * legs, i = Math.min(legs - 1, Math.floor(x));
  return legs ? mix(k[i], k[i + 1], ease(x - i)) : k[0];
}

const draw = (s: Shape) => (
  <path key={s.id} data-id={s.id} d={s.d} fill={s.fill ?? 'none'} fillOpacity={s.fo} stroke={s.stroke} strokeWidth={s.w} opacity={s.o}
    strokeLinejoin="round" strokeLinecap="round" paintOrder={s.body ? 'stroke' : undefined} />
);

/** One still moment, with an optional start position drawn as an outline behind it. */
export function FigureStill({ set, at, ghost }: { set: PoseSet; at: Keyframe; ghost?: Keyframe }) {
  const mask = useId();
  const outline = useMemo(() => (ghost ? paint(set, ghost).filter((s) => s.body).map((s) => s.d).join('') : ''), [set, ghost]);
  const shapes = useMemo(() => paint(set, at), [set, at]);
  return (
    <>
      {shapes.map(draw)}
      {outline && (
        <>
          <mask id={mask} maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
            <path d={outline} fill="#000" stroke="#fff" strokeWidth={2.2} strokeLinejoin="round" paintOrder="stroke" />
          </mask>
          <rect width={W} height={H} fill={C.far} mask={`url(#${mask})`} />
        </>
      )}
    </>
  );
}

function useReducedMotion(): boolean {
  const [reduced, set] = useState(() => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (typeof matchMedia !== 'function') return;
    const q = matchMedia('(prefers-reduced-motion: reduce)'), on = () => set(q.matches);
    on(); q.addEventListener('change', on);
    return () => q.removeEventListener('change', on);
  }, []);
  return reduced;
}

/** Plays the movement. React draws the first moment; after that only path data changes, outside React. */
function Playing({ set }: { set: PoseSet }) {
  const group = useRef<SVGGElement>(null);
  const first = useMemo(() => paint(set, moment(set, 0)), [set]);
  useEffect(() => {
    const g = group.current;
    if (!g) return;
    const nodes = new Map(Array.from(g.children, (n) => [n.getAttribute('data-id'), n]));
    let frame = 0, last = 0, turn = 0, seen = true;
    const tick = (now: number) => {
      // A long gap means the tab slept or the figure was off screen: carry on from the same moment.
      turn += last ? Math.min(now - last, 100) / 1000 / set.loopSeconds : 0;
      last = now;
      for (const s of paint(set, moment(set, turn), turn)) {
        const n = nodes.get(s.id);
        n?.setAttribute('d', s.d);
        if (s.o !== undefined) n?.setAttribute('opacity', String(s.o));
      }
      frame = requestAnimationFrame(tick);
    };
    const run = () => { cancelAnimationFrame(frame); last = 0; if (seen) frame = requestAnimationFrame(tick); };
    const svg = g.ownerSVGElement;
    const watch = svg && typeof IntersectionObserver === 'function' ? new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }) : null;
    if (watch && svg) watch.observe(svg); else run();
    return () => { cancelAnimationFrame(frame); watch?.disconnect(); };
  }, [set]);
  return <g ref={group}>{first.map(draw)}</g>;
}

export interface FigureProps {
  /** Key in poses.ts. */
  pose: string;
  playing?: boolean;
  /** First and last position overlaid, with no animation loop. For grids with many figures. */
  static?: boolean;
  lang?: 'en' | 'ru';
  className?: string;
}

export function Figure({ pose, playing = true, static: still = false, lang = 'en', className }: FigureProps) {
  const reduced = useReducedMotion();
  const set = poses[pose];
  if (!set) return null;
  const k = set.keyframes;
  return (
    <svg className={className} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={set.alt[lang]} lang={lang}>
      {still || reduced || !playing ? <FigureStill set={set} at={k[k.length - 1]} ghost={k[0]} /> : <Playing key={pose} set={set} />}
    </svg>
  );
}

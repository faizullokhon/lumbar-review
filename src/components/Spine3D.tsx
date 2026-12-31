/**
 * Simplified lower back in 3D, built from code: L1 to L5, discs, sacrum, dural sac and nerve roots.
 * It uses the same curve as the side view. X is left to right, Y is up, Z points to the front of the body.
 * Drawn only when something changes. Load it lazily: this file is the only one that imports three.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BackSide, BufferGeometry, CatmullRomCurve3, Color, DirectionalLight, Float32BufferAttribute, Group, HemisphereLight, Mesh, MeshBasicMaterial,
  MeshLambertMaterial, PerspectiveCamera, Raycaster, Scene, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { levels, type LevelId } from '../content/spine';
import type { T } from '../content/types';
import { bones, discs, mix, sacrum, type P } from './spineShape';
import './spine.css';

const TXT = {
  aria: { en: '3D model of the lower back. Arrow keys turn it, plus and minus zoom.', ru: '3D-модель поясничного отдела. Стрелки поворачивают, плюс и минус меняют масштаб.' },
  hint: { en: 'Drag to turn. On a phone, drag sideways, or use two fingers to zoom and tilt. Tap a disc to select it.', ru: 'Потяните, чтобы повернуть. На телефоне ведите пальцем вбок, двумя пальцами меняйте масштаб и наклон. Нажмите на диск, чтобы выбрать его.' },
  cap: { en: 'Simplified general anatomy, not your scan.', ru: 'Упрощённая общая анатомия, не ваш снимок.' },
  off: { en: 'This browser cannot show the 3D model. The side view and the view from above carry the same information. You can still pick a level here.', ru: 'Этот браузер не может показать 3D-модель. На рисунках сбоку и сверху есть та же информация. Уровень можно выбрать и здесь.' },
  views: { en: 'View', ru: 'Вид' },
  front: { en: 'Front', ru: 'Спереди' }, back: { en: 'Back', ru: 'Сзади' }, side: { en: 'Side', ru: 'Сбоку' },
  closer: { en: 'Zoom in', ru: 'Приблизить' }, away: { en: 'Zoom out', ru: 'Отдалить' }, reset: { en: 'Reset view', ru: 'Сбросить вид' },
} satisfies Record<string, T>;

/* ---------- Geometry ---------- */
type V3 = [number, number, number];
const TAU = Math.PI * 2, rad = (d: number) => (d * Math.PI) / 180;
const bump = (v: number, w: number) => Math.exp(-((v / w) ** 2));
/** Place a local point (x left-right, y up, z forward) in a frame that sits on the sagittal curve. */
const place = (c: P, tilt: number, [x, y, z]: V3): V3 => {
  const s = Math.sin(rad(tilt)), k = Math.cos(rad(tilt));
  return [x, -c[1] + y * k - z * s, -c[0] + y * s + z * k];
};

/** Collects closed tubes into one mesh. Shade is a soft baked shadow, 1 = none. */
class Solid {
  pos: number[] = []; shade: number[] = []; idx: number[] = [];
  /** Skin a list of rings that all have the same number of points, and close both ends. */
  loft(rings: V3[][], shade: (ring: number, point: number) => number = () => 1) {
    const n = rings[0].length, base = this.pos.length / 3, tris: number[] = [];
    const add = (p: V3, s: number) => { this.pos.push(...p); this.shade.push(s, s, s); return this.pos.length / 3 - 1; };
    rings.forEach((r, i) => r.forEach((p, j) => add(p, shade(i, j))));
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < n; j++) {
      const a = base + i * n + j, b = base + i * n + ((j + 1) % n);
      tris.push(a, b, a + n, b, b + n, a + n);
    }
    [0, rings.length - 1].forEach((i) => {
      const r = rings[i], mid = r.reduce<V3>((m, p) => [m[0] + p[0] / n, m[1] + p[1] / n, m[2] + p[2] / n], [0, 0, 0]);
      const c = add(mid, shade(i, 0)), first = r.map((p, j) => add(p, shade(i, j)))[0];
      for (let j = 0; j < n; j++) { const a = first + j, b = first + ((j + 1) % n); tris.push(...(i ? [a, b, c] : [b, a, c])); }
    });
    // Turn the skin the right way out, whichever way the rings were listed.
    let vol = 0; const g = (i: number, k: number) => this.pos[i * 3 + k];
    for (let t = 0; t < tris.length; t += 3) {
      const [a, b, c] = [tris[t], tris[t + 1], tris[t + 2]];
      vol += g(a, 0) * (g(b, 1) * g(c, 2) - g(b, 2) * g(c, 1)) - g(a, 1) * (g(b, 0) * g(c, 2) - g(b, 2) * g(c, 0)) + g(a, 2) * (g(b, 0) * g(c, 1) - g(b, 1) * g(c, 0));
    }
    if (vol < 0) for (let t = 0; t < tris.length; t += 3) [tris[t + 1], tris[t + 2]] = [tris[t + 2], tris[t + 1]];
    for (const t of tris) this.idx.push(t);
    return this;
  }
  /**
   * Rounded bar along a path. Each stop is [x, y, z, half size across, half size along `up`].
   * Ends are drawn in so that no bar finishes with a flat cut.
   */
  bar(stops: [number, number, number, number, number][], up: V3, map: (p: V3) => V3 = (p) => p, square = 2.4, seg = 20) {
    const curve = new CatmullRomCurve3(stops.map((s) => new Vector3(s[0], s[1], s[2]))), steps = Math.max(10, stops.length * 7), U = new Vector3(...up);
    const rings: V3[][] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, at = t * (stops.length - 1), a = Math.min(stops.length - 2, Math.floor(at)), f = at - a, e = f * f * (3 - 2 * f);
      const c = curve.getPoint(t), dir = curve.getTangent(t), side = new Vector3().crossVectors(U, dir).normalize(), top = new Vector3().crossVectors(dir, side).normalize();
      const cap = Math.min(1, Math.sqrt(1 - Math.max(0, 1 - Math.min(t, 1 - t) / 0.13) ** 2) + 0.12), w = mix(stops[a][3], stops[a + 1][3], e) * cap, h = mix(stops[a][4], stops[a + 1][4], e) * cap;
      rings.push(Array.from({ length: seg }, (_, j) => {
        const q = (j / seg) * TAU, cx = Math.cos(q), cy = Math.sin(q), u = Math.sign(cx) * Math.abs(cx) ** (2 / square) * w, v = Math.sign(cy) * Math.abs(cy) ** (2 / square) * h;
        return map([c.x + side.x * u + top.x * v, c.y + side.y * u + top.y * v, c.z + side.z * u + top.z * v]);
      }));
    }
    return this.loft(rings);
  }
  build(): BufferGeometry {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(this.pos, 3)); g.setAttribute('color', new Float32BufferAttribute(this.shade, 3));
    g.setIndex(this.idx); g.computeVertexNormals();
    return g;
  }
}
/** Slightly larger copy, drawn from the inside in the line colour. It gives the model a pen outline. */
function shell(g: BufferGeometry, by: number): BufferGeometry {
  const p = g.getAttribute('position'), n = g.getAttribute('normal'), out = new BufferGeometry(), a: number[] = [];
  for (let i = 0; i < p.count; i++) a.push(p.getX(i) + n.getX(i) * by, p.getY(i) + n.getY(i) * by, p.getZ(i) + n.getZ(i) * by);
  out.setAttribute('position', new Float32BufferAttribute(a, 3)); out.setIndex(g.getIndex());
  return out;
}

/** Kidney-shaped cross-section, hollow at the back where the canal runs. */
const kidney = (w: number, d: number, size: number, count = 56): [number, number][] => Array.from({ length: count }, (_, i) => {
  const t = (i / count) * TAU, c = Math.cos(t), s = Math.sin(t), x = w * size * Math.sign(c) * Math.abs(c) ** 0.86, z = d * size * Math.sign(s) * Math.abs(s) ** 0.86;
  return [x, z < 0 ? z + 3.2 * bump(x, 10) * (-z / d) : z];
});
type Plates = { top: { c: P; tilt: number; half: number }; bottom: { c: P; tilt: number; half: number } };
/** Rings between two endplates. Profile rows are [position 0..1, size, soft shadow]. */
const stack = (b: Plates, w0: number, w1: number, rows: [number, number, number][], solid = new Solid()) => solid.loft(rows.map(([v, size]) => {
  const c: P = [mix(b.top.c[0], b.bottom.c[0], v), mix(b.top.c[1], b.bottom.c[1], v)], tilt = mix(b.top.tilt, b.bottom.tilt, v);
  return kidney(mix(w0, w1, v) / 2, mix(b.top.half, b.bottom.half, v), size).map(([x, z]) => place(c, tilt, [x, 0, z]));
}), (i) => rows[i][2]);
const BODY: [number, number, number][] = [[0, 0.955, 0.86], [0.035, 0.99, 0.93], [0.09, 1, 1], [0.18, 0.975, 1], [0.32, 0.915, 0.98], [0.5, 0.885, 0.96], [0.68, 0.915, 0.98], [0.82, 0.975, 1], [0.91, 1, 1], [0.965, 0.99, 0.93], [1, 0.955, 0.86]];
const DISC: [number, number, number][] = [[0, 0.95, 0.85], [0.12, 0.985, 0.93], [0.3, 1.01, 1], [0.5, 1.02, 1], [0.7, 1.01, 1], [0.88, 0.985, 0.93], [1, 0.95, 0.85]];

const PED = [8.6, 9.2, 10.4, 12.4, 15.6];                  // pedicle, distance from the midline
const JX = [12.2, 13, 14.4, 16.6, 19.4];                   // facet joint below each vertebra, distance from the midline
const TP = [36, 41, 46, 43, 41];                           // tip of the transverse process, distance from the midline
const SP_LEN = [29, 31, 32, 28, 20], SP_DROP = [3, 7, 10, 15, 22];
const HALF = 17;

function vertebra(i: number): Solid {
  const b = bones[i], s = stack(b, b.width, (bones[i + 1]?.width ?? 51.5) - 1, BODY), at = (p: V3) => place(b.c, b.tilt, p);
  const d = discs[i], up = i ? discs[i - 1] : null;
  const jx = JX[i], ux = i ? JX[i - 1] : 11.6;
  /** A point given in the frame of the disc below or above, so neighbouring joint faces meet. */
  const low = (p: V3) => place(d.c, d.tilt, p), high = (p: V3) => (up ? place(up.c, up.tilt, p) : place(b.top.c, -21, [p[0], p[1] + 3, p[2]]));
  const JZ = -HALF - 14.5;
  for (const m of [-1, 1]) {
    const e = (p: V3): V3 => [p[0] * m, p[1], p[2]], X = PED[i] + 6.5;
    // Pedicle, from the upper back corner of the body to the joint pillar.
    s.bar([[X, 6, -10, 4.4, 6.6], [X, 6, -HALF - 3, 3.6 + i * 0.5, 6.4], [X + 0.6, 4.6, -HALF - 9.5, 4.4, 7], [X, 2, -HALF - 14, 4.4, 6]], [0, 1, 0], (p) => at(e(p)));
    // Upper joint process: reaches up and hugs the lower process of the vertebra above from the outside.
    const h0 = high(e([ux + 5.4, 7.5, JZ + 3.4])), h1 = high(e([ux + 5.8, 0, JZ + 2.6])), r0 = at(e([X + 0.6, 4, -HALF - 11]));
    s.bar([[...r0, 4.2, 5.2], [...h1, 3, 5], [...h0, 2.2, 3.8]], [0, 0, 1]);
    // Pars and lower joint process: runs down behind the joint of the vertebra below.
    const p0 = at(e([X - 1.4, 2, -HALF - 13.4])), p1 = at(e([mix(X, jx, 0.7) - 1.6, -7, -HALF - 16.6])), p2 = low(e([jx - 0.8, 2, JZ - 2.6])), p3 = low(e([jx - 1.2, -9, JZ - 1.6]));
    s.bar([[...p0, 4.6, 4], [...p1, 4.6, 3.4], [...p2, 4.2, 3.6], [...p3, 3.2, 2.8]], [0, 0, 1]);
    // Lamina: a sloping plate that meets its partner in the midline.
    s.bar([[X - 1, 0.5, -HALF - 13.6, 2.8, 8], [6.8, -2.5, -HALF - 17.6, 3, 9.4], [-1, -4.5, -HALF - 20.4, 3.4, 9]], [0, 1, 0.34], (p) => at(e(p)));
    // Transverse process: flat, longest at L3, thick and short at L5.
    const t = TP[i], th = i === 4 ? 1.5 : 1;
    s.bar([[X - 1, 5, -HALF - 9, 3.4 * th, 5.4 * th], [mix(X, t, 0.4), 5.6 + (i === 4 ? 1.5 : 0), -HALF - 10.5, 2.6 * th, 4 * th], [mix(X, t, 0.78), 6.4 + (i === 4 ? 3 : 0), -HALF - 12, 2.2 * th, 4.3 * (i === 4 ? 1.2 : 1)], [t, 7 + (i === 4 ? 4 : 0), -HALF - 13, 1.8, 3]], [0, 1, 0], (p) => at(e(p)));
  }
  // Spinous process: a tall, thin blade that points back and slightly down.
  const L = SP_LEN[i], a = rad(SP_DROP[i]), hz = i === 4 ? 0.76 : 1, go = (x: number, lift = 0): V3 => [0, -5 - Math.sin(a) * x + lift, -HALF - 17.5 - Math.cos(a) * x];
  s.bar([[...go(0), 4.6, 8 * hz], [...go(L * 0.3, -0.5), 3, 7.6 * hz], [...go(L * 0.68), 2.7, 8.6 * hz], [...go(L * 0.92, -0.6), 3.7, 9.2 * hz], [...go(L + 2, -1), 3.2, 7.4 * hz]], [0, 1, 0], at, 2.8);
  return s;
}

const HOLES: [number, number][] = [[21, 15.5], [42, 13.6], [62, 11], [80, 8.4]];   // openings in the sacrum: distance down the bone, distance from midline
function sacralBone(): Solid {
  const s = new Solid(), n = 72, rows = 46, end = 112;
  const row = (d: number) => { let i = 1; while (i < sacrum.length - 1 && sacrum[i].s < d) i++; const a = sacrum[i - 1], b = sacrum[i], f = Math.min(1, (d - a.s) / (b.s - a.s)); return { c: [mix(a.c[0], b.c[0], f), mix(a.c[1], b.c[1], f)] as P, tilt: mix(a.tilt, b.tilt, f), half: mix(a.half, b.half, f) }; };
  const wing = (d: number) => (d < 8 ? mix(38, 52, d / 8) : d < 40 ? mix(52, 43, (d - 8) / 32) : d < 84 ? mix(43, 15, ((d - 40) / 44) ** 1.1) : mix(15, 3, (d - 84) / 28));
  const shade: number[][] = [], rings: V3[][] = [];
  for (let r = 0; r <= rows; r++) {
    const d = 5 + (r / rows) ** 1.25 * (end - 5), q = row(d), soft = Math.sqrt(1 - Math.max(0, 1 - (d - 5) / 9) ** 2) * 0.34 + 0.66, w = wing(d) * mix(1, soft, 0.6), sh: number[] = [];
    rings.push(Array.from({ length: n }, (_, j) => {
      const t = (j / n) * TAU, c = Math.cos(t), si = Math.sin(t), x = w * Math.sign(c) * Math.abs(c) ** 0.8, front = si >= 0;
      const mid = bump(x, 23), edge = Math.sqrt(Math.abs(si)) * soft;
      const lie = -q.half * 0.55 - Math.abs(x) * 0.12;                                  // the wings sit a little behind the body
      let z = front ? lie + (mix(6, q.half * 1.5, mid) * edge) : lie - (q.half * 0.62 + 5 + (5.6 + 1.6 * Math.cos((d - 16) / 3.1)) * bump(x, 4.6) * (d < 78 ? 1 : 0.2) + 1.8 * bump(Math.abs(x) - 24, 6) * (d < 70 ? 1 : 0)) * edge;
      let k = 1;
      for (const [hd, hx] of HOLES) { const f = bump(Math.hypot(d - hd, (Math.abs(x) - hx) * 1.1), front ? 4.6 : 3.4) * edge; z -= (front ? 5.4 : -3.6) * f; k -= 0.5 * f; }
      if (front) for (const l of [31, 52, 71, 89]) k -= 0.13 * bump(d - l, 1.4) * bump(x, 14);   // lines where the segments fused
      sh.push(k);
      const slope = d < 34 ? Math.max(0, Math.abs(x) - 22) * 0.3 * (1 - d / 34) : 0;             // wings fall away from the endplate
      return place(q.c, q.tilt, [x, -slope, z]);
    }));
    shade.push(sh);
  }
  s.loft(rings, (i, j) => shade[i][j]);
  // Top of S1: the plate that carries the last disc.
  stack({ top: { c: sacrum[0].c, tilt: 40, half: 16.5 }, bottom: { c: row(20).c, tilt: 38, half: 13 } }, 50, 50, [[0, 0.95, 0.86], [0.06, 0.99, 0.95], [0.14, 1, 1], [0.4, 0.98, 1], [0.75, 0.9, 1], [1, 0.8, 1]], s);
  const u = discs[4], q = (p: V3) => place(u.c, u.tilt, p), g = (p: V3) => place(sacrum[1].c, 39, p), JZ = -HALF - 14.5;
  for (const m of [-1, 1]) {
    s.bar([[...g([25 * m, -3, -20]), 6, 6], [...q([25.6 * m, 0, JZ + 3]), 3.4, 5], [...q([25 * m, 7, JZ + 3.2]), 2.4, 3.6]], [0, 0, 1]);
    s.bar([[...g([24 * m, -4, -20]), 3, 5.4], [...g([12 * m, -8, -25.5]), 2.4, 5.4], [...g([-1 * m, -11, -28]), 2.8, 6.4]], [0, 1, 0.3]);
  }
  return s;
}

/** Point in the canal behind a plate. f = 0 at the bone in front, 1 at the arch behind. */
const canal = (p: { c: P; tilt: number; half: number }, f: number, depth = 16): V3 => place(p.c, p.tilt, [0, 0, -p.half - depth * f]);
function dural(): Solid {
  const stops: [V3, number, number][] = [[place(bones[0].top.c, -21, [0, 9, -HALF - 8]), 7.4, 5.8], ...bones.flatMap((b): [V3, number, number][] => [[canal(b.top, 0.52), 7.6, 6], [canal(b.bottom, 0.52), 7.6, 6]]),
    [canal(sacrum[0], 0.5, 15), 6.8, 5.4], [canal(sacrum[1], 0.5, 12.5), 5.2, 4.2], [canal(sacrum[2], 0.5, 10), 2.4, 2.2]];
  return new Solid().bar(stops.map(([p, w, h]) => [...p, h, w]), [1, 0, 0], undefined, 2, 24);
}
/** A pair of roots. Index 0 to 4 is L1 to L5, 5 is S1. */
function rootPair(i: number): Solid {
  const s = new Solid();
  for (const m of [-1, 1]) {
    let path: [V3, number][];
    if (i < 5) {
      const b = bones[i], d = discs[i], X = PED[i] + 6.5, at = (x: number, y: number, z: number) => place(b.c, b.tilt, [x * m, y, z]), lo = (x: number, y: number, z: number) => place(d.c, d.tilt, [x * m, y, z]);
      path = [[at(6, 9, -HALF - 6), 1.4], [at(X - 6.2, 2, -HALF - 5), 1.7], [at(X - 1, -5.2, -HALF - 4.6), 2]];
      // L5 passes in front of the wing of the sacrum, the others run down beside the next body.
      path.push(...(i === 4 ? [[lo(X + 5, 5, -HALF - 1), 2.9], [lo(X + 10, 0, -HALF + 11), 2], [lo(X + 13, -11, -HALF + 25), 1.7]] : [[lo(X + 5, 5, -HALF - 2), 2.9], [lo(X + 11, -4, -HALF + 4), 2], [lo(X + 14.5, -19, -HALF + 10), 1.7]]) as [V3, number][]);
    } else {
      const g = (k: number, x: number, z: number) => place(sacrum[k].c, sacrum[k].tilt, [x * m, 0, z]);
      path = [[place(discs[4].c, discs[4].tilt, [6 * m, 0, -HALF - 5]), 1.6], [g(1, 10, -16), 2], [g(1, 14.5, -5), 2.2], [place(sacrum[1].c, 39, [16 * m, -8, 7]), 2.6], [place(sacrum[2].c, 34, [19 * m, -8, 14]), 1.7]];
    }
    s.bar(path.map(([p, r]) => [...p, r, r]), [0, 0.2, 1], undefined, 2, 14);
  }
  return s;
}

/* ---------- Scene ---------- */
interface Api { view: (name: 'front' | 'back' | 'side' | 'reset') => void; zoom: (by: number) => void; level: (id: LevelId | null) => void }
const VIEWS = { front: [0, 0.06], back: [Math.PI, 0.1], side: [Math.PI / 2, 0], reset: [0.72, 0.12] } as const;    // turn, tilt. Side matches the 2D view.
const MIDDLE = new Vector3(0, -54, -14), ZOOM: [number, number] = [0.85, 3];

export interface Spine3DProps { level?: LevelId | null; onLevel: (id: LevelId) => void; lang: keyof T }

export default function Spine3D({ level = null, onLevel, lang }: Spine3DProps) {
  const stage = useRef<HTMLDivElement>(null), view = useRef<HTMLDivElement>(null);
  const tags = useRef<(HTMLButtonElement | null)[]>([]), names = useRef<(HTMLSpanElement | null)[]>([]), leads = useRef<(SVGLineElement | null)[]>([]);
  const api = useRef<Api | null>(null), pick = useRef(onLevel), chosen = useRef(level);
  const [off, setOff] = useState(false);
  useEffect(() => { pick.current = onLevel; }, [onLevel]);
  useEffect(() => { chosen.current = level; api.current?.level(level); }, [level]);

  useEffect(() => {
    const host = view.current, box = stage.current;
    if (!host || !box) return;
    const canvas = document.createElement('canvas');
    let renderer: WebGLRenderer;
    try {
      const gl = canvas.getContext('webgl2', { alpha: true, antialias: true });
      if (!gl) throw new Error('no webgl2');
      renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
    } catch { setOff(true); return; }
    canvas.setAttribute('aria-hidden', 'true');
    host.append(canvas);

    const scene = new Scene(), camera = new PerspectiveCamera(22, 1, 50, 3000), column = new Group();
    const sky = new HemisphereLight(0xffffff, 0x8d8a84, 2.1), key = new DirectionalLight(0xffffff, 1.55);
    // The main light turns with the camera, so the model is lit from the upper left in every view.
    const lamp = new Group(); key.position.set(-0.7, 0.9, 1.1); lamp.add(key); scene.add(sky, column, lamp);
    const paint = () => new MeshLambertMaterial({ vertexColors: true });
    const mBone = paint(), mSac = paint(), mRoot = paint(), mRootDim = paint(), mDiscs = discs.map(paint);
    const mLine = new MeshBasicMaterial({ side: BackSide }), mPick = new MeshBasicMaterial({ side: BackSide });
    const shapes: BufferGeometry[] = [];
    const put = (g: BufferGeometry, m: MeshLambertMaterial, by = 0.45) => {
      const edge = shell(g, by), mesh = new Mesh(g, m), line = new Mesh(edge, mLine); shapes.push(g, edge); column.add(mesh, line); return { mesh, line };
    };
    bones.forEach((_, i) => put(vertebra(i).build(), mBone));
    put(sacralBone().build(), mBone);
    put(dural().build(), mSac, 0.35);
    const pads = discs.map((d, i) => put(stack(d, bones[i].width - 0.5, (bones[i + 1]?.width ?? 50.5) - 0.5, DISC).build(), mDiscs[i], 0.45));
    const nerves = [0, 1, 2, 3, 4, 5].map((i) => put(rootPair(i).build(), mRoot, 0.35));

    // Colours come from the page, through a one-pixel canvas so that any CSS colour works.
    const dot = document.createElement('canvas'); dot.width = dot.height = 1; const ink = dot.getContext('2d', { willReadFrequently: true });
    const css = (name: string, fallback: string) => {
      const v = getComputedStyle(box).getPropertyValue(name).trim() || fallback, c = new Color(fallback);
      if (ink) { ink.clearRect(0, 0, 1, 1); ink.fillStyle = fallback; ink.fillStyle = v; ink.fillRect(0, 0, 1, 1); const [r, g, b] = ink.getImageData(0, 0, 1, 1).data; c.setRGB(r / 255, g / 255, b / 255, 'srgb'); }
      return c;
    };
    const recolour = () => {
      const bone = css('--bone', '#E9E1CF'), line = css('--bone-line', '#8C8268'), disc = css('--disc', '#5C9DC4'), strong = css('--disc-strong', '#2F7FAE'), nerve = css('--nerve', '#D9A441');
      mBone.color.copy(bone); mLine.color.copy(line).multiplyScalar(0.55); mRoot.color.copy(nerve); mRootDim.color.copy(nerve).lerp(bone, 0.6);
      mSac.color.copy(css('--canal', '#DCE8EA')).lerp(new Color(0xdfe9ec), 0.55); mPick.color.copy(css('--ink', '#16242B'));
      const on = levels.findIndex((l) => l.id === chosen.current);
      mDiscs.forEach((m, i) => m.color.copy(i === on ? strong : disc));
      pads.forEach((p, i) => { p.line.material = i === on ? mPick : mLine; });
      nerves.forEach((p, i) => { p.mesh.material = on < 0 || i === on || i === on + 1 ? mRoot : mRootDim; });
    };

    // Camera: a turn, a tilt and a zoom around the middle of the column.
    const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'reduced';
    const now = { turn: VIEWS.reset[0] as number, tilt: VIEWS.reset[1] as number, zoom: 1 }, aim = MIDDLE.clone(), goal = { ...now };
    let frame = 0, size = [1, 1], moving = false;
    const p3 = new Vector3(), right = new Vector3();
    const centre = (i: number) => new Vector3(0, -discs[i].c[1], -discs[i].c[0]);
    const draw = () => {
      frame = 0;
      if (moving) {
        const s = 0.2; let d = 0;
        for (const k of ['turn', 'tilt', 'zoom'] as const) { const g = goal[k] - now[k]; d = Math.max(d, Math.abs(g)); now[k] += g * s; }
        if (d < 0.002) { Object.assign(now, goal); moving = false; } else frame = requestAnimationFrame(draw);
      }
      const [w, h] = size, on = levels.findIndex((l) => l.id === chosen.current);
      aim.copy(MIDDLE); if (on >= 0) aim.lerp(centre(on), Math.min(1, Math.max(0, (now.zoom - 1) / 0.8)));
      const half = Math.tan(rad(camera.fov / 2)), dist = Math.max(147 / half, 80 / (half * (w / h))) / now.zoom;
      camera.position.set(aim.x + Math.sin(now.turn) * Math.cos(now.tilt) * dist, aim.y + Math.sin(now.tilt) * dist, aim.z + Math.cos(now.turn) * Math.cos(now.tilt) * dist);
      camera.lookAt(aim); camera.updateMatrixWorld(); lamp.quaternion.copy(camera.quaternion);
      renderer.render(scene, camera);
      // HTML labels follow their discs.
      right.setFromMatrixColumn(camera.matrixWorld, 0);
      const screen = (v: Vector3): P => { v.project(camera); return [((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h]; };
      const lane = Math.max(2, Math.round(w / 2 - 230));                                  // labels stay near the model on wide screens
      const ys = discs.map((_, i) => screen(p3.copy(centre(i)))[1]);
      for (let i = 1; i < ys.length; i++) ys[i] = Math.max(ys[i], ys[i - 1] + 44);
      discs.forEach((_, i) => {
        const reach = 17 + 9 * Math.abs(Math.cos(now.turn)), [x, y] = screen(p3.copy(centre(i)).addScaledVector(right, -reach)), ty = ys[i], seen = ty > 6 && ty < h - 6;
        const tag = tags.current[i], l = leads.current[i];
        if (tag) { tag.style.transform = `translate(${lane}px, ${ty - 22}px)`; tag.style.visibility = seen ? '' : 'hidden'; }
        if (l) { l.setAttribute('x1', `${lane + 56}`); l.setAttribute('y1', `${ty}`); l.setAttribute('x2', `${Math.max(lane + 56, x)}`); l.setAttribute('y2', `${y}`); l.style.visibility = seen ? '' : 'hidden'; }
      });
      const past = Math.max(48 * Math.abs(Math.cos(now.turn)) + 28 * Math.max(0, Math.sin(now.turn)), 68 * Math.sin(now.turn), 20) + 4;                    // clear of the processes on that side
      [...bones.map((b) => b.c), sacrum[1].c].forEach((c, i) => {
        const el = names.current[i], [x, y] = screen(p3.set(0, -c[1], -c[0]).addScaledVector(right, past));
        if (el) { el.style.transform = `translate(${x}px, ${y - 7}px)`; el.style.visibility = x < w - 18 && y > 8 && y < h - 8 ? '' : 'hidden'; }
      });
    };
    const ask = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const clamp = () => { goal.tilt = Math.max(-1.1, Math.min(1.1, goal.tilt)); goal.zoom = Math.max(ZOOM[0], Math.min(ZOOM[1], goal.zoom)); };
    const jump = () => { clamp(); moving = false; Object.assign(now, goal); ask(); };
    const glide = () => { clamp(); if (calm()) jump(); else { moving = true; ask(); } };

    api.current = {
      view: (name) => {
        const [turn, tilt] = VIEWS[name];
        goal.turn = turn + Math.round((now.turn - turn) / TAU) * TAU; goal.tilt = tilt; if (name === 'reset') goal.zoom = 1; glide();
      },
      zoom: (by) => { goal.zoom *= by; glide(); },
      level: () => { recolour(); ask(); },
    };

    // Pointer, wheel and keys.
    const hits = new Map<number, { x: number; y: number }>(); let far = 0, gap = 0;
    const ray = new Raycaster(), at2 = new Vector2();
    const under = (e: PointerEvent) => {
      const r = host.getBoundingClientRect(); at2.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
      ray.setFromCamera(at2, camera); return pads.findIndex((p) => p.mesh === ray.intersectObjects(column.children.filter((o) => (o as Mesh).material !== mLine && (o as Mesh).material !== mPick), false)[0]?.object);
    };
    const spread = () => { const [a, b] = [...hits.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    const downOn = (e: PointerEvent) => { hits.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (hits.size === 1) far = 0; else { far = 99; gap = spread(); } if (e.pointerType === 'mouse') host.setPointerCapture(e.pointerId); };
    const moveOn = (e: PointerEvent) => {
      const p = hits.get(e.pointerId);
      if (!p) { if (e.pointerType === 'mouse') host.style.cursor = under(e) >= 0 ? 'pointer' : ''; return; }
      const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; far += Math.hypot(dx, dy);
      if (far < 5) return;
      const share = hits.size > 1 ? 0.5 : 1;
      goal.turn -= dx * 0.009 * share; goal.tilt += dy * 0.007 * share;
      if (hits.size === 2) { const g = spread(); if (gap > 0) goal.zoom *= g / gap; gap = g; }
      jump();
    };
    const upOn = (e: PointerEvent) => { const had = hits.delete(e.pointerId); if (had && e.type === 'pointerup' && !hits.size && far < 6) { const i = under(e); if (i >= 0) pick.current(discs[i].id); } };
    const wheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey || document.activeElement === host)) return;
      const to = goal.zoom * Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * 0.004);
      // At the end of the range a plain wheel goes back to scrolling the page.
      if (!e.ctrlKey && !e.metaKey && ((to > ZOOM[1] && goal.zoom >= ZOOM[1]) || (to < ZOOM[0] && goal.zoom <= ZOOM[0]))) return;
      e.preventDefault(); goal.zoom = to; jump();
    };
    const keys = (e: KeyboardEvent) => {
      const s = 0.16; if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'ArrowLeft') goal.turn -= s; else if (e.key === 'ArrowRight') goal.turn += s; else if (e.key === 'ArrowUp') goal.tilt += s; else if (e.key === 'ArrowDown') goal.tilt -= s;
      else if (e.key === '+' || e.key === '=') goal.zoom *= 1.2; else if (e.key === '-' || e.key === '_') goal.zoom /= 1.2; else return;
      e.preventDefault(); glide();
    };
    host.addEventListener('pointerdown', downOn); host.addEventListener('pointermove', moveOn); host.addEventListener('wheel', wheel, { passive: false }); host.addEventListener('keydown', keys);
    window.addEventListener('pointerup', upOn); window.addEventListener('pointercancel', upOn);
    canvas.addEventListener('webglcontextrestored', ask);

    const fit = new ResizeObserver(() => {
      const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
      size = [w, h]; renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); ask();
    });
    fit.observe(host);
    const theme = () => { recolour(); ask(); };
    const watch = new MutationObserver(theme); watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class', 'style'] });
    const scheme = window.matchMedia('(prefers-color-scheme: dark)'); scheme.addEventListener('change', theme);
    recolour();

    return () => {
      api.current = null; if (frame) cancelAnimationFrame(frame);
      fit.disconnect(); watch.disconnect(); scheme.removeEventListener('change', theme);
      window.removeEventListener('pointerup', upOn); window.removeEventListener('pointercancel', upOn);
      host.removeEventListener('pointerdown', downOn); host.removeEventListener('pointermove', moveOn); host.removeEventListener('wheel', wheel); host.removeEventListener('keydown', keys);
      canvas.removeEventListener('webglcontextrestored', ask);
      shapes.forEach((g) => g.dispose()); [mBone, mSac, mRoot, mRootDim, mLine, mPick, ...mDiscs].forEach((m) => m.dispose());
      sky.dispose(); key.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    };
  }, []);

  const go = useCallback((name: 'front' | 'back' | 'side' | 'reset') => () => api.current?.view(name), []);
  const label = (i: number) => `${levels[i].id.replace('-', '–')}. ${levels[i].name[lang]}`;
  if (off) return (
    <div className="sp-fig"><div className="sp3-off"><p>{TXT.off[lang]}</p>
      <div className="sp-shapes">{levels.map((l, i) => <button key={l.id} type="button" aria-pressed={level === l.id} aria-label={label(i)} onClick={() => onLevel(l.id)}>{l.id.replace('-', '–')}</button>)}</div></div></div>
  );
  return (
    <figure className="sp-fig">
      <div className="sp3-stage" ref={stage}>
        <div className="sp3-view" ref={view} tabIndex={0} role="application" aria-label={TXT.aria[lang]} />
        <svg className="sp3-leads" aria-hidden="true">{levels.map((l, i) => <line key={l.id} className={level === l.id ? 'is-on' : ''} ref={(e) => { leads.current[i] = e; }} />)}</svg>
        {levels.map((l, i) => <button key={l.id} type="button" className="sp3-tag" aria-pressed={level === l.id} aria-label={label(i)} onClick={() => onLevel(l.id)} ref={(e) => { tags.current[i] = e; }}>{l.id.replace('-', '–')}</button>)}
        {['L1', 'L2', 'L3', 'L4', 'L5', 'S1'].map((n, i) => <span key={n} className="sp3-bone" aria-hidden="true" ref={(e) => { names.current[i] = e; }}>{n}</span>)}
      </div>
      <div className="sp3-tools" role="group" aria-label={TXT.views[lang]}>
        <div><button type="button" onClick={go('front')}>{TXT.front[lang]}</button><button type="button" onClick={go('back')}>{TXT.back[lang]}</button><button type="button" onClick={go('side')}>{TXT.side[lang]}</button></div>
        <div><button type="button" onClick={() => api.current?.zoom(1.3)} aria-label={TXT.closer[lang]}><Plus size={18} aria-hidden="true" /></button>
        <button type="button" onClick={() => api.current?.zoom(1 / 1.3)} aria-label={TXT.away[lang]}><Minus size={18} aria-hidden="true" /></button>
        <button type="button" onClick={go('reset')} aria-label={TXT.reset[lang]}><RotateCcw size={18} aria-hidden="true" /></button></div>
      </div>
      <figcaption className="sp-cap">{TXT.hint[lang]} {TXT.cap[lang]}</figcaption>
    </figure>
  );
}

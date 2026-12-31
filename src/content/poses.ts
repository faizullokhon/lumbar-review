import type { T } from './types';

/*
 * Exercise demonstrations as data.
 *
 * World units: x runs right, y runs up from the floor (0), z runs towards the viewer.
 * A standing figure is about 143 units tall. The figure faces +x unless a frame says otherwise.
 *
 * Torso angles are degrees from upright, positive leaning towards the front.
 *   0 standing, 90 face down with the head right, -90 on the back with the head left.
 * Limb angles are compass degrees: 0 down, 90 right, 180 up, 270 left.
 * Foot angles: 0 flat and pointing right, positive drops the toes.
 *
 * Limbs aim at a target (ankle or wrist) and the joint between is solved, so limb
 * lengths never change and planted hands and feet stay planted while a figure moves.
 */

export type V3 = readonly [number, number, number];
/** An orientation given by two directions, for views that are not a plain side view. */
export interface Frame { up: V3; front: V3 }

export interface Limb {
  /** Ankle or wrist target [x, y] or [x, y, z]. Without z the limb stays in its own plane. */
  to?: readonly number[];
  /** Read the target as [front, up] (or [front, up, side]) from the hip or from the base of the ribcage. */
  on?: 'pelvis' | 'chest';
  /** Compass angles of the upper and lower segment, used when there is no target. */
  a?: readonly [number, number];
  /** Which way the middle joint points: 1 towards the front of the body, -1 towards the back. */
  bend?: 1 | -1;
  /** Direction of the middle joint for views that are not a plain side view. */
  pole?: V3;
  /** Foot angle, or compass angle of the hand. The hand follows the forearm by default. */
  end?: number;
  /** Direction of the toes or fingers, and of the sole, for views that are not a plain side view. */
  dir?: V3;
  sole?: V3;
  /** Extra bend at the ball of the foot, degrees, positive lifts the toes. */
  toe?: number;
}

export type LimbName = 'legNear' | 'legFar' | 'armNear' | 'armFar';
export type Pin = 'hip' | 's1' | 't12' | 'shoulder' | 'c7';

export interface Keyframe extends Record<LimbName, Limb> {
  /** Where the pinned point of the torso sits. */
  at: readonly number[];
  pelvis: number | Frame;
  chest: number | Frame;
  /** Neck and head angles relative to the ribcage. */
  neck?: number;
  head?: number;
  /** Extra depth of the belly and ribs, for breathing. */
  belly?: number;
  ribs?: number;
  /** Rounding of the upper back, and of the shoulders with it. */
  round?: number;
  /** Strength of the bracing mark, 0 to 1. */
  mark?: number;
}

export type AnchorName =
  | 'handNear' | 'handFar' | 'wristNear' | 'wristFar' | 'soleNear' | 'soleFar' | 'ankleNear' | 'ankleFar'
  | 'kneeNear' | 'kneeFar' | 'thighNear' | 'thighFar' | 'shinNear' | 'shinFar' | 'sacrum' | 'skull' | 'waist';
export type Anchor = AnchorName | readonly number[];

export type Prop =
  | { k: 'mat'; x: readonly [number, number]; z?: readonly [number, number] }
  | { k: 'block'; x: readonly [number, number]; y: readonly [number, number]; z?: readonly [number, number]; soft?: boolean }
  | { k: 'chair'; x: number; h: number; face: 1 | -1 }
  | { k: 'desk'; x: readonly [number, number]; h: number }
  | { k: 'doorway'; x: number; z: readonly [number, number]; h: number }
  | { k: 'post'; at: readonly number[]; h: number }
  | { k: 'bike'; crank: readonly [number, number]; saddle: readonly [number, number]; bars: readonly [number, number] }
  | { k: 'water'; y: number }
  | { k: 'band' | 'strap'; via: readonly Anchor[] }
  | { k: 'loop'; around: readonly [Anchor, Anchor]; r: number }
  | { k: 'dumbbell'; at: Anchor; axis: V3; size?: number; over?: boolean }
  | { k: 'stick' }
  | { k: 'laptop'; at: readonly [number, number] }
  | { k: 'brace' };

export type Layer = LimbName | 'torso' | 'head' | 'spine';

export interface PoseSet {
  alt: T;
  /** One full cycle, there and back. */
  loopSeconds: number;
  /** 'there-and-back' plays the keyframes forwards then backwards. 'cycle' runs round them. */
  mode?: 'there-and-back' | 'cycle';
  /** Camera. Yaw turns the figure, pitch looks down from above, cx is the centre of the picture. */
  view?: { yaw?: number; pitch?: number; zoom?: number; cx?: number; lift?: number };
  /** Draw order, back to front, when the default does not suit the view. */
  order?: readonly Layer[];
  /** Which point of the torso "at" refers to. The hip by default. */
  pin?: Pin;
  /** Ground covered in one cycle, drawn as moving floor marks under a walking figure. */
  travel?: number;
  /** Hide the floor line, for views from above. */
  noFloor?: boolean;
  props?: readonly Prop[];
  keyframes: readonly Keyframe[];
}

/* ------------------------------------------------------------------ skeleton */

export const BONES = { thigh: 33, shank: 32, upperArm: 24.5, forearm: 21.5, hand: 8, lumbar: 4.4, chest: 19.5, neck: 5.6 } as const;
const HIP_HALF = 7.5;
const SHOULDER_HALF = 13.5;
/** Built-in lordosis: how far the two ends of the lumbar curve lean away from pelvis and ribcage. */
const SACRAL = 24;
const THORACIC = 15;

export const add = (p: V3, q: V3, k = 1): V3 => [p[0] + q[0] * k, p[1] + q[1] * k, p[2] + q[2] * k];
export const dot = (p: V3, q: V3) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
export const unit = (p: V3): V3 => { const n = Math.hypot(...p) || 1; return [p[0] / n, p[1] / n, p[2] / n]; };
export const cross = (p: V3, q: V3): V3 => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
const rad = (d: number) => (d * Math.PI) / 180;
const without = (p: V3, axis: V3): V3 => unit(add(p, axis, -dot(p, axis)));
/** Turn a frame forwards about its own side axis. */
export const pitch = (f: Frame, deg: number): Frame => {
  const c = Math.cos(rad(deg)), s = Math.sin(rad(deg));
  return {
    up: [f.up[0] * c + f.front[0] * s, f.up[1] * c + f.front[1] * s, f.up[2] * c + f.front[2] * s],
    front: [f.front[0] * c - f.up[0] * s, f.front[1] * c - f.up[1] * s, f.front[2] * c - f.up[2] * s],
  };
};
export const side = (f: Frame): V3 => cross(f.front, f.up);
const UPRIGHT: Frame = { up: [0, 1, 0], front: [1, 0, 0] };
const toFrame = (t: number | Frame): Frame => {
  if (typeof t === 'number') return pitch(UPRIGHT, t);
  const up = unit(t.up);
  return { up, front: without(t.front, up) };
};
const slerp = (p: V3, q: V3, t: number): V3 => {
  const w = Math.acos(Math.min(1, Math.max(-1, dot(p, q))));
  if (w < 1e-3) return p;
  return unit(add([0, 0, 0].map((_, i) => p[i] * Math.sin((1 - t) * w)) as unknown as V3, q, Math.sin(t * w)));
};

export interface Chain { root: V3; mid: V3; end: V3; dir: V3; sole: V3; toe: V3; pole: V3; reach: number }
export interface Skeleton {
  hip: V3; pelvis: Frame; chest: Frame; skull: V3; headFrame: Frame;
  /** S1, then the top of L5, L4, L3, L2 and L1 (which is the base of the ribcage). */
  lumbar: V3[]; lumbarFrames: Frame[];
  c7: V3; neckTop: V3;
  limbs: Record<LimbName, Chain>;
  belly: number; ribs: number; round: number; mark: number;
}

function limb(root: V3, l: Limb, l1: number, l2: number, leg: boolean, place: (l: Limb) => V3 | null): Chain {
  const bend = l.bend ?? (leg ? 1 : -1);
  let mid: V3, end: V3, pole: V3, reach = 0;
  if (l.to) {
    const target: V3 = place(l) ?? [l.to[0], l.to[1], l.to[2] ?? root[2]];
    const gap = add(target, root, -1);
    const full = Math.hypot(...gap);
    const d = Math.min(l1 + l2 - 0.05, Math.max(Math.abs(l1 - l2) + 0.05, full));
    reach = full - d;
    const u = unit(gap);
    pole = l.pole ? without(l.pole, u) : unit([-u[1] * bend, u[0] * bend, 0]);
    const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    const out = Math.sqrt(Math.max(0, l1 * l1 - along * along));
    mid = add(add(root, u, along), pole, out);
    end = add(root, u, d);
  } else {
    const [a1, a2] = l.a ?? [0, 0];
    const u: V3 = [Math.sin(rad(a1)), -Math.cos(rad(a1)), 0];
    mid = add(root, u, l1);
    end = add(mid, [Math.sin(rad(a2)), -Math.cos(rad(a2)), 0], l2);
    pole = [-u[1] * bend, u[0] * bend, 0];
  }
  const low = unit(add(end, mid, -1));
  let dir: V3, sole: V3;
  if (l.dir) {
    dir = unit(l.dir);
    sole = without(l.sole ?? low, dir);
  } else if (leg) {
    const e = rad(l.end ?? 0);
    dir = [Math.cos(e), -Math.sin(e), 0];
    sole = [-Math.sin(e), -Math.cos(e), 0];
  } else {
    dir = l.end === undefined ? low : [Math.sin(rad(l.end)), -Math.cos(rad(l.end)), 0];
    sole = low;
  }
  const tb = rad(l.toe ?? 0);
  const toe = unit(add([dir[0] * Math.cos(tb), dir[1] * Math.cos(tb), dir[2] * Math.cos(tb)], sole, -Math.sin(tb)));
  return { root, mid, end, dir, sole, toe, pole, reach };
}

/** Turn a keyframe into joint positions. */
export function solve(k: Keyframe, pin: Pin = 'hip'): Skeleton {
  const pelvis = toFrame(k.pelvis), chest = toFrame(k.chest);
  let hip: V3 = [0, 0, 0];
  const round = k.round ?? 0;
  const build = () => {
    const s1 = add(add(hip, pelvis.up, 9), pelvis.front, -4);
    const from = pitch(pelvis, SACRAL), to = pitch(chest, -THORACIC);
    const lumbar: V3[] = [s1], lumbarFrames: Frame[] = [];
    for (let i = 0; i < 5; i++) {
      const t = (i + 0.5) / 5;
      const up = slerp(from.up, to.up, t);
      lumbarFrames.push({ up, front: without(slerp(from.front, to.front, t), up) });
      lumbar.push(add(lumbar[i], up, BONES.lumbar));
    }
    const t12 = lumbar[5];
    return { s1, lumbar, lumbarFrames, t12, c7: add(add(t12, chest.up, BONES.chest - round * 0.3), chest.front, -1.5 + round), shoulder: add(add(t12, chest.up, 15.5), chest.front, 4 + round * 0.6) };
  };
  let b = build();
  const now = pin === 'hip' ? hip : b[pin];
  const want: V3 = [k.at[0], k.at[1], k.at[2] ?? 0];
  hip = add(hip, add(want, now, -1));
  b = build();
  const neck = pitch(chest, k.neck ?? 20);
  const neckTop = add(b.c7, neck.up, BONES.neck);
  const headFrame = pitch(chest, k.head ?? 0);
  const skull = add(add(neckTop, headFrame.up, 7.5), headFrame.front, 2.5);
  const ps = side(pelvis), cs = side(chest);
  const place = (sign: number) => (l: Limb): V3 | null => {
    if (!l.on || !l.to) return null;
    const [f, o] = l.on === 'pelvis' ? [pelvis, hip] : [chest, b.t12];
    return add(add(add(o, f.front, l.to[0]), f.up, l.to[1]), side(f), l.to[2] ?? sign * (l.on === 'pelvis' ? HIP_HALF : SHOULDER_HALF));
  };
  return {
    hip, pelvis, chest, skull, headFrame, lumbar: b.lumbar, lumbarFrames: b.lumbarFrames, c7: b.c7, neckTop,
    limbs: {
      legNear: limb(add(hip, ps, HIP_HALF), k.legNear, BONES.thigh, BONES.shank, true, place(1)),
      legFar: limb(add(hip, ps, -HIP_HALF), k.legFar, BONES.thigh, BONES.shank, true, place(-1)),
      armNear: limb(add(b.shoulder, cs, SHOULDER_HALF), k.armNear, BONES.upperArm, BONES.forearm, false, place(1)),
      armFar: limb(add(b.shoulder, cs, -SHOULDER_HALF), k.armFar, BONES.upperArm, BONES.forearm, false, place(-1)),
    },
    belly: k.belly ?? 0, ribs: k.ribs ?? 0, round, mark: k.mark ?? 0,
  };
}

/** Blend two keyframes of the same shape. */
export function mix<S>(a: S, b: S, t: number): S {
  if (typeof a === 'number' && typeof b === 'number') return (a + (b - a) * t) as S;
  if (Array.isArray(a) && Array.isArray(b)) return a.map((v, i) => mix(v, b[i] ?? v, t)) as S;
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(a)) out[key] = mix((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key], t);
    return out as S;
  }
  return a;
}

/* ------------------------------------------------------------------ poses */

/** Lying on the back, head to the left. Used with pin 't12'. */
const SUPINE = { at: [96, 12], pelvis: -90, chest: -90, neck: 8, head: 0 } as const;
const FLAT_NEAR: Limb = { to: [159, 8.3] };
const FLAT_FAR: Limb = { to: [163, 8.3] };
const BY_SIDE: Limb = { to: [124, 6.5] };
/** On hands and knees, facing right. */
const FOURS = { at: [88, 41.5], pelvis: 82, chest: 74, neck: 24, head: 14 } as const;
const KNEEL: Limb = { to: [56, 6], end: 180 };
const KNEELING = (x: number): Limb => ({ to: [x, 6], end: 180 });
const PALM: Limb = { to: [146, 5.6], end: 90 };
/** Standing, facing right. */
const STAND = { at: [110, 69.6], pelvis: 0, chest: 0 } as const;
const FOOT_NEAR: Limb = { to: [108, 5.3] };
const FOOT_FAR: Limb = { to: [113, 5.3] };
const HAND_ON_HIP: Limb = { on: 'pelvis', to: [5, 12], end: 60 };
const SEATED = { at: [92, 42.5], pelvis: 0, chest: 0 } as const;
const SEAT_NEAR: Limb = { to: [122, 5.3] };
const SEAT_FAR: Limb = { to: [127, 5.3] };
const ON_THIGH: Limb = { to: [114, 52], end: 70 };
/** Lying on one side, facing the viewer, head to the right. The near limbs are the upper ones. */
const SIDE_ON: Frame = { up: [1, 0, 0], front: [0, 0, 1] };
const TOES_FRONT = { dir: [-0.66, 0, 0.75], sole: [-0.75, 0, -0.66] } as const;

/** Starts at mid-stance and ends on a heel strike, so the still picture shows a full stride. */
const WALK_LEGS = [
  { legNear: { to: [109, 5.3], end: 0, toe: 0 }, legFar: { to: [102, 17], end: 30, toe: 6 } },
  { legNear: { to: [88, 12.5], end: 34, toe: 34 }, legFar: { to: [129, 6.6], end: -16, toe: 0 } },
  { legNear: { to: [102, 17], end: 30, toe: 6 }, legFar: { to: [109, 5.3], end: 0, toe: 0 } },
  { legNear: { to: [129, 6.6], end: -16, toe: 0 }, legFar: { to: [88, 12.5], end: 34, toe: 34 } },
] as const;

export const poses: Record<string, PoseSet> = {
  /* ---------------------------------------------------------------- gentle, on the back */
  'pelvic-tilt': {
    alt: {
      en: 'Lying on the back with knees bent, the pelvis rolls so the lower back arches slightly, then settles towards the mat.',
      ru: 'Лёжа на спине с согнутыми коленями: таз перекатывается, поясница слегка прогибается, затем приближается к коврику.',
    },
    loopSeconds: 10, pin: 't12', view: { zoom: 1.5, cx: 114, lift: 36 },
    props: [{ k: 'mat', x: [44, 182] }],
    keyframes: [
      { ...SUPINE, at: [96, 13.6], pelvis: -77, legNear: FLAT_NEAR, legFar: FLAT_FAR, armNear: BY_SIDE, armFar: BY_SIDE },
      { ...SUPINE, at: [96, 11.2], pelvis: -107, legNear: FLAT_NEAR, legFar: FLAT_FAR, armNear: BY_SIDE, armFar: BY_SIDE },
    ],
  },
  'cat-camel': {
    alt: {
      en: 'On hands and knees, the back rounds up with the head hanging, then the belly sinks and the chest lifts.',
      ru: 'На четвереньках: спина округляется вверх, голова опускается, затем живот мягко провисает, а грудь приподнимается.',
    },
    loopSeconds: 8, view: { zoom: 1.4, cx: 112, lift: 14 },
    props: [{ k: 'mat', x: [36, 176] }],
    keyframes: [
      { at: [88, 41], pelvis: 46, chest: 104, round: 5, neck: 52, head: 58, legNear: KNEEL, legFar: KNEEL, armNear: PALM, armFar: PALM },
      { at: [88, 41], pelvis: 106, chest: 60, round: -1, neck: 8, head: -6, legNear: KNEEL, legFar: KNEEL, armNear: PALM, armFar: PALM },
    ],
  },
  'knee-rocks': {
    alt: {
      en: 'Seen from above: lying on the back with arms out, both bent knees drift slowly to one side and then the other.',
      ru: 'Вид сверху: лёжа на спине, руки в стороны, согнутые колени медленно опускаются то в одну, то в другую сторону.',
    },
    loopSeconds: 8, noFloor: true, view: { pitch: 76, zoom: 1.16, cx: 114, lift: 70 },
    order: ['armFar', 'torso', 'head', 'armNear', 'spine', 'legFar', 'legNear'],
    props: [{ k: 'mat', x: [40, 186], z: [-58, 58] }],
    keyframes: ([-1, 0, 1] as const).map((s) => ({
      at: [128, 14.5, 0], neck: 8, head: 0,
      pelvis: { up: [-1, 0, 0], front: [0, 1, s * 0.32] } as Frame, chest: { up: [-1, 0, 0], front: [0, 1, 0] } as Frame,
      legNear: { to: [160, 8.3, 6], pole: [0, 1 - Math.abs(s) * 0.55, s] as const, dir: [1, 0, 0] as const, sole: [0, -1, -s * 0.5] as const },
      legFar: { to: [160, 8.3, -6], pole: [0, 1 - Math.abs(s) * 0.55, s] as const, dir: [1, 0, 0] as const, sole: [0, -1, -s * 0.5] as const },
      armNear: { to: [92, 6, 55], pole: [1, 0, 0] as const }, armFar: { to: [92, 6, -55], pole: [1, 0, 0] as const },
    })),
  },
  'knee-to-chest': {
    alt: {
      en: 'Lying on the back, one knee is drawn towards the chest with both hands while the other foot stays on the mat.',
      ru: 'Лёжа на спине, одно колено подтягивается руками к груди, другая стопа остаётся на коврике.',
    },
    loopSeconds: 10, pin: 't12', view: { zoom: 1.5, cx: 114, lift: 26 },
    props: [{ k: 'mat', x: [44, 182] }],
    keyframes: [
      { ...SUPINE, legNear: { a: [140, 18], end: 0 }, legFar: FLAT_FAR, armNear: { to: [110, 29], end: 95, pole: [0, -0.4, 1] }, armFar: { to: [112, 29], end: 95, pole: [0, -0.4, -1] } },
      { ...SUPINE, pelvis: -98, legNear: { a: [216, 84], end: -78 }, legFar: FLAT_FAR, armNear: { to: [114, 45], end: 100, pole: [0.8, -0.6, 0.4] }, armFar: { to: [116, 46], end: 100, pole: [0.8, -0.6, -0.4] } },
    ],
  },
  'prone-lying': {
    alt: {
      en: 'Lying on the front, the chest rises to rest on the forearms with elbows under the shoulders, hips heavy on the mat.',
      ru: 'Лёжа на животе, грудь приподнимается с опорой на предплечья, локти под плечами, таз расслабленно лежит на коврике.',
    },
    loopSeconds: 12, view: { zoom: 1.35, cx: 100, lift: 32 },
    props: [{ k: 'mat', x: [20, 184] }],
    keyframes: [
      { at: [104, 13], pelvis: 90, chest: 80, neck: 6, head: 10, legNear: { to: [39, 6.4], end: 176 }, legFar: { to: [39.6, 6.4], end: 176 }, armNear: { to: [170, 6.4], end: 90, pole: [0, 0.3, 1] }, armFar: { to: [174, 6.4], end: 90, pole: [0, 0.3, -1] } },
      { at: [104, 13], pelvis: 88, chest: 48, neck: 20, head: 16, legNear: { to: [39, 6.4], end: 176 }, legFar: { to: [39.6, 6.4], end: 176 }, armNear: { to: [170, 6], end: 90, pole: [-1, -1, 0] }, armFar: { to: [174, 6], end: 90, pole: [-1, -1, 0] } },
    ],
  },
  'press-up': {
    alt: {
      en: 'Lying on the front, the arms straighten and lift the chest while the hips stay on the mat, then the chest lowers.',
      ru: 'Лёжа на животе, руки выпрямляются и поднимают грудь, таз остаётся на коврике, затем грудь опускается.',
    },
    loopSeconds: 8, view: { zoom: 1.35, cx: 98, lift: 18 },
    props: [{ k: 'mat', x: [20, 184] }],
    keyframes: [
      { at: [104, 13], pelvis: 90, chest: 82, neck: 4, head: 6, legNear: { to: [39, 6.4], end: 176 }, legFar: { to: [39.6, 6.4], end: 176 }, armNear: { to: [148, 5.6], end: 90, pole: [-1, 0.5, 1] }, armFar: { to: [149, 5.8], end: 90, pole: [-1, 0.9, -1] } },
      { at: [104, 13.5], pelvis: 80, chest: 18, neck: 16, head: 2, legNear: { to: [39, 6.4], end: 176 }, legFar: { to: [39.6, 6.4], end: 176 }, armNear: { to: [148, 5.6], end: 90, pole: [-1, 0, 0] }, armFar: { to: [149, 5.8], end: 90, pole: [-1, 0, 0] } },
    ],
  },
  'standing-extension': {
    alt: {
      en: 'Standing with palms on the back of the pelvis, the trunk leans back over the hands and returns to upright.',
      ru: 'Стоя, ладони на задней поверхности таза: корпус отклоняется назад над руками и возвращается в вертикаль.',
    },
    loopSeconds: 6, view: { cx: 112 },
    keyframes: [
      { ...STAND, legNear: FOOT_NEAR, legFar: FOOT_FAR, armNear: { on: 'pelvis', to: [-9, 9], end: 12 }, armFar: { on: 'pelvis', to: [-7, 10], end: 12 } },
      { at: [118, 68.8], pelvis: -9, chest: -36, neck: 26, head: 14, legNear: FOOT_NEAR, legFar: FOOT_FAR, armNear: { on: 'pelvis', to: [-9, 9], end: 12 }, armFar: { on: 'pelvis', to: [-7, 10], end: 12 } },
    ],
  },
  'hip-flexor-stretch': {
    alt: {
      en: 'Half kneeling, the pelvis tucks under and the whole body shifts forward over the front foot.',
      ru: 'Стоя на одном колене, таз слегка подкручивается, и всё тело смещается вперёд, к передней стопе.',
    },
    loopSeconds: 8, view: { zoom: 1.2, cx: 100, lift: 4 },
    props: [{ k: 'mat', x: [44, 106] }],
    keyframes: [
      { at: [92, 41], pelvis: 8, chest: 2, legNear: KNEELING(60), legFar: { to: [128, 5.3] }, armNear: HAND_ON_HIP, armFar: { to: [118, 47], end: 60 } },
      { at: [108, 37], pelvis: -14, chest: 0, legNear: KNEELING(60), legFar: { to: [128, 5.3] }, armNear: HAND_ON_HIP, armFar: { to: [130, 46], end: 60 } },
    ],
  },
  'hamstring-stretch': {
    alt: {
      en: 'Lying on the back with a strap around one foot, the raised knee slowly straightens and then bends.',
      ru: 'Лёжа на спине, ремень на стопе: колено поднятой ноги медленно выпрямляется, затем сгибается.',
    },
    loopSeconds: 10, pin: 't12', view: { zoom: 1.35, cx: 114, lift: 12 },
    props: [{ k: 'mat', x: [44, 182] }, { k: 'strap', via: ['handNear', 'soleNear'] }],
    keyframes: [
      { ...SUPINE, legNear: { a: [176, 112], end: -112 }, legFar: FLAT_FAR, armNear: { to: [112, 41] }, armFar: { to: [114, 42] } },
      { ...SUPINE, legNear: { a: [168, 160], end: -158 }, legFar: FLAT_FAR, armNear: { to: [106, 46] }, armFar: { to: [108, 47] } },
    ],
  },
  'nerve-slider': {
    alt: {
      en: 'Lying on the back holding behind one thigh, the knee straightens while the toes point away, then bends with the toes drawn back.',
      ru: 'Лёжа на спине с руками под бедром: колено выпрямляется, носок тянется от себя, затем колено сгибается, носок на себя.',
    },
    loopSeconds: 5, pin: 't12', view: { zoom: 1.35, cx: 114, lift: 12 },
    props: [{ k: 'mat', x: [44, 182] }],
    keyframes: [
      { ...SUPINE, legNear: { a: [182, 74], end: -92 }, legFar: FLAT_FAR, armNear: { to: [121, 34], end: 104 }, armFar: { to: [122, 35], end: 104 } },
      { ...SUPINE, legNear: { a: [178, 146], end: -96 }, legFar: FLAT_FAR, armNear: { to: [121, 34], end: 104 }, armFar: { to: [122, 35], end: 104 } },
    ],
  },
  'belly-breathing': {
    alt: {
      en: 'Lying on the back with one hand on the belly and one on the chest, the belly rises with the in-breath and falls with the out-breath.',
      ru: 'Лёжа на спине, одна рука на животе, другая на груди: на вдохе живот поднимается, на выдохе опускается.',
    },
    loopSeconds: 9, pin: 't12', view: { zoom: 1.5, cx: 114, lift: 36 },
    props: [{ k: 'mat', x: [44, 182] }],
    keyframes: [
      { ...SUPINE, belly: -1.5, legNear: FLAT_NEAR, legFar: FLAT_FAR, armNear: { to: [105, 25], end: 90, pole: [0, -0.35, 1] }, armFar: { to: [90, 27.5], end: 92, pole: [0, -0.35, -1] } },
      { ...SUPINE, belly: 6, ribs: 0.8, legNear: FLAT_NEAR, legFar: FLAT_FAR, armNear: { to: [105, 32], end: 90, pole: [0, -0.35, 1] }, armFar: { to: [90, 28.5], end: 92, pole: [0, -0.35, -1] } },
    ],
  },
  relaxation: {
    alt: {
      en: 'Resting on the back with the lower legs supported on a chair seat, breathing softly.',
      ru: 'Отдых лёжа на спине, голени лежат на сиденье стула, дыхание мягкое и спокойное.',
    },
    loopSeconds: 9, pin: 't12', view: { zoom: 1.4, cx: 120, lift: 14 },
    props: [{ k: 'mat', x: [44, 144] }, { k: 'chair', x: 186, h: 36, face: -1 }],
    keyframes: [
      { ...SUPINE, legNear: { to: [165, 41], end: -78 }, legFar: { to: [168, 41], end: -74 }, armNear: BY_SIDE, armFar: BY_SIDE },
      { ...SUPINE, belly: 4, ribs: 1.2, legNear: { to: [165, 41], end: -74 }, legFar: { to: [168, 41], end: -70 }, armNear: BY_SIDE, armFar: BY_SIDE },
    ],
  },

  /* ---------------------------------------------------------------- trunk control */
  'curl-up': {
    alt: {
      en: 'Lying on the back, hands under the lower back, one knee bent: the head and shoulders lift a little as one unit.',
      ru: 'Лёжа на спине, ладони под поясницей, одно колено согнуто: голова и плечи чуть приподнимаются единым целым.',
    },
    loopSeconds: 8, pin: 't12', view: { zoom: 1.3, cx: 126, lift: 34 },
    props: [{ k: 'mat', x: [44, 212] }],
    keyframes: [
      { ...SUPINE, legNear: { to: [190, 8.5], end: -84 }, legFar: { to: [160, 8.3] }, armNear: { to: [109, 6], end: 90, pole: [0, 0.1, 1] }, armFar: { to: [111, 6], end: 90, pole: [0, 0.1, -1] } },
      { ...SUPINE, chest: -68, neck: 10, head: 4, legNear: { to: [190, 8.5], end: -84 }, legFar: { to: [160, 8.3] }, armNear: { to: [109, 6], end: 90, pole: [0, 0.1, 1] }, armFar: { to: [111, 6], end: 90, pole: [0, 0.1, -1] } },
    ],
  },
  'side-plank-knees': {
    alt: {
      en: 'Lying on one side on a forearm with knees bent, the hips lift until the body is straight from knees to shoulders.',
      ru: 'Лёжа на боку с опорой на предплечье, колени согнуты: таз поднимается, пока тело не вытянется в линию от колен до плеч.',
    },
    loopSeconds: 8, noFloor: true, view: { pitch: 20, zoom: 1.45, cx: 130, lift: 26 },
    order: ['legFar', 'legNear', 'torso', 'head', 'armFar', 'armNear', 'spine'],
    props: [{ k: 'mat', x: [60, 200], z: [-54, 26] }],
    keyframes: [
      {
        at: [118, 17.5, 0], pelvis: { up: [0.98, 0.1, 0], front: [0, 0, 1] }, chest: { up: [0.8, 0.6, 0], front: [0, 0, 1] }, neck: 8, head: 0,
        legNear: { to: [83, 17, -31], pole: [-1, 0, 1], dir: [-1, 0, 0], sole: [0, 0, -1] }, legFar: { to: [83, 7, -31], pole: [-1, 0, 1], dir: [-1, 0, 0], sole: [0, 0, -1] },
        armNear: { on: 'pelvis', to: [3, 8, 16], pole: [0, 1, 0.2] }, armFar: { to: [174, 6, 14], pole: [-0.6, -1, -0.4], dir: [0.8, 0, 0.6] },
      },
      {
        at: [116, 27.8, 0], pelvis: { up: [0.93, 0.37, 0], front: [0, 0, 1] }, chest: { up: [0.93, 0.37, 0], front: [0, 0, 1] }, neck: 8, head: 0,
        legNear: { to: [83, 17, -31], pole: [-1, 0, 1], dir: [-1, 0, 0], sole: [0, 0, -1] }, legFar: { to: [83, 7, -31], pole: [-1, 0, 1], dir: [-1, 0, 0], sole: [0, 0, -1] },
        armNear: { on: 'pelvis', to: [3, 8, 16], pole: [0, 1, 0.2] }, armFar: { to: [174, 6, 14], pole: [-0.6, -1, -0.4], dir: [0.8, 0, 0.6] },
      },
    ],
  },
  'bird-dog': {
    alt: {
      en: 'On hands and knees, one leg reaches back and the opposite arm reaches forward while the trunk stays level.',
      ru: 'На четвереньках одна нога вытягивается назад, противоположная рука вперёд, корпус остаётся ровным.',
    },
    loopSeconds: 8, view: { zoom: 1.2, cx: 106, lift: 10 },
    props: [{ k: 'mat', x: [36, 176] }],
    keyframes: [
      { ...FOURS, legNear: KNEEL, legFar: KNEEL, armNear: PALM, armFar: PALM },
      { ...FOURS, legNear: { to: [24.5, 46], end: 96 }, legFar: KNEEL, armNear: PALM, armFar: { to: [177, 60], end: 95 } },
    ],
  },
  'dead-bug': {
    alt: {
      en: 'Lying on the back with arms up and hips and knees at right angles, one leg and the opposite arm lower away and return.',
      ru: 'Лёжа на спине, руки вверх, бёдра и колени под прямым углом: нога и противоположная рука опускаются и возвращаются.',
    },
    loopSeconds: 7, pin: 't12', view: { zoom: 1.25, cx: 112, lift: 14 },
    props: [{ k: 'mat', x: [44, 182] }],
    keyframes: [
      { ...SUPINE, pelvis: -98, legNear: { a: [180, 90], end: -90 }, legFar: { a: [176, 88], end: -88 }, armNear: { a: [180, 180] }, armFar: { a: [176, 176] } },
      { ...SUPINE, pelvis: -98, legNear: { a: [110, 100], end: -100 }, legFar: { a: [176, 88], end: -88 }, armNear: { a: [180, 180] }, armFar: { a: [256, 258] } },
    ],
  },
  brace: {
    alt: {
      en: 'Standing tall with hands on the sides of the waist, the trunk muscles tighten gently all the way round while breathing continues.',
      ru: 'Стоя прямо, руки на боках: мышцы корпуса мягко напрягаются по всей окружности, дыхание не задерживается.',
    },
    loopSeconds: 7, view: { cx: 112 },
    props: [{ k: 'brace' }],
    keyframes: [
      { ...STAND, belly: 2.2, mark: 0, legNear: FOOT_NEAR, legFar: FOOT_FAR, armNear: { on: 'pelvis', to: [6, 20], end: 78 }, armFar: { on: 'pelvis', to: [5, 21], end: 78 } },
      { ...STAND, belly: -1, mark: 1, legNear: FOOT_NEAR, legFar: FOOT_FAR, armNear: { on: 'pelvis', to: [4, 20], end: 78 }, armFar: { on: 'pelvis', to: [3, 21], end: 78 } },
    ],
  },
  'rock-back': {
    alt: {
      en: 'On hands and knees, the hips glide back towards the heels while the back keeps its shape, then return.',
      ru: 'На четвереньках таз плавно уходит назад к пяткам, спина сохраняет форму, затем возврат.',
    },
    loopSeconds: 6, view: { zoom: 1.35, cx: 110, lift: 14 },
    props: [{ k: 'mat', x: [36, 176] }],
    keyframes: [
      { ...FOURS, legNear: KNEEL, legFar: KNEEL, armNear: PALM, armFar: PALM },
      { at: [75, 38.5], pelvis: 80, chest: 80, neck: 20, head: 14, legNear: KNEEL, legFar: KNEEL, armNear: PALM, armFar: PALM },
    ],
  },
  'pallof-press': {
    alt: {
      en: 'Standing side-on to a band anchored at chest height, both hands press the band straight out and return without the trunk turning.',
      ru: 'Стоя боком к ленте, закреплённой на уровне груди, руки выжимают ленту вперёд и возвращают, корпус не поворачивается.',
    },
    loopSeconds: 7, view: { yaw: -50, pitch: 8, cx: 104, lift: 2, zoom: 0.98 },
    props: [{ k: 'post', at: [98, 0, -104], h: 128 }, { k: 'band', via: [[98, 106, -104], 'handFar'] }],
    keyframes: [
      { at: [110, 68], pelvis: 2, chest: 4, legNear: { to: [109, 5.3, 12] }, legFar: { to: [109, 5.3, -12] }, armNear: { to: [128, 106, 3], pole: [0, -1, 0.8] }, armFar: { to: [128, 106, -3], pole: [0, -1, -0.8] } },
      { at: [110, 68], pelvis: 2, chest: 4, legNear: { to: [109, 5.3, 12] }, legFar: { to: [109, 5.3, -12] }, armNear: { to: [156, 106, 3], pole: [0, -1, 0.8] }, armFar: { to: [156, 106, -3], pole: [0, -1, -0.8] } },
    ],
  },
  'suitcase-carry': {
    alt: {
      en: 'Walking upright with a weight in one hand, the trunk stays level and does not lean.',
      ru: 'Ходьба с грузом в одной руке: корпус остаётся ровным и не наклоняется в сторону.',
    },
    loopSeconds: 3.2, mode: 'cycle', travel: 82, view: { cx: 112 },
    props: [{ k: 'dumbbell', at: 'handNear', axis: [1, 0, 0], size: 1.7 }],
    keyframes: WALK_LEGS.map((legs, i) => ({ at: [110, i % 2 ? 67.6 : 69.6], pelvis: 1, chest: 1, ...legs, armNear: { a: [[0, 4], [4, 8], [0, 4], [-3, 1]][i] as [number, number] }, armFar: { a: [[2, 16], [-18, -6], [2, 16], [18, 34]][i] as [number, number] } })),
  },

  /* ---------------------------------------------------------------- hips */
  'glute-bridge': {
    alt: {
      en: 'Lying on the back with knees bent, the hips lift until shoulders, hips and knees form a line, then lower.',
      ru: 'Лёжа на спине с согнутыми коленями, таз поднимается, пока плечи, таз и колени не окажутся на одной линии, затем опускается.',
    },
    loopSeconds: 7, pin: 'shoulder', view: { zoom: 1.5, cx: 114, lift: 26 },
    props: [{ k: 'mat', x: [44, 182] }],
    keyframes: [
      { at: [80.5, 16], pelvis: -90, chest: -90, neck: 8, head: 0, legNear: { to: [155, 8.3] }, legFar: { to: [159, 8.3] }, armNear: BY_SIDE, armFar: BY_SIDE },
      { at: [81, 16.5], pelvis: -116, chest: -114, neck: 26, head: 22, legNear: { to: [155, 8.3] }, legFar: { to: [159, 8.3] }, armNear: BY_SIDE, armFar: BY_SIDE },
    ],
  },
  clamshell: {
    alt: {
      en: 'Lying on one side with knees bent and feet together, the top knee opens like a shell while the pelvis stays still.',
      ru: 'Лёжа на боку, колени согнуты, стопы вместе: верхнее колено раскрывается, как створка раковины, таз неподвижен.',
    },
    loopSeconds: 6, noFloor: true, view: { pitch: 30, zoom: 1.4, cx: 122, lift: 40 },
    order: ['armFar', 'torso', 'head', 'spine', 'legFar', 'legNear', 'armNear'],
    props: [{ k: 'mat', x: [46, 196], z: [-24, 40] }, { k: 'block', x: [160, 186], y: [3, 10], z: [-10, 14], soft: true }],
    keyframes: ([0, 1] as const).map((s) => ({
      at: [112, 17.5, 0], pelvis: SIDE_ON, chest: SIDE_ON, neck: 10, head: 4,
      legNear: { to: [65, 14, 4], pole: [0, s * 1.5, 1 - s * 0.45] as const, ...TOES_FRONT }, legFar: { to: [64, 6, 2], pole: [0, 0, 1] as const, ...TOES_FRONT },
      armNear: { on: 'pelvis' as const, to: [4, 9, 15], pole: [0.2, 1, 0.3] as const }, armFar: { to: [166, 5.5, 22], pole: [-0.2, 0, 1] as const },
    })),
  },
  'side-leg-raise': {
    alt: {
      en: 'Lying on one side with the lower knee bent, the straight top leg lifts and lowers without the pelvis rolling.',
      ru: 'Лёжа на боку, нижняя нога согнута: прямая верхняя нога поднимается и опускается, таз не заваливается.',
    },
    loopSeconds: 6, noFloor: true, view: { pitch: 24, zoom: 1.25, cx: 116, lift: 34 },
    order: ['armFar', 'legFar', 'torso', 'head', 'spine', 'legNear', 'armNear'],
    props: [{ k: 'mat', x: [36, 196], z: [-24, 40] }, { k: 'block', x: [160, 186], y: [3, 10], z: [-10, 14], soft: true }],
    keyframes: ([[48, 19, 2], [56, 57, 2]] as const).map((to) => ({
      at: [112, 17.5, 0], pelvis: SIDE_ON, chest: SIDE_ON, neck: 10, head: 4,
      legNear: { to, pole: [0, 0, 1] as const, dir: [0, 0, 1] as const }, legFar: { to: [74, 6, -14], pole: [-0.4, 0, 1] as const, ...TOES_FRONT },
      armNear: { to: [140, 6, 26], pole: [0.4, 1, 0] as const }, armFar: { to: [166, 5.5, 22], pole: [-0.2, 0, 1] as const },
    })),
  },
  'hip-hinge': {
    alt: {
      en: 'Standing with a stick held along the back, the hips move back and the trunk tips forward while the stick keeps contact.',
      ru: 'Стоя с палкой вдоль спины: таз уходит назад, корпус наклоняется вперёд, палка не отрывается от спины.',
    },
    loopSeconds: 7, view: { cx: 116 },
    props: [{ k: 'stick' }],
    keyframes: [
      { ...STAND, at: [112, 69.4], neck: 8, head: 0, legNear: { to: [112, 5.3] }, legFar: { to: [116, 5.3] }, armNear: { on: 'pelvis', to: [-13, 10], end: 30 }, armFar: { on: 'chest', to: [-8, 27], end: 270 } },
      { at: [90, 63], pelvis: 62, chest: 62, neck: 8, head: 0, legNear: { to: [112, 5.3] }, legFar: { to: [116, 5.3] }, armNear: { on: 'pelvis', to: [-13, 10], end: 92 }, armFar: { on: 'chest', to: [-8, 27], end: 332 } },
    ],
  },
  'sit-to-stand': {
    alt: {
      en: 'From a chair, the trunk leans forward until the weight is over the feet, then the legs push to standing.',
      ru: 'Со стула: корпус наклоняется вперёд, вес переходит на стопы, затем ноги выпрямляются до положения стоя.',
    },
    loopSeconds: 8, view: { cx: 110 },
    props: [{ k: 'chair', x: 66, h: 34, face: 1 }],
    keyframes: [
      { ...SEATED, at: [90, 42.5], legNear: { to: [114, 5.3] }, legFar: { to: [118, 5.3] }, armNear: { on: 'chest', to: [38, 4], end: 88 }, armFar: { on: 'chest', to: [40, 5], end: 88 } },
      { at: [96, 45], pelvis: 40, chest: 44, neck: 12, head: -14, legNear: { to: [114, 5.3] }, legFar: { to: [118, 5.3] }, armNear: { on: 'chest', to: [30, 26], end: 88 }, armFar: { on: 'chest', to: [32, 27], end: 88 } },
      { ...STAND, at: [113, 69.4], legNear: { to: [114, 5.3] }, legFar: { to: [118, 5.3] }, armNear: { on: 'chest', to: [38, 4], end: 88 }, armFar: { on: 'chest', to: [40, 5], end: 88 } },
    ],
  },
  'split-squat': {
    alt: {
      en: 'In a long stance with one hand on a chair and the back heel raised, both knees bend to lower the body straight down, then push up.',
      ru: 'Стойка с одной ногой впереди, рука на спинке стула, задняя пятка приподнята: оба колена сгибаются, тело опускается вертикально и поднимается.',
    },
    loopSeconds: 6, view: { cx: 116 },
    props: [{ k: 'chair', x: 130, h: 34, face: 1 }],
    keyframes: [
      { at: [106, 59], pelvis: 4, chest: 3, legNear: { to: [134, 5.3] }, legFar: { to: [74, 13], end: 46, toe: 46 }, armNear: HAND_ON_HIP, armFar: { to: [124, 80], end: 70 } },
      { at: [104, 40], pelvis: 6, chest: 6, legNear: { to: [134, 5.3] }, legFar: { to: [74, 14], end: 54, toe: 54 }, armNear: HAND_ON_HIP, armFar: { to: [124, 80], end: 70 } },
    ],
  },
  'step-up': {
    alt: {
      en: 'One foot on a step, the body leans slightly forward and rises until both feet stand on the step.',
      ru: 'Одна стопа на ступени: корпус слегка наклоняется вперёд и поднимается, пока обе стопы не окажутся наверху.',
    },
    loopSeconds: 7, view: { cx: 118, zoom: 0.96, lift: -4 },
    props: [{ k: 'block', x: [120, 168], y: [0, 13] }],
    keyframes: [
      { at: [104, 69.4], pelvis: 2, chest: 3, neck: 20, legNear: { to: [135, 18.3] }, legFar: { to: [101, 5.3], end: 0 }, armNear: { a: [-4, 8] }, armFar: { a: [10, 30] } },
      { at: [122, 71], pelvis: 14, chest: 18, neck: 12, legNear: { to: [135, 18.3] }, legFar: { to: [103, 13], end: 44 }, armNear: { a: [-20, 6] }, armFar: { a: [34, 60] } },
      { at: [131, 79], pelvis: 8, chest: 10, neck: 16, legNear: { to: [135, 18.3] }, legFar: { to: [118, 30], end: 34 }, armNear: { a: [-10, 8] }, armFar: { a: [22, 42] } },
      { at: [135, 82.6], pelvis: 0, chest: 0, neck: 20, legNear: { to: [135, 18.3] }, legFar: { to: [139, 18.3], end: 0 }, armNear: { a: [0, 10] }, armFar: { a: [8, 20] } },
    ],
  },
  'band-walk': {
    alt: {
      en: 'Seen from the front: in a small squat with a band just above the knees, one foot steps to the side and the other slowly follows.',
      ru: 'Вид спереди: неглубокий присед, лента чуть выше коленей, одна стопа шагает в сторону, другая медленно подставляется.',
    },
    loopSeconds: 7, view: { pitch: 7, cx: 120, lift: 3 },
    order: ['torso', 'head', 'spine', 'legFar', 'legNear', 'armFar', 'armNear'],
    props: [{ k: 'loop', around: ['thighNear', 'thighFar'], r: 5.6 }],
    keyframes: ([[96, 86, 108], [108, 86, 132], [120, 110, 132]] as const).map(([x, a, b]) => ({
      at: [x + 1, 62, -6], pelvis: { up: [0, 1, 0.16], front: [0, 0, 1] } as Frame, chest: { up: [0, 1, 0.2], front: [0, 0, 1] } as Frame, neck: 12, head: -10,
      legNear: { to: [a, 5.3, 0], pole: [-0.35, 0, 1] as const, dir: [-0.25, 0, 1] as const, sole: [0, -1, 0] as const },
      legFar: { to: [b, 5.3, 0], pole: [0.35, 0, 1] as const, dir: [0.25, 0, 1] as const, sole: [0, -1, 0] as const },
      armNear: { on: 'pelvis' as const, to: [5, 13, 15], pole: [-1, 0, -0.3] as const }, armFar: { on: 'pelvis' as const, to: [5, 13, -15], pole: [1, 0, -0.3] as const },
    })),
  },
  'calf-raise': {
    alt: {
      en: 'Standing with fingertips on a wall, the heels rise until the weight is on the balls of the feet, then lower slowly.',
      ru: 'Стоя с опорой пальцами о стену, пятки поднимаются, вес переходит на переднюю часть стоп, затем медленно опускаются.',
    },
    loopSeconds: 5, view: { cx: 124 },
    props: [{ k: 'block', x: [160, 168], y: [0, 156] }],
    keyframes: [
      { ...STAND, legNear: { to: [109, 5.3], end: 0, toe: 0 }, legFar: { to: [113, 5.3], end: 0, toe: 0 }, armNear: { to: [152, 112], end: 150 }, armFar: { to: [152, 116], end: 150 } },
      { ...STAND, at: [116, 77.4], legNear: { to: [115, 13], end: 54, toe: 54 }, legFar: { to: [119, 13], end: 54, toe: 54 }, armNear: { to: [152, 115], end: 150 }, armFar: { to: [152, 119], end: 150 } },
    ],
  },

  /* ---------------------------------------------------------------- walking and water */
  'graded-walk': {
    alt: {
      en: 'Easy upright walking with the arms swinging and the feet rolling from heel to toe.',
      ru: 'Спокойная ходьба: корпус прямой, руки свободно двигаются, стопа перекатывается с пятки на носок.',
    },
    loopSeconds: 2.8, mode: 'cycle', travel: 82, view: { cx: 112 },
    keyframes: WALK_LEGS.map((legs, i) => ({ at: [110, i % 2 ? 67.6 : 69.6], pelvis: 2, chest: 3, ...legs, armNear: { a: [[0, 14], [22, 42], [4, 18], [-22, -8]][i] as [number, number] }, armFar: { a: [[4, 18], [-22, -8], [0, 14], [22, 42]][i] as [number, number] } })),
  },
  'farmer-carry': {
    alt: {
      en: 'Walking upright with an equal weight in each hand, shoulders level and steps short.',
      ru: 'Ходьба с одинаковым грузом в каждой руке: плечи на одном уровне, шаги короткие.',
    },
    loopSeconds: 3.2, mode: 'cycle', travel: 82, view: { cx: 112 },
    props: [{ k: 'dumbbell', at: 'handNear', axis: [1, 0, 0], size: 1.7 }, { k: 'dumbbell', at: 'handFar', axis: [1, 0, 0], size: 1.7 }],
    keyframes: WALK_LEGS.map((legs, i) => ({ at: [110, i % 2 ? 67.6 : 69.6], pelvis: 1, chest: 1, ...legs, armNear: { a: [[0, 4], [4, 8], [0, 4], [-4, 0]][i] as [number, number] }, armFar: { a: [[14, 18], [10, 14], [14, 18], [16, 20]][i] as [number, number] } })),
  },
  'water-walk': {
    alt: {
      en: 'Walking in chest-deep water, with slower steps and the arms moving under the surface.',
      ru: 'Ходьба в воде по грудь: шаги медленнее, руки двигаются под водой.',
    },
    loopSeconds: 4.5, mode: 'cycle', view: { cx: 112 },
    props: [{ k: 'water', y: 106 }],
    keyframes: WALK_LEGS.map((legs, i) => ({ at: [110, i % 2 ? 67.6 : 69.6], pelvis: 5, chest: 7, ...legs, armNear: { a: [[6, 50], [30, 74], [10, 54], [-14, 30]][i] as [number, number] }, armFar: { a: [[10, 54], [-14, 30], [6, 50], [30, 74]][i] as [number, number] } })),
  },
  bike: {
    alt: {
      en: 'Easy pedalling on an upright stationary bike with the trunk relaxed and the hands light on the bars.',
      ru: 'Спокойное вращение педалей на вертикальном велотренажёре, корпус расслаблен, руки легко лежат на руле.',
    },
    loopSeconds: 2.6, mode: 'cycle', view: { cx: 116, lift: -4, zoom: 0.98 },
    props: [{ k: 'bike', crank: [114, 30], saddle: [82, 75], bars: [140, 105] }],
    keyframes: ([[11, 0], [0, -11], [-11, 0], [0, 11]] as const).map(([x, y], i) => ({
      at: [84, 84], pelvis: 20, chest: 26, neck: 14, head: -14,
      legNear: { to: [114 + x - 6, 30 + y + 6], end: [8, 14, 22, 14][i] }, legFar: { to: [114 - x - 6, 30 - y + 6], end: [22, 14, 8, 14][i] },
      armNear: { to: [136, 107], end: 80 }, armFar: { to: [139, 107], end: 80 },
    })),
  },

  /* ---------------------------------------------------------------- at the desk */
  'desk-reset': {
    alt: {
      en: 'Standing beside a desk with the chair pushed back, both arms reach overhead and lower, then one knee lifts as in marching on the spot.',
      ru: 'Стоя у стола, стул отодвинут: обе руки тянутся вверх и опускаются, затем поднимается колено, как при ходьбе на месте.',
    },
    loopSeconds: 10, view: { cx: 112, zoom: 0.84, lift: -8 },
    props: [{ k: 'chair', x: 28, h: 34, face: 1 }, { k: 'desk', x: [152, 218], h: 56 }, { k: 'laptop', at: [182, 56] }],
    keyframes: [
      { ...STAND, legNear: { to: [108, 5.3], end: 0 }, legFar: { to: [113, 5.3], end: 0 }, armNear: { a: [2, 12] }, armFar: { a: [6, 18] } },
      { ...STAND, chest: -5, neck: 14, legNear: { to: [108, 5.3], end: 0 }, legFar: { to: [113, 5.3], end: 0 }, armNear: { a: [172, 178] }, armFar: { a: [166, 174] } },
      { ...STAND, legNear: { to: [108, 5.3], end: 0 }, legFar: { to: [113, 5.3], end: 0 }, armNear: { a: [-6, 16] }, armFar: { a: [12, 34] } },
      { ...STAND, pelvis: -4, legNear: { to: [130, 40], end: 14 }, legFar: { to: [113, 5.3], end: 0 }, armNear: { a: [-26, 18] }, armFar: { a: [30, 78] } },
    ],
  },
  'seated-tilt': {
    alt: {
      en: 'Sitting on a chair, the pelvis rolls back so the lower back rounds, then forward so it arches slightly.',
      ru: 'Сидя на стуле, таз перекатывается назад, поясница округляется, затем вперёд до лёгкого прогиба.',
    },
    loopSeconds: 7, view: { cx: 104, zoom: 1.25, lift: 0 },
    props: [{ k: 'chair', x: 66, h: 34, face: 1 }],
    keyframes: [
      { at: [94, 42.5], pelvis: -30, chest: 10, round: 1, neck: 22, head: -4, legNear: SEAT_NEAR, legFar: SEAT_FAR, armNear: ON_THIGH, armFar: { to: [118, 52], end: 70 } },
      { at: [92, 42.5], pelvis: 18, chest: -4, neck: 20, legNear: SEAT_NEAR, legFar: SEAT_FAR, armNear: ON_THIGH, armFar: { to: [118, 52], end: 70 } },
    ],
  },
  'chest-opener': {
    alt: {
      en: 'Standing in a doorway with forearms on the frame, the body moves a little forward until the chest opens.',
      ru: 'Стоя в дверном проёме, предплечья на косяках: тело немного смещается вперёд, грудная клетка раскрывается.',
    },
    loopSeconds: 8, view: { yaw: -40, pitch: 6, cx: 118, zoom: 0.92, lift: 1 },
    props: [{ k: 'doorway', x: 124, z: [-36, 36], h: 158 }],
    keyframes: [
      { at: [108, 69], pelvis: 0, chest: 0, legNear: { to: [106, 5.3, 8], end: 0 }, legFar: { to: [112, 5.3, -8] }, armNear: { to: [119, 138, 37], pole: [0.1, -1, 0.6] }, armFar: { to: [119, 138, -37], pole: [0.1, -1, -0.6] } },
      { at: [123, 66], pelvis: 4, chest: 4, legNear: { to: [106, 7.5, 8], end: 16 }, legFar: { to: [134, 5.3, -8] }, armNear: { to: [119, 138, 37], pole: [0.1, -1, 0.6] }, armFar: { to: [119, 138, -37], pole: [0.1, -1, -0.6] } },
    ],
  },

  /* ---------------------------------------------------------------- everyday strength */
  'goblet-squat': {
    alt: {
      en: 'Holding a weight upright at the chest, the hips reach back and down until they lightly touch a box, then the legs push to standing.',
      ru: 'С грузом у груди таз уходит назад и вниз до лёгкого касания ящика позади, затем ноги выпрямляются.',
    },
    loopSeconds: 7, view: { cx: 108 },
    props: [{ k: 'block', x: [50, 92], y: [0, 36] }, { k: 'dumbbell', at: 'handNear', axis: [0, 1, 0], size: 1.5, over: true }],
    keyframes: [
      { ...STAND, legNear: { to: [110, 5.3] }, legFar: { to: [115, 5.3] }, armNear: { on: 'chest', to: [20, 9], end: 150 }, armFar: { on: 'chest', to: [21, 9], end: 150 } },
      { at: [86, 45], pelvis: 34, chest: 28, neck: 14, head: -12, legNear: { to: [110, 5.3] }, legFar: { to: [115, 5.3] }, armNear: { on: 'chest', to: [20, 9], end: 150 }, armFar: { on: 'chest', to: [21, 9], end: 150 } },
    ],
  },
  'raised-deadlift': {
    alt: {
      en: 'With a weight in both hands, the hips move back to lower it to a raised box, then drive forward to standing.',
      ru: 'С грузом в руках таз уходит назад, груз опускается на возвышение, затем таз выводится вперёд и тело выпрямляется.',
    },
    loopSeconds: 7, view: { cx: 114 },
    props: [{ k: 'block', x: [124, 160], y: [0, 22] }, { k: 'dumbbell', at: 'handNear', axis: [1, 0, 0], size: 1.5, over: true }],
    keyframes: [
      { ...STAND, at: [107, 69.4], legNear: { to: [106, 5.3] }, legFar: { to: [110, 5.3] }, armNear: { to: [120, 74], end: 0 }, armFar: { to: [122, 74], end: 0 } },
      { at: [85, 54], pelvis: 64, chest: 66, neck: 12, head: -10, legNear: { to: [106, 5.3] }, legFar: { to: [110, 5.3] }, armNear: { to: [136, 34], end: 0 }, armFar: { to: [137, 34], end: 0 } },
    ],
  },
  'supported-row': {
    alt: {
      en: 'Hinged forward with one hand on a bench, the other arm pulls a weight towards the hip and lowers it.',
      ru: 'В наклоне с опорой рукой на скамью другая рука подтягивает груз к тазу и опускает его.',
    },
    loopSeconds: 5, view: { cx: 120, zoom: 1.15, lift: 0 },
    props: [{ k: 'block', x: [134, 188], y: [30, 37] }, { k: 'block', x: [139, 144], y: [0, 30] }, { k: 'block', x: [178, 183], y: [0, 30] }, { k: 'dumbbell', at: 'handNear', axis: [1, 0, 0], size: 1.2 }],
    keyframes: [
      { at: [84, 61], pelvis: 66, chest: 68, neck: 14, head: -4, legNear: { to: [90, 5.3] }, legFar: { to: [112, 5.3] }, armNear: { to: [119, 37] }, armFar: { to: [146, 40], end: 90 } },
      { at: [84, 61], pelvis: 66, chest: 68, neck: 14, head: -4, legNear: { to: [90, 5.3] }, legFar: { to: [112, 5.3] }, armNear: { to: [104, 60] }, armFar: { to: [146, 40], end: 90 } },
    ],
  },
  'floor-transfer': {
    alt: {
      en: 'Facing a chair, the hands rest on the seat, one foot goes back and that knee lowers to the mat, then hands and knees; the same steps lead back up.',
      ru: 'Лицом к стулу: руки на сиденье, одна стопа отводится назад, колено опускается на коврик, затем переход на четвереньки; подъём в обратном порядке.',
    },
    loopSeconds: 12, view: { cx: 118 },
    props: [{ k: 'chair', x: 184, h: 34, face: -1 }, { k: 'mat', x: [40, 146] }],
    keyframes: [
      { at: [118, 72.4], pelvis: 0, chest: 0, neck: 20, head: 0, legNear: { to: [116, 8.3], end: 0, toe: 0 }, legFar: { to: [121, 8.3], end: 0, toe: 0 }, armNear: { to: [124, 76], end: 14 }, armFar: { to: [128, 77], end: 14 } },
      { at: [102, 53], pelvis: 46, chest: 56, neck: 14, head: -10, legNear: { to: [68, 17], end: 52, toe: 52 }, legFar: { to: [121, 8.3], end: 0, toe: 0 }, armNear: { to: [151, 38.5], end: 90 }, armFar: { to: [153, 38.5], end: 90 } },
      { at: [92, 41], pelvis: 34, chest: 46, neck: 14, head: -10, legNear: { to: [61, 15], end: 76, toe: 70 }, legFar: { to: [121, 8.3], end: 0, toe: 0 }, armNear: { to: [151, 38.5], end: 90 }, armFar: { to: [153, 38.5], end: 90 } },
      { ...FOURS, at: [80, 41.5], legNear: { to: [49, 15], end: 76, toe: 70 }, legFar: { to: [51, 15], end: 76, toe: 70 }, armNear: { to: [138, 5.6], end: 90 }, armFar: { to: [138, 5.6], end: 90 } },
    ],
  },
  'log-roll': {
    alt: {
      en: 'Getting out of bed: from the back with knees bent, the body rolls to the side in one piece, then the arms push up as the legs lower.',
      ru: 'Подъём с кровати: из положения на спине с согнутыми коленями тело поворачивается на бок целиком, руки отталкиваются, ноги опускаются.',
    },
    loopSeconds: 12, noFloor: true, view: { yaw: 32, pitch: 26, zoom: 1.08, cx: 92, lift: -4 },
    order: ['armFar', 'torso', 'head', 'spine', 'legFar', 'legNear', 'armNear'],
    props: [{ k: 'block', x: [36, 200], y: [6, 26], z: [-44, 8], soft: true }, { k: 'block', x: [160, 192], y: [26, 32], z: [-34, 0], soft: true }],
    keyframes: [
      {
        at: [104, 37.5, -16], pelvis: { up: [1, 0, 0], front: [0, 1, 0] }, chest: { up: [1, 0, 0], front: [0, 1, 0] }, neck: 12, head: 4,
        legNear: { to: [72, 31.3, -22], pole: [0, 1, 0], dir: [-1, 0, 0], sole: [0, -1, 0] }, legFar: { to: [72, 31.3, -10], pole: [0, 1, 0], dir: [-1, 0, 0], sole: [0, -1, 0] },
        armNear: { to: [118, 54, -20], pole: [0, 0, -1] }, armFar: { to: [118, 54, -12], pole: [0, 0, 1] },
      },
      {
        at: [104, 40.5, -14], pelvis: SIDE_ON, chest: SIDE_ON, neck: 10, head: 4,
        legNear: { to: [60, 38, -8], pole: [0, 0, 1], dir: [-0.66, 0, 0.75], sole: [-0.75, 0, -0.66] }, legFar: { to: [60, 29, -10], pole: [0, 0, 1], dir: [-0.66, 0, 0.75], sole: [-0.75, 0, -0.66] },
        armNear: { to: [136, 29, 4], pole: [0.4, 1, 0] }, armFar: { to: [164, 30, 6], pole: [-0.4, 0, 1] },
      },
      {
        at: [107, 39, -10], pelvis: { up: [0.8, 0.6, 0], front: [0, 0, 1] }, chest: { up: [0.64, 0.77, 0], front: [0, 0, 1] }, neck: 12, head: 2,
        legNear: { to: [86, 24, 18], pole: [0, 0, 1], dir: [-0.3, 0, 1], sole: [-0.3, -1, -0.3] }, legFar: { to: [98, 17, 18], pole: [0, 0, 1], dir: [-0.3, 0, 1], sole: [-0.3, -1, -0.3] },
        armNear: { to: [138, 34, 6], pole: [0.2, 0.2, 1] }, armFar: { to: [158, 31, 0], pole: [1, -0.4, 0] },
      },
      {
        at: [110, 37, -8], pelvis: { up: [0, 1, 0], front: [0, 0, 1] }, chest: { up: [0, 1, 0], front: [0, 0, 1] }, neck: 14, head: 0,
        legNear: { to: [100, 5.3, 24], pole: [0, 0, 1], dir: [0, 0, 1], sole: [0, -1, 0] }, legFar: { to: [120, 5.3, 24], pole: [0, 0, 1], dir: [0, 0, 1], sole: [0, -1, 0] },
        armNear: { to: [98, 45, 12], pole: [-1, 0, -0.5] }, armFar: { to: [122, 45, 12], pole: [1, 0, -0.5] },
      },
    ],
  },
};

/* ------------------------------------------------------------------ motion */

const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** The moment of a movement at a turn between 0 and 1. There-and-back movements rest at both ends. */
export function poseAt(set: PoseSet, turn: number): Keyframe {
  const k = set.keyframes, n = k.length, u = ((turn % 1) + 1) % 1;
  if (set.mode === 'cycle') {
    const x = u * n, i = Math.floor(x) % n, t = x - Math.floor(x), at = (j: number) => k[(j + n) % n];
    // Catmull-Rom round the loop, written as blends of blends so any keyframe shape works.
    const a = mix(at(i - 1), at(i), t + 1), b = mix(at(i), at(i + 1), t), c = mix(at(i + 1), at(i + 2), t - 1);
    return mix(mix(a, b, (t + 1) / 2), mix(b, c, t / 2), t);
  }
  if (n < 2) return k[0];
  const hold = 0.16, path = u < 0.5 ? u * 2 : (1 - u) * 2;
  const x = ease(Math.min(1, Math.max(0, (path - hold / 2) / (1 - hold)))) * (n - 1), i = Math.min(n - 2, Math.floor(x)), t = x - i;
  // With positions in between, slow down through each one without stopping there.
  return mix(k[i], k[i + 1], n === 2 ? t : 0.45 * t + 0.55 * t * t * (3 - 2 * t));
}

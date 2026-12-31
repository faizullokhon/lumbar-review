import type { T } from '../content/types';
import { useI18n } from '../lib/i18n';
/** Two simple outlines, seen from behind and from the front. Left and right are the person's own sides. */
interface Spot { id: string; name: T; view: 'back' | 'front'; d: string }
const R = (x: number, y: number, w: number, h: number, r = 8) => `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${-(w - 2 * r)}q${-r} 0 ${-r} ${-r}v${-(h - 2 * r)}q0 ${-r} ${r} ${-r}z`;
const s = (id: string, en: string, ru: string, view: Spot['view'], d: string): Spot => ({ id, name: { en, ru }, view, d });
export const spots: Spot[] = [
  s('low-left', 'Low back, left', 'Поясница слева', 'back', R(48, 112, 18, 34, 6)), s('low-mid', 'Low back, middle', 'Поясница по центру', 'back', R(67, 108, 16, 42, 6)), s('low-right', 'Low back, right', 'Поясница справа', 'back', R(84, 112, 18, 34, 6)),
  s('buttock-left', 'Left buttock', 'Левая ягодица', 'back', R(45, 152, 29, 32, 12)), s('buttock-right', 'Right buttock', 'Правая ягодица', 'back', R(76, 152, 29, 32, 12)),
  s('thigh-back-left', 'Back of left thigh', 'Задняя поверхность левого бедра', 'back', R(46, 188, 26, 52, 10)), s('thigh-back-right', 'Back of right thigh', 'Задняя поверхность правого бедра', 'back', R(78, 188, 26, 52, 10)),
  s('calf-left', 'Left calf', 'Левая икра', 'back', R(48, 246, 22, 48, 10)), s('calf-right', 'Right calf', 'Правая икра', 'back', R(80, 246, 22, 48, 10)),
  s('heel-left', 'Left heel or sole', 'Левая пятка или подошва', 'back', R(48, 299, 21, 20, 7)), s('heel-right', 'Right heel or sole', 'Правая пятка или подошва', 'back', R(81, 299, 21, 20, 7)),
  s('groin-right', 'Right groin', 'Правый пах', 'front', R(47, 156, 26, 24, 8)), s('groin-left', 'Left groin', 'Левый пах', 'front', R(77, 156, 26, 24, 8)),
  s('thigh-front-right', 'Front of right thigh', 'Передняя поверхность правого бедра', 'front', R(46, 184, 26, 50, 10)), s('thigh-front-left', 'Front of left thigh', 'Передняя поверхность левого бедра', 'front', R(78, 184, 26, 50, 10)),
  s('knee-right', 'Right knee', 'Правое колено', 'front', R(48, 236, 22, 20, 8)), s('knee-left', 'Left knee', 'Левое колено', 'front', R(80, 236, 22, 20, 8)),
  s('shin-right', 'Right shin', 'Правая голень', 'front', R(48, 259, 21, 38, 8)), s('shin-left', 'Left shin', 'Левая голень', 'front', R(81, 259, 21, 38, 8)),
  s('foot-right', 'Top of right foot or toes', 'Тыл правой стопы или пальцы', 'front', R(46, 300, 24, 22, 8)), s('foot-left', 'Top of left foot or toes', 'Тыл левой стопы или пальцы', 'front', R(80, 300, 24, 22, 8)),
];
const outline = 'M75 8c-10 0-16 7-16 17 0 8 4 14 9 17v8c-6 5-22 6-28 12-6 7-8 22-10 40l-6 44c-1 7 6 8 8 1l9-42 4-22v68c-1 12-3 24-1 44l3 46c0 12-1 20 1 34l2 30c-1 9-4 15-3 19 2 4 20 4 22 0 1-6 0-13 0-20l3-34c1-14 0-22 1-34l2-34 2 34c1 12 0 20 1 34l3 34c0 7-1 14 0 20 2 4 20 4 22 0 1-4-2-10-3-19l2-30c2-14 1-22 1-34l3-46c2-20 0-32-1-44V83l4 22 9 42c2 7 9 6 8-1l-6-44c-2-18-4-33-10-40-6-6-22-7-28-12v-8c5-3 9-9 9-17 0-10-6-17-16-17z';
export function BodyMap({ value, onChange, readOnly }: { value: string[]; onChange?: (v: string[]) => void; readOnly?: boolean }) {
  const { t, tr } = useI18n();
  const flip = (id: string) => onChange?.(value.includes(id) ? value.filter((x) => x !== id) : [...value, id]);
  const view = (v: Spot['view'], label: string, a: string, b: string) => <figure style={{ flex: '1 1 150px', maxWidth: 230 }}>
    <svg viewBox="0 0 150 345" role="group" aria-label={label} style={{ width: '100%', display: 'block' }}>
      <path d={outline} fill="var(--surface)" stroke="var(--line-strong)" strokeWidth={1.5} />
      {spots.filter((x) => x.view === v).map((x) => { const on = value.includes(x.id); return <path key={x.id} d={x.d} fill={on ? 'var(--leg)' : 'var(--accent-soft)'} stroke={on ? 'var(--ink)' : 'var(--line-strong)'} strokeWidth={on ? 1.75 : 0.75} style={{ cursor: readOnly ? 'default' : 'pointer' }}
        {...(readOnly ? { 'aria-hidden': true } : { role: 'button', tabIndex: 0, 'aria-pressed': on, 'aria-label': t(x.name), onClick: () => flip(x.id), onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(x.id); } } })}><title>{t(x.name)}</title></path>; })}
      <text x={26} y={340} fontSize={11} fill="var(--muted)" textAnchor="middle">{a}</text><text x={124} y={340} fontSize={11} fill="var(--muted)" textAnchor="middle">{b}</text>
    </svg><figcaption className="small muted" style={{ textAlign: 'center' }}>{label}</figcaption></figure>;
  const L = tr('Left', 'Лево'), Rt = tr('Right', 'Право');
  return <div className="stack" style={{ '--gap': '8px' } as React.CSSProperties}>
    <div className="row" style={{ alignItems: 'flex-start', justifyContent: 'center' }}>{view('back', tr('From behind', 'Вид сзади'), L, Rt)}{view('front', tr('From the front', 'Вид спереди'), Rt, L)}</div>
    <p className="small" aria-live="polite">{value.length ? spots.filter((x) => value.includes(x.id)).map((x) => t(x.name)).join(', ') : tr('Nothing marked.', 'Ничего не отмечено.')}</p></div>;
}

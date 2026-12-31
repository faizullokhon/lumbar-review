import { useLayoutEffect, useRef, useState } from 'react';
import { useI18n } from '../lib/i18n';
import type { Shift } from '../lib/model';
import type { Planned } from '../lib/shift';
import { clock, HOUR } from '../lib/time';

export function useWidth<E extends HTMLElement>(initial = 640) {
  const ref = useRef<E>(null); const [w, setW] = useState(initial);
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    setW(el.clientWidth || initial);
    const o = new ResizeObserver(() => setW(el.clientWidth || initial)); o.observe(el);
    return () => o.disconnect();
  }, [initial]);
  return [ref, w] as const;
}

/** The shift drawn as a spine: every working hour is a vertebra, the breaks are the discs between them. */
export function ShiftSpine({ plan, shift, now, tz }: { plan: Planned; shift: Shift | null; now: number; tz: string }) {
  const { tr } = useI18n(); const [ref, W] = useWidth<HTMLDivElement>();
  const end = Math.max(plan.end, shift && !shift.endedAt ? now : 0, shift?.endedAt ?? 0);
  const n = Math.max(1, Math.min(16, Math.ceil((end - plan.start) / HOUR)));
  const H = W < 480 ? 104 : 132, pad = 14, step = (W - pad * 2) / n, bodyW = step * 0.74, bodyH = Math.min(56, W < 480 ? 40 : 54);
  const curve = (x: number) => { const u = (x - pad) / (W - pad * 2); return 12 + 4 * 14 * u * (1 - u); };
  const slope = (x: number) => { const u = (x - pad) / (W - pad * 2); return (Math.atan((56 * (1 - 2 * u)) / (W - pad * 2)) * 180) / Math.PI; };
  const done = (h: number) => shift?.breaks.filter((b) => b.status === 'done' && b.at >= plan.start + h * HOUR && b.at < plan.start + (h + 1) * HOUR).length ?? 0;
  const total = shift?.breaks.filter((b) => b.status === 'done').length ?? 0;
  const every = W < 480 ? 3 : n > 12 ? 2 : 1;
  const label = shift
    ? tr(`Shift ${clock(plan.start, tz)} to ${clock(plan.end, tz)}, ${total} breaks done`, `Смена с ${clock(plan.start, tz)} до ${clock(plan.end, tz)}, перерывов сделано: ${total}`)
    : tr(`Planned shift ${clock(plan.start, tz)} to ${clock(plan.end, tz)}`, `Запланированная смена с ${clock(plan.start, tz)} до ${clock(plan.end, tz)}`);
  return <div ref={ref}><svg className="spine-row" viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={label}>
    {Array.from({ length: n }, (_, h) => {
      const x = pad + step * h + step / 2, y = curve(x) + bodyH / 2, t0 = plan.start + h * HOUR;
      const fill = shift ? Math.max(0, Math.min(1, ((shift.endedAt ?? now) - t0) / HOUR)) : 0;
      const over = t0 >= plan.end; const dx = pad + step * (h + 1), dy = curve(dx) + bodyH / 2, k = done(h);
      return <g key={h}>
        <g transform={`translate(${x} ${y}) rotate(${slope(x)})`}>
          <path d={body(bodyW, bodyH)} fill="var(--surface)" stroke="var(--bone-line)" strokeWidth={1.25} strokeDasharray={over ? '3 3' : undefined} />
          <clipPath id={`v${h}`}><rect x={-bodyW / 2} y={-bodyH} width={bodyW * fill} height={bodyH * 2} /></clipPath>
          <path d={body(bodyW, bodyH)} fill="var(--bone)" stroke="var(--bone-line)" strokeWidth={1.25} clipPath={`url(#v${h})`} />
        </g>
        {h < n - 1 && <g transform={`translate(${dx} ${dy}) rotate(${slope(dx)})`}>
          <rect x={-step * 0.085} y={-bodyH * 0.46} width={step * 0.17} height={bodyH * 0.92} rx={step * 0.085} fill={k ? 'var(--disc)' : 'var(--disc-soft)'} stroke="var(--disc-strong)" strokeWidth={1} />
        </g>}
        {h % every === 0 && <text x={x - step / 2 + 2} y={H - 6} textAnchor={h === 0 ? 'start' : 'middle'}>{clock(t0, tz)}</text>}
      </g>;
    })}
    {!shift?.endedAt && now > plan.start && now < end && (() => { const x = pad + ((now - plan.start) / HOUR) * step; return <line x1={x} x2={x} y1={2} y2={H - 24} stroke="var(--accent)" strokeWidth={2.5} strokeLinecap="round" />; })()}
  </svg></div>;
}
const body = (w: number, h: number) => {
  const a = w / 2, b = h / 2, r = Math.min(7, w / 4), waist = h * 0.07;
  return `M${-a + r} ${-b} Q0 ${-b + waist * 2} ${a - r} ${-b} Q${a} ${-b} ${a} ${-b + r} L${a} ${b - r} Q${a} ${b} ${a - r} ${b} Q0 ${b - waist * 2} ${-a + r} ${b} Q${-a} ${b} ${-a} ${b - r} L${-a} ${-b + r} Q${-a} ${-b} ${-a + r} ${-b}Z`;
};

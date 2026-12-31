import { useState, type ReactNode } from 'react';
import { useI18n } from '../lib/i18n';
import { formatDate, type DateKey } from '../lib/time';
import { useWidth } from './ShiftSpine';

export interface Series { id: string; name: string; color: string; values: (number | null)[] }
/** Line chart on one fixed axis. Gaps stay gaps: missing days are never joined or drawn as zero. */
export function LineChart({ days, series, max, unit, title, height = 220, band }: { days: DateKey[]; series: Series[]; max: number; unit: string; title: string; height?: number; band?: (i: number) => boolean }) {
  const { lang, tr } = useI18n(); const [ref, W] = useWidth<HTMLDivElement>(); const [at, setAt] = useState<number | null>(null);
  const L = 30, R = 10, T = 12, B = 28, H = height, iw = Math.max(10, W - L - R), ih = H - T - B, n = days.length;
  const x = (i: number) => L + (n === 1 ? iw / 2 : (i / (n - 1)) * iw), y = (v: number) => T + ih - (v / max) * ih;
  const ticks = max === 10 ? [0, 5, 10] : [0, max / 2, max];
  const lab = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(iw / 78))));
  const pick = (cx: number) => { const i = Math.round(((cx - L) / iw) * (n - 1)); setAt(Math.max(0, Math.min(n - 1, i))); };
  const fmt = (v: number | null) => (v === null ? tr('not recorded', 'нет записи') : `${Math.round(v * 10) / 10}${unit}`);
  return <figure className="chart stack" style={{ '--gap': '10px' } as React.CSSProperties}>
    {series.length > 1 && <figcaption className="legend">{series.map((s) => <span key={s.id}><i style={{ background: s.color }} />{s.name}</span>)}</figcaption>}
    <div ref={ref} style={{ position: 'relative' }}>
      <svg viewBox={`0 0 ${W} ${H}`} height={H} role="img" tabIndex={0} aria-label={`${title}. ${tr('Use the arrow keys to read each day.', 'Стрелками можно прочитать каждый день.')}`}
        onPointerMove={(e) => pick(e.clientX - e.currentTarget.getBoundingClientRect().left)} onPointerDown={(e) => pick(e.clientX - e.currentTarget.getBoundingClientRect().left)} onPointerLeave={() => setAt(null)} onBlur={() => setAt(null)}
        onKeyDown={(e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); setAt((c) => Math.max(0, Math.min(n - 1, (c ?? (d > 0 ? -1 : n)) + d))); } }} style={{ touchAction: 'pan-y' }}>
        {band && days.map((d, i) => band(i) && <rect key={d} x={x(i) - iw / Math.max(1, n - 1) / 2} y={T} width={iw / Math.max(1, n - 1)} height={ih} fill="var(--ink)" opacity={0.05} />)}
        {ticks.map((t) => <g key={t}><line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="var(--line)" /><text x={L - 8} y={y(t) + 4} textAnchor="end">{Math.round(t * 10) / 10}</text></g>)}
        {days.map((d, i) => (i % lab === 0 && (i === 0 || n - 1 - i >= lab * 0.6 || i === n - 1)) && <text key={d} x={x(i)} y={H - 6} textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}>{formatDate(d, lang, 'short')}</text>)}
        {at !== null && <line x1={x(at)} x2={x(at)} y1={T} y2={T + ih} stroke="var(--line-strong)" />}
        {series.map((s) => <g key={s.id}>
          {runs(s.values).map((r) => r.length > 1 && <path key={r[0]} d={r.map((i, k) => `${k ? 'L' : 'M'}${x(i)} ${y(s.values[i]!)}`).join('')} fill="none" stroke={s.color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />)}
          {s.values.map((v, i) => v !== null && (n <= 35 || i === at || isolated(s.values, i)) && <circle key={i} cx={x(i)} cy={y(v)} r={i === at ? 5.5 : 4} fill={s.color} stroke="var(--surface)" strokeWidth={2} />)}
        </g>)}
      </svg>
      {at !== null && <div className="tip" role="status" style={{ top: 0, left: Math.min(Math.max(0, x(at) - 70), Math.max(0, W - 170)) }}>
        <div className="strong">{formatDate(days[at], lang, 'short')}</div>{series.map((s) => <div key={s.id} className="row" style={{ '--gap': '8px', flexWrap: 'nowrap' } as React.CSSProperties}><i style={{ width: 10, height: 10, borderRadius: 5, background: s.color, flex: 'none' }} /><span>{s.name}: {fmt(s.values[at])}</span></div>)}</div>}
    </div>
    <DataTable title={title} head={[tr('Day', 'День'), ...series.map((s) => s.name)]} rows={days.map((d, i) => [formatDate(d, lang, 'short'), ...series.map((s) => fmt(s.values[i]))]).reverse()} />
  </figure>;
}
const runs = (v: (number | null)[]) => { const out: number[][] = []; let c: number[] = []; v.forEach((a, i) => { if (a === null) { if (c.length) out.push(c); c = []; } else c.push(i); }); if (c.length) out.push(c); return out; };
const isolated = (v: (number | null)[], i: number) => (v[i - 1] ?? null) === null && (v[i + 1] ?? null) === null;

export function BarChart({ days, values, color, unit, title, goal, height = 180 }: { days: DateKey[]; values: number[]; color: string; unit: string; title: string; goal?: number; height?: number }) {
  const { lang, tr } = useI18n(); const [ref, W] = useWidth<HTMLDivElement>(); const [at, setAt] = useState<number | null>(null);
  const top = Math.max(goal ?? 0, ...values, 1), max = niceMax(top), L = 34, R = 6, T = 14, B = 28, H = height, iw = Math.max(10, W - L - R), ih = H - T - B, n = days.length;
  const slot = iw / n, bw = Math.max(2, Math.min(28, slot - 2)), y = (v: number) => T + ih - (v / max) * ih, lab = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(iw / 78))));
  const set = (cx: number) => setAt(Math.max(0, Math.min(n - 1, Math.floor((cx - L) / slot))));
  return <figure className="chart stack" style={{ '--gap': '10px' } as React.CSSProperties}><div ref={ref} style={{ position: 'relative' }}>
    <svg viewBox={`0 0 ${W} ${H}`} height={H} role="img" tabIndex={0} aria-label={`${title}. ${tr('Use the arrow keys to read each day.', 'Стрелками можно прочитать каждый день.')}`} style={{ touchAction: 'pan-y' }} onPointerMove={(e) => set(e.clientX - e.currentTarget.getBoundingClientRect().left)} onPointerDown={(e) => set(e.clientX - e.currentTarget.getBoundingClientRect().left)} onPointerLeave={() => setAt(null)} onBlur={() => setAt(null)}
      onKeyDown={(e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); setAt((c) => Math.max(0, Math.min(n - 1, (c ?? (d > 0 ? -1 : n)) + d))); } }}>
      {[0, max / 2, max].map((t) => <g key={t}><line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="var(--line)" /><text x={L - 8} y={y(t) + 4} textAnchor="end">{Math.round(t * 10) / 10}</text></g>)}
      {values.map((v, i) => v > 0 && <path key={i} d={bar(L + slot * i + (slot - bw) / 2, y(v), bw, T + ih - y(v))} fill={color} opacity={at === null || at === i ? 1 : 0.55} />)}
      {goal !== undefined && goal > 0 && <g><line x1={L} x2={W - R} y1={y(goal)} y2={y(goal)} stroke="var(--ink)" strokeDasharray="4 4" /><text x={W - R} y={y(goal) - 5} textAnchor="end">{tr('goal', 'цель')} {goal}</text></g>}
      {days.map((d, i) => i % lab === 0 && <text key={d} x={L + slot * i + slot / 2} y={H - 6} textAnchor={i === 0 ? 'start' : 'middle'}>{formatDate(d, lang, 'short')}</text>)}
    </svg>
    {at !== null && <div className="tip" role="status" style={{ top: 0, left: Math.min(Math.max(0, L + slot * at - 60), Math.max(0, W - 150)) }}><div className="strong">{formatDate(days[at], lang, 'short')}</div>{Math.round(values[at] * 10) / 10}{unit}</div>}
  </div><DataTable title={title} head={[tr('Day', 'День'), title]} rows={days.map((d, i) => [formatDate(d, lang, 'short'), `${Math.round(values[i] * 10) / 10}${unit}`]).reverse()} /></figure>;
}
const niceMax = (v: number) => { const p = 10 ** Math.floor(Math.log10(v)); return [1, 2, 4, 5, 6, 8, 10].map((k) => k * p).find((k) => k >= v) ?? v; };
const bar = (x: number, y: number, w: number, h: number) => { const r = Math.min(4, w / 2, h); return `M${x} ${y + h}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h}Z`; };

export function DataTable({ title, head, rows }: { title: string; head: string[]; rows: ReactNode[][] }) {
  const { tr } = useI18n(); const [open, setOpen] = useState(false);
  return <details className="small no-print" onToggle={(e) => setOpen(e.currentTarget.open)}><summary style={{ cursor: 'pointer', minHeight: 32, color: 'var(--accent)' }}>{tr('Show as a table', 'Показать таблицей')}</summary>
    {open && <div className="scroll" tabIndex={0} role="region" aria-label={title} style={{ maxHeight: 280, overflow: 'auto' }}><table className="tbl"><thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j ? <td key={j}>{c}</td> : <th key={j} scope="row">{c}</th>))}</tr>)}</tbody></table></div>}</details>;
}

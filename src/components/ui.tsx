import { AlertTriangle, CheckCircle2, Info, OctagonAlert, X } from 'lucide-react';
import { useEffect, useId, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import type { Grade, T } from '../content/types';
import { useI18n } from '../lib/i18n';
import { href } from '../lib/router';

export function Btn({ kind = '', className = '', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { kind?: string }) {
  return <button type="button" className={`btn ${kind} ${className}`} {...p} />;
}
export function LinkBtn({ to, kind = '', children }: { to: string; kind?: string; children: ReactNode }) { return <a className={`btn ${kind}`} href={href(to)}>{children}</a>; }
export function IconBtn({ label, pressed, children, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; pressed?: boolean }) {
  return <button type="button" className="icon" aria-label={label} title={label} aria-pressed={pressed} {...p}>{children}</button>;
}
export function Head({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return <header className="head"><h1>{title}</h1>{lead && <p>{lead}</p>}{children}</header>;
}
export function Section({ title, lead, children, id }: { title: string; lead?: string; children: ReactNode; id?: string }) {
  return <section className="section" id={id}><h2>{title}</h2>{lead && <p>{lead}</p>}{children}</section>;
}
export function Notice({ kind = 'info', children }: { kind?: 'info' | 'warn' | 'danger' | 'ok'; children: ReactNode }) {
  const I = { info: Info, warn: AlertTriangle, danger: OctagonAlert, ok: CheckCircle2 }[kind];
  return <div className={`notice ${kind}`} role={kind === 'danger' ? 'alert' : undefined}><I size={20} aria-hidden /><div className="grow">{children}</div></div>;
}
export function Fold({ title, children, open }: { title: ReactNode; children: ReactNode; open?: boolean }) {
  return <details className="fold" open={open}><summary><span>{title}</span></summary><div className="body stack">{children}</div></details>;
}
export function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string | null; children: (a: { id: string; 'aria-describedby'?: string; 'aria-invalid'?: boolean }) => ReactNode }) {
  const id = useId(); const d = hint || error ? `${id}-d` : undefined;
  return <div className="field"><label htmlFor={id}>{label}</label>{children({ id, 'aria-describedby': d, 'aria-invalid': error ? true : undefined })}
    {(hint || error) && <div id={d} className={error ? 'err' : 'hint'}>{error || hint}</div>}</div>;
}
export function Text({ label, value, onChange, hint, error, type = 'text', ...p }: { label: string; value: string | number; onChange: (v: string) => void; hint?: string; error?: string | null; type?: string; placeholder?: string; min?: number | string; max?: number | string; step?: number; maxLength?: number; inputMode?: 'numeric' | 'text' | 'decimal'; required?: boolean }) {
  return <Field label={label} hint={hint} error={error}>{(a) => <input className="input" type={type} value={value} onChange={(e) => onChange(e.target.value)} {...a} {...p} />}</Field>;
}
export function Area({ label, value, onChange, hint, placeholder }: { label: string; value: string; onChange: (v: string) => void; hint?: string; placeholder?: string }) {
  return <Field label={label} hint={hint}>{(a) => <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} maxLength={8000} {...a} />}</Field>;
}
export function Select<V extends string>({ label, value, onChange, options, hint }: { label: string; value: V; onChange: (v: V) => void; options: [V, string][]; hint?: string }) {
  return <Field label={label} hint={hint}>{(a) => <select className="select" value={value} onChange={(e) => onChange(e.target.value as V)} {...a}>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>}</Field>;
}
export function Switch({ label, hint, checked, onChange, disabled }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  return <label className="switch"><span><span className="strong">{label}</span>{hint && <span className="muted small" style={{ display: 'block' }}>{hint}</span>}</span>
    <input type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} /></label>;
}
export function Seg<V extends string | number>({ label, value, onChange, options }: { label: string; value: V; onChange: (v: V) => void; options: [V, string][] }) {
  return <div className="seg" role="group" aria-label={label}>{options.map(([v, l]) => <button type="button" key={v} aria-pressed={v === value} onClick={() => onChange(v)}>{l}</button>)}</div>;
}
export function Chips<V extends string>({ label, options, value, onChange, single }: { label: string; options: [V, string][]; value: V[]; onChange: (v: V[]) => void; single?: boolean }) {
  return <fieldset><legend>{label}</legend><div className="chips">{options.map(([v, l]) => {
    const on = value.includes(v);
    return <button type="button" key={v} className="chip" aria-pressed={on} onClick={() => onChange(single ? (on ? [] : [v]) : on ? value.filter((x) => x !== v) : [...value, v])}>{l}</button>;
  })}</div></fieldset>;
}
/** 0 to 10 scale as a radio group: arrow keys move, a tap sets. */
export function Scale({ label, value, onChange, low, high }: { label: string; value: number | null; onChange: (v: number) => void; low: string; high: string }) {
  const ref = useRef<HTMLDivElement>(null); const id = useId();
  const move = (n: number) => { const v = Math.max(0, Math.min(10, n)); onChange(v); (ref.current?.children[v] as HTMLElement | undefined)?.focus(); };
  return <div className="field"><div className="label" id={id}>{label}</div>
    <div className="scale" role="radiogroup" aria-labelledby={id} ref={ref} onKeyDown={(e) => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); move((value ?? (d > 0 ? -1 : 1)) + d); }
    }}>{Array.from({ length: 11 }, (_, i) => <button type="button" key={i} role="radio" aria-checked={value === i} tabIndex={value === i || (value === null && i === 0) ? 0 : -1} onClick={() => onChange(i)}>{i}</button>)}</div>
    <div className="scale-ends"><span>0 {low}</span><span>10 {high}</span></div></div>;
}
export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null); const id = useId(); const { tr } = useI18n();
  useEffect(() => { const d = ref.current; if (d && !d.open) d.showModal(); return () => d?.close(); }, []);
  return <dialog ref={ref} aria-labelledby={id} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
    <div className="dialog-in"><div className="dialog-head"><h2 id={id}>{title}</h2><IconBtn label={tr('Close', 'Закрыть')} onClick={onClose}><X size={22} /></IconBtn></div>{children}</div></dialog>;
}
export function Empty({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return <div className="stack" style={{ '--gap': '8px', padding: '20px 0' } as React.CSSProperties}><p className="strong">{title}</p><p className="muted">{text}</p>{children && <div className="row" style={{ marginTop: 16 }}>{children}</div>}</div>;
}
const gradeText: Record<Grade, T> = {
  strong: { en: 'Strong support', ru: 'Сильное подтверждение' }, moderate: { en: 'Moderate support', ru: 'Умеренное подтверждение' },
  mixed: { en: 'Limited or mixed', ru: 'Ограниченные или разные данные' }, insufficient: { en: 'Not enough evidence', ru: 'Данных недостаточно' },
  unsupported: { en: 'Unsupported or harmful', ru: 'Не подтверждено или вредно' },
};
export const grades = Object.keys(gradeText) as Grade[];
export const gradeName = gradeText;
export function GradeTag({ grade }: { grade: Grade }) {
  const { t } = useI18n(); const n = { strong: 4, moderate: 3, mixed: 2, insufficient: 1, unsupported: 1 }[grade];
  return <span className="tag grade"><span className={`bars ${grade === 'unsupported' ? 'bad' : ''}`} aria-hidden>{[7, 10, 13, 16].map((h, i) => <i key={h} className={i < n ? 'on' : ''} style={{ height: h }} />)}</span>{t(gradeText[grade])}</span>;
}
export function Meter({ value, max, label }: { value: number; max: number; label: string }) {
  return <div className="meter" role="progressbar" aria-label={label} aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={max}><i style={{ width: `${Math.min(100, max ? (value / max) * 100 : 0)}%` }} /></div>;
}

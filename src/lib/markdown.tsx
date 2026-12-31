import type { ReactNode } from 'react';
/** Small, safe Markdown reader for the archived review. It builds elements and never injects HTML. */
export function inline(s: string): ReactNode[] {
  const out: ReactNode[] = []; const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g; let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(s))) { if (m.index > last) out.push(s.slice(last, m.index)); out.push(m[1] !== undefined ? <strong key={k++}>{inline(m[1])}</strong> : <a key={k++} href={m[3]} target="_blank" rel="noopener noreferrer">{m[2]}</a>); last = re.lastIndex; }
  if (last < s.length) out.push(s.slice(last)); return out;
}
export function Markdown({ text }: { text: string }) {
  const lines = text.split('\n'), out: ReactNode[] = []; let i = 0; const cells = (l: string) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim());
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    const h = /^(#{1,4})\s+(.*)/.exec(l);
    if (h) { const T = h[1].length <= 2 ? 'h3' : 'h4'; out.push(<T key={i} style={{ marginTop: 28 }}>{inline(h[2])}</T>); i++; continue; }
    if (l.trim().startsWith('|') && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1] ?? '')) {
      const head = cells(l), rows: string[][] = [], at = i; i += 2; while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(cells(lines[i++]));
      out.push(<div key={at} className="scroll" tabIndex={0} role="region" aria-label={head.join(', ')}><table className="tbl" style={{ minWidth: head.length > 3 ? 860 : 520 }}><thead><tr>{head.map((c, j) => <th key={j} scope="col">{inline(c)}</th>)}</tr></thead><tbody>{rows.map((r, a) => <tr key={a}>{r.map((c, j) => (j ? <td key={j}>{inline(c)}</td> : <th key={j} scope="row">{inline(c)}</th>))}</tr>)}</tbody></table></div>); continue;
    }
    if (/^\s*([-*]|\d+\.)\s+/.test(l)) { const ord = /^\s*\d+\./.test(l), items: string[] = [], at = i; while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, '')); const L = ord ? 'ol' : 'ul'; out.push(<L key={at}>{items.map((x, j) => <li key={j}>{inline(x)}</li>)}</L>); continue; }
    if (l.startsWith('>')) { const q: string[] = [], at = i; while (i < lines.length && lines[i].startsWith('>')) q.push(lines[i++].replace(/^>\s?/, '')); out.push(<div key={at} className="notice stack" style={{ display: 'block' }}>{q.join('\n').split(/\n\s*\n/).map((p, j) => <p key={j}>{inline(p.replace(/\n/g, ' '))}</p>)}</div>); continue; }
    const p: string[] = [], at = i; while (i < lines.length && lines[i].trim() && !/^(#|\||>|\s*([-*]|\d+\.)\s)/.test(lines[i])) p.push(lines[i++]); if (!p.length) p.push(lines[i++]); out.push(<p key={at}>{inline(p.join(' '))}</p>);
  }
  return <div className="stack">{out}</div>;
}

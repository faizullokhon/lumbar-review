import { useRef } from 'react';
import { href } from '../lib/router';
/** Section links inside a page. They are real links, so Back and bookmarks work. */
export function Tabs({ base, current, items, label }: { base: string; current: string; items: [string, string][]; label: string }) {
  const ref = useRef<HTMLElement>(null);
  return <nav ref={ref} aria-label={label} className="tabs">{items.map(([id, name]) => <a key={id} href={href(id ? `${base}/${id}` : base)} aria-current={current === id ? 'page' : undefined}>{name}</a>)}</nav>;
}

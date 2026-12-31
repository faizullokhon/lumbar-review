import { useSyncExternalStore } from 'react';
/** Hash routes keep page names on the device: nothing after # is ever sent to the host. */
export interface Route { path: string; id: string; query: URLSearchParams }
export function parse(hash: string): Route {
  const [p, q = ''] = hash.replace(/^#\/?/, '').split('?');
  const [path = '', id = ''] = p.split('/');
  return { path: path || 'today', id: decodeURIComponent(id), query: new URLSearchParams(q) };
}
const sub = (f: () => void) => { window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); };
let last = '', value = parse('');
const snap = () => { const h = window.location.hash; if (h !== last) { last = h; value = parse(h); } return value; };
export const useRoute = () => useSyncExternalStore(sub, snap);
export const go = (to: string) => { window.location.hash = `#/${to}`; };
export const href = (to: string) => `#/${to}`;

import type { T } from '../content/types';
import { getState, useStore } from './store';
import type { Lang } from './model';
export function pick(v: T | string, lang: Lang): string { return typeof v === 'string' ? v : v[lang] || v.en; }
/** `tr('English', 'Русский')` for interface text, `t(value)` for content. */
export function useI18n() {
  const lang = useStore((s) => s.settings.lang);
  return { lang, t: (v: T | string) => pick(v, lang), tr: (en: string, ru: string) => (lang === 'ru' ? ru : en) };
}
export const trNow = (en: string, ru: string) => (getState().settings.lang === 'ru' ? ru : en);
export function plural(n: number, lang: Lang, en: [string, string], ru: [string, string, string]): string {
  if (lang === 'en') return `${n} ${n === 1 ? en[0] : en[1]}`;
  const a = Math.abs(n) % 100, b = a % 10;
  return `${n} ${a > 10 && a < 20 ? ru[2] : b === 1 ? ru[0] : b > 1 && b < 5 ? ru[1] : ru[2]}`;
}

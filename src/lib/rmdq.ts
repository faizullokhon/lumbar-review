import type { T } from '../content/types';
/** Patient-Specific Functional Scale style: the person names the activities that matter and rates each 0 to 10. */
export const suggestions: T[] = [
  { en: 'Sit through a two hour call', ru: 'Высидеть двухчасовой созвон' }, { en: 'Walk for 30 minutes', ru: 'Пройти пешком 30 минут' }, { en: 'Put on socks and shoes', ru: 'Надеть носки и обувь' },
  { en: 'Lift a heavy bag', ru: 'Поднять тяжёлую сумку' }, { en: 'Bow and prostrate in prayer', ru: 'Поклоны и земные поклоны в молитве' }, { en: 'Train at the gym', ru: 'Заниматься в зале' },
];
export const functionScore = (a: number[]) => (a.length ? Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 10) / 10 : 0);

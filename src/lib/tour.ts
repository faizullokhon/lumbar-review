import type { T } from '../content/types';
export interface Box { left: number; top: number; width: number; height: number }
export interface TourStep { /** data-tour keys, best first. The first one that is on screen wins. */ at: string[]; title: T; text: T; /** used when the step points at the phone menu instead */ viaMenu?: T }
export const tourSteps: TourStep[] = [
  { at: ['shift'], title: { en: 'Your shift starts here', ru: 'Смена начинается здесь' }, text: { en: 'Start it when work begins. Each disc is a movement break. Everything until you end it counts as one day, even past midnight.', ru: 'Запускайте её, когда начинается работа. Каждый диск обозначает перерыв на движение. Вся смена считается одним днём, даже после полуночи.' } },
  { at: ['today'], title: { en: 'Four small things a day', ru: 'Четыре небольших дела в день' }, text: { en: 'Check in, walk, exercise, log your sleep. The check-in takes about ten seconds. Missing a day is fine.', ru: 'Отметить самочувствие, пройтись, позаниматься, записать сон. Отметка занимает около десяти секунд. Пропустить день нормально.' } },
  { at: ['mine', 'more'], title: { en: 'Your back in plain words', ru: 'О вашей спине простыми словами' }, text: { en: 'Your MRI reports, doctor visits and journal are kept together here.', ru: 'Здесь вместе хранятся ваши заключения МРТ, визиты к врачу и дневник.' }, viaMenu: { en: 'Tap More for your MRI reports, doctor visits, journal, sleep and videos.', ru: 'Нажмите «Ещё», чтобы открыть заключения МРТ, визиты к врачу, дневник, сон и видео.' } },
  { at: ['office'], title: { en: 'For the office', ru: 'Для офиса' }, text: { en: 'The eye blurs your values. The crossed-out screen hides the app behind a clock.', ru: 'Глаз размывает ваши данные. Перечёркнутый экран закрывает приложение часами.' } },
  { at: ['nav-warning', 'top-warning'], title: { en: 'When not to wait', ru: 'Когда нельзя ждать' }, text: { en: 'This page lists the signs that need emergency care, or a doctor today. It is one tap away from every page.', ru: 'Здесь перечислены признаки, при которых нужна экстренная помощь или врач сегодня. Открыть можно с любой страницы.' } },
  { at: ['nav-settings', 'more'], title: { en: 'Keep a copy', ru: 'Сохраняйте копию' }, text: { en: 'Your entries live only in this browser. Every week or two, open Settings, My data and save an encrypted backup.', ru: 'Записи хранятся только в этом браузере. Раз в одну-две недели открывайте «Настройки», «Мои данные» и сохраняйте зашифрованную копию.' }, viaMenu: { en: 'Your entries live only in this browser. Every week or two, tap More, then Settings, My data, and save an encrypted backup.', ru: 'Записи хранятся только в этом браузере. Раз в одну-две недели нажимайте «Ещё», затем «Настройки», «Мои данные» и сохраняйте зашифрованную копию.' } },
];
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(v, Math.max(a, b)));
/** Puts the card next to the highlighted part without covering it: below, above, right, then left. Beside first for a narrow menu. */
export function placeCard(box: Box, card: { width: number; height: number }, view: { width: number; height: number }, beside = false): { left: number; top: number } {
  const gap = 14, m = 12, { width: w, height: h } = card;
  const x = clamp(box.left + box.width / 2 - w / 2, m, view.width - w - m), y = clamp(box.top, m, view.height - h - m);
  const below = box.top + box.height + gap, above = box.top - gap - h, right = box.left + box.width + gap, left = box.left - gap - w;
  const spots = [below + h <= view.height - m && { left: x, top: below }, above >= m && { left: x, top: above }, right + w <= view.width - m && { left: right, top: y }, left >= m && { left, top: y }];
  const order = beside ? [spots[2], spots[3], spots[0], spots[1]] : spots;
  return order.find((s): s is { left: number; top: number } => !!s) ?? { left: x, top: clamp(view.height - h - m, m, view.height) };
}

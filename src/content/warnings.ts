import type { T } from './types';
/** Warning signs. Emergency and routine tiers follow the NHS sciatica and back pain pages; wording is our own.
 *  This page is safety content: change it only together with its sources and tests. */
export interface Flag { id: string; tier: 'emergency' | 'urgent' | 'routine'; text: T; short: T }
const f = (id: string, tier: Flag['tier'], en: string, ru: string, sEn: string, sRu: string): Flag => ({ id, tier, text: { en, ru }, short: { en: sEn, ru: sRu } });
export const flags: Flag[] = [
  f('saddle', 'emergency', 'Numbness or tingling around your genitals, between your legs or around your back passage', 'Онемение или покалывание в области половых органов, промежности или вокруг заднего прохода', 'Numbness between the legs', 'Онемение в промежности'),
  f('bladder', 'emergency', 'Trouble starting to pee, not being able to pee, or losing control of your bladder, when that is not normal for you', 'Трудно начать мочеиспускание, невозможно помочиться или вы не удерживаете мочу, и раньше такого не было', 'Change in bladder control', 'Изменилось мочеиспускание'),
  f('bowel', 'emergency', 'Not feeling when you need to poo, or losing control of your bowels', 'Вы не чувствуете позывов к стулу или не удерживаете кал', 'Change in bowel control', 'Изменился контроль стула'),
  f('both-legs', 'emergency', 'Pain, tingling, weakness or numbness in both legs, or weakness or numbness that is severe or getting worse', 'Боль, покалывание, слабость или онемение в обеих ногах, либо слабость или онемение выраженные или нарастают', 'Both legs affected, or fast worsening', 'Затронуты обе ноги или быстро хуже'),
  f('trauma', 'emergency', 'Back pain that started after a serious accident', 'Боль в спине началась после серьёзной травмы', 'After a serious accident', 'После серьёзной травмы'),
  f('chest', 'emergency', 'Back pain together with chest pain', 'Боль в спине вместе с болью в груди', 'Chest pain as well', 'Боль и в груди тоже'),
  f('weakness', 'urgent', 'New weakness in one leg or foot: the foot drags, you cannot lift the toes, or you cannot stand on tiptoe', 'Новая слабость в одной ноге или стопе: стопа шлёпает, не поднимаются пальцы, не получается встать на носок', 'New weakness in a leg or foot', 'Новая слабость в ноге или стопе'),
  f('fever', 'urgent', 'A high temperature, or feeling hot, cold and shivery, together with back pain', 'Высокая температура, жар или озноб вместе с болью в спине', 'Fever with back pain', 'Температура и боль в спине'),
  f('weight', 'urgent', 'Losing weight without trying, a lump or swelling in your back, or a past cancer diagnosis', 'Вы худеете без причины, есть припухлость или уплотнение на спине, либо раньше был рак', 'Weight loss, a lump, or past cancer', 'Похудение, уплотнение или рак раньше'),
  f('night', 'urgent', 'Pain that does not ease with rest or is worse at night, or pain high up between your shoulders', 'Боль не проходит в покое или усиливается ночью, либо болит высоко, между лопатками', 'Pain that rest does not ease', 'Боль не проходит в покое'),
  f('numb-new', 'urgent', 'New or spreading numbness or tingling in one leg', 'Новое или распространяющееся онемение или покалывание в одной ноге', 'New numbness in one leg', 'Новое онемение в одной ноге'),
  f('weeks', 'routine', 'Pain that has not improved after a few weeks of looking after it at home', 'За несколько недель самостоятельного ухода боль не уменьшилась', 'No better after a few weeks', 'Нет улучшения за несколько недель'),
  f('worse', 'routine', 'Pain that is getting worse, or pain that stops you doing normal activities', 'Боль усиливается или мешает обычным делам', 'Getting worse or limiting you', 'Хуже или мешает жить'),
  f('unsure', 'routine', 'You are worried, or you are not sure whether an exercise is right for you', 'Вы беспокоитесь или не уверены, подходит ли вам упражнение', 'Worried or unsure', 'Беспокойство или сомнения'),
];
export const watch: T[] = [
  { en: 'One-sided leg pain that comes and goes with posture and activity, with normal strength and feeling', ru: 'Боль в одной ноге появляется и проходит в зависимости от позы и нагрузки, сила и чувствительность обычные' },
  { en: 'Stiffness after waking or after long sitting that eases once you move', ru: 'Скованность после сна или долгого сидения, которая проходит при движении' },
  { en: 'A short flare after doing more than usual, settling over a few days', ru: 'Короткое обострение после непривычной нагрузки, которое стихает за несколько дней' },
];

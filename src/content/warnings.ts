import type { T } from './types';
/** Warning signs. Tiers follow the NHS sciatica, back pain and slipped disc pages (read 2026-12-31) in our own words.
 *  Three choices are ours, on the cautious side: fast worsening in one leg as an emergency, one-sided weakness or numbness under "today",
 *  and new back pain after cancer (the AANS page treats cancer that has spread as urgent). Each symptom sits in one tier only.
 *  This page is safety content: change it only together with its sources and tests. */
export interface Flag { id: string; tier: 'emergency' | 'urgent' | 'routine'; text: T; short: T }
const f = (id: string, tier: Flag['tier'], en: string, ru: string, sEn: string, sRu: string): Flag => ({ id, tier, text: { en, ru }, short: { en: sEn, ru: sRu } });
export const flags: Flag[] = [
  f('saddle', 'emergency', 'Numbness or tingling around your genitals, between your legs or around your back passage', 'Онемение или покалывание в области половых органов, промежности или вокруг заднего прохода', 'Numbness between the legs', 'Онемение в промежности'),
  f('bladder', 'emergency', 'Trouble starting to pee, not being able to pee, or losing control of your bladder, when that is not normal for you', 'Трудно начать мочеиспускание, невозможно помочиться или вы не удерживаете мочу, и раньше такого не было', 'Change in bladder control', 'Изменилось мочеиспускание'),
  f('bowel', 'emergency', 'Not feeling when you need to poo, or losing control of your bowels', 'Вы не чувствуете позывов к стулу или не удерживаете кал', 'Change in bowel control', 'Изменился контроль стула'),
  f('both-legs', 'emergency', 'Pain, tingling, weakness or numbness in both legs', 'Боль, покалывание, слабость или онемение в обеих ногах', 'Both legs affected', 'Затронуты обе ноги'),
  f('fast', 'emergency', 'Weakness or numbness in a leg that is severe or getting worse over hours or days, for example you can hardly walk on it', 'Слабость или онемение в ноге сильные либо нарастают за часы или дни, например вы едва можете на неё наступать', 'Fast-worsening weakness or numbness', 'Слабость или онемение быстро нарастает'),
  f('no-feeling', 'emergency', 'You have lost feeling in one or both legs', 'Вы перестали чувствовать одну или обе ноги', 'Lost feeling in a leg', 'Нога потеряла чувствительность'),
  f('sexual', 'emergency', 'A change in sexual function that came with the back pain, such as altered feeling or erection problems', 'Изменения половой функции, появившиеся вместе с болью в спине, например чувствительности или эрекции', 'Change in sexual function', 'Изменилась половая функция'),
  f('trauma', 'emergency', 'Back pain that started after a serious accident', 'Боль в спине началась после серьёзной травмы', 'After a serious accident', 'После серьёзной травмы'),
  f('chest', 'emergency', 'Back pain together with chest pain', 'Боль в спине вместе с болью в груди', 'Chest pain as well', 'Боль и в груди тоже'),
  f('weakness', 'urgent', 'New weakness in one leg or foot, even if it is not getting worse: the foot drags, you cannot lift the toes, or you cannot stand on tiptoe', 'Новая слабость в одной ноге или стопе, даже если она не нарастает: стопа шлёпает, не поднимаются пальцы, не получается встать на носок', 'New weakness in a leg or foot', 'Новая слабость в ноге или стопе'),
  f('numb-new', 'urgent', 'A new numb patch in one leg, even if it is not spreading', 'Новый онемевший участок на одной ноге, даже если он не увеличивается', 'New numb patch', 'Новый онемевший участок'),
  f('cancer', 'urgent', 'You have had cancer, and this back pain is new or has changed', 'У вас раньше был рак, а эта боль в спине новая или изменилась', 'New back pain after cancer', 'Новая боль, раньше был рак'),
  f('fever', 'urgent', 'Back pain while you feel hot, cold, shivery or generally unwell', 'Боль в спине и при этом жар, озноб или общее недомогание', 'Fever or feeling unwell', 'Температура или недомогание'),
  f('sudden', 'urgent', 'Severe pain that started suddenly or is quickly getting worse', 'Сильная боль началась внезапно или быстро нарастает', 'Sudden severe pain', 'Внезапная сильная боль'),
  f('weeks', 'routine', 'No improvement after a few weeks of looking after it at home', 'За несколько недель самостоятельного ухода не стало лучше', 'No better after a few weeks', 'Нет улучшения за несколько недель'),
  f('worse', 'routine', 'The pain is getting worse, or it stops your normal activities', 'Боль усиливается или мешает обычным делам', 'Getting worse or limiting you', 'Хуже или мешает жить'),
  f('night', 'routine', 'The pain does not ease with rest or is worse at night, or it sits high up between your shoulder blades', 'Боль не проходит в покое или усиливается ночью, либо болит высоко, между лопатками', 'Pain that rest does not ease', 'Боль не проходит в покое'),
  f('weight', 'routine', 'You are losing weight without trying, or there is a lump or change of shape in your back', 'Вы худеете без причины, на спине появилось уплотнение или изменилась её форма', 'Weight loss or a lump', 'Похудение или уплотнение'),
  f('unsure', 'routine', 'You are worried, struggling to cope, or not sure an exercise is right for you', 'Вы беспокоитесь, вам тяжело справляться или вы не уверены, подходит ли вам упражнение', 'Worried or unsure', 'Беспокойство или сомнения'),
];
/** Shown with every exercise, next to its own stop rule. */
export const afterStop: T = { en: 'If weakness or a numb patch is still there after you stop, contact a doctor today.', ru: 'Если после остановки слабость или онемение не проходят, свяжитесь с врачом сегодня.' };
export const watch: T[] = [
  { en: 'One-sided leg pain that comes and goes with posture and activity, with normal strength and feeling', ru: 'Боль в одной ноге появляется и проходит в зависимости от позы и нагрузки, сила и чувствительность обычные' },
  { en: 'Stiffness after waking or after long sitting that eases once you move', ru: 'Скованность после сна или долгого сидения, которая проходит при движении' },
  { en: 'A short flare after doing more than usual, settling over a few days', ru: 'Короткое обострение после непривычной нагрузки, которое стихает за несколько дней' },
];

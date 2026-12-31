import type { Treatment } from './types';

/* General information. Categories of medicine only, with no doses and no personal advice. */
export const treatments: Treatment[] = [
  // Active care
  {
    id: 'physiotherapy',
    group: 'active',
    name: { en: 'Physiotherapy', ru: 'Физическая реабилитация у физиотерапевта' },
    what: {
      en: 'An assessment of strength, reflexes, sensation and movement, followed by a plan you can carry out yourself. Good care includes goals and a date to check them.',
      ru: 'Специалист оценивает силу, рефлексы, чувствительность и движения, а затем составляет план, который вы сможете выполнять сами. В хорошем плане есть цели и дата, когда их проверят. Аппаратные процедуры, которые в поликлиниках часто называют физиотерапией, сюда не относятся.',
    },
    benefit: {
      en: 'Exercise-based care can reduce pain and make daily life easier. The examination also shows whether your symptoms match your scan.',
      ru: 'Реабилитация на основе упражнений может уменьшить боль и облегчить повседневную жизнь. Осмотр к тому же покажет, соответствуют ли ваши симптомы снимку.',
    },
    limits: {
      en: 'Most trials studied long-lasting back pain without a clear cause. Results for confirmed disc-related leg pain are fewer and more mixed. It works through practice between visits.',
      ru: 'Большинство исследований посвящено длительной боли в спине без ясной причины. Данных о подтверждённой боли в ноге из-за диска меньше, и они противоречивее. Помогают прежде всего занятия между визитами.',
    },
    risks: {
      en: 'A short flare or muscle soreness is common when a plan starts too fast. New weakness or numbness needs a review before you continue.',
      ru: 'Если начать слишком резво, возможны недолгое обострение или мышечная боль. При новой слабости или онемении нужен повторный осмотр, прежде чем продолжать.',
    },
    grade: 'moderate',
    ask: {
      en: 'What did you find when you tested my strength, reflexes and sensation, and what are we aiming for in the next six weeks?',
      ru: 'Что показала проверка силы, рефлексов и чувствительности и к чему мы идём в ближайшие шесть недель?',
    },
    refs: ['jospt-2021', 'hayden-2021', 'wfns-conservative-2024'],
  },
  {
    id: 'supervised-exercise',
    group: 'active',
    name: { en: 'Supervised exercise', ru: 'Упражнения под руководством специалиста' },
    what: {
      en: 'Regular exercise with somebody who teaches the movements and adjusts them for you. It can be one to one or in a group.',
      ru: 'Регулярные занятия с человеком, который учит движениям и подбирает их под вас. Занятия бывают индивидуальными и групповыми.',
    },
    benefit: {
      en: 'A Cochrane review of 249 trials found that exercise eased long-lasting back pain by about 15 points out of 100 compared with no treatment, usual care or placebo.',
      ru: 'В обзоре Cochrane (249 исследований) упражнения уменьшали длительную боль в спине примерно на 15 баллов из 100 по сравнению с отсутствием лечения, обычной помощью или плацебо.',
    },
    limits: {
      en: 'The gain in daily function was smaller, about 7 points, which is less than the authors count as important. The type you keep doing is the best type to choose. Exercise has not been shown to change a disc on MRI.',
      ru: 'Повседневные возможности улучшались меньше, примерно на 7 баллов, и авторы не считают такую разницу существенной. Лучше выбрать те упражнения, которые вы готовы делать долго. Что упражнения меняют диск на МРТ, не доказано.',
    },
    risks: {
      en: 'Mostly soreness or a brief flare. Cost and travel can get in the way.',
      ru: 'В основном мышечная боль или короткое обострение. Мешать могут стоимость и дорога.',
    },
    grade: 'moderate',
    ask: {
      en: 'Which three exercises matter most for me, and how will I know when to make them harder?',
      ru: 'Какие три упражнения для меня самые важные и как понять, что пора их усложнять?',
    },
    refs: ['hayden-2021', 'who-lbp-2023', 'cochrane-overview-2025'],
  },
  {
    id: 'walking-programme',
    group: 'active',
    name: { en: 'Walking programme', ru: 'Программа ходьбы' },
    what: {
      en: 'Walking that starts at a level you manage and grows week by week, usually with a little guidance.',
      ru: 'Ходьба, которая начинается с посильного уровня и постепенно растёт от недели к неделе, обычно с небольшим сопровождением.',
    },
    benefit: {
      en: 'In a trial of 701 adults who had recovered from back pain, walking with education delayed the next episode: a median of 208 days compared with 112.',
      ru: 'В исследовании с участием 701 взрослого после эпизода боли в спине ходьба вместе с обучением отодвинула следующий эпизод: медиана 208 дней против 112.',
    },
    limits: {
      en: 'Those people were already better. Most were women, and the average age was 54. The trial shows that walking can help you stay well, and it did not test walking as a treatment for nerve root pain.',
      ru: 'Участники уже оправились. Большинство составляли женщины, средний возраст 54 года. Работа показывает, что ходьба помогает удержать результат. Как способ лечения корешковой боли её здесь не проверяли.',
    },
    risks: {
      en: 'Doing too much too soon can bring a flare or sore feet.',
      ru: 'Если прибавлять слишком быстро, возможны обострение или боль в стопах.',
    },
    grade: 'moderate',
    ask: {
      en: 'What starting time and weekly increase suit me while my leg still hurts?',
      ru: 'С какого времени мне начать и сколько прибавлять в неделю, пока нога ещё болит?',
    },
    refs: ['walkback-lancet', 'walkback-2024'],
  },
  {
    id: 'mckenzie',
    group: 'active',
    name: { en: 'McKenzie method', ru: 'Метод Маккензи' },
    what: {
      en: 'A trained therapist tests repeated movements to see whether one direction eases your symptoms or draws them back from the leg. You then practise that direction.',
      ru: 'Обученный специалист проверяет повторные движения и смотрит, облегчает ли одно из направлений симптомы и уходит ли боль из ноги ближе к спине. Затем вы тренируете это направление.',
    },
    benefit: {
      en: 'It gives you a simple self-help tool when one direction clearly helps.',
      ru: 'Если одно направление явно помогает, у вас появляется простой способ помочь себе самостоятельно.',
    },
    limits: {
      en: 'In a small trial of 66 people with disc-related sciatica, it did no better than guideline advice over 24 months. Pain leaving the leg is a useful sign and does not prove that the disc has moved.',
      ru: 'В небольшом исследовании (66 человек с ишиасом из-за диска) за 24 месяца метод не превзошёл обычные рекомендации. Когда боль уходит из ноги, это полезный признак, но смещения диска он не доказывает.',
    },
    risks: {
      en: 'Repeating the wrong direction can make leg symptoms worse. That is why an assessment comes first.',
      ru: 'Если повторять неподходящее направление, симптомы в ноге могут усилиться. Поэтому сначала нужен осмотр.',
    },
    grade: 'mixed',
    ask: {
      en: 'Did you find a direction that helps me, and what should I do if it stops helping?',
      ru: 'Нашли ли вы направление, которое мне помогает, и что делать, если оно перестанет помогать?',
    },
    refs: ['kilpikoski-2024'],
  },

  // Comfort and hands-on care
  {
    id: 'manual-therapy-massage',
    group: 'comfort',
    name: { en: 'Manual therapy and massage', ru: 'Мануальная терапия (мягкие техники) и массаж' },
    what: {
      en: 'Hands-on care: slow joint movements by a therapist, or soft tissue massage.',
      ru: 'Работа руками: медленные движения в суставах, которые выполняет специалист, или массаж мягких тканей.',
    },
    benefit: {
      en: 'It may ease pain for a short time and make it easier to move and exercise.',
      ru: 'Может ненадолго уменьшить боль, после чего легче двигаться и заниматься.',
    },
    limits: {
      en: 'The evidence is of low or very low certainty and mostly covers general back pain. Long-term benefit is unclear. WHO lists massage as something that may be offered along with active care.',
      ru: 'Достоверность данных низкая или очень низкая, и относятся они в основном к обычной боли в спине. Долгосрочная польза неясна. ВОЗ допускает массаж как дополнение к активной помощи.',
    },
    risks: {
      en: 'Soreness for a day or two. Regular paid sessions can replace the exercise that helps longer.',
      ru: 'Болезненность в течение дня-двух. Постоянные платные сеансы иногда вытесняют упражнения, у которых эффект держится дольше.',
    },
    grade: 'mixed',
    ask: {
      en: 'How many sessions do you suggest, and what will I do myself between them?',
      ru: 'Сколько сеансов вы предлагаете и что мне делать самостоятельно между ними?',
    },
    refs: ['who-lbp-2023', 'jospt-2021', 'shinde-2026'],
  },
  {
    id: 'manipulation',
    group: 'comfort',
    name: { en: 'Spinal manipulation', ru: 'Манипуляции на позвоночнике' },
    what: {
      en: 'A quick, small push to a joint, often with a click. Chiropractors, osteopaths and some physiotherapists use it.',
      ru: 'Быстрый короткий толчок в суставе, часто со щелчком. Его применяют хиропрактики, остеопаты и часть физиотерапевтов.',
    },
    benefit: {
      en: 'Some people with general back pain feel better for a short time.',
      ru: 'Некоторым людям с обычной болью в спине на короткое время становится легче.',
    },
    limits: {
      en: 'In acute back pain, a Cochrane overview found that it probably makes no difference to function compared with placebo. Benefit for disc-related leg pain is uncertain. The click is not a disc or bone going back into place.',
      ru: 'По данным сводного обзора Cochrane, при острой боли в спине они, вероятно, влияют на повседневные возможности не больше, чем плацебо. Польза при боли в ноге из-за диска под вопросом. Щелчок не означает, что диск или позвонок встал на место.',
    },
    risks: {
      en: 'Soreness is common. Serious harm is rare, and nobody knows exactly how rare. Avoid it if you have new weakness, numbness or symptoms that are getting worse, until you have been examined.',
      ru: 'Часто бывает болезненность. Серьёзные осложнения редки, но их точная частота неизвестна. При новой слабости, онемении или нарастании симптомов сначала нужен осмотр, а от манипуляций до него лучше воздержаться.',
    },
    grade: 'mixed',
    ask: {
      en: 'What would make you decide against a thrust technique for me?',
      ru: 'При каких признаках вы не стали бы делать мне такую манипуляцию?',
    },
    refs: ['cochrane-overview-2025', 'who-lbp-2023', 'shinde-2026'],
  },
  {
    id: 'acupuncture',
    group: 'comfort',
    name: { en: 'Acupuncture', ru: 'Иглоукалывание' },
    what: {
      en: 'Thin sterile needles placed in the skin and muscle by a trained practitioner.',
      ru: 'Обученный специалист вводит тонкие стерильные иглы в кожу и мышцы.',
    },
    benefit: {
      en: 'In a 2024 trial of 220 people with long-lasting sciatica from a disc, it reduced leg pain and disability more than sham needling. The difference was measured at 4 weeks and was still present, though smaller, at 52.',
      ru: 'В исследовании 2024 года (220 человек с длительным ишиасом из-за диска) через 4 недели оно уменьшило боль в ноге и ограничения сильнее, чем имитация. Через 52 недели разница сохранялась, но стала меньше.',
    },
    limits: {
      en: 'Sources disagree. That trial came from one country and needs repeating, and NICE advises against acupuncture for back pain and sciatica. It does not repair a disc.',
      ru: 'Источники расходятся. Это исследование проведено в одной стране, его нужно повторить, а NICE не советует иглоукалывание при боли в спине и ишиасе. Диск оно не восстанавливает.',
    },
    risks: {
      en: 'Bruising or minor bleeding. Infection or injury is rare with sterile needles and proper training.',
      ru: 'Синяки или небольшое кровотечение. Инфекции и травмы редки, если иглы стерильны, а специалист обучен.',
    },
    grade: 'mixed',
    ask: {
      en: 'If I try this, after how many sessions do we decide whether it works?',
      ru: 'Если я попробую, после скольких сеансов мы решим, помогает ли это?',
    },
    refs: ['tu-2024', 'nice-ng59', 'cochrane-overview-2025'],
  },
  {
    id: 'heat-cold',
    group: 'comfort',
    name: { en: 'Heat and cold', ru: 'Тепло и холод' },
    what: {
      en: 'A warm pack, wrap or shower, or a cold pack wrapped in cloth.',
      ru: 'Тёплая грелка, согревающий пояс или душ либо холодный пакет, обёрнутый тканью.',
    },
    benefit: {
      en: 'Heat wraps gave small, short-term relief in back pain that had lasted less than three months. Many people simply find warmth soothing.',
      ru: 'Согревающие пояса немного и ненадолго облегчали боль в спине, которая длилась меньше трёх месяцев. Многим тепло просто приятно.',
    },
    limits: {
      en: 'For cold there were too few good studies to judge. Neither one changes a disc or speeds up recovery of a nerve.',
      ru: 'О холоде хороших исследований слишком мало, чтобы делать выводы. Ни тепло, ни холод не меняют диск и не ускоряют восстановление нерва.',
    },
    risks: {
      en: 'Burns or cold injury, above all over numb skin or if you fall asleep with a pack on.',
      ru: 'Ожог или обморожение, прежде всего на участках со сниженной чувствительностью или если уснуть с грелкой.',
    },
    grade: 'mixed',
    ask: {
      en: 'Is the feeling in my skin normal enough to use heat or cold safely?',
      ru: 'Достаточно ли нормальна чувствительность кожи, чтобы безопасно пользоваться теплом или холодом?',
    },
    refs: ['cochrane-heat-2006', 'nhs-sciatica'],
  },

  // Devices
  {
    id: 'tens',
    group: 'devices',
    name: { en: 'TENS', ru: 'Чрескожная электростимуляция (TENS)' },
    what: {
      en: 'A small battery device that sends mild electrical pulses through pads on the skin.',
      ru: 'Небольшой прибор на батарейках, который через накладки на коже подаёт слабые электрические импульсы.',
    },
    benefit: {
      en: 'Some people feel a pleasant distraction while it is on.',
      ru: 'Некоторых приятно отвлекает само ощущение, пока прибор работает.',
    },
    limits: {
      en: 'No convincing lasting benefit has been shown. WHO and NICE advise against routine use.',
      ru: 'Убедительной долгой пользы не показано. ВОЗ и NICE не советуют применять его в обычной практике.',
    },
    risks: {
      en: 'Skin irritation. People with a pacemaker or other implanted device need medical advice first.',
      ru: 'Раздражение кожи. Людям с кардиостимулятором или другим имплантированным устройством сначала нужно посоветоваться с врачом.',
    },
    grade: 'unsupported',
    ask: {
      en: 'Would the money for a device be better spent on a few supervised sessions?',
      ru: 'Может быть, разумнее потратить эти деньги на несколько занятий со специалистом?',
    },
    refs: ['who-lbp-2023', 'nice-ng59'],
  },
  {
    id: 'traction',
    group: 'devices',
    name: { en: 'Traction and “decompression” tables', ru: 'Вытяжение и столы для «декомпрессии»' },
    what: {
      en: 'A machine, weights or a therapist pulls gently along the spine. Clinics often sell it as non-surgical decompression.',
      ru: 'Аппарат, груз или специалист мягко тянет вдоль позвоночника. Клиники часто продают это как безоперационную декомпрессию.',
    },
    benefit: {
      en: 'The stretch may feel good while it lasts.',
      ru: 'Во время процедуры растяжение может быть приятным.',
    },
    limits: {
      en: 'A Cochrane review of 32 trials with 2,762 people found little or no benefit for pain or function, with or without sciatica. WHO advises against routine use.',
      ru: 'В обзоре Cochrane (32 исследования, 2762 человека) пользы для боли и повседневной активности почти не нашли, как при ишиасе, так и без него. ВОЗ не советует применять вытяжение в обычной практике.',
    },
    risks: {
      en: 'Symptoms can flare. Long prepaid packages cost a lot and delay active care.',
      ru: 'Возможно обострение. Длинные оплаченные вперёд курсы стоят дорого и откладывают активную реабилитацию.',
    },
    grade: 'unsupported',
    ask: {
      en: 'What does this add to exercise, and what evidence can you show me for people like me?',
      ru: 'Что это даёт сверх упражнений и какие данные есть для людей с такими симптомами, как у меня?',
    },
    refs: ['cochrane-traction-2013', 'cochrane-overview-2025', 'who-lbp-2023'],
  },
  {
    id: 'belts',
    group: 'devices',
    name: { en: 'Back belts and braces', ru: 'Поясничные корсеты и пояса' },
    what: {
      en: 'An elastic or stiff belt worn around the waist.',
      ru: 'Эластичный или жёсткий пояс, который носят на талии.',
    },
    benefit: {
      en: 'Some people feel steadier for a short, demanding task.',
      ru: 'Некоторые чувствуют себя увереннее во время короткой тяжёлой работы.',
    },
    limits: {
      en: 'In a Cochrane review, belts made little or no difference to preventing back pain or relieving it in the short term. The review is from 2008. WHO also advises against routine use.',
      ru: 'В обзоре Cochrane пояса почти не влияли ни на профилактику боли в спине, ни на её облегчение в ближайшее время. Обзор вышел в 2008 году. ВОЗ тоже не советует постоянное ношение.',
    },
    risks: {
      en: 'Hot, sweaty skin and a growing habit of not trusting your back without it.',
      ru: 'Коже жарко и влажно, а со временем появляется привычка не доверять спине без пояса.',
    },
    grade: 'unsupported',
    ask: {
      en: 'If I use a belt for one hard task, how do I avoid relying on it?',
      ru: 'Если я надену пояс для одной тяжёлой работы, как не начать от него зависеть?',
    },
    refs: ['cochrane-supports-2008', 'who-lbp-2023'],
  },
  {
    id: 'inversion',
    group: 'devices',
    name: { en: 'Inversion tables', ru: 'Инверсионные столы' },
    what: {
      en: 'A table that tips you so that you hang partly or fully upside down.',
      ru: 'Стол, который наклоняет вас так, что вы висите частично или полностью вниз головой.',
    },
    benefit: {
      en: 'One pilot trial gave a hopeful signal: 10 of 13 people who used it with physiotherapy avoided surgery, compared with 2 people in the control group.',
      ru: 'Одно пилотное исследование дало обнадёживающий сигнал: из 13 человек, которые сочетали стол с физиотерапией, операции избежали 10, а в контрольной группе только двое.',
    },
    limits: {
      en: 'Only 24 people were randomised, so the result could easily be chance, and pain and disability did not differ between the groups. Larger trials of traction, which works in a similar way, found little or no benefit.',
      ru: 'Рандомизировали всего 24 человека, поэтому результат вполне может быть случайным, а боль и ограничения в группах не различались. Более крупные исследования вытяжения, похожего по принципу, пользы почти не нашли.',
    },
    risks: {
      en: 'Being upside down raises pressure in the eyes and can affect blood pressure. It is a poor idea with glaucoma, heart disease or uncontrolled blood pressure. Falls happen when getting on and off.',
      ru: 'В положении вниз головой растёт давление в глазах и может меняться артериальное давление. Это плохой выбор при глаукоме, болезнях сердца и неконтролируемой гипертонии. Можно упасть, когда ложишься на стол или встаёшь с него.',
    },
    grade: 'insufficient',
    ask: {
      en: 'Is there any reason, such as my eyes or blood pressure, why I should not hang upside down?',
      ru: 'Есть ли причины, например глаза или давление, по которым мне нельзя висеть вниз головой?',
    },
    refs: ['inversion-2012', 'cochrane-traction-2013'],
  },

  // Medicines
  {
    id: 'nsaids',
    group: 'medicines',
    name: { en: 'Anti-inflammatory painkillers (NSAIDs)', ru: 'Нестероидные противовоспалительные средства (НПВС)' },
    what: {
      en: 'A group of painkillers that also reduce inflammation. Some are sold without a prescription.',
      ru: 'Группа обезболивающих, которые ещё и уменьшают воспаление. Часть продаётся без рецепта.',
    },
    benefit: {
      en: 'They may take the edge off for a short time, which helps with sleep and movement. WHO includes them among options that may be offered.',
      ru: 'Могут на короткое время смягчить боль, и тогда легче спать и двигаться. ВОЗ относит их к средствам, которые можно предложить.',
    },
    limits: {
      en: 'For sciatica, a Cochrane review of 10 trials found no clear pain benefit over placebo. People did report slightly more overall improvement, and the evidence was of low quality.',
      ru: 'При ишиасе обзор Cochrane (10 исследований) не нашёл явного преимущества перед плацебо по боли. Общее самочувствие улучшалось чуть чаще, но качество данных низкое.',
    },
    risks: {
      en: 'Stomach ulcers and bleeding, kidney trouble, higher blood pressure, heart risks, and asthma attacks in some people. Taking two of them together adds risk and no benefit.',
      ru: 'Язва и кровотечение, нарушения работы почек, повышение давления, риски для сердца, у некоторых приступы астмы. Приём двух таких средств сразу повышает риск и не добавляет пользы.',
    },
    grade: 'mixed',
    ask: {
      en: 'Given my health and other medicines, is this group suitable for me, and for how long?',
      ru: 'С учётом моего здоровья и других лекарств подходит ли мне эта группа и на какой срок?',
    },
    refs: ['cochrane-nsaid-sciatica-2016', 'nhs-nsaids', 'who-lbp-2023'],
  },
  {
    id: 'paracetamol',
    group: 'medicines',
    name: { en: 'Paracetamol (acetaminophen)', ru: 'Парацетамол' },
    what: {
      en: 'A common painkiller and fever medicine sold without a prescription.',
      ru: 'Распространённое обезболивающее и жаропонижающее, продаётся без рецепта.',
    },
    benefit: {
      en: 'It is useful for other kinds of pain and for fever. For back pain, no clear benefit has been shown.',
      ru: 'Полезен при других видах боли и при температуре. При боли в спине явной пользы не показано.',
    },
    limits: {
      en: 'In a trial of 1,652 people with acute low back pain, it did not speed up recovery compared with placebo. The NHS says it is unlikely to help sciatica.',
      ru: 'В исследовании с участием 1652 человек с острой болью в пояснице он не ускорил выздоровление по сравнению с плацебо. NHS пишет, что при ишиасе он вряд ли поможет.',
    },
    risks: {
      en: 'Too much damages the liver. It hides in many cold and flu products, so people double up by accident.',
      ru: 'Передозировка повреждает печень. Он входит во многие средства от простуды, поэтому легко случайно принять его дважды.',
    },
    grade: 'unsupported',
    ask: {
      en: 'Is there any reason to use it in my case, and which of my other products already contain it?',
      ru: 'Есть ли в моём случае смысл его принимать и в каких из моих препаратов он уже есть?',
    },
    refs: ['pace-2014', 'nhs-paracetamol', 'nhs-sciatica'],
  },
  {
    id: 'muscle-relaxants',
    group: 'medicines',
    name: { en: 'Muscle relaxants', ru: 'Миорелаксанты' },
    what: {
      en: 'Prescription medicines meant to reduce muscle spasm. Most act on the brain and cause drowsiness.',
      ru: 'Рецептурные средства, которые должны уменьшать мышечный спазм. Большинство действует через мозг и вызывает сонливость.',
    },
    benefit: {
      en: 'They may give small relief in the first two weeks of new back pain.',
      ru: 'В первые две недели новой боли в спине могут немного её облегчить.',
    },
    limits: {
      en: 'A review of 49 trials rated that evidence as very low certainty and saw no clear gain in function. WHO advises against routine use in long-lasting back pain.',
      ru: 'В обзоре 49 исследований достоверность этих данных оценили как очень низкую и явного улучшения повседневных возможностей не увидели. ВОЗ не советует применять их в обычной практике при длительной боли в спине.',
    },
    risks: {
      en: 'Sleepiness, dizziness and slower reactions. This matters a lot if you drive home at night. Alcohol and other sedatives make it stronger.',
      ru: 'Сонливость, головокружение, замедленные реакции. Это особенно важно, если вы возвращаетесь за рулём ночью. Алкоголь и другие седативные средства усиливают эффект.',
    },
    grade: 'mixed',
    ask: {
      en: 'I work nights and may have to drive. Is a medicine that makes me drowsy worth it?',
      ru: 'Я работаю ночью и могу оказаться за рулём. Стоит ли принимать средство, от которого клонит в сон?',
    },
    refs: ['cashin-2021', 'who-lbp-2023'],
  },
  {
    id: 'gabapentinoids',
    group: 'medicines',
    name: { en: 'Nerve pain medicines (gabapentinoids)', ru: 'Препараты от невропатической боли (габапентиноиды)' },
    what: {
      en: 'Prescription medicines first used for epilepsy and some kinds of nerve pain.',
      ru: 'Рецептурные препараты, которые изначально применяли при эпилепсии и некоторых видах невропатической боли.',
    },
    benefit: {
      en: 'They help in some other nerve conditions. For sciatica, no benefit has been shown.',
      ru: 'При некоторых других поражениях нервов они помогают. При ишиасе пользы не показано.',
    },
    limits: {
      en: 'In a trial of 209 people with sciatica, pregabalin did not reduce leg pain more than placebo over eight weeks or a year. NICE advises against this group for sciatica.',
      ru: 'В исследовании с участием 209 человек с ишиасом прегабалин ни за восемь недель, ни за год не уменьшил боль в ноге сильнее, чем плацебо. NICE не советует эту группу при ишиасе.',
    },
    risks: {
      en: 'Dizziness, sleepiness and dependence. Stopping suddenly can cause withdrawal, so never stop a prescribed one without talking to the doctor.',
      ru: 'Головокружение, сонливость, зависимость. Резкая отмена может вызвать синдром отмены, поэтому назначенный препарат не прекращайте принимать без разговора с врачом.',
    },
    grade: 'unsupported',
    ask: {
      en: 'What makes you think it would help me when the sciatica trial showed no benefit?',
      ru: 'Почему вы считаете, что мне это поможет, если в исследовании при ишиасе пользы не нашли?',
    },
    refs: ['mathieson-2017', 'nice-ng59'],
  },
  {
    id: 'oral-steroids',
    group: 'medicines',
    name: { en: 'Steroid tablets', ru: 'Кортикостероиды в таблетках' },
    what: {
      en: 'A short prescription course of strong anti-inflammatory medicine.',
      ru: 'Короткий курс сильного противовоспалительного средства по рецепту.',
    },
    benefit: {
      en: 'In a trial of 269 people with recent sciatica and a confirmed herniation, daily function improved a little more than with placebo.',
      ru: 'В исследовании с участием 269 человек с недавним ишиасом и подтверждённой грыжей повседневные возможности улучшились чуть больше, чем на плацебо.',
    },
    limits: {
      en: 'Pain did not improve more than with placebo. It does not heal a disc, and repeating courses is not a plan.',
      ru: 'Боль при этом уменьшилась не сильнее, чем на плацебо. Диск они не лечат, а повторять курс за курсом не стоит.',
    },
    risks: {
      en: 'Poor sleep, mood changes, higher blood sugar and more risk of infection. Sleep loss matters even more when you work nights.',
      ru: 'Плохой сон, перепады настроения, повышение сахара в крови, больший риск инфекций. При ночной работе потеря сна особенно некстати.',
    },
    grade: 'mixed',
    ask: {
      en: 'What improvement would you expect for me, and what would we do if it does not come?',
      ru: 'Какого улучшения вы ждёте в моём случае и что делать, если его не будет?',
    },
    refs: ['goldberg-2015'],
  },
  {
    id: 'opioids',
    group: 'medicines',
    name: { en: 'Opioids', ru: 'Опиоиды' },
    what: {
      en: 'Strong prescription painkillers related to morphine.',
      ru: 'Сильные рецептурные обезболивающие, родственные морфину.',
    },
    benefit: {
      en: 'Doctors sometimes use them for very severe short-term pain, for example around surgery.',
      ru: 'Врачи иногда применяют их при очень сильной кратковременной боли, например в связи с операцией.',
    },
    limits: {
      en: 'WHO advises against routine use in long-lasting back pain, and NICE advises against them for long-lasting sciatica. The harms outweigh the benefit.',
      ru: 'ВОЗ не советует применять их в обычной практике при длительной боли в спине, NICE не советует при длительном ишиасе. Вред превышает пользу.',
    },
    risks: {
      en: 'Dependence, constipation, sleepiness and overdose, above all together with alcohol or sedatives. Do not stop long-term use suddenly on your own.',
      ru: 'Зависимость, запор, сонливость, передозировка, особенно вместе с алкоголем или седативными средствами. После длительного приёма не прекращайте их резко самостоятельно.',
    },
    grade: 'unsupported',
    ask: {
      en: 'What else can we try first, and if you do suggest this, what is the plan for stopping?',
      ru: 'Что ещё можно попробовать сначала, а если вы всё же это предлагаете, как мы будем отменять препарат?',
    },
    refs: ['who-lbp-2023', 'nice-ng59'],
  },

  // Procedures
  {
    id: 'epidural-injections',
    group: 'procedures',
    name: { en: 'Epidural steroid injections', ru: 'Эпидуральные инъекции кортикостероидов' },
    what: {
      en: 'A specialist injects a steroid, often with local anaesthetic, into the space around the nerve roots, usually guided by imaging.',
      ru: 'Врач вводит кортикостероид, часто вместе с местным анестетиком, в пространство вокруг нервных корешков, обычно под контролем визуализации.',
    },
    benefit: {
      en: 'The American Academy of Neurology (AAN) concluded in 2025 that injections can modestly reduce pain and disability from a nerve root problem for up to about three months.',
      ru: 'Американская академия неврологии (AAN) в 2025 году пришла к выводу, что при поражении корешка инъекции могут умеренно уменьшить боль и ограничения на срок примерно до трёх месяцев.',
    },
    limits: {
      en: 'Experts disagree. A BMJ panel in 2025 strongly advised against these injections for spine pain that has lasted three months or longer, because 81 trials showed little or no gain over sham. The AAN pooled a broader set of nerve root studies and found its benefit in the short term. The BMJ looked only at chronic pain, with sham as a key comparison. A US pain medicine society has published a critique of the BMJ work. Neither source shows lasting pain relief.',
      ru: 'Мнения экспертов расходятся. В 2025 году группа экспертов BMJ настоятельно не рекомендовала такие инъекции при боли в позвоночнике, которая длится три месяца и дольше: в 81 исследовании пользы по сравнению с имитацией почти не было. AAN объединила более широкий круг исследований корешковой боли и нашла пользу в ближайшие месяцы. BMJ оценивал только хроническую боль и сравнивал прежде всего с имитацией. Американское общество специалистов по лечению боли опубликовало критику работы BMJ. Стойкого облегчения боли не показал ни один из источников.',
    },
    risks: {
      en: 'A headache after puncture of the dural sac, bleeding, infection, and steroid effects such as higher blood sugar. Serious nerve damage is rare, and the US regulator FDA has issued a warning about it.',
      ru: 'Головная боль после прокола дурального мешка, кровотечение, инфекция, действие самого стероида, например повышение сахара. Тяжёлое повреждение нервной системы встречается редко, о нём предупреждало американское ведомство FDA.',
    },
    grade: 'mixed',
    ask: {
      en: 'How long have I had this leg pain, does it match one root, and what would the injection let me do that I cannot do now?',
      ru: 'Сколько уже длится моя боль в ноге, соответствует ли она одному корешку и что инъекция позволит мне делать из того, что сейчас не получается?',
    },
    refs: ['aan-armon-2025', 'bmj-guideline-2025', 'bmj-nma-2025', 'aapm-critique-2025', 'fda-epidural'],
  },
  {
    id: 'discectomy',
    group: 'procedures',
    name: { en: 'Discectomy and microdiscectomy', ru: 'Дискэктомия и микродискэктомия' },
    what: {
      en: 'Surgery that removes the piece of disc pressing on a nerve root. The rest of the disc stays.',
      ru: 'Операция, при которой удаляют фрагмент диска, давящий на корешок. Остальная часть диска остаётся.',
    },
    benefit: {
      en: 'For people whose leg pain, examination and scan all point to the same root, it usually eases leg pain faster than waiting.',
      ru: 'Если боль в ноге, осмотр и снимок указывают на один и тот же корешок, операция обычно уменьшает боль в ноге быстрее, чем ожидание.',
    },
    limits: {
      en: 'In a trial of 283 people, results were similar after one to two years, although 44% of those who started without surgery had it later. A 2023 review rated the overall certainty as low or very low. It helps leg pain more reliably than back pain.',
      ru: 'В исследовании с участием 283 человек через один-два года результаты сравнялись, хотя 44% тех, кто начинал без операции, позже её перенесли. Обзор 2023 года оценил достоверность данных как низкую или очень низкую. При боли в ноге операция помогает надёжнее, чем при боли в спине.',
    },
    risks: {
      en: 'Infection, a tear in the dural sac, nerve injury, a new herniation or another operation. Rapidly growing weakness or cauda equina symptoms are a separate, urgent matter.',
      ru: 'Инфекция, повреждение дурального мешка, травма нерва, повторная грыжа или ещё одна операция. Быстро нарастающая слабость или признаки синдрома конского хвоста требуют срочной помощи, это отдельная ситуация.',
    },
    grade: 'moderate',
    ask: {
      en: 'Do my symptoms, examination and scan point to the same root, and what happens if I wait another six weeks?',
      ru: 'Указывают ли мои симптомы, осмотр и снимок на один корешок и что будет, если подождать ещё шесть недель?',
    },
    refs: ['liu-2023', 'peul-2008', 'lequin-2013', 'sport-lurie-2014'],
  },
  {
    id: 'fusion',
    group: 'procedures',
    name: { en: 'Spinal fusion', ru: 'Спондилодез' },
    what: {
      en: 'Surgery that joins two or more vertebrae so that they no longer move against each other.',
      ru: 'Операция, при которой два или несколько позвонков соединяют, чтобы они больше не двигались относительно друг друга.',
    },
    benefit: {
      en: 'It has a place when the spine is unstable or in certain deformities and fractures.',
      ru: 'Она нужна при нестабильности позвоночника, при некоторых деформациях и переломах.',
    },
    limits: {
      en: 'Surgical recommendations do not support routine fusion for a first disc herniation without another reason, such as instability.',
      ru: 'Хирургические рекомендации не поддерживают спондилодез как обычный шаг при первой грыже диска, если нет другой причины, например нестабильности.',
    },
    risks: {
      en: 'It is a bigger operation with longer recovery. Risks include infection, bleeding, bones that do not join, and more load on neighbouring levels.',
      ru: 'Это более крупная операция с более долгим восстановлением. Возможны инфекция, кровотечение, несращение и большая нагрузка на соседние уровни.',
    },
    grade: 'insufficient',
    ask: {
      en: 'What exactly shows that my spine is unstable, and would a second surgeon see it the same way?',
      ru: 'Что именно указывает на нестабильность и согласился бы с этим другой хирург?',
    },
    refs: ['wfns-surgery-2024'],
  },

  // Supplements
  {
    id: 'vitamin-d',
    group: 'supplements',
    name: { en: 'Vitamin D', ru: 'Витамин D' },
    what: {
      en: 'A vitamin made in the skin from sunlight and found in some foods. People who sleep through the day may get less sun.',
      ru: 'Витамин, который образуется в коже на солнце и есть в некоторых продуктах. Те, кто днём спит, могут получать меньше солнца.',
    },
    benefit: {
      en: 'Treating a real deficiency protects bones and muscles.',
      ru: 'Лечение подтверждённого дефицита защищает кости и мышцы.',
    },
    limits: {
      en: 'A review of trials did not find reliable relief of back pain. It is not a treatment for a disc.',
      ru: 'Обзор исследований не подтвердил, что он надёжно облегчает боль в спине. Диск он не лечит.',
    },
    risks: {
      en: 'Too much raises calcium in the blood and can harm the kidneys.',
      ru: 'Избыток повышает кальций в крови и может повредить почки.',
    },
    grade: 'unsupported',
    ask: {
      en: 'With my night work and diet, is a blood test for vitamin D worthwhile?',
      ru: 'Стоит ли мне сдать анализ на витамин D с учётом ночной работы и питания?',
    },
    refs: ['vitd-2018', 'ods-vitd'],
  },
  {
    id: 'magnesium',
    group: 'supplements',
    name: { en: 'Magnesium', ru: 'Магний' },
    what: {
      en: 'A mineral needed for muscles and nerves. Nuts, beans, whole grains and greens contain it.',
      ru: 'Минерал, нужный мышцам и нервам. Он есть в орехах, бобовых, цельных крупах и зелени.',
    },
    benefit: {
      en: 'It corrects a proven deficiency.',
      ru: 'Восполняет подтверждённый дефицит.',
    },
    limits: {
      en: 'We found no convincing evidence that it relieves disc-related pain.',
      ru: 'Убедительных данных о том, что он облегчает боль из-за диска, мы не нашли.',
    },
    risks: {
      en: 'Diarrhoea is common with supplements. High amounts are dangerous if your kidneys do not work well.',
      ru: 'От добавок часто бывает диарея. Большие количества опасны, если почки работают плохо.',
    },
    grade: 'insufficient',
    ask: {
      en: 'Is there any sign that I lack magnesium, or can I leave this out?',
      ru: 'Есть ли признаки, что мне не хватает магния, или без него можно обойтись?',
    },
    refs: ['ods-magnesium'],
  },
  {
    id: 'omega-3',
    group: 'supplements',
    name: { en: 'Omega-3 (fish oil)', ru: 'Омега-3 (рыбий жир)' },
    what: {
      en: 'Fats found in oily fish, flax seed and walnuts, also sold as capsules.',
      ru: 'Жиры, которые содержатся в жирной рыбе, льняном семени и грецких орехах. Продаются и в капсулах.',
    },
    benefit: {
      en: 'Fish as part of an ordinary diet is good for general health.',
      ru: 'Рыба в обычном рационе полезна для здоровья в целом.',
    },
    limits: {
      en: 'Its anti-inflammatory reputation has not been shown to ease disc-related leg pain.',
      ru: 'Омега-3 считают противовоспалительным средством, но облегчение боли в ноге из-за диска не показано.',
    },
    risks: {
      en: 'Stomach upset and interactions with some medicines. In trials of people at risk of heart disease, high amounts were linked with an irregular heartbeat.',
      ru: 'Расстройство желудка и взаимодействие с некоторыми лекарствами. У людей с риском болезней сердца большие количества в исследованиях были связаны с нарушением сердечного ритма.',
    },
    grade: 'insufficient',
    ask: {
      en: 'Do any of my medicines clash with fish oil?',
      ru: 'Сочетается ли рыбий жир с лекарствами, которые я принимаю?',
    },
    refs: ['ods-omega3', 'hoffmann-2025'],
  },
  {
    id: 'collagen-glucosamine',
    group: 'supplements',
    name: { en: 'Collagen, glucosamine and chondroitin', ru: 'Коллаген, глюкозамин и хондроитин' },
    what: {
      en: 'Powders and tablets sold for joints. The idea is that eating a building block of cartilage repairs cartilage.',
      ru: 'Порошки и таблетки, которые продают для суставов. Идея в том, что составная часть хряща, попав в организм с едой, восстановит хрящ.',
    },
    benefit: {
      en: 'No clear benefit has been shown for the lower back.',
      ru: 'Для поясницы явной пользы не показано.',
    },
    limits: {
      en: 'In a trial of 250 people with long-lasting back pain and worn lumbar joints, glucosamine did no better than placebo. For collagen we found no convincing human evidence of disc repair.',
      ru: 'В исследовании с участием 250 человек с длительной болью в спине и артрозом поясничного отдела глюкозамин не превзошёл плацебо. Убедительных данных о том, что коллаген восстанавливает диск у человека, мы не нашли.',
    },
    risks: {
      en: 'Cost, uneven product quality and allergy to the source, such as fish or shellfish. Glucosamine may interact with the blood thinner warfarin.',
      ru: 'Расходы, разное качество, аллергия на источник, например рыбу или морепродукты. Глюкозамин может взаимодействовать с варфарином, препаратом против свёртывания крови.',
    },
    grade: 'unsupported',
    ask: {
      en: 'Is there any reason to spend money on this instead of good food and exercise?',
      ru: 'Есть ли смысл тратить деньги на это, если можно вложиться в питание и упражнения?',
    },
    refs: ['wilkens-2010', 'nccih-glucosamine', 'hoffmann-2025'],
  },
  {
    id: 'curcumin',
    group: 'supplements',
    name: { en: 'Curcumin (turmeric)', ru: 'Куркумин (куркума)' },
    what: {
      en: 'The yellow compound in turmeric. Supplements hold far more of it than food does.',
      ru: 'Жёлтое вещество из куркумы. В добавках его гораздо больше, чем в еде.',
    },
    benefit: {
      en: 'As a spice it is tasty. For disc-related pain, no benefit has been established.',
      ru: 'Как приправа куркума хороша. При боли из-за диска польза не установлена.',
    },
    limits: {
      en: 'Laboratory findings have not turned into proven relief for people with sciatica.',
      ru: 'Лабораторные данные пока не превратились в доказанную помощь людям с ишиасом.',
    },
    risks: {
      en: 'Stomach upset. Liver injury has been reported, including with products made to be absorbed better.',
      ru: 'Расстройство желудка. Описаны случаи поражения печени, в том числе от форм с улучшенным усвоением.',
    },
    grade: 'insufficient',
    ask: {
      en: 'Is a concentrated turmeric product safe with my liver and my medicines?',
      ru: 'Безопасны ли для моей печени и с моими лекарствами концентрированные добавки с куркумой?',
    },
    refs: ['nccih-turmeric', 'hoffmann-2025'],
  },
  {
    id: 'b-vitamins',
    group: 'supplements',
    name: { en: 'B vitamins', ru: 'Витамины группы B' },
    what: {
      en: 'Vitamins such as B6 and B12, sold as tablets or offered as a course of injections.',
      ru: 'Витамины, например B6 и B12, в таблетках или в виде курса уколов.',
    },
    benefit: {
      en: 'Treating a proven B12 deficiency matters, because the deficiency itself can cause numbness and tingling.',
      ru: 'Подтверждённый дефицит B12 важно лечить: он и сам вызывает онемение и покалывание.',
    },
    limits: {
      en: 'Without a deficiency, a routine course for back pain or sciatica is not an established treatment.',
      ru: 'Если дефицита нет, курс витаминов «на всякий случай» при боли в спине или ишиасе не относится к методам с доказанной пользой.',
    },
    risks: {
      en: 'Too much B6 over time can damage nerves and cause the very numbness people hope to treat. Check the labels when you take several products.',
      ru: 'Долгий избыток B6 может повредить нервы и вызвать то самое онемение, которое пытаются лечить. Если принимаете несколько средств, проверьте состав.',
    },
    grade: 'insufficient',
    ask: {
      en: 'Can we check my B12 before starting injections, and what else could explain the tingling?',
      ru: 'Можно ли проверить уровень B12 до начала уколов и чем ещё может объясняться покалывание?',
    },
    refs: ['ods-b12', 'ods-b6', 'hoffmann-2025'],
  },

  // Myths
  {
    id: 'myth-push-back',
    group: 'myths',
    name: { en: 'Myth: “A slipped disc must be pushed back”', ru: 'Миф: «Выпавший диск нужно вправить»' },
    what: {
      en: 'The belief that a disc jumps out of line and that hands, a machine or a special exercise can press it back.',
      ru: 'Представление о том, что диск выскакивает и его можно вдавить обратно руками, аппаратом или особым упражнением.',
    },
    benefit: {
      en: 'What is true: some movements and hands-on care ease pain for a while, and many herniations shrink on their own. Larger ones do so more often than small protrusions.',
      ru: 'Что здесь верно: некоторые движения и работа руками на время уменьшают боль, а многие грыжи уменьшаются сами. С крупными это бывает чаще, чем с небольшими протрузиями.',
    },
    limits: {
      en: 'A disc is firmly joined to the bones above and below. Nobody has shown that a treatment pushes disc material back in. People often feel better while the scan stays the same.',
      ru: 'Диск прочно соединён с позвонками сверху и снизу. Никто не показал, что какая-либо процедура возвращает материал диска на место. Люди часто чувствуют себя лучше, а снимок при этом не меняется.',
    },
    risks: {
      en: 'The idea makes your back sound fragile and can lead to endless paid adjustments or forceful techniques.',
      ru: 'Из-за этой идеи спина кажется хрупкой, а человек годами платит за «вправления» или соглашается на грубые приёмы.',
    },
    grade: 'unsupported',
    ask: {
      en: 'If my disc does not need to go back, what tells us that I am getting better?',
      ru: 'Если возвращать диск на место не нужно, по чему мы поймём, что мне становится лучше?',
    },
    refs: ['zou-2024', 'brinjikji-2015'],
  },
  {
    id: 'myth-mri-pain',
    group: 'myths',
    name: { en: 'Myth: “MRI shows how much pain you should have”', ru: 'Миф: «По МРТ видно, насколько должно болеть»' },
    what: {
      en: 'The belief that a worse-looking scan means worse pain, and that you must stay in pain until the scan is clean.',
      ru: 'Представление о том, что чем хуже снимок, тем сильнее боль, и что она не пройдёт, пока снимок не станет чистым.',
    },
    benefit: {
      en: 'What is true: a scan is useful when it matches your symptoms and examination and when the result would change what you do next.',
      ru: 'Что здесь верно: снимок полезен, если он совпадает с симптомами и осмотром и если от результата зависит дальнейшее решение.',
    },
    limits: {
      en: 'In pooled scans of people without back pain, about 3 in 10 twenty-year-olds had a disc protrusion. In a sciatica trial, a herniation was still visible after a year in 35% of people who had recovered well and 33% of those who had not.',
      ru: 'По сводным данным о людях без боли в спине, протрузия есть примерно у 3 из 10 двадцатилетних. В исследовании ишиаса через год грыжа всё ещё была видна у 35% тех, кто хорошо восстановился, и у 33% тех, кто не восстановился.',
    },
    risks: {
      en: 'Fear of normal movement, repeat scans that change nothing, and treatment aimed at a picture.',
      ru: 'Страх обычных движений, повторные снимки, которые ничего не меняют, и лечение картинки.',
    },
    grade: 'unsupported',
    ask: {
      en: 'Which findings on my scan match my symptoms, and which are probably just there?',
      ru: 'Какие находки на снимке совпадают с моими симптомами, а какие, скорее всего, ни на что не влияют?',
    },
    refs: ['brinjikji-2015', 'barzouhi-2013'],
  },
  {
    id: 'myth-rest',
    group: 'myths',
    name: { en: 'Myth: “Rest until it heals”', ru: 'Миф: «Нужно лежать, пока не заживёт»' },
    what: {
      en: 'The belief that moving with back pain causes damage and that bed rest is the safest cure.',
      ru: 'Представление о том, что двигаться при боли в спине вредно и что надёжнее всего лечит постельный режим.',
    },
    benefit: {
      en: 'What is true: a short rest in a comfortable position can calm a bad flare.',
      ru: 'Что здесь верно: короткий отдых в удобной позе помогает пережить сильное обострение.',
    },
    limits: {
      en: 'In acute back pain, advice to stay active probably works slightly better than bed rest. The NHS also advises people with sciatica to keep moving and to avoid long periods of sitting or lying.',
      ru: 'При острой боли в спине совет оставаться активным, вероятно, помогает немного лучше, чем постельный режим. NHS тоже советует при ишиасе продолжать двигаться и не сидеть и не лежать подолгу.',
    },
    risks: {
      en: 'Weaker muscles, worse sleep, more worry and a slower return to work.',
      ru: 'Слабеют мышцы, хуже сон, больше тревоги, дольше возвращение к работе.',
    },
    grade: 'unsupported',
    ask: {
      en: 'Which activities can I keep up this week, and which should I cut down for a few days?',
      ru: 'Что мне можно продолжать на этой неделе, а что стоит сократить на несколько дней?',
    },
    refs: ['cochrane-overview-2025', 'nhs-sciatica'],
  },
];

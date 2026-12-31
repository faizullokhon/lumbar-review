import type { GuideTopic } from './types';

export const sleepGuide: GuideTopic[] = [
  {
    id: 'way-home',
    title: { en: 'The way home and light', ru: 'Дорога домой и свет' },
    lead: {
      en: 'Go straight home, keep light low once you arrive, and drive only if you are awake enough.',
      ru: 'Отправляйтесь сразу домой, дома не включайте яркий свет и садитесь за руль, только если вы достаточно бодры.',
    },
    points: [
      {
        en: 'At 3 AM it is usually dark, so the light to watch is your phone, the car screen and the lamps at home.',
        ru: 'В 3 часа ночи обычно темно, поэтому следить стоит за телефоном, экраном в машине и лампами дома.',
      },
      {
        en: 'In summer, dawn may catch you on the way. Sunglasses can help you sleep later if somebody else is driving.',
        ru: 'Летом по дороге может застать рассвет. Если за рулём другой человек, тёмные очки помогут потом легче уснуть.',
      },
      {
        en: 'If you drive while sleepy, leave the sunglasses off. Bright light helps you stay alert, and safety comes before easier sleep.',
        ru: 'Если вы ведёте машину и хотите спать, тёмные очки не надевайте. Яркий свет помогает не уснуть, а безопасность важнее лёгкого засыпания.',
      },
      {
        en: 'Save shopping and errands for after you have slept.',
        ru: 'Магазины и дела оставьте на то время, когда выспитесь.',
      },
    ],
    basis: {
      en: 'Based on NIOSH training for night nurses. It was written for shift workers in general and was not tested in people with back pain.',
      ru: 'Основано на учебных материалах NIOSH для медсестёр ночной смены. Они написаны для всех, кто работает посменно, и у людей с болью в спине не проверялись.',
    },
    grade: 'mixed',
    refs: ['niosh-shift'],
  },
  {
    id: 'wind-down',
    title: { en: 'Winding down', ru: 'Как успокоиться после смены' },
    lead: {
      en: 'Give yourself 30 to 45 minutes between work and bed, and do the same few things each time.',
      ru: 'Оставьте между работой и сном 30-45 минут и каждый раз делайте одно и то же.',
    },
    points: [
      {
        en: 'Write down anything unfinished, then close the laptop until your next shift.',
        ru: 'Запишите незаконченные дела и закройте ноутбук до следующей смены.',
      },
      {
        en: 'Do five minutes of easy movement lying down, such as knee rocks and pelvic tilts.',
        ru: 'Пять минут подвигайтесь лёжа: спокойно покачайте коленями, сделайте наклоны таза.',
      },
      {
        en: 'Finish with slow belly breathing or by relaxing one muscle group at a time.',
        ru: 'В конце медленно подышите животом или по очереди расслабьте разные группы мышц.',
      },
      {
        en: 'If sleep does not come, get up, sit somewhere dim, and go back to bed when you feel sleepy.',
        ru: 'Если сон не идёт, встаньте, посидите при слабом свете и вернитесь в постель, когда захочется спать.',
      },
    ],
    basis: {
      en: 'General sleep advice. We found no trial of a wind-down routine for night workers with back pain.',
      ru: 'Общие советы по сну. Исследований о подготовке ко сну у людей с болью в спине, которые работают ночью, мы не нашли.',
    },
    grade: 'insufficient',
    refs: ['niosh-shift'],
  },
  {
    id: 'darkness',
    title: { en: 'A dark bedroom', ru: 'Тёмная спальня' },
    lead: {
      en: 'Make the room dark enough that you cannot tell whether it is day outside.',
      ru: 'Затемните комнату так, чтобы было непонятно, день за окном или ночь.',
    },
    points: [
      {
        en: 'Use blackout curtains or blinds. Fix the gaps at the sides, where most light gets in.',
        ru: 'Повесьте плотные шторы или светонепроницаемые жалюзи. Закройте щели по бокам, через них проходит больше всего света.',
      },
      {
        en: 'An eye mask costs little and does the job when you travel.',
        ru: 'Маска для сна стоит недорого и выручает в поездках.',
      },
      {
        en: 'Cover small lights from chargers and screens.',
        ru: 'Прикройте огоньки зарядок и экранов.',
      },
      {
        en: 'If you get up to use the toilet, use a dim red or warm night light.',
        ru: 'Если встаёте в туалет, пользуйтесь слабым красным или тёплым ночником.',
      },
    ],
    basis: {
      en: 'Standard NIOSH advice for day sleepers. The link to back pain is indirect: better sleep and less pain tend to go together.',
      ru: 'Обычный совет NIOSH для тех, кто спит днём. Связь с болью в спине косвенная: хороший сон и меньшая боль часто идут вместе.',
    },
    grade: 'mixed',
    refs: ['niosh-shift', 'sleep-backpain-2020'],
  },
  {
    id: 'noise',
    title: { en: 'Noise', ru: 'Шум' },
    lead: {
      en: 'You sleep while everybody else is awake, so plan for noise before it wakes you.',
      ru: 'Вы спите, когда остальные бодрствуют, поэтому подумайте о шуме заранее.',
    },
    points: [
      {
        en: 'Try soft earplugs, a fan, or steady background sound.',
        ru: 'Попробуйте мягкие беруши, вентилятор или ровный фоновый звук.',
      },
      {
        en: 'Set the phone to silent and let calls through only from two or three people.',
        ru: 'Включите на телефоне беззвучный режим и разрешите звонки только от двух-трёх человек.',
      },
      {
        en: 'Tell your family the exact hours you sleep and ask for quiet near the bedroom.',
        ru: 'Назовите близким точные часы своего сна и попросите не шуметь рядом со спальней.',
      },
      {
        en: 'Ask couriers and guests to come in the afternoon.',
        ru: 'Просите курьеров и гостей приходить во второй половине дня.',
      },
    ],
    basis: {
      en: 'NIOSH advice for shift workers, with no trial in back pain.',
      ru: 'Советы NIOSH для работающих посменно, при боли в спине не проверялись.',
    },
    grade: 'mixed',
    refs: ['niosh-shift'],
  },
  {
    id: 'temperature',
    title: { en: 'Temperature', ru: 'Температура' },
    lead: {
      en: 'Keep the room a little cool and use covers to stay comfortable.',
      ru: 'Пусть в комнате будет немного прохладно, а тепло даст одеяло.',
    },
    points: [
      {
        en: 'Day sleep runs into the warmest hours, so close the curtains before the sun reaches the window.',
        ru: 'Дневной сон приходится на самые тёплые часы, поэтому закройте шторы до того, как солнце дойдёт до окна.',
      },
      {
        en: 'In hot weather, a fan and light bedding help. Point the fan past you if a draught makes you tense up.',
        ru: 'В жару помогают вентилятор и лёгкое постельное бельё. Если от потока воздуха вы напрягаетесь, направьте его мимо себя.',
      },
      {
        en: 'If your back feels better warm, use a heat pack before bed. Take it off before you fall asleep to avoid a burn.',
        ru: 'Если спине приятнее в тепле, приложите грелку перед сном. Уберите её до того, как уснёте, чтобы не получить ожог.',
      },
    ],
    basis: {
      en: 'NIOSH suggests a cool room and says to follow your own comfort. No exact temperature is proven best for back pain.',
      ru: 'NIOSH советует прохладную комнату и предлагает ориентироваться на свои ощущения. Лучшая температура при боли в спине не установлена.',
    },
    grade: 'insufficient',
    refs: ['niosh-shift', 'cochrane-heat-2006'],
  },
  {
    id: 'consistency',
    title: { en: 'Same hours every work day', ru: 'Одни и те же часы' },
    lead: {
      en: 'Choose a sleep window you can keep six days a week, for example 4 AM to noon.',
      ru: 'Выберите часы сна, которых сможете придерживаться шесть дней в неделю, например с 4 утра до полудня.',
    },
    points: [
      {
        en: 'Plan for seven to eight hours of sleep. Night workers usually get less than day workers.',
        ru: 'Заложите на сон семь-восемь часов. Те, кто работает ночью, обычно спят меньше тех, кто работает днём.',
      },
      {
        en: 'Get most of your sleep before 2 PM, when the body still accepts it more easily.',
        ru: 'Постарайтесь выспаться до 14 часов, пока организму легче спать.',
      },
      {
        en: 'If the day is broken by an appointment, keep the first four or five hours the same and add a nap later.',
        ru: 'Если днём назначена встреча, сохраните первые четыре-пять часов сна, а позже доспите.',
      },
      {
        en: 'Compare your sleep and pain notes over a few weeks. A pattern is a clue, and it does not prove a cause.',
        ru: 'Через несколько недель сравните записи о сне и боли. Закономерность даёт подсказку, но причину не доказывает.',
      },
    ],
    basis: {
      en: 'Studies link night shifts and poor sleep with back pain, and worse sleep with slower recovery. They mostly show association. No trial has tested a fixed sleep window as a back pain treatment.',
      ru: 'Исследования связывают ночные смены и плохой сон с болью в спине, а плохой сон ещё и с более медленным восстановлением. В основном они говорят о связи и не доказывают причину. Постоянные часы сна как способ лечения боли в спине не проверялись.',
    },
    grade: 'mixed',
    refs: ['shiftwork-lbp-2023', 'sleep-backpain-2020', 'sleep-prognosis-2024', 'niosh-shift'],
  },
  {
    id: 'caffeine',
    title: { en: 'Caffeine timing', ru: 'Когда заканчивать с кофеином' },
    lead: {
      en: 'Have your last caffeine at least six hours before you plan to sleep. For a 4 AM bedtime, that is about 10 PM.',
      ru: 'Последний кофеин пейте не позже чем за шесть часов до сна. Если вы ложитесь в 4 утра, это около 22 часов.',
    },
    points: [
      {
        en: 'Coffee, black and green tea, cola, energy drinks and some painkillers all contain it.',
        ru: 'Кофеин есть в кофе, чёрном и зелёном чае, коле, энергетиках и некоторых обезболивающих.',
      },
      {
        en: 'Use it early in the shift, when it interferes least with your sleep.',
        ru: 'Лучше пить его в начале смены, тогда он меньше всего мешает сну.',
      },
      {
        en: 'For the late slump, try water, brighter light for a few minutes, or a short walk.',
        ru: 'Когда ближе к концу смены клонит в сон, попробуйте воду, несколько минут яркого света или короткую ходьбу.',
      },
      {
        en: 'If you sleep badly even with a six hour gap, move the last cup earlier. People clear caffeine at very different speeds.',
        ru: 'Если и при шестичасовом перерыве спится плохо, перенесите последнюю чашку на более раннее время. У разных людей кофеин выводится с очень разной скоростью.',
      },
    ],
    basis: {
      en: 'A lab study of 12 healthy sleepers found that a large dose taken six hours before bed cut measured sleep by about an hour. It was small and did not include night workers or people with back pain.',
      ru: 'В лабораторном исследовании с 12 здоровыми участниками большая доза за шесть часов до сна сократила измеренный сон примерно на час. Участников было мало, работающих ночью и людей с болью в спине среди них не было.',
    },
    grade: 'moderate',
    refs: ['drake-caffeine-2013'],
  },
  {
    id: 'late-food',
    title: { en: 'Food late in the shift', ru: 'Еда в конце смены' },
    lead: {
      en: 'Eat your main meal in the first half of the shift and keep the last hours light.',
      ru: 'Плотно поешьте в первой половине смены, а в последние часы ограничьтесь лёгкой едой.',
    },
    points: [
      {
        en: 'If you are hungry before bed, have something small with a little protein, such as yoghurt or cereal with milk.',
        ru: 'Если перед сном хочется есть, съешьте немного чего-нибудь с белком, например йогурт или хлопья с молоком.',
      },
      {
        en: 'Heavy, fried or very spicy food close to bed can bring heartburn once you lie down.',
        ru: 'После тяжёлой, жареной или очень острой еды перед сном лёжа может начаться изжога.',
      },
      {
        en: 'Drink enough through the evening and ease off in the last hour, so that you wake less for the toilet.',
        ru: 'Пейте достаточно в течение вечера и меньше в последний час, чтобы реже вставать в туалет.',
      },
      {
        en: 'If constipation makes you strain, more fibre, fluids and walking can help. Straining often hurts a sore back.',
        ru: 'Если из-за запора приходится тужиться, помогают клетчатка, вода и ходьба. При натуживании больная спина часто даёт о себе знать.',
      },
    ],
    basis: {
      en: 'The small snack comes from NIOSH advice for night nurses. The rest is general comfort advice. No food or meal time is shown to heal a disc.',
      ru: 'Небольшой перекус рекомендует NIOSH для медсестёр ночной смены. Остальное относится к общим советам для удобства. Продуктов или режима питания, которые лечат диск, не найдено.',
    },
    grade: 'insufficient',
    refs: ['niosh-shift', 'hoffmann-2025'],
  },
  {
    id: 'positions',
    title: { en: 'Sleep positions', ru: 'Позы для сна' },
    lead: {
      en: 'Sleep in the position in which your leg is quietest and you wake up least.',
      ru: 'Спите в той позе, в которой нога беспокоит меньше всего и вы реже просыпаетесь.',
    },
    points: [
      {
        en: 'On your side with knees slightly bent is a good first try. Either side is fine if it feels right.',
        ru: 'Для начала попробуйте лечь на бок, слегка согнув ноги. Подойдёт любой бок, на котором удобно.',
      },
      {
        en: 'On your back, support under the knees can ease a tight lower back.',
        ru: 'Если вы спите на спине, опора под коленями может снять напряжение в пояснице.',
      },
      {
        en: 'On your front is also allowed. If your neck or back complains, put a thin pillow under your belly or turn partly onto your side.',
        ru: 'Спать на животе тоже можно. Если беспокоит шея или спина, подложите под живот тонкую подушку или повернитесь немного набок.',
      },
      {
        en: 'You will move in your sleep, and that is healthy. You do not need to hold a position all night.',
        ru: 'Во сне вы будете ворочаться, и это нормально. Держать одну позу всю ночь не нужно.',
      },
    ],
    basis: {
      en: 'A 2019 review found only four usable studies. Side sleeping looked slightly better for the spine, and the authors said the evidence was too weak to be sure. Treat this as comfort-based.',
      ru: 'В обзоре 2019 года нашлось всего четыре подходящих исследования. Сон на боку выглядел немного лучше для спины, но авторы сами отметили, что данных мало. Ориентируйтесь на своё удобство.',
    },
    grade: 'insufficient',
    refs: ['cary-2019'],
  },
  {
    id: 'pillows',
    title: { en: 'Pillow placement', ru: 'Куда положить подушки' },
    lead: {
      en: 'Use pillows to fill the gaps where your body has no support.',
      ru: 'Подкладывайте подушки туда, где телу не хватает опоры.',
    },
    points: [
      {
        en: 'On your side, put a pillow between your knees, long enough to support the ankle too.',
        ru: 'На боку положите подушку между коленями. Лучше такую, чтобы на ней лежала и стопа.',
      },
      {
        en: 'On your back, slide a pillow or a rolled blanket under your knees.',
        ru: 'На спине подложите под колени подушку или свёрнутое одеяло.',
      },
      {
        en: 'Choose a head pillow that keeps your neck roughly in line with your chest, so it tips neither up nor down.',
        ru: 'Подушку под голову выбирайте так, чтобы шея продолжала линию груди и не задиралась ни вверх, ни вниз.',
      },
      {
        en: 'Test one change for three or four nights before you judge it.',
        ru: 'Проверяйте по одному изменению за раз: дайте себе три-четыре ночи, прежде чем делать выводы.',
      },
    ],
    basis: {
      en: 'Comfort-based. We did not find a trial of knee pillows for back pain. They are cheap and easy to try.',
      ru: 'Это вопрос удобства. Исследований о подушках под колени или между ними при боли в спине мы не нашли. Попробовать просто и недорого.',
    },
    grade: 'insufficient',
    refs: [],
  },
  {
    id: 'mattress',
    title: { en: 'Mattress', ru: 'Матрас' },
    lead: {
      en: 'Keep a mattress that lets you sleep. If it sags or you sleep better elsewhere, look for a medium-firm one.',
      ru: 'Если на вашем матрасе хорошо спится, оставьте его. Если он продавлен или в других местах вам спится лучше, присмотритесь к матрасу средней жёсткости.',
    },
    points: [
      {
        en: 'Very hard is not better for the back. In the best-known trial, medium-firm did better than firm.',
        ru: 'Очень жёсткий матрас не полезнее для спины. В самом известном исследовании средняя жёсткость дала лучший результат, чем высокая.',
      },
      {
        en: 'Before you buy, try a folded blanket or a thin topper on a hard bed, or a board under a sagging one.',
        ru: 'Прежде чем покупать новый, положите на жёсткую кровать сложенное одеяло или тонкий наматрасник, а под продавленный матрас доску.',
      },
      {
        en: 'If you sleep on a floor mattress, add a second layer when your hip or shoulder goes numb.',
        ru: 'Если вы спите на матрасе на полу и немеет бедро или плечо, добавьте второй слой.',
      },
      {
        en: 'Ask about a return period, because a few minutes in a shop tells you little.',
        ru: 'Узнайте, можно ли вернуть матрас: за несколько минут в магазине много не поймёшь.',
      },
    ],
    basis: {
      en: 'One double-blind trial of 313 adults with long-lasting back pain, over 90 days. People with pain going down the leg were not included, so it may not fit you exactly.',
      ru: 'Одно двойное слепое исследование: 313 взрослых с длительной болью в спине, 90 дней наблюдения. Людей с болью, отдающей в ногу, в него не включали, поэтому к вам оно может подходить не полностью.',
    },
    grade: 'insufficient',
    refs: ['kovacs-mattress-2003'],
  },
  {
    id: 'waking-stiff',
    title: { en: 'Waking up stiff', ru: 'Если спина затекла после сна' },
    lead: {
      en: 'Give your back 20 to 30 minutes to warm up before you ask much of it.',
      ru: 'Дайте спине 20-30 минут, чтобы разогреться, прежде чем её нагружать.',
    },
    points: [
      {
        en: 'Move a little while still in bed: pelvic tilts, knee rocks, a few deep breaths.',
        ru: 'Немного подвигайтесь ещё в постели: наклоны таза, покачивания коленями, несколько глубоких вдохов.',
      },
      {
        en: 'Get up by rolling onto your side and pushing up with your arms.',
        ru: 'Вставайте через бок, помогая себе руками.',
      },
      {
        en: 'Put on socks and shoes sitting down for now. Leave heavy lifting and deep forward bends for later in your day.',
        ru: 'Носки и обувь пока надевайте сидя. Тяжести и глубокие наклоны вперёд отложите на более позднее время.',
      },
      {
        en: 'A warm shower and a slow walk around the flat often help more than lying longer.',
        ru: 'Тёплый душ и медленная ходьба по квартире часто помогают лучше, чем ещё полчаса в постели.',
      },
      {
        en: 'Tell your clinician if stiffness lasts more than an hour most days or if pain wakes you in the second half of your sleep. Other conditions can cause that.',
        ru: 'Скажите врачу, если скованность почти каждый день держится дольше часа или боль будит вас во второй половине сна. Так проявляются и другие заболевания.',
      },
    ],
    basis: {
      en: 'In one trial of 85 people with long-lasting back pain, learning to limit bending in the first hours of the day reduced pain. It is old, and we read only its abstract. The other tips are comfort-based.',
      ru: 'В одном исследовании с 85 участниками с длительной болью в спине стало легче тем, кто научился меньше наклоняться в первые часы после сна. Исследование старое, мы прочитали только аннотацию. Остальные советы даны ради удобства.',
    },
    grade: 'mixed',
    refs: ['snook-1998'],
  },
  {
    id: 'sunday',
    title: { en: 'Sunday and other days off', ru: 'Воскресенье и другие выходные' },
    lead: {
      en: 'Keep part of your usual sleep hours on days off, so that Monday does not feel like a new time zone.',
      ru: 'В выходные сохраняйте часть привычных часов сна, чтобы в понедельник не чувствовать себя как после перелёта.',
    },
    points: [
      {
        en: 'A workable compromise is to go to bed around 3 or 4 AM and get up around noon.',
        ru: 'Удобный компромисс: ложиться около 3 или 4 часов ночи и вставать около полудня.',
      },
      {
        en: 'If family plans start early, wake for them and take a short nap in the afternoon.',
        ru: 'Если семейные дела начинаются рано, встаньте к ним и немного поспите днём.',
      },
      {
        en: 'Use the free daylight for a longer walk.',
        ru: 'Воспользуйтесь дневным светом и погуляйте подольше.',
      },
      {
        en: 'Do not try to make up for the whole week in one very long sleep. Many people wake stiffer after it.',
        ru: 'Отоспаться за всю неделю одним очень длинным сном вряд ли получится. После него многие встают ещё более скованными.',
      },
    ],
    basis: {
      en: 'The compromise schedule comes from NIOSH. It has not been tested for back pain. The remark about stiffness reflects common experience.',
      ru: 'Компромиссный режим предлагает NIOSH. При боли в спине его не проверяли. Замечание о скованности основано на обычном опыте.',
    },
    grade: 'mixed',
    refs: ['niosh-shift'],
  },
  {
    id: 'naps-fatigue',
    title: { en: 'Naps, tiredness and driving', ru: 'Дневной сон, усталость и руль' },
    lead: {
      en: 'Never drive when you are fighting sleep. A lift, a taxi or a 20 minute nap first is the better plan.',
      ru: 'Не садитесь за руль, если боретесь со сном. Лучше попросить подвезти, вызвать такси или сначала поспать 20 минут.',
    },
    points: [
      {
        en: 'Heavy eyelids, missed turns, drifting in the lane or no memory of the last few kilometres mean you should stop.',
        ru: 'Если веки тяжелеют, вы пропустили поворот, машину уводит с полосы или вы не помните последние километры, пора остановиться.',
      },
      {
        en: 'Park somewhere safe and sleep for 15 to 20 minutes. Coffee just before the nap starts working at about the time you wake, although it will delay your main sleep.',
        ru: 'Остановитесь в безопасном месте и поспите 15-20 минут. Кофе, выпитый прямо перед этим, подействует примерно к пробуждению, но основной сон после него начнётся позже.',
      },
      {
        en: 'An open window and loud music do not keep a sleepy driver safe. Crashes often happen in the last kilometres before home.',
        ru: 'Открытое окно и громкая музыка сонного водителя не спасают. Аварии часто происходят на последних километрах перед домом.',
      },
      {
        en: 'For a planned nap before a shift, set an alarm for 15 to 30 minutes, or sleep about 90 minutes. Waking in between can leave you groggy.',
        ru: 'Если вы хотите поспать перед сменой, поставьте будильник на 15-30 минут или спите около 90. Если проснуться посередине, придётся долго приходить в себя.',
      },
      {
        en: 'Medicines that cause drowsiness, including muscle relaxants and some nerve pain drugs, make driving after a night shift riskier. Ask your doctor or pharmacist.',
        ru: 'Лекарства, от которых клонит в сон, в том числе миорелаксанты и некоторые средства от невропатической боли, делают поездку после ночной смены опаснее. Спросите врача или фармацевта.',
      },
    ],
    basis: {
      en: 'NIOSH training for shift workers covers drowsy driving, nap length and what does not work. This is about road safety, separate from back pain.',
      ru: 'Учебные материалы NIOSH для работающих посменно описывают сонливость за рулём, длину короткого сна и то, что не помогает. Речь здесь о безопасности на дороге, к боли в спине это прямо не относится.',
    },
    grade: 'moderate',
    refs: ['niosh-shift'],
  },
];

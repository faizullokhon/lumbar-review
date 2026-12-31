import type { T } from './types';

export type RoutinePeriod =
  | 'after-waking' | 'before-work' | 'start' | 'during' | 'meal'
  | 'middle' | 'final' | 'after-work' | 'before-sleep' | 'day-off';
export type RoutineAnchor = 'wake' | 'shiftStart' | 'shiftEnd' | 'sleep';
export type RoutineKind =
  | 'move' | 'walk' | 'mobility' | 'meal' | 'water' | 'desk'
  | 'checkin' | 'winddown' | 'exercise' | 'light';

export interface RoutineTemplate {
  id: string;
  period: RoutinePeriod;
  title: T;
  detail: T;
  why: T;
  offsetMin: number;          // minutes from the anchor; negative means before it
  anchor: RoutineAnchor;
  durationMin: number;
  kind: RoutineKind;
  refs: string[];
  exerciseIds: string[];
}

/* Offsets fit a 10 hour shift with sleep starting about an hour after it ends.
   The times are practical spacing. Where a source gives a number, refs name it. */
export const routineTemplates: RoutineTemplate[] = [
  // After waking
  {
    id: 'wake-get-up',
    period: 'after-waking',
    title: { en: 'Get up in stages', ru: 'Вставайте постепенно' },
    detail: {
      en: 'Roll onto your side, lower your legs, and push up with your arms. Sit on the edge of the bed for a few breaths before you stand.',
      ru: 'Повернитесь на бок, спустите ноги и поднимитесь, опираясь на руки. Посидите на краю кровати несколько вдохов, потом вставайте.',
    },
    why: {
      en: 'Many backs feel stiffest right after sleep. This way of getting up is comfort-based, with no trial behind it.',
      ru: 'Сразу после сна спина у многих самая скованная. Такой способ вставать выбран ради удобства, исследований именно о нём нет.',
    },
    offsetMin: 0, anchor: 'wake', durationMin: 2, kind: 'move',
    refs: [], exerciseIds: ['log-roll'],
  },
  {
    id: 'wake-light-water',
    period: 'after-waking',
    title: { en: 'Open the curtains and drink some water', ru: 'Откройте шторы и выпейте воды' },
    detail: {
      en: 'Let daylight in, or step outside for a few minutes. Have a glass of water while you walk around the room.',
      ru: 'Впустите дневной свет или выйдите на несколько минут на улицу. Выпейте стакан воды и немного походите по комнате.',
    },
    why: {
      en: 'Light tells your body that its day has started, even when that day begins around noon. The water is a simple habit and has no proven effect on discs.',
      ru: 'Свет подсказывает организму, что его день начался, даже если на часах полдень. Вода здесь просто полезная привычка, влияние на диски не доказано.',
    },
    offsetMin: 5, anchor: 'wake', durationMin: 10, kind: 'light',
    refs: ['niosh-shift'], exerciseIds: [],
  },
  {
    id: 'wake-checkin',
    period: 'after-waking',
    title: { en: 'Log how you woke up', ru: 'Отметьте, как вы проснулись' },
    detail: {
      en: 'Rate back pain and leg pain separately from 0 to 10. Add how long you slept and whether anything feels new, such as numbness or weakness.',
      ru: 'Оцените боль в спине и боль в ноге по отдельности, от 0 до 10. Отметьте, сколько вы спали и нет ли чего-то нового, например онемения или слабости.',
    },
    why: {
      en: 'The morning after is the best time to judge how yesterday went. Leg symptoms and sleep tell you more than one bad moment during the day.',
      ru: 'Утром лучше всего видно, как организм перенёс вчерашний день. Симптомы в ноге и сон говорят больше, чем один неудачный момент в течение дня.',
    },
    offsetMin: 15, anchor: 'wake', durationMin: 2, kind: 'checkin',
    refs: ['sleep-prognosis-2024'], exerciseIds: [],
  },
  {
    id: 'wake-mobility',
    period: 'after-waking',
    title: { en: 'Loosen up gently', ru: 'Мягко разомнитесь' },
    detail: {
      en: 'Do a few slow pelvic tilts, knee rocks and cat-camels. Stay in the easy part of the movement and leave deep stretches for later.',
      ru: 'Сделайте несколько медленных наклонов таза, покачиваний коленями и движений «кошка». Двигайтесь в лёгкой части амплитуды, глубокую растяжку оставьте на потом.',
    },
    why: {
      en: 'Easy movement usually takes the edge off stiffness. In one small trial, people with long-lasting back pain did better when they held back on deep bending early in their day.',
      ru: 'Лёгкие движения обычно уменьшают скованность. В одном небольшом исследовании людям с давней болью в спине стало легче, когда они избегали глубоких наклонов в первые часы после сна.',
    },
    offsetMin: 25, anchor: 'wake', durationMin: 6, kind: 'mobility',
    refs: ['snook-1998'], exerciseIds: ['pelvic-tilt', 'knee-rocks', 'cat-camel'],
  },
  {
    id: 'wake-first-meal',
    period: 'after-waking',
    title: { en: 'Eat your first meal', ru: 'Первый приём пищи' },
    detail: {
      en: 'Have a proper meal with some protein, whole grains or vegetables. This is your breakfast, whatever the clock says.',
      ru: 'Поешьте как следует: белок, цельные крупы, овощи. Это ваш завтрак, что бы ни показывали часы.',
    },
    why: {
      en: 'A regular first meal makes the long evening easier. No diet has been shown to heal discs.',
      ru: 'Когда первая еда бывает в одно и то же время, длинный вечер даётся легче. Диеты, которая лечит диски, не найдено.',
    },
    offsetMin: 45, anchor: 'wake', durationMin: 25, kind: 'meal',
    refs: ['hoffmann-2025'], exerciseIds: [],
  },

  // Before work
  {
    id: 'before-exercise',
    period: 'before-work',
    title: { en: 'Do your exercise block', ru: 'Выполните основную тренировку' },
    detail: {
      en: 'Pick two or three exercises from your plan and do them without rushing. Three or four days a week is enough. On other days, use this time to rest.',
      ru: 'Выберите два-три упражнения из своего плана и сделайте их без спешки. Трёх-четырёх дней в неделю достаточно. В остальные дни отдыхайте в это время.',
    },
    why: {
      en: 'Exercise has the best support for long-lasting back pain. It works through regular practice, so a slot before the shift is easier to protect than one after it.',
      ru: 'При длительной боли в спине лучше всего изучены именно упражнения. Они помогают при регулярных занятиях, а время до смены легче сохранить, чем время после неё.',
    },
    offsetMin: -180, anchor: 'shiftStart', durationMin: 20, kind: 'exercise',
    refs: ['hayden-2021', 'who-lbp-2023'], exerciseIds: ['curl-up', 'side-plank-knees', 'bird-dog', 'glute-bridge'],
  },
  {
    id: 'before-walk',
    period: 'before-work',
    title: { en: 'Take your main walk', ru: 'Пройдитесь подольше' },
    detail: {
      en: 'Walk at a pace that lets you talk. Start with a length you already manage and add a few minutes each week while your leg stays settled.',
      ru: 'Идите в темпе, при котором можно разговаривать. Начните с того времени, которое уже даётся спокойно, и прибавляйте по несколько минут в неделю, пока нога не беспокоит.',
    },
    why: {
      en: 'In a large trial, people who had recovered from back pain went longer without a new episode when they built up a walking habit. Daylight before an evening shift is a bonus.',
      ru: 'В крупном исследовании у людей, которые уже оправились от боли в спине, привычка ходить отодвигала новый эпизод. Дневной свет перед вечерней сменой тоже кстати.',
    },
    offsetMin: -120, anchor: 'shiftStart', durationMin: 25, kind: 'walk',
    refs: ['walkback-lancet', 'walkback-2024'], exerciseIds: ['graded-walk'],
  },
  {
    id: 'before-pack-food',
    period: 'before-work',
    title: { en: 'Pack your food and water', ru: 'Соберите еду и воду' },
    detail: {
      en: 'Pack one main meal, one light snack for late in the shift, and a bottle of water.',
      ru: 'Возьмите основную еду, лёгкий перекус на вторую половину смены и бутылку воды.',
    },
    why: {
      en: 'Choices are harder at midnight when you are tired and little is open. This is practical planning.',
      ru: 'В полночь, когда вы устали и почти всё закрыто, выбирать труднее. Это просто удобная подготовка.',
    },
    offsetMin: -60, anchor: 'shiftStart', durationMin: 10, kind: 'meal',
    refs: [], exerciseIds: [],
  },

  // Start of the shift
  {
    id: 'start-desk-setup',
    period: 'start',
    title: { en: 'Set up your desk', ru: 'Настройте рабочее место' },
    detail: {
      en: 'Feet supported, back against the backrest, screen in front of you, mouse close. Give it one minute, then start working.',
      ru: 'Стопы на опоре, спина касается спинки кресла, экран прямо перед вами, мышь рядом. Потратьте на это минуту и начинайте работать.',
    },
    why: {
      en: 'A comfortable starting position saves you from adjusting all evening. It is a comfort step, so change anything that does not suit you.',
      ru: 'Если сразу сесть удобно, не придётся поправлять всё целый вечер. Это вопрос комфорта, поэтому меняйте всё, что вам не подходит.',
    },
    offsetMin: 0, anchor: 'shiftStart', durationMin: 3, kind: 'desk',
    refs: ['hse-dse'], exerciseIds: ['desk-reset'],
  },
  {
    id: 'start-plan-breaks',
    period: 'start',
    title: { en: 'Fill your bottle and place your breaks', ru: 'Наберите воды и наметьте паузы' },
    detail: {
      en: 'Look at tonight’s calls and handovers. Mark where a two minute break fits about every half hour, and pick one call you can take on your feet.',
      ru: 'Посмотрите, какие сегодня звонки и передачи дел. Отметьте, где примерно раз в полчаса поместится пауза на две минуты, и выберите один звонок, который можно провести стоя.',
    },
    why: {
      en: 'Breaks survive a busy night when they already have a place. The two to three minutes every half hour comes from office research.',
      ru: 'В загруженную ночь остаются только те паузы, которым заранее нашли место. Две-три минуты каждые полчаса взяты из исследований офисной работы.',
    },
    offsetMin: 10, anchor: 'shiftStart', durationMin: 3, kind: 'water',
    refs: ['radwan-2022'], exerciseIds: [],
  },

  // During the shift
  {
    id: 'during-first-break',
    period: 'during',
    title: { en: 'Stand up for the first break', ru: 'Первая пауза: встаньте' },
    detail: {
      en: 'Stand, take a few steps, and do five easy back bends if they feel good. Repeat a short break like this about every half hour.',
      ru: 'Встаньте, сделайте несколько шагов и, если это приятно, пять лёгких прогибов назад. Повторяйте такую короткую паузу примерно раз в полчаса.',
    },
    why: {
      en: 'Among break routines tested in offices, active ones with a change of posture had the better support for easing discomfort.',
      ru: 'Из всех вариантов пауз, проверенных в офисах, лучше всего уменьшали дискомфорт активные, со сменой позы.',
    },
    offsetMin: 40, anchor: 'shiftStart', durationMin: 2, kind: 'move',
    refs: ['waongenngarm-2018', 'radwan-2022'], exerciseIds: ['desk-reset', 'standing-extension'],
  },
  {
    id: 'during-calf-water',
    period: 'during',
    title: { en: 'Refill your water on foot', ru: 'Сходите за водой' },
    detail: {
      en: 'Walk to the water, do ten slow calf raises while the bottle fills, and walk back the longer way.',
      ru: 'Дойдите до воды, сделайте десять медленных подъёмов на носки, пока набирается бутылка, и вернитесь дорогой подлиннее.',
    },
    why: {
      en: 'An errand turns into movement without costing work time.',
      ru: 'Обычное дело превращается в движение и почти не отнимает рабочее время.',
    },
    offsetMin: 90, anchor: 'shiftStart', durationMin: 3, kind: 'water',
    refs: ['radwan-2022'], exerciseIds: ['calf-raise'],
  },
  {
    id: 'during-hinge',
    period: 'during',
    title: { en: 'Move your hips', ru: 'Разомните таз и ноги' },
    detail: {
      en: 'Do eight sit-to-stands from your chair, or eight slow hip hinges beside the desk.',
      ru: 'Восемь раз встаньте со стула и сядьте или сделайте восемь медленных наклонов в тазобедренных суставах рядом со столом.',
    },
    why: {
      en: 'Your hips and legs have been still for a while, and these moves look ordinary in an office. No trial has tested this exact pair.',
      ru: 'Ноги и таз давно без движения, а эти упражнения в офисе не бросаются в глаза. Именно такое сочетание никто не проверял.',
    },
    offsetMin: 140, anchor: 'shiftStart', durationMin: 2, kind: 'move',
    refs: ['waongenngarm-2018'], exerciseIds: ['sit-to-stand', 'hip-hinge'],
  },
  {
    id: 'during-walking-call',
    period: 'during',
    title: { en: 'Take one call on your feet', ru: 'Проведите один звонок стоя' },
    detail: {
      en: 'Choose a call without screen sharing. Stand or walk slowly while you talk, and sit down again when you have had enough.',
      ru: 'Выберите звонок, где не нужен экран. Говорите стоя или медленно прохаживаясь. Когда захочется, садитесь снова.',
    },
    why: {
      en: 'Changing between sitting and standing helps more than either one alone. Standing still for more than half an hour can also bring on back discomfort.',
      ru: 'Чередовать работу сидя и стоя полезнее, чем выбирать что-то одно. Если стоять неподвижно дольше получаса, спина тоже может заныть.',
    },
    offsetMin: 190, anchor: 'shiftStart', durationMin: 10, kind: 'walk',
    refs: ['standing-2022', 'sitstand-2018'], exerciseIds: [],
  },

  // Meal
  {
    id: 'meal-main',
    period: 'meal',
    title: { en: 'Eat away from your desk', ru: 'Поешьте не за рабочим столом' },
    detail: {
      en: 'Make this the main meal of the shift. Sit somewhere else, or stand for part of it.',
      ru: 'Пусть это будет главная еда за смену. Сядьте в другом месте или часть времени постойте.',
    },
    why: {
      en: 'You get a real pause, and a heavy meal ends up well before bedtime. This is practical advice.',
      ru: 'Получается настоящая пауза, а плотная еда оказывается задолго до сна. Это практический совет.',
    },
    offsetMin: 240, anchor: 'shiftStart', durationMin: 25, kind: 'meal',
    refs: ['niosh-shift'], exerciseIds: [],
  },
  {
    id: 'meal-walk',
    period: 'meal',
    title: { en: 'Walk for ten minutes', ru: 'Пройдитесь десять минут' },
    detail: {
      en: 'Go outside if it is safe and pleasant, or use a corridor. Keep the pace easy.',
      ru: 'Выйдите на улицу, если там безопасно и приятно, или пройдитесь по коридору. Темп спокойный.',
    },
    why: {
      en: 'Ten minutes here counts towards your walking for the day.',
      ru: 'Эти десять минут идут в счёт вашей ходьбы за день.',
    },
    offsetMin: 265, anchor: 'shiftStart', durationMin: 10, kind: 'walk',
    refs: ['who-activity-2020'], exerciseIds: ['graded-walk'],
  },

  // Middle of the shift
  {
    id: 'middle-last-caffeine',
    period: 'middle',
    title: { en: 'Finish your last coffee or tea', ru: 'Допейте последний кофе или чай' },
    detail: {
      en: 'From now on choose water, herbal tea or something else without caffeine. Cola and energy drinks count too.',
      ru: 'С этого времени выбирайте воду, травяной чай или другой напиток без кофеина. Кола и энергетики тоже считаются.',
    },
    why: {
      en: 'In a small lab study, a large dose of caffeine taken six hours before bed still cut sleep by about an hour.',
      ru: 'В небольшом лабораторном исследовании большая доза кофеина за шесть часов до сна всё ещё отнимала примерно час сна.',
    },
    offsetMin: -360, anchor: 'sleep', durationMin: 2, kind: 'water',
    refs: ['drake-caffeine-2013'], exerciseIds: [],
  },
  {
    id: 'middle-mobility',
    period: 'middle',
    title: { en: 'Open up your hips and chest', ru: 'Растяните бёдра и раскройте грудную клетку' },
    detail: {
      en: 'Do one gentle hip flexor stretch on each side, then a chest opener in a doorway. Breathe normally.',
      ru: 'Один раз мягко растяните сгибатели бедра с каждой стороны, затем раскройте грудную клетку в дверном проёме. Дышите свободно.',
    },
    why: {
      en: 'These undo hours in one shape and usually feel good. They are comfort-based, and nobody has shown that they change a disc.',
      ru: 'После нескольких часов в одной позе это обычно приятно. Это делается ради комфорта, влияния на диск никто не показал.',
    },
    offsetMin: 330, anchor: 'shiftStart', durationMin: 4, kind: 'mobility',
    refs: ['waongenngarm-2018'], exerciseIds: ['hip-flexor-stretch', 'chest-opener'],
  },
  {
    id: 'middle-switch-position',
    period: 'middle',
    title: { en: 'Change your working position', ru: 'Смените рабочую позу' },
    detail: {
      en: 'Raise the desk if you can, or work standing at a counter for up to 30 minutes. No sit-stand desk? Move the backrest a little and shift how you sit.',
      ru: 'Поднимите стол, если он регулируется, или поработайте стоя у высокой поверхности до 30 минут. Если такой возможности нет, немного измените наклон спинки и сядьте иначе.',
    },
    why: {
      en: 'Swapping positions reduced discomfort in some office studies, while the average effect on pain was small.',
      ru: 'В части офисных исследований смена позы уменьшала дискомфорт, хотя в среднем влияние на боль было небольшим.',
    },
    offsetMin: 375, anchor: 'shiftStart', durationMin: 2, kind: 'desk',
    refs: ['sitstand-2018', 'standing-2022'], exerciseIds: ['seated-tilt'],
  },
  {
    id: 'middle-corridor-walk',
    period: 'middle',
    title: { en: 'Walk before the last stretch', ru: 'Пройдитесь перед последней частью смены' },
    detail: {
      en: 'Take five minutes in the corridor. Use the stairs if they feel fine today.',
      ru: 'Пять минут походите по коридору. Если лестница сегодня даётся спокойно, пройдитесь и по ней.',
    },
    why: {
      en: 'Attention and posture both sag at this hour. A short walk wakes you up without more caffeine.',
      ru: 'В это время падает внимание, и сидеть ровно тоже труднее. Короткая ходьба бодрит без новой порции кофеина.',
    },
    offsetMin: 420, anchor: 'shiftStart', durationMin: 5, kind: 'walk',
    refs: ['radwan-2022'], exerciseIds: [],
  },

  // Final hours
  {
    id: 'final-light-snack',
    period: 'final',
    title: { en: 'Have a light snack if you are hungry', ru: 'Перекусите, если голодны' },
    detail: {
      en: 'Keep it small: yoghurt, fruit, nuts, or a simple sandwich. Skip it if you are not hungry.',
      ru: 'Пусть порция будет небольшой: йогурт, фрукт, орехи или простой бутерброд. Если есть не хочется, пропустите.',
    },
    why: {
      en: 'Going to bed very hungry or very full makes sleep harder for many people. Guidance for night nurses suggests a small meal.',
      ru: 'Многим трудно уснуть и на голодный желудок, и на слишком полный. В рекомендациях для медсестёр ночной смены советуют есть понемногу.',
    },
    offsetMin: -150, anchor: 'shiftEnd', durationMin: 10, kind: 'meal',
    refs: ['niosh-shift'], exerciseIds: [],
  },
  {
    id: 'final-dim-and-move',
    period: 'final',
    title: { en: 'Dim the light and stretch your legs', ru: 'Убавьте свет и разомните ноги' },
    detail: {
      en: 'Lower the screen brightness and turn off a bright lamp if you do not need it. Then stand and do a few back bends or calf raises.',
      ru: 'Уменьшите яркость экрана и выключите яркую лампу, если она не нужна. Потом встаньте и сделайте несколько прогибов назад или подъёмов на носки.',
    },
    why: {
      en: 'Less bright light late in a night shift can make it easier to sleep afterwards. If you feel very sleepy and still have to drive, keep the light on.',
      ru: 'Чем меньше яркого света в конце ночной смены, тем легче потом уснуть. Если вас сильно клонит в сон, а впереди дорога за рулём, свет лучше оставить.',
    },
    offsetMin: -90, anchor: 'shiftEnd', durationMin: 3, kind: 'light',
    refs: ['niosh-shift'], exerciseIds: ['standing-extension', 'calf-raise'],
  },
  {
    id: 'final-handover',
    period: 'final',
    title: { en: 'Close the shift and check how alert you are', ru: 'Завершите смену и проверьте, не засыпаете ли вы' },
    detail: {
      en: 'Write down the first task for next time, then log your back, leg and tiredness. If your eyes keep closing, get a lift or nap before you drive.',
      ru: 'Запишите первую задачу на следующий раз, затем отметьте спину, ногу и усталость. Если глаза закрываются, попросите вас подвезти или поспите, прежде чем садиться за руль.',
    },
    why: {
      en: 'A written list keeps work out of bed. Drowsy driving causes crashes, and many happen close to home.',
      ru: 'Когда дела записаны, их не приходится обдумывать в постели. Сонливость за рулём приводит к авариям, и часто это случается уже недалеко от дома.',
    },
    offsetMin: -15, anchor: 'shiftEnd', durationMin: 5, kind: 'checkin',
    refs: ['niosh-shift'], exerciseIds: [],
  },

  // After work
  {
    id: 'after-go-home',
    period: 'after-work',
    title: { en: 'Go straight home', ru: 'Отправляйтесь сразу домой' },
    detail: {
      en: 'Leave errands for after you sleep. If you sit for the whole trip, walk around for a minute or two when you arrive.',
      ru: 'Дела отложите до того, как выспитесь. Если вы всю дорогу сидели, походите минуту-две, когда приедете.',
    },
    why: {
      en: 'Sleep that starts soon after the shift tends to last longer, because daylight and noise have less time to interfere.',
      ru: 'Если лечь вскоре после смены, сон обычно получается длиннее: дневной свет и шум позже начинают мешать.',
    },
    offsetMin: 0, anchor: 'shiftEnd', durationMin: 20, kind: 'move',
    refs: ['niosh-shift'], exerciseIds: [],
  },

  // Before sleep
  {
    id: 'sleep-dim-home',
    period: 'before-sleep',
    title: { en: 'Keep the house dim', ru: 'Оставьте дома приглушённый свет' },
    detail: {
      en: 'Use one small lamp. Put the phone on silent and leave it away from the bed. Close the blackout curtains before you lie down.',
      ru: 'Включите одну небольшую лампу. Поставьте телефон на беззвучный режим и положите подальше от кровати. Закройте плотные шторы до того, как ляжете.',
    },
    why: {
      en: 'Darkness helps your body accept that it is night. This is general advice for shift workers and was not tested for back pain.',
      ru: 'Темнота помогает организму поверить, что наступила ночь. Это общий совет для работающих посменно, при боли в спине его отдельно не проверяли.',
    },
    offsetMin: -35, anchor: 'sleep', durationMin: 5, kind: 'light',
    refs: ['niosh-shift'], exerciseIds: [],
  },
  {
    id: 'sleep-mobility',
    period: 'before-sleep',
    title: { en: 'Move slowly for five minutes', ru: 'Пять минут медленных движений' },
    detail: {
      en: 'Lie on your back and do easy knee rocks and pelvic tilts. Stop while it still feels pleasant.',
      ru: 'Лягте на спину и спокойно покачайте коленями, затем сделайте наклоны таза. Закончите, пока это ещё приятно.',
    },
    why: {
      en: 'It marks the end of the working day and eases stiffness from sitting. The effect on pain has not been tested.',
      ru: 'Так вы отмечаете конец рабочего дня и снимаете скованность после сидения. Влияние на боль не проверяли.',
    },
    offsetMin: -30, anchor: 'sleep', durationMin: 5, kind: 'mobility',
    refs: [], exerciseIds: ['knee-rocks', 'pelvic-tilt'],
  },
  {
    id: 'sleep-breathing',
    period: 'before-sleep',
    title: { en: 'Breathe and let go', ru: 'Подышите и расслабьтесь' },
    detail: {
      en: 'Spend a few minutes on slow belly breathing, then relax one part of the body at a time. Falling asleep halfway is a good result.',
      ru: 'Несколько минут медленно подышите животом, затем по очереди расслабьте каждую часть тела. Если уснёте на середине, это хороший результат.',
    },
    why: {
      en: 'A calm, repeated ending makes it easier to fall asleep. Poor sleep and back pain go together, so this time is worth protecting.',
      ru: 'Спокойное и привычное завершение дня помогает заснуть. Плохой сон и боль в спине часто идут рядом, поэтому это время стоит беречь.',
    },
    offsetMin: -20, anchor: 'sleep', durationMin: 12, kind: 'winddown',
    refs: ['sleep-backpain-2020', 'sleep-prognosis-2024'], exerciseIds: ['belly-breathing', 'relaxation'],
  },

  // Day off
  {
    id: 'off-long-walk',
    period: 'day-off',
    title: { en: 'Take a longer walk outside', ru: 'Погуляйте подольше' },
    detail: {
      en: 'Aim for 30 minutes or more if that already feels fine. Split it in two if your leg gets restless.',
      ru: 'Постарайтесь пройти 30 минут или больше, если это уже даётся спокойно. Если нога начинает беспокоить, разделите прогулку на две.',
    },
    why: {
      en: 'The walking trial built people up to about five walks a week of at least 30 minutes. A day off gives you room for one of them in daylight.',
      ru: 'В исследовании о ходьбе участники постепенно приходили примерно к пяти прогулкам в неделю, не короче 30 минут. В выходной одну из них легко провести при дневном свете.',
    },
    offsetMin: 90, anchor: 'wake', durationMin: 35, kind: 'walk',
    refs: ['walkback-lancet', 'walkback-2024'], exerciseIds: ['graded-walk'],
  },
  {
    id: 'off-relaxed-exercise',
    period: 'day-off',
    title: { en: 'Do an unhurried session, or rest', ru: 'Позанимайтесь без спешки или отдохните' },
    detail: {
      en: 'If you missed a session this week, do it now. If you did not, rest. Both keep you on track.',
      ru: 'Если на этой неделе вы пропустили занятие, проведите его сейчас. Если не пропускали, отдыхайте. Оба варианта годятся.',
    },
    why: {
      en: 'What counts is what you do over many weeks. One missed day changes very little.',
      ru: 'Важно то, что вы делаете неделя за неделей. Один пропущенный день почти ничего не меняет.',
    },
    offsetMin: 210, anchor: 'wake', durationMin: 25, kind: 'exercise',
    refs: ['hayden-2021'], exerciseIds: ['bird-dog', 'side-plank-knees', 'glute-bridge', 'hip-hinge'],
  },
  {
    id: 'off-keep-sleep-time',
    period: 'day-off',
    title: { en: 'Keep your sleep time close to normal', ru: 'Ложитесь примерно как обычно' },
    detail: {
      en: 'Start winding down about an hour before your usual bedtime. Going to bed a little earlier is fine if part of your usual sleep window stays the same.',
      ru: 'Начните готовиться ко сну примерно за час до обычного времени. Можно лечь чуть раньше, если часть привычных часов сна сохранится.',
    },
    why: {
      en: 'Shift work guidance suggests a compromise: stay up until about 3 or 4 AM on days off, so that your body does not have to change time zones every week.',
      ru: 'В рекомендациях для ночных смен предлагают компромисс: в выходные ложиться около 3 или 4 часов ночи, чтобы организм не менял часовой пояс каждую неделю.',
    },
    offsetMin: -60, anchor: 'sleep', durationMin: 40, kind: 'winddown',
    refs: ['niosh-shift'], exerciseIds: ['belly-breathing'],
  },
];

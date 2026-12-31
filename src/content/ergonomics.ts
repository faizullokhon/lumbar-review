import type { GuideTopic } from './types';

export const ergonomics: GuideTopic[] = [
  {
    id: 'chair-height',
    title: { en: 'Chair height', ru: 'Высота кресла' },
    lead: {
      en: 'Set the seat so that both feet rest flat and your thighs are supported.',
      ru: 'Отрегулируйте сиденье так, чтобы обе стопы стояли ровно, а бёдра лежали на сиденье.',
    },
    points: [
      {
        en: 'Start with knees at about a right angle and hips level with them or slightly higher.',
        ru: 'Для начала согните колени примерно под прямым углом, а таз расположите на одном уровне с ними или чуть выше.',
      },
      {
        en: 'If the desk is high and fixed, raise the chair to suit your arms and put something under your feet.',
        ru: 'Если стол высокий и не регулируется, поднимите кресло под удобное положение рук, а под стопы что-нибудь подставьте.',
      },
      {
        en: 'If sitting low makes your leg pain worse, try a slightly higher seat for a few days.',
        ru: 'Если в низком кресле боль в ноге усиливается, попробуйте несколько дней сидеть чуть выше.',
      },
    ],
    basis: {
      en: 'Workplace guidance and comfort. A 2012 review of five chair studies found less discomfort with adjustable chairs plus training, but only one study took place in an office.',
      ru: 'Рекомендации по рабочему месту и удобство. В обзоре 2012 года (пять исследований) регулируемые кресла вместе с обучением уменьшали дискомфорт, но в офисе проводилось только одно из них.',
    },
    grade: 'mixed',
    refs: ['chair-2012', 'hse-dse', 'aaos-desk'],
  },
  {
    id: 'seat-depth',
    title: { en: 'Seat depth', ru: 'Глубина сиденья' },
    lead: {
      en: 'Sit all the way back and leave a small gap, about two fingers, between the seat edge and the back of your knees.',
      ru: 'Сядьте глубоко, до самой спинки, и оставьте между краем сиденья и подколенной ямкой небольшой зазор, примерно в два пальца.',
    },
    points: [
      {
        en: 'If the edge presses behind your knees, the seat is too deep. Slide it in or put a firm cushion behind your back.',
        ru: 'Если край давит под коленями, сиденье слишком глубокое. Задвиньте его или положите за спину плотную подушку.',
      },
      {
        en: 'If most of your thigh hangs over the edge, slide the seat out or choose a deeper chair.',
        ru: 'Если большая часть бедра остаётся без опоры, выдвиньте сиденье или подберите кресло поглубже.',
      },
      {
        en: 'Check again after you change the backrest, because the two affect each other.',
        ru: 'После регулировки спинки проверьте зазор ещё раз: одно влияет на другое.',
      },
    ],
    basis: {
      en: 'The gap comes from UK workplace guidance. It is comfort-based, and we found no trial on seat depth and back pain.',
      ru: 'Зазор взят из британских рекомендаций по рабочему месту. Это вопрос удобства, исследований о глубине сиденья и боли в спине мы не нашли.',
    },
    grade: 'insufficient',
    refs: ['hse-dse'],
  },
  {
    id: 'backrest',
    title: { en: 'Backrest', ru: 'Спинка кресла' },
    lead: {
      en: 'Let the backrest carry some of your weight. Leaning back a little is fine.',
      ru: 'Пусть спинка берёт на себя часть вашего веса. Немного откинуться назад вполне нормально.',
    },
    points: [
      {
        en: 'Unlock the tilt if your chair has one, so that the back moves with you.',
        ru: 'Если в кресле есть механизм качания, разблокируйте его, чтобы спинка двигалась вместе с вами.',
      },
      {
        en: 'Change the angle a few times during the shift: more upright for typing, more relaxed for calls and reading.',
        ru: 'Несколько раз за смену меняйте наклон: ровнее, когда печатаете, свободнее, когда говорите по телефону или читаете.',
      },
      {
        en: 'If you always end up on the front edge of the seat, bring the screen and keyboard closer.',
        ru: 'Если вы постоянно съезжаете на край сиденья, придвиньте экран и клавиатуру.',
      },
    ],
    basis: {
      en: 'Comfort-based. We found no trial that shows one backrest angle is best for back pain.',
      ru: 'Это вопрос удобства. Исследований, где один угол наклона оказался бы лучшим при боли в спине, мы не нашли.',
    },
    grade: 'insufficient',
    refs: ['hse-dse'],
  },
  {
    id: 'lumbar-support',
    title: { en: 'Lumbar support', ru: 'Поясничная опора' },
    lead: {
      en: 'Use a small support in the curve of your lower back if it feels good. Remove it if it does not.',
      ru: 'Если вам приятно, используйте небольшую опору в изгибе поясницы. Если мешает, уберите.',
    },
    points: [
      {
        en: 'Place it around belt level or a little above, where your back curves inwards.',
        ru: 'Расположите её на уровне ремня или чуть выше, там, где поясница прогибается внутрь.',
      },
      {
        en: 'A rolled towel lets you test the idea for free. Start thin.',
        ru: 'Проверить идею бесплатно поможет свёрнутое полотенце. Начните с тонкого валика.',
      },
      {
        en: 'It should fill the gap gently. A hard push into the back often becomes annoying within an hour.',
        ru: 'Опора должна мягко заполнять изгиб. Если она сильно давит, через час это обычно начинает раздражать.',
      },
      {
        en: 'This is a cushion on a chair. A belt you wear around the waist is something else and is covered under treatments.',
        ru: 'Здесь речь о подушке на кресле. Пояс, который надевают на талию, описан отдельно, в разделе о лечении.',
      },
    ],
    basis: {
      en: 'UK workplace guidance suggests support for the lower back. Its effect on pain has not been shown clearly, so let comfort decide.',
      ru: 'Британские рекомендации по рабочему месту советуют опору для поясницы. Чёткого влияния на боль не показано, поэтому решайте по ощущениям.',
    },
    grade: 'insufficient',
    refs: ['hse-dse', 'aaos-desk'],
  },
  {
    id: 'armrests',
    title: { en: 'Armrests', ru: 'Подлокотники' },
    lead: {
      en: 'Set them so your shoulders hang relaxed and your forearms rest lightly.',
      ru: 'Отрегулируйте их так, чтобы плечи были расслаблены, а предплечья слегка опирались.',
    },
    points: [
      {
        en: 'If they lift your shoulders, lower them. If you lean over to reach them, raise them or move them in.',
        ru: 'Если подлокотники поднимают плечи, опустите их. Если приходится к ним наклоняться, поднимите или придвиньте ближе.',
      },
      {
        en: 'If they hit the desk and keep you far from it, lower them or take them off.',
        ru: 'Если они упираются в стол и не дают сесть ближе, опустите их или снимите.',
      },
      {
        en: 'Use them to push yourself up when standing hurts.',
        ru: 'Когда вставать больно, опирайтесь на них руками.',
      },
    ],
    basis: {
      en: 'Forearm support has been studied for neck and shoulder trouble, usually together with a different mouse. For back pain, this is comfort-based.',
      ru: 'Опору для предплечий изучали при проблемах с шеей и плечами, обычно вместе с другой мышью. При боли в спине это вопрос удобства.',
    },
    grade: 'insufficient',
    refs: ['hoe-2018'],
  },
  {
    id: 'feet-footrest',
    title: { en: 'Feet and footrest', ru: 'Стопы и подставка' },
    lead: {
      en: 'Give both feet something firm to rest on.',
      ru: 'Обеим стопам нужна твёрдая опора.',
    },
    points: [
      {
        en: 'If your heels do not reach the floor, use a footrest, a sturdy box or a stack of thick books.',
        ru: 'Если пятки не достают до пола, поставьте подставку, крепкую коробку или стопку толстых книг.',
      },
      {
        en: 'Crossing your legs is fine. Swap sides now and then, and uncross them if your foot tingles.',
        ru: 'Сидеть нога на ногу можно. Время от времени меняйте ноги, а если стопу начинает покалывать, поставьте её на пол.',
      },
      {
        en: 'When you work standing, rest one foot on a low box and swap feet every few minutes.',
        ru: 'Когда работаете стоя, ставьте одну ногу на низкую подставку и меняйте ноги каждые несколько минут.',
      },
    ],
    basis: {
      en: 'Comfort-based. There are small lab studies of footrests during standing, and we have not read them in full.',
      ru: 'Это вопрос удобства. Есть небольшие лабораторные исследования подставок для работы стоя, полностью мы их не читали.',
    },
    grade: 'insufficient',
    refs: ['aaos-desk'],
  },
  {
    id: 'desk-height',
    title: { en: 'Desk height', ru: 'Высота стола' },
    lead: {
      en: 'The desk is right when you can type with relaxed shoulders and elbows close to your sides.',
      ru: 'Стол подходит, если вы печатаете с расслабленными плечами, а локти остаются рядом с телом.',
    },
    points: [
      {
        en: 'Aim for the keyboard just below elbow height.',
        ru: 'Клавиатура должна быть чуть ниже локтей.',
      },
      {
        en: 'A fixed desk that is too high: raise the chair and support your feet. Too low: put solid blocks under the legs.',
        ru: 'Если нерегулируемый стол высок, поднимите кресло и подставьте опору под стопы. Если низок, подложите под ножки прочные бруски.',
      },
      {
        en: 'Clear the space under the desk so that you can move your legs.',
        ru: 'Освободите место под столом, чтобы можно было двигать ногами.',
      },
    ],
    basis: {
      en: 'UK workplace guidance and comfort. One study of adjusting workstations found no effect on arm and neck pain, and we found no trial for the lower back.',
      ru: 'Британские рекомендации по рабочему месту и удобство. В одном исследовании настройка рабочего места не повлияла на боль в руках и шее, а для поясницы исследований мы не нашли.',
    },
    grade: 'insufficient',
    refs: ['hse-dse', 'hoe-2018'],
  },
  {
    id: 'monitor-height',
    title: { en: 'Monitor height', ru: 'Высота монитора' },
    lead: {
      en: 'Put the top of the screen at about eye level.',
      ru: 'Верхний край экрана поставьте примерно на уровень глаз.',
    },
    points: [
      {
        en: 'A box or a few books under the monitor work as well as a stand.',
        ru: 'Коробка или несколько книг под монитором заменят подставку.',
      },
      {
        en: 'If you wear progressive or bifocal glasses, lower the screen until you stop tipping your head back.',
        ru: 'Если вы носите прогрессивные или бифокальные очки, опустите экран настолько, чтобы не запрокидывать голову.',
      },
      {
        en: 'Very large screens can sit a little higher at the top. Keep the part you use most in front of your eyes.',
        ru: 'У очень большого экрана верхний край может быть и выше. Важно, чтобы та часть, с которой вы работаете чаще всего, была перед глазами.',
      },
    ],
    basis: {
      en: 'Workplace guidance aimed mostly at neck comfort. We found no trial of monitor height for lower back pain.',
      ru: 'Рекомендации по рабочему месту, в основном ради удобства шеи. Исследований о высоте монитора и боли в пояснице мы не нашли.',
    },
    grade: 'insufficient',
    refs: ['hse-dse', 'aaos-desk'],
  },
  {
    id: 'monitor-distance',
    title: { en: 'Monitor distance', ru: 'Расстояние до монитора' },
    lead: {
      en: 'Start at about an arm’s length and move the screen until you can read without leaning in.',
      ru: 'Начните с расстояния вытянутой руки и двигайте экран, пока не сможете читать, не наклоняясь вперёд.',
    },
    points: [
      {
        en: 'Make the text bigger before you move your head closer.',
        ru: 'Сначала увеличьте шрифт, а голову оставьте на месте.',
      },
      {
        en: 'Reduce glare from lamps and windows, since squinting pulls you forwards.',
        ru: 'Уберите блики от ламп и окон: когда щуритесь, невольно тянетесь вперёд.',
      },
      {
        en: 'If you still lean in or get headaches, have your eyes checked.',
        ru: 'Если вы всё равно тянетесь к экрану или болит голова, проверьте зрение.',
      },
    ],
    basis: {
      en: 'The arm’s length rule is standard workplace guidance and comfort-based. It has not been tested for back pain.',
      ru: 'Расстояние вытянутой руки взято из обычных рекомендаций и выбрано ради удобства. При боли в спине его не проверяли.',
    },
    grade: 'insufficient',
    refs: ['hse-dse'],
  },
  {
    id: 'two-monitors',
    title: { en: 'Two monitors', ru: 'Два монитора' },
    lead: {
      en: 'Put the screen you use most straight in front of you and the other one close beside it.',
      ru: 'Основной экран поставьте прямо перед собой, второй вплотную рядом.',
    },
    points: [
      {
        en: 'If you use both equally, let them meet in the middle and angle them into a shallow V.',
        ru: 'Если вы пользуетесь обоими одинаково, сдвиньте их к центру и немного разверните друг к другу.',
      },
      {
        en: 'Match their height and text size, so your head does not travel up and down.',
        ru: 'Выровняйте высоту и размер шрифта, чтобы голова не ходила вверх-вниз.',
      },
      {
        en: 'For long work on the side screen, turn the whole chair or swap the windows over.',
        ru: 'Если долго работаете на боковом экране, повернитесь всем креслом или поменяйте окна местами.',
      },
      {
        en: 'Switch the side of the second monitor every few weeks if one side of your neck gets tired.',
        ru: 'Если устаёт одна сторона шеи, раз в несколько недель переставляйте второй монитор на другую сторону.',
      },
    ],
    basis: {
      en: 'Comfort-based. We found no trial of two-monitor layouts for back pain.',
      ru: 'Это вопрос удобства. Исследований о расположении двух мониторов при боли в спине мы не нашли.',
    },
    grade: 'insufficient',
    refs: [],
  },
  {
    id: 'laptop',
    title: { en: 'Laptop', ru: 'Ноутбук' },
    lead: {
      en: 'For more than an hour of work, raise the laptop and use a separate keyboard and mouse.',
      ru: 'Если работаете дольше часа, поднимите ноутбук и подключите отдельные клавиатуру и мышь.',
    },
    points: [
      {
        en: 'A pile of books is a good stand. Bring the top of the screen towards eye level.',
        ru: 'Стопка книг отлично заменит подставку. Верх экрана поднимите ближе к уровню глаз.',
      },
      {
        en: 'If you have only the laptop, tilt the screen back and take more breaks.',
        ru: 'Если под рукой только ноутбук, откиньте экран назад и чаще делайте паузы.',
      },
      {
        en: 'Working on a bed or sofa is fine for a short time. Put a cushion behind your lower back and set a timer.',
        ru: 'Недолго поработать на кровати или диване можно. Подложите подушку под поясницу и поставьте таймер.',
      },
    ],
    basis: {
      en: 'UK workplace guidance recommends a separate keyboard, mouse and raised screen. We found no trial for back pain.',
      ru: 'Британские рекомендации советуют отдельные клавиатуру и мышь и поднятый экран. Исследований при боли в спине мы не нашли.',
    },
    grade: 'insufficient',
    refs: ['hse-dse'],
  },
  {
    id: 'keyboard',
    title: { en: 'Keyboard', ru: 'Клавиатура' },
    lead: {
      en: 'Keep it close and centred on the letters, so you type without reaching.',
      ru: 'Держите клавиатуру близко, буквенной частью напротив себя, чтобы не тянуться к ней.',
    },
    points: [
      {
        en: 'Leave a little space in front of it to rest your hands between bursts of typing.',
        ru: 'Оставьте перед ней немного места, чтобы класть руки, когда не печатаете.',
      },
      {
        en: 'Keep the feet of the keyboard folded if raising the back edge bends your wrists.',
        ru: 'Сложите ножки клавиатуры, если из-за поднятого края приходится сгибать запястья.',
      },
      {
        en: 'If you rarely use the number pad, a shorter keyboard leaves more room for the mouse.',
        ru: 'Если цифровой блок почти не нужен, с короткой клавиатурой мышь окажется ближе.',
      },
    ],
    basis: {
      en: 'Workplace guidance for arm and shoulder comfort. It has no proven effect on lower back pain.',
      ru: 'Рекомендации ради удобства рук и плеч. Влияние на боль в пояснице не доказано.',
    },
    grade: 'insufficient',
    refs: ['hse-dse', 'hoe-2018'],
  },
  {
    id: 'mouse',
    title: { en: 'Mouse', ru: 'Мышь' },
    lead: {
      en: 'Keep the mouse next to the keyboard, in line with your elbow.',
      ru: 'Держите мышь рядом с клавиатурой, на одной линии с локтем.',
    },
    points: [
      {
        en: 'Move it with your forearm supported, and avoid stretching across the desk.',
        ru: 'Пусть предплечье при этом на что-то опирается. Старайтесь не тянуться через стол.',
      },
      {
        en: 'Raise the pointer speed a little if you keep lifting the mouse.',
        ru: 'Если мышь постоянно приходится переставлять, немного увеличьте скорость курсора.',
      },
      {
        en: 'Learn a few keyboard shortcuts for things you do all night. Your arm gets a rest.',
        ru: 'Выучите несколько сочетаний клавиш для частых действий. Рука отдохнёт.',
      },
    ],
    basis: {
      en: 'In a Cochrane review, arm support together with a different mouse reduced neck and shoulder disorders. A different mouse alone made little difference. The review was not about the lower back.',
      ru: 'В обзоре Cochrane опора для руки вместе с другой мышью уменьшала проблемы с шеей и плечами. Одна только другая мышь почти ничего не меняла. Поясницу в этом обзоре не изучали.',
    },
    grade: 'mixed',
    refs: ['hoe-2018', 'hse-dse'],
  },
  {
    id: 'wrists',
    title: { en: 'Wrists', ru: 'Запястья' },
    lead: {
      en: 'Let your wrists stay fairly straight and relaxed, without pressing them on the desk edge.',
      ru: 'Держите запястья почти прямыми и расслабленными, не прижимайте их к краю стола.',
    },
    points: [
      {
        en: 'If they bend upwards, lower the keyboard or raise your chair a little.',
        ru: 'Если кисти загибаются вверх, опустите клавиатуру или немного поднимите кресло.',
      },
      {
        en: 'Use a wrist rest for pauses. While you type, let your hands float over the keys.',
        ru: 'Подставка под запястья нужна для пауз. Когда печатаете, руки свободно движутся над клавишами.',
      },
      {
        en: 'Numb fingers, especially at night, are worth telling a clinician about. They usually have nothing to do with the lower back.',
        ru: 'Если немеют пальцы рук, особенно ночью, скажите об этом врачу. С поясницей это обычно не связано.',
      },
    ],
    basis: {
      en: 'Comfort-based. It was included for completeness and does not treat back pain.',
      ru: 'Это вопрос удобства. Раздел добавлен для полноты и к лечению спины не относится.',
    },
    grade: 'insufficient',
    refs: ['hse-dse'],
  },
  {
    id: 'sit-stand',
    title: { en: 'Switching between sitting and standing', ru: 'Чередование работы сидя и стоя' },
    lead: {
      en: 'Change position about every 30 minutes. The switch matters more than how long you stand.',
      ru: 'Меняйте позу примерно раз в 30 минут. Сама смена важнее, чем время, проведённое стоя.',
    },
    points: [
      {
        en: 'Start with one or two standing spells of 10 to 15 minutes per shift and add more if your back likes it.',
        ru: 'Начните с одного-двух периодов стоя по 10-15 минут за смену и прибавляйте, если спине это нравится.',
      },
      {
        en: 'Sit down or walk before 30 minutes of standing still is up.',
        ru: 'Если стоите неподвижно, садитесь или пройдитесь, пока не прошло 30 минут.',
      },
      {
        en: 'Wear comfortable shoes and shift your weight from foot to foot.',
        ru: 'Наденьте удобную обувь и переносите вес с ноги на ногу.',
      },
      {
        en: 'Add two or three minutes of real movement to the switch: a few steps, calf raises, a trip for water.',
        ru: 'Добавьте к смене позы две-три минуты движения: несколько шагов, подъёмы на носки, поход за водой.',
      },
    ],
    basis: {
      en: 'Active breaks with a posture change have the better support in office studies. Sit-stand desks alone changed average pain very little. In a lab study of 40 office workers, back pain became more common after 30 minutes of standing.',
      ru: 'В офисных исследованиях лучше всего подтверждены активные паузы со сменой позы. Сами по себе столы с регулируемой высотой среднюю боль почти не меняли. В лабораторном исследовании с 40 офисными работниками после 30 минут стоя боль в спине появлялась чаще.',
    },
    grade: 'moderate',
    refs: ['waongenngarm-2018', 'sitstand-2018', 'radwan-2022', 'standing-2022'],
  },
  {
    id: 'budget',
    title: { en: 'A good setup for very little money', ru: 'Удобное место почти без затрат' },
    lead: {
      en: 'Try free changes first. Buy one thing at a time, and only if it fixes a problem you can name.',
      ru: 'Сначала попробуйте то, что ничего не стоит. Покупайте по одной вещи и только ради понятной вам проблемы.',
    },
    points: [
      {
        en: 'Free: books under the screen, a rolled towel behind your back, a box under your feet, a timer on your phone.',
        ru: 'Бесплатно: книги под монитор, свёрнутое полотенце за спину, коробка под ноги, таймер в телефоне.',
      },
      {
        en: 'First useful purchase for a laptop user: a basic keyboard and mouse.',
        ru: 'Если вы работаете за ноутбуком, первой покупкой могут стать простые клавиатура и мышь.',
      },
      {
        en: 'Next: a chair whose height and backrest adjust. A used one in good condition does the job.',
        ru: 'Затем кресло с регулировкой высоты и спинки. Подойдёт и подержанное, если оно исправно.',
      },
      {
        en: 'Skip anything that promises to correct your spine or heal a disc. No chair or cushion has been shown to do that.',
        ru: 'Пропустите всё, что обещает выправить позвоночник или вылечить диск. Ни для одного кресла или подушки это не показано.',
      },
    ],
    basis: {
      en: 'Practical advice. Active breaks cost nothing and have better evidence than furniture.',
      ru: 'Практические советы. Активные паузы бесплатны, и подтверждены они лучше, чем мебель.',
    },
    grade: 'insufficient',
    refs: ['waongenngarm-2018', 'chair-2012'],
  },
];

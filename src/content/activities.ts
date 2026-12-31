import type { Activity } from './types';

export const activities: Activity[] = [
  {
    id: 'sitting',
    group: 'work',
    name: { en: 'Sitting', ru: 'Сидение' },
    summary: {
      en: 'Sit in any way that feels easy and change position before it gets uncomfortable. Regular changes usually help more than one perfect posture.',
      ru: 'Сидите так, как вам удобно, и меняйте позу раньше, чем появится дискомфорт. Частая смена позы обычно помогает больше, чем поиск идеальной посадки.',
    },
    tolerance: [
      { en: 'How long you have been still since the last break.', ru: 'Сколько времени вы сидите без движения.' },
      { en: 'Whether your back and feet have support.', ru: 'Есть ли опора для спины и стоп.' },
      { en: 'How irritable your leg is today. During a flare, even a good chair may suit you for only a few minutes.', ru: 'Насколько сегодня беспокоит нога. При обострении даже в хорошем кресле бывает удобно всего несколько минут.' },
      { en: 'Poor sleep and a stressful shift, which make most people more sensitive.', ru: 'Недосып и напряжённая смена: у большинства людей они повышают чувствительность к боли.' },
    ],
    modify: [
      { en: 'Stand up for two or three minutes about every half hour.', ru: 'Примерно каждые полчаса вставайте на две-три минуты.' },
      { en: 'Lean back into the backrest for calls and reading.', ru: 'Во время звонков и чтения откидывайтесь на спинку кресла.' },
      { en: 'Tilt your pelvis back and forth a few times without leaving the chair.', ru: 'Не вставая, несколько раз наклоните таз вперёд и назад.' },
    ],
    progress: {
      en: 'Find how long you can sit comfortably today and get up a little before that. Add about five minutes every few days while your leg stays settled.',
      ru: 'Определите, сколько вы сегодня можете спокойно сидеть, и вставайте чуть раньше. Раз в несколько дней прибавляйте около пяти минут, пока нога не беспокоит.',
    },
    mistakes: [
      { en: 'Holding a stiff upright pose for hours.', ru: 'Часами держать спину напряжённо прямой.' },
      { en: 'Waiting for pain before you move.', ru: 'Ждать боли, чтобы встать.' },
      { en: 'Buying a new chair before trying more breaks.', ru: 'Покупать новое кресло, не попробовав чаще делать паузы.' },
    ],
    stop: {
      en: 'Get up and walk if pain starts to travel further down your leg. If that happens every time you sit, arrange an assessment.',
      ru: 'Встаньте и пройдитесь, если боль начинает спускаться по ноге ниже. Если это повторяется каждый раз, когда вы сидите, запишитесь на осмотр.',
    },
    clinician: {
      en: 'Ask which sitting position settles your leg, and whether bending or arching suits you better at the moment.',
      ru: 'Спросите, в какой позе сидя ноге спокойнее и что вам сейчас подходит больше: сгибание или разгибание.',
    },
    evidence: {
      en: 'A review of 41 reviews found no agreement that sitting or posture causes back pain. In offices, active breaks with a change of posture had the better support for easing discomfort.',
      ru: 'В обзоре, который объединил 41 систематический обзор, не нашлось согласия в том, что сидение или осанка вызывают боль в спине. В офисных исследованиях лучше всего уменьшали дискомфорт активные паузы со сменой позы.',
    },
    refs: ['swain-2020', 'waongenngarm-2018', 'radwan-2022'],
    exercises: ['desk-reset', 'seated-tilt', 'sit-to-stand'],
  },
  {
    id: 'standing',
    group: 'work',
    name: { en: 'Standing', ru: 'Работа стоя' },
    summary: {
      en: 'Use standing to break up sitting, in short spells. Standing still for a long time can bother your back too.',
      ru: 'Вставайте ненадолго, чтобы прервать сидение. Долгое неподвижное стояние тоже может утомлять спину.',
    },
    tolerance: [
      { en: 'How still you stand. Shifting your weight usually helps.', ru: 'Насколько неподвижно вы стоите. Обычно помогает переносить вес с ноги на ногу.' },
      { en: 'Shoes and floor. Hard floors tire people sooner.', ru: 'Обувь и пол. На жёстком полу устают быстрее.' },
      { en: 'Whether a slight arch or a slight bend feels better today.', ru: 'Что сегодня приятнее: лёгкий прогиб или лёгкий наклон.' },
    ],
    modify: [
      { en: 'Rest one foot on a low box and swap sides every few minutes.', ru: 'Ставьте одну ногу на низкую подставку и меняйте ноги каждые несколько минут.' },
      { en: 'Lean a hip or both hands on something solid.', ru: 'Обопритесь бедром или руками на что-то устойчивое.' },
      { en: 'Take a few steps or do some calf raises while you wait or talk.', ru: 'Пока ждёте или говорите по телефону, сделайте несколько шагов или подъёмов на носки.' },
    ],
    progress: {
      en: 'Start with 5 to 10 minutes at a time. Add a few minutes when the previous length feels easy for several days, and keep still standing under about half an hour.',
      ru: 'Начните с 5-10 минут за раз. Когда несколько дней подряд это даётся легко, прибавьте пару минут. Неподвижно стойте не дольше получаса.',
    },
    mistakes: [
      { en: 'Replacing eight hours of sitting with eight hours of standing.', ru: 'Заменить восемь часов сидя на восемь часов стоя.' },
      { en: 'Locking your knees and hanging on your lower back.', ru: 'Выпрямлять колени до упора и «висеть» на пояснице.' },
    ],
    stop: {
      en: 'Sit down or walk when your back starts to ache. If standing brings numbness or heaviness into a leg that eases when you sit, tell a clinician.',
      ru: 'Сядьте или пройдитесь, когда спина начинает ныть. Если стоя нога немеет или тяжелеет, а сидя становится легче, расскажите об этом врачу.',
    },
    clinician: {
      en: 'Ask whether your pattern, better sitting or better standing, changes which exercises you should start with.',
      ru: 'Спросите, влияет ли на выбор первых упражнений то, что вам легче сидя или, наоборот, стоя.',
    },
    evidence: {
      en: 'In a lab study of 40 office workers, back pain rose from 15% to 40% of people after 30 minutes of standing. Reviews of sit-stand desks found little change in average pain.',
      ru: 'В лабораторном исследовании с 40 офисными работниками после 30 минут стоя доля людей с болью в спине выросла с 15 до 40%. Обзоры столов с регулируемой высотой почти не нашли изменений средней боли.',
    },
    refs: ['standing-2022', 'sitstand-2018'],
    exercises: ['calf-raise', 'standing-extension', 'hip-hinge'],
  },
  {
    id: 'walking',
    group: 'sport',
    name: { en: 'Walking', ru: 'Ходьба' },
    summary: {
      en: 'Walking is a good default. Go as far as feels comfortable, often, and build up slowly.',
      ru: 'Ходьба подходит почти всем. Ходите столько, сколько удобно, делайте это часто и прибавляйте понемногу.',
    },
    tolerance: [
      { en: 'Pace and slope. Hills and hurrying ask more of your back and leg.', ru: 'Темп и рельеф. Подъёмы и спешка сильнее нагружают спину и ногу.' },
      { en: 'What you carry and what you wear on your feet.', ru: 'Что вы несёте и во что обуты.' },
      { en: 'How long you sat just before.', ru: 'Сколько вы перед этим сидели.' },
    ],
    modify: [
      { en: 'Split one long walk into two or three short ones.', ru: 'Разделите длинную прогулку на две-три короткие.' },
      { en: 'Shorten your stride and slow down when your leg complains.', ru: 'Если нога даёт о себе знать, делайте шаги короче и идите медленнее.' },
      { en: 'Choose a loop close to home, so you can stop at any time.', ru: 'Выберите круг рядом с домом, чтобы можно было закончить в любой момент.' },
    ],
    progress: {
      en: 'Start with a time you already manage, even five minutes. Add a few minutes a week. A useful long-term aim is about 30 minutes on five days a week.',
      ru: 'Начните с того, что уже получается, хотя бы с пяти минут. Прибавляйте по несколько минут в неделю. Хорошая дальняя цель: около 30 минут пять дней в неделю.',
    },
    mistakes: [
      { en: 'Doing a very long walk on a good day and nothing for the next three.', ru: 'В хороший день пройти очень много, а потом три дня не ходить совсем.' },
      { en: 'Pushing through leg pain that keeps growing.', ru: 'Идти дальше, когда боль в ноге всё нарастает.' },
    ],
    stop: {
      en: 'Turn back if pain spreads down your leg or keeps climbing as you walk. If your foot slaps the ground or catches your toes, contact a doctor today.',
      ru: 'Поверните назад, если боль спускается по ноге или усиливается с каждым шагом. Если стопа шлёпает или носок цепляется за землю, свяжитесь с врачом сегодня.',
    },
    clinician: {
      en: 'Tell them how many minutes you can walk and what stops you: your back, your leg or tiredness.',
      ru: 'Расскажите, сколько минут вы можете пройти и что вас останавливает: спина, нога или усталость.',
    },
    evidence: {
      en: 'In a trial of 701 adults who had just recovered from back pain, a walking programme with education delayed the next episode: a median of 208 days against 112. The trial did not test walking for confirmed disc-related leg pain.',
      ru: 'В исследовании участвовал 701 взрослый, недавно оправившийся от боли в спине. Программа ходьбы с обучением отодвинула следующий эпизод: медиана 208 дней против 112. Ходьбу при подтверждённой боли в ноге из-за диска в нём не проверяли.',
    },
    refs: ['walkback-lancet', 'walkback-2024', 'nhs-sciatica'],
    exercises: ['graded-walk'],
  },
  {
    id: 'running',
    group: 'sport',
    name: { en: 'Running', ru: 'Бег' },
    summary: {
      en: 'Return to running through brisk walking and short run-walk intervals. Let your leg symptoms set the pace.',
      ru: 'Возвращайтесь к бегу через быструю ходьбу и короткие интервалы бега и шага. Темп возвращения подскажет нога.',
    },
    tolerance: [
      { en: 'Total weekly distance and how quickly it grew.', ru: 'Общий объём за неделю и то, как быстро он вырос.' },
      { en: 'Speed and hills. Sprints and downhill running load you more than a slow jog.', ru: 'Скорость и рельеф. Спринт и бег под гору нагружают сильнее, чем лёгкая трусца.' },
      { en: 'Whether 30 minutes of brisk walking is already comfortable.', ru: 'Даются ли вам уже спокойно 30 минут быстрой ходьбы.' },
    ],
    modify: [
      { en: 'Alternate one minute of easy running with two minutes of walking.', ru: 'Чередуйте минуту лёгкого бега и две минуты ходьбы.' },
      { en: 'Take slightly shorter, quicker steps.', ru: 'Делайте шаги чуть короче и чаще.' },
      { en: 'Leave at least one day between runs at first.', ru: 'Поначалу оставляйте между пробежками хотя бы один день.' },
    ],
    progress: {
      en: 'Add running minutes first, then distance, and speed last. Change one thing a week and check how you feel the next morning.',
      ru: 'Сначала прибавляйте минуты бега, потом расстояние и в последнюю очередь скорость. Меняйте что-то одно за неделю и оценивайте состояние на следующее утро.',
    },
    mistakes: [
      { en: 'Restarting at the distance you ran before the pain.', ru: 'Начинать сразу с той дистанции, которую бегали до боли.' },
      { en: 'Judging a run only by how it felt during the run.', ru: 'Судить о пробежке только по ощущениям во время бега.' },
    ],
    stop: {
      en: 'Walk home if pain moves further down your leg. If only the pain is worse the next morning, go back one step. If your foot feels numb, weak or clumsy, stop running and contact a doctor today.',
      ru: 'Перейдите на шаг и вернитесь домой, если боль спускается по ноге ниже. Если на следующее утро усилилась только боль, вернитесь на ступень назад. Если стопа онемела, ослабла или плохо слушается, прекратите бегать и свяжитесь с врачом сегодня.',
    },
    clinician: {
      en: 'Ask for a check of calf and foot strength before you add speed or hills.',
      ru: 'Прежде чем добавлять скорость или подъёмы, попросите проверить силу икры и стопы.',
    },
    evidence: {
      en: 'A review of 19 studies found that runners report back pain less often than the general population, though the studies were weak. A 2024 trial tested running in adults with ongoing non-specific back pain, and its authors describe it as acceptable and helpful. We have read only its title. We found no trial for disc-related leg pain.',
      ru: 'В обзоре 19 исследований бегуны жаловались на боль в спине реже, чем население в целом, но сами исследования слабые. В 2024 году бег проверили у взрослых с длительной неспецифической болью в спине, авторы называют его приемлемым и полезным. Мы видели только название этой работы. Исследований при боли в ноге из-за диска мы не нашли.',
    },
    refs: ['runners-lbp-2020', 'neason-2024'],
    exercises: ['graded-walk', 'calf-raise', 'glute-bridge'],
  },
  {
    id: 'cycling',
    group: 'sport',
    name: { en: 'Cycling', ru: 'Велосипед' },
    summary: {
      en: 'Cycling suits many people who feel better with a slight bend. Start on flat ground or a stationary bike, sitting fairly upright.',
      ru: 'Велосипед подходит многим, кому легче в небольшом наклоне. Начните с ровной дороги или велотренажёра и сидите почти прямо.',
    },
    tolerance: [
      { en: 'How far you lean forward to reach the handlebars.', ru: 'Насколько сильно приходится наклоняться к рулю.' },
      { en: 'How long you stay in one position.', ru: 'Сколько времени вы остаётесь в одной позе.' },
      { en: 'Bumps and rough roads.', ru: 'Тряска и плохая дорога.' },
    ],
    modify: [
      { en: 'Raise the handlebars or bring them closer.', ru: 'Поднимите руль или придвиньте его ближе.' },
      { en: 'Set the saddle so your knee stays slightly bent at the bottom and your hips do not rock.', ru: 'Высоту седла подберите так, чтобы в нижней точке колено оставалось чуть согнутым, а таз не раскачивался.' },
      { en: 'Stand on the pedals or stop and walk every 10 to 15 minutes.', ru: 'Каждые 10-15 минут привставайте на педалях или останавливайтесь и проходитесь.' },
    ],
    progress: {
      en: 'Begin with 10 to 15 easy minutes. Add time first, then resistance, and lower the handlebars last if you want to.',
      ru: 'Начните с 10-15 лёгких минут. Сначала прибавляйте время, затем сопротивление. Руль, если хочется, опускайте в последнюю очередь.',
    },
    mistakes: [
      { en: 'Going straight into a low racing position.', ru: 'Сразу садиться в низкую спортивную посадку.' },
      { en: 'Using a heavy gear with slow, hard pushes.', ru: 'Крутить тяжёлую передачу медленно и с усилием.' },
    ],
    stop: {
      en: 'Get off and walk if leg pain or tingling builds. Numbness from the saddle that goes away in a few minutes is common, and a saddle change can help. Numbness between the legs that stays after you get off needs emergency care.',
      ru: 'Слезьте и пройдитесь, если нарастает боль или покалывание в ноге. Онемение от седла, которое проходит за несколько минут, встречается часто, и тут помогает другое седло. Если онемение в промежности не проходит после того, как вы слезли, нужна экстренная помощь.',
    },
    clinician: {
      en: 'Ask whether bending forward for 20 minutes is a good test for you now or better left for later.',
      ru: 'Спросите, стоит ли вам сейчас проверять себя 20 минутами в наклоне или лучше отложить.',
    },
    evidence: {
      en: 'A 2026 review found three small studies in which adjusting the bike to the rider eased back pain. Follow-up was short and the certainty was moderate to low.',
      ru: 'В обзоре 2026 года нашлось три небольших исследования, где подгонка велосипеда под человека уменьшала боль в спине. Наблюдали участников недолго, достоверность оценена от средней до низкой.',
    },
    refs: ['bikefit-2026'],
    exercises: ['hip-flexor-stretch', 'glute-bridge', 'graded-walk'],
  },
  {
    id: 'swimming',
    group: 'sport',
    name: { en: 'Swimming', ru: 'Плавание' },
    summary: {
      en: 'Swim the stroke that feels easy. Walking and simple exercises in the water count too.',
      ru: 'Плавайте тем стилем, который даётся легко. Ходьба и простые упражнения в воде тоже считаются.',
    },
    tolerance: [
      { en: 'The stroke. Breaststroke and butterfly arch the back more, while backstroke often feels gentler.', ru: 'Стиль. Брасс и баттерфляй сильнее прогибают спину, на спине плыть часто мягче.' },
      { en: 'How you breathe. Lifting your head high adds more arch.', ru: 'Как вы дышите. Если высоко поднимать голову, прогиб увеличивается.' },
      { en: 'Pool edges, flip turns and diving, which may bother you more than the swimming.', ru: 'Бортик, повороты кувырком и прыжки в воду: они могут беспокоить сильнее, чем само плавание.' },
    ],
    modify: [
      { en: 'Use a pool noodle or float under your chest or hips.', ru: 'Подложите под грудь или таз плавательную палку или доску.' },
      { en: 'Mix strokes and rest at the wall.', ru: 'Чередуйте стили и отдыхайте у бортика.' },
      { en: 'Use the steps or ladder to get out.', ru: 'Выходите из воды по лестнице.' },
    ],
    progress: {
      en: 'Start with 10 to 15 minutes two or three times a week. Add a few minutes a week, and leave speed for later.',
      ru: 'Начните с 10-15 минут два-три раза в неделю. Каждую неделю прибавляйте по несколько минут, скорость оставьте на потом.',
    },
    mistakes: [
      { en: 'Thinking swimming is the only good exercise for a back. It is one good option.', ru: 'Считать, что для спины годится только плавание. Это один из хороших вариантов.' },
      { en: 'Swimming breaststroke with the head held up the whole time.', ru: 'Плыть брассом, всё время держа голову над водой.' },
    ],
    stop: {
      en: 'Switch strokes or stop if pain runs down your leg. Get out of the water at once if a leg feels weak or numb, and contact a doctor today.',
      ru: 'Смените стиль или закончите, если боль отдаёт в ногу. Если в ноге появилась слабость или онемение, сразу выходите из воды и свяжитесь с врачом сегодня.',
    },
    clinician: {
      en: 'Ask which direction bothers your leg more, arching or bending. It tells you which stroke to try first.',
      ru: 'Спросите, что сильнее раздражает ногу: разгибание или сгибание. Это подскажет, с какого стиля начать.',
    },
    evidence: {
      en: 'In a trial of 113 people with long-lasting back pain, therapeutic exercise in water did better than passive treatments. It was guided exercise, so it says little about swimming laps or about leg pain from a disc.',
      ru: 'В исследовании со 113 участниками с длительной болью в спине лечебные упражнения в воде дали лучший результат, чем пассивные процедуры. Это были занятия под руководством, поэтому об обычном плавании и о боли в ноге из-за диска они говорят мало.',
    },
    refs: ['peng-2022'],
    exercises: ['bird-dog', 'graded-walk'],
  },
  {
    id: 'gym',
    group: 'sport',
    name: { en: 'The gym in general', ru: 'Тренажёрный зал' },
    summary: {
      en: 'You can train. Choose exercises you tolerate, start light, and leave a few repetitions in reserve.',
      ru: 'Тренироваться можно. Выбирайте упражнения, которые хорошо переносите, начинайте с лёгкого веса и оставляйте несколько повторений в запасе.',
    },
    tolerance: [
      { en: 'Load, range, speed and number of sets. Any one of them can tip you over.', ru: 'Вес, амплитуда, скорость и число подходов. Лишним может оказаться любое из них.' },
      { en: 'How well you slept after the last shift.', ru: 'Как вы выспались после смены.' },
      { en: 'How long ago your last flare was.', ru: 'Как давно было последнее обострение.' },
    ],
    modify: [
      { en: 'Choose supported versions first: chest-supported rows, leg press in a comfortable range, cable work standing up.', ru: 'Начните с вариантов с опорой: тяга с упором грудью, жим ногами в удобной амплитуде, упражнения на блоке стоя.' },
      { en: 'Warm up for five to ten minutes, longer if you slept badly.', ru: 'Разминайтесь пять-десять минут, а если плохо спали, дольше.' },
      { en: 'Swap an exercise that bothers your leg for a similar one. Come back to it later.', ru: 'Если упражнение беспокоит ногу, замените его похожим, а позже вернитесь к нему.' },
    ],
    progress: {
      en: 'When two or three sessions in a row go well, change one thing: a couple of repetitions, a little more range or the smallest extra weight.',
      ru: 'Когда две-три тренировки подряд прошли хорошо, измените что-то одно: прибавьте пару повторений, немного амплитуды или самый маленький вес.',
    },
    mistakes: [
      { en: 'Testing your maximum on the first good day.', ru: 'Проверять максимум в первый же хороший день.' },
      { en: 'Training only abs and back and leaving out legs and pulling.', ru: 'Тренировать только пресс и спину, забывая про ноги и тяги.' },
      { en: 'Heavy training right before sleep after a night shift.', ru: 'Тяжёлая тренировка прямо перед сном после ночной смены.' },
    ],
    stop: {
      en: 'End the exercise if pain shoots down your leg. Muscle ache is expected. With new numbness or weakness, stop training and contact a doctor today.',
      ru: 'Прекратите упражнение, если боль простреливает в ногу. Мышечная боль после нагрузки нормальна. При новом онемении или слабости закончите тренировку и свяжитесь с врачом сегодня.',
    },
    clinician: {
      en: 'Bring your current programme and ask which two or three exercises to change first.',
      ru: 'Покажите свою программу и спросите, какие два-три упражнения изменить в первую очередь.',
    },
    evidence: {
      en: 'A Cochrane review of 249 trials found that exercise reduces long-lasting non-specific back pain by a moderate amount. It covered many types of exercise, and the studies were not about confirmed disc-related leg pain.',
      ru: 'Обзор Cochrane (249 исследований) показал, что упражнения умеренно уменьшают длительную неспецифическую боль в спине. В него вошли самые разные виды упражнений, а подтверждённую боль в ноге из-за диска эти работы не изучали.',
    },
    refs: ['hayden-2021', 'jospt-2021'],
    exercises: ['brace', 'glute-bridge', 'hip-hinge', 'bird-dog'],
  },
  {
    id: 'weightlifting',
    group: 'sport',
    name: { en: 'Weightlifting', ru: 'Силовые тренировки со штангой' },
    summary: {
      en: 'Backs adapt to load when it grows step by step. Rebuild volume with moderate weights before you go heavy.',
      ru: 'Спина привыкает к нагрузке, если та растёт постепенно. Сначала восстановите объём со средними весами, потом переходите к большим.',
    },
    tolerance: [
      { en: 'How big the jump is compared with the last few weeks.', ru: 'Насколько резко вырос вес по сравнению с последними неделями.' },
      { en: 'Tired repetitions at the end of a set, when control slips.', ru: 'Последние повторения подхода, когда из-за усталости теряется контроль.' },
      { en: 'Fast lifts such as cleans and snatches, which ask for speed on top of load.', ru: 'Быстрые движения вроде взятия на грудь и рывка: к весу в них добавляется скорость.' },
    ],
    modify: [
      { en: 'Lift from blocks or pins to shorten the range.', ru: 'Чтобы сократить амплитуду, поднимайте с подставок или с упоров.' },
      { en: 'Use dumbbells or a trap bar while the straight bar feels awkward.', ru: 'Пока с прямым грифом неудобно, возьмите гантели или трэп-гриф.' },
      { en: 'Breathe and brace gently on light sets, and save hard bracing for heavier ones.', ru: 'В лёгких подходах дышите и слегка напрягайте корпус, а сильное напряжение оставьте для больших весов.' },
    ],
    progress: {
      en: 'Ask a clinician who has examined you before you return to the bar. Then spend a few weeks at weights you could lift about four more times. Then add small steps. Bring back fast and maximal lifts last.',
      ru: 'Прежде чем вернуться к штанге, спросите специалиста, который вас осматривал. Затем несколько недель работайте с весом, который могли бы поднять ещё раза четыре. Потом прибавляйте маленькими шагами. Быстрые и предельные подъёмы возвращайте последними.',
    },
    mistakes: [
      { en: 'Going back to old numbers because the pain has gone.', ru: 'Возвращаться к прежним весам только потому, что боль прошла.' },
      { en: 'Relying on a belt to hide a load that is too heavy.', ru: 'Маскировать поясом слишком большой вес.' },
    ],
    stop: {
      en: 'Rack the bar if pain travels down your leg or your grip on technique goes. If the leg stays worse the next day, cut the load by about a third and rebuild.',
      ru: 'Поставьте штангу, если боль отдаёт в ногу или техника разваливается. Если на следующий день ноге всё ещё хуже, уменьшите вес примерно на треть и начните прибавлять заново.',
    },
    clinician: {
      en: 'Ask for a strength check of your big toe, ankle and calf on both sides before you return to heavy lifts.',
      ru: 'Перед возвращением к большим весам попросите проверить с обеих сторон силу большого пальца стопы, голеностопа и икры.',
    },
    evidence: {
      en: 'In a trial of 70 people with recurring back pain, a coached deadlift programme and low-load control exercises reduced pain to a similar degree. Daily function improved more with the low-load exercises. The one-third step is practical advice.',
      ru: 'В исследовании с 70 участниками с повторяющейся болью в спине становая тяга под руководством и упражнения на контроль с малой нагрузкой уменьшили боль примерно одинаково. Повседневные дела после упражнений с малой нагрузкой давались заметно легче. Совет убавить треть веса основан на практике.',
    },
    refs: ['aasa-2015', 'hayden-2021'],
    exercises: ['hip-hinge', 'brace', 'side-plank-knees'],
  },
  {
    id: 'squats',
    group: 'sport',
    name: { en: 'Squats', ru: 'Приседания' },
    summary: {
      en: 'Squat to a depth you control. Start with a chair or box and move lower as it gets easier.',
      ru: 'Приседайте на ту глубину, которую контролируете. Начните со стула или тумбы и опускайтесь ниже, когда станет легче.',
    },
    tolerance: [
      { en: 'Depth. The lowest part, where the pelvis tucks under, bothers some people.', ru: 'Глубина. Некоторых беспокоит нижняя точка, где таз подкручивается.' },
      { en: 'Where the weight sits. Held in front, it keeps you more upright.', ru: 'Где находится вес. Если держать его спереди, корпус остаётся ровнее.' },
      { en: 'Stiff ankles or hips, which make you lean further.', ru: 'Скованные голеностопы или тазобедренные суставы: из-за них сильнее наклоняешься вперёд.' },
    ],
    modify: [
      { en: 'Squat to a box at a height that feels easy.', ru: 'Приседайте на тумбу удобной высоты.' },
      { en: 'Hold one light weight at your chest, or hold on to a door frame.', ru: 'Держите у груди один лёгкий вес или придерживайтесь за дверной косяк.' },
      { en: 'Raise your heels on a thin plate if your ankles are stiff.', ru: 'Если голеностопы скованы, подложите под пятки тонкий блин.' },
    ],
    progress: {
      en: 'Move from sit-to-stand, to box squats, to free squats. Add weight once a clinician who has examined you agrees. Lower the box a few centimetres at a time.',
      ru: 'Идите по порядку: вставание со стула, приседания на тумбу, обычные приседания. Вес добавляйте, когда согласится специалист, который вас осматривал. Опускайте тумбу по несколько сантиметров.',
    },
    mistakes: [
      { en: 'Forcing full depth on the first day.', ru: 'Стремиться к полной глубине в первый же день.' },
      { en: 'Bouncing out of the bottom.', ru: 'Пружинить в нижней точке.' },
    ],
    stop: {
      en: 'Come up and take a break if you feel a sharp line of pain into your buttock or leg. Try a higher box next time.',
      ru: 'Встаньте и отдохните, если почувствовали резкую боль, которая отдаёт в ягодицу или ногу. В следующий раз возьмите тумбу повыше.',
    },
    clinician: {
      en: 'Ask them to watch five squats and tell you one thing to change.',
      ru: 'Попросите посмотреть на пять ваших приседаний и назвать одно, что стоит изменить.',
    },
    evidence: {
      en: 'We found no trial that tests squats alone for back pain. The advice comes from exercise research in general and from common practice.',
      ru: 'Исследований, где при боли в спине проверяли бы одни приседания, мы не нашли. Советы опираются на общие данные об упражнениях и на обычную практику.',
    },
    refs: ['hayden-2021', 'jospt-2021'],
    exercises: ['sit-to-stand', 'hip-hinge', 'glute-bridge'],
  },
  {
    id: 'deadlifts',
    group: 'sport',
    name: { en: 'Deadlifts', ru: 'Становая тяга' },
    summary: {
      en: 'Learn the hip hinge without weight, then lift something light from a raised height. Bring it down to the floor later.',
      ru: 'Сначала освойте наклон в тазобедренных суставах без веса, потом поднимайте что-то лёгкое с возвышения. К подъёму с пола вернётесь позже.',
    },
    tolerance: [
      { en: 'Starting height. From the floor is the longest bend.', ru: 'Высота старта. При подъёме с пола наклон самый большой.' },
      { en: 'Distance between the bar and your body.', ru: 'Расстояние от штанги до тела.' },
      { en: 'Total sets in the week, including rows and swings.', ru: 'Общее число подходов за неделю вместе с тягами в наклоне и махами.' },
    ],
    modify: [
      { en: 'Start with a kettlebell on a step or the bar on blocks.', ru: 'Начните с гири на ступеньке или штанги на подставках.' },
      { en: 'Keep the weight close to your legs all the way.', ru: 'Ведите вес вдоль ног на всём пути.' },
      { en: 'Try a sumo stance or trap bar if it feels better.', ru: 'Попробуйте широкую постановку ног или трэп-гриф, если так удобнее.' },
    ],
    progress: {
      en: 'Start once a clinician who has examined you agrees. Two light sets of six to eight, twice a week, is then a sensible beginning. Lower the starting height before you add much weight.',
      ru: 'Начинайте, когда согласится специалист, который вас осматривал. Тогда разумное начало: два лёгких подхода по шесть-восемь повторений два раза в неделю. Сначала опускайте высоту старта и только потом заметно прибавляйте вес.',
    },
    mistakes: [
      { en: 'Pulling suddenly from a slack bar.', ru: 'Резко срывать штангу, не выбрав свободный ход.' },
      { en: 'Being so afraid of any rounding that you hold your breath and stiffen up.', ru: 'Так бояться малейшего скругления, что задерживать дыхание и каменеть.' },
    ],
    stop: {
      en: 'Put the weight down if pain runs into your leg. A tired lower back that settles by the next day is acceptable.',
      ru: 'Опустите вес, если боль отдаёт в ногу. Усталость в пояснице, которая проходит к следующему дню, допустима.',
    },
    clinician: {
      en: 'Ask whether bending forward currently eases or irritates your leg. It decides how soon to start.',
      ru: 'Спросите, облегчает ли сейчас наклон вперёд состояние ноги или раздражает её. От этого зависит, когда начинать.',
    },
    evidence: {
      en: 'One trial of 70 people used coached deadlifts and saw less pain, about the same as with low-load exercises. A review found no link between a rounded back and back pain, but the lifts it covered were 12 kg or less, so it cannot speak for heavy deadlifts.',
      ru: 'В одном исследовании с 70 участниками становая тяга под руководством уменьшила боль примерно так же, как упражнения с малой нагрузкой. Обзор не нашёл связи между скруглённой спиной и болью, но веса в нём не превышали 12 кг, поэтому о тяжёлой становой тяге он ничего не говорит.',
    },
    refs: ['aasa-2015', 'saraceni-2020'],
    exercises: ['hip-hinge', 'brace', 'glute-bridge'],
  },
  {
    id: 'push-ups',
    group: 'sport',
    name: { en: 'Push-ups', ru: 'Отжимания' },
    summary: {
      en: 'A push-up is a moving plank. Start with your hands raised and keep the line from head to heels comfortable.',
      ru: 'Отжимание похоже на планку в движении. Начните с упора на возвышение и держите тело ровно, но без напряжения.',
    },
    tolerance: [
      { en: 'How long your trunk can hold before the hips sag.', ru: 'Сколько корпус держится, прежде чем таз провиснет.' },
      { en: 'Hand height. The higher your hands, the lighter it is.', ru: 'Высота опоры для рук. Чем она выше, тем легче.' },
      { en: 'Wrist and shoulder comfort.', ru: 'Удобно ли запястьям и плечам.' },
    ],
    modify: [
      { en: 'Use a wall, a desk that does not move, or a bench.', ru: 'Отжимайтесь от стены, устойчивого стола или скамьи.' },
      { en: 'Drop to your knees and keep hips and chest moving together.', ru: 'Встаньте на колени и следите, чтобы таз и грудь двигались вместе.' },
      { en: 'Hold handles or fists if your wrists complain.', ru: 'Если беспокоят запястья, используйте упоры или отжимайтесь на кулаках.' },
    ],
    progress: {
      en: 'Go from wall to desk to bench to floor. Move on when you can do 10 to 12 with a steady trunk.',
      ru: 'Двигайтесь от стены к столу, затем к скамье и к полу. Переходите дальше, когда получается 10-12 повторений с устойчивым корпусом.',
    },
    mistakes: [
      { en: 'Letting the lower back sag to get more repetitions.', ru: 'Проваливать поясницу ради лишних повторений.' },
      { en: 'Craning the neck forwards.', ru: 'Тянуть шею вперёд.' },
    ],
    stop: {
      en: 'Finish the set when your hips begin to drop. Stop for the day if leg pain appears.',
      ru: 'Заканчивайте подход, когда таз начинает опускаться. Если появилась боль в ноге, на сегодня хватит.',
    },
    clinician: {
      en: 'Ask whether trunk endurance or flexibility deserves more of your time.',
      ru: 'Спросите, на что вам лучше тратить время: на выносливость корпуса или на подвижность.',
    },
    evidence: {
      en: 'We found no trial of push-ups for back pain. They are ordinary strength work, and the general evidence for exercise applies only loosely.',
      ru: 'Исследований об отжиманиях при боли в спине мы не нашли. Это обычное силовое упражнение, и общие данные об упражнениях относятся к нему лишь отчасти.',
    },
    refs: ['jospt-2021'],
    exercises: ['brace', 'side-plank-knees', 'chest-opener'],
  },
  {
    id: 'pull-ups',
    group: 'sport',
    name: { en: 'Pull-ups and hanging', ru: 'Подтягивания и вис' },
    summary: {
      en: 'Pull-ups are fine if getting on and off the bar is easy. Step down from the bar when you finish.',
      ru: 'Подтягиваться можно, если легко браться за перекладину и спускаться с неё. После подхода опускайтесь на подставку.',
    },
    tolerance: [
      { en: 'Jumping down, which often bothers a back more than the pulling.', ru: 'Прыжок вниз: спину он часто беспокоит сильнее, чем сами подтягивания.' },
      { en: 'Swinging legs and a big arch.', ru: 'Раскачивание ног и сильный прогиб.' },
      { en: 'Grip and shoulder strength.', ru: 'Сила хвата и плеч.' },
    ],
    modify: [
      { en: 'Put a box under the bar and step on and off.', ru: 'Поставьте под перекладину тумбу и пользуйтесь ею, как ступенькой.' },
      { en: 'Use a band, an assisted machine or a pulldown.', ru: 'Используйте резинку, гравитрон или тягу верхнего блока.' },
      { en: 'Bend your knees a little and keep your ribs down.', ru: 'Слегка согните колени и не выпячивайте рёбра.' },
    ],
    progress: {
      en: 'Start with a pulldown or band, then slow lowering from the top, then full pull-ups. Add one or two repetitions at a time.',
      ru: 'Начните с тяги блока или резинки, затем медленно опускайтесь из верхней точки, потом переходите к полным подтягиваниям. Прибавляйте по одному-два повторения.',
    },
    mistakes: [
      { en: 'Dropping off the bar.', ru: 'Спрыгивать с перекладины.' },
      { en: 'Hanging for minutes in the hope of pulling a disc back in.', ru: 'Висеть минутами в надежде вытянуть диск на место.' },
    ],
    stop: {
      en: 'Come down if hanging sends pain or tingling into your leg.',
      ru: 'Спуститесь, если в висе боль или покалывание отдаёт в ногу.',
    },
    clinician: {
      en: 'If hanging gives you relief, say so. It helps them understand which positions calm your back.',
      ru: 'Если в висе становится легче, скажите об этом. Так специалисту понятнее, какие положения успокаивают спину.',
    },
    evidence: {
      en: 'We found no trial of pull-ups or hanging for back pain. The nearest comparison is traction, which did little or nothing in a Cochrane review. A pleasant stretch is a good enough reason to hang for a few seconds.',
      ru: 'Исследований о подтягиваниях или висе при боли в спине мы не нашли. Ближе всего к ним вытяжение, а оно в обзоре Cochrane почти не помогало. Повисеть несколько секунд ради приятного растяжения вполне можно.',
    },
    refs: ['cochrane-traction-2013'],
    exercises: ['chest-opener', 'brace'],
  },
  {
    id: 'bending',
    group: 'home',
    name: { en: 'Bending forward', ru: 'Наклоны вперёд' },
    summary: {
      en: 'Bending is a normal movement that your back is built for. During a flare, make it smaller and share it with your hips and knees.',
      ru: 'Наклоняться для спины естественно. При обострении наклоняйтесь меньше и подключайте тазобедренные суставы и колени.',
    },
    tolerance: [
      { en: 'Time of day. The first half hour after sleep is often the stiffest.', ru: 'Время после пробуждения. Первые полчаса спина часто самая скованная.' },
      { en: 'Repetition. Fifty bends in a row are different from five.', ru: 'Число повторов. Пятьдесят наклонов подряд сильно отличаются от пяти.' },
      { en: 'Whether bending sends symptoms into your leg.', ru: 'Отдаёт ли при наклоне в ногу.' },
    ],
    modify: [
      { en: 'Push your hips back, soften your knees and keep what you pick up close.', ru: 'Отведите таз назад, слегка согните колени и держите предмет ближе к себе.' },
      { en: 'Rest one hand on your thigh or a table.', ru: 'Обопритесь рукой о бедро или стол.' },
      { en: 'Raise the job: put the laundry basket on a chair, sit down to tie your shoes.', ru: 'Поднимите работу выше: поставьте корзину с бельём на стул, завязывайте шнурки сидя.' },
    ],
    progress: {
      en: 'Practise a few small, slow bends each day without weight. Go a little lower every few days, then add light objects.',
      ru: 'Каждый день делайте несколько небольших медленных наклонов без веса. Раз в несколько дней наклоняйтесь чуть ниже, затем берите лёгкие предметы.',
    },
    mistakes: [
      { en: 'Avoiding every bend for months. Your back loses confidence and strength.', ru: 'Месяцами избегать любых наклонов: спина слабеет, а страх растёт.' },
      { en: 'Holding your back rigid for light things like a pen.', ru: 'Держать спину каменной, чтобы поднять что-то лёгкое, например ручку.' },
    ],
    stop: {
      en: 'Pause if pain moves down your leg, and use the hip hinge for the rest of the day. Test bending again tomorrow.',
      ru: 'Прервитесь, если боль спускается по ноге, и до конца дня наклоняйтесь за счёт тазобедренных суставов. Завтра попробуйте снова.',
    },
    clinician: {
      en: 'Ask for a repeated bending test, to see whether your leg gets better or worse with it.',
      ru: 'Попросите проверить повторные наклоны: станет ли от них ноге легче или хуже.',
    },
    evidence: {
      en: 'A review of 12 papers with 697 people found no evidence that lifting with a rounded back raises the risk of back pain. It covered lifts up to 12 kg. A larger overview found no agreement that bending causes back pain.',
      ru: 'В обзоре 12 работ (697 участников) не нашлось данных, что подъём со скруглённой спиной повышает риск боли. Веса в нём не превышали 12 кг. В более крупном обзоре не было согласия и в том, что наклоны вызывают боль в спине.',
    },
    refs: ['saraceni-2020', 'swain-2020'],
    exercises: ['hip-hinge', 'cat-camel', 'pelvic-tilt'],
  },
  {
    id: 'twisting',
    group: 'home',
    name: { en: 'Twisting', ru: 'Повороты корпуса' },
    summary: {
      en: 'Easy twisting keeps you mobile. When you hold something heavy, step round with your feet.',
      ru: 'Лёгкие повороты сохраняют подвижность. Если в руках тяжёлое, поворачивайтесь вместе со стопами.',
    },
    tolerance: [
      { en: 'Weight in your hands while you turn.', ru: 'Вес в руках во время поворота.' },
      { en: 'Speed, and how far you go towards the end of the movement.', ru: 'Скорость и то, насколько близко вы к крайнему положению.' },
      { en: 'Twisting while bent, which asks for more control than either one alone.', ru: 'Поворот в наклоне: он требует больше контроля, чем наклон или поворот отдельно.' },
    ],
    modify: [
      { en: 'Turn your chair or your feet so that your chest faces the job.', ru: 'Поворачивайте кресло или стопы так, чтобы грудь смотрела на то, что вы делаете.' },
      { en: 'Move things you use often to the front of the desk or shelf.', ru: 'Держите то, чем часто пользуетесь, прямо перед собой.' },
      { en: 'Lie on your back and rock your knees gently from side to side.', ru: 'Лёжа на спине, мягко покачивайте коленями из стороны в сторону.' },
    ],
    progress: {
      en: 'Begin with unloaded turns in a comfortable range. Then add a light cable or band. Speed, such as in tennis or football, comes last.',
      ru: 'Начните с поворотов без веса в удобной амплитуде. Потом добавьте лёгкую резинку или блок. Скорость, как в теннисе или футболе, оставьте на самый конец.',
    },
    mistakes: [
      { en: 'Swinging heavy boxes from one side to the other with fixed feet.', ru: 'Перебрасывать тяжёлые коробки с одной стороны на другую, не переставляя ноги.' },
      { en: 'Forcing a crack out of your back several times a day.', ru: 'По несколько раз в день силой «хрустеть» спиной.' },
    ],
    stop: {
      en: 'Ease off if a turn sends pain into your buttock or leg. Local stiffness that loosens as you move is fine.',
      ru: 'Уменьшите движение, если при повороте отдаёт в ягодицу или ногу. Местная скованность, которая проходит в движении, не страшна.',
    },
    clinician: {
      en: 'If one direction always hurts more, show it to them.',
      ru: 'Если в одну сторону всегда больнее, покажите это движение специалисту.',
    },
    evidence: {
      en: 'An overview of 41 reviews found no agreement that twisting causes back pain. Stepping round with a load is common-sense advice without a trial behind it.',
      ru: 'В обзоре, объединившем 41 систематический обзор, нет согласия в том, что повороты вызывают боль в спине. Совет переставлять ноги с тяжёлым в руках подсказан здравым смыслом, исследований о нём нет.',
    },
    refs: ['swain-2020'],
    exercises: ['knee-rocks', 'side-plank-knees', 'bird-dog'],
  },
  {
    id: 'carrying-bags',
    group: 'home',
    name: { en: 'Carrying bags', ru: 'Переноска сумок' },
    summary: {
      en: 'Split the load between both hands, or use a backpack with both straps. Two trips are fine.',
      ru: 'Разделите вес на две руки или возьмите рюкзак и наденьте обе лямки. Сходить два раза тоже нормально.',
    },
    tolerance: [
      { en: 'Total weight, and whether it hangs on one side.', ru: 'Общий вес и то, висит ли он с одной стороны.' },
      { en: 'Distance and stairs.', ru: 'Расстояние и лестницы.' },
      { en: 'The first lift from the floor or a car boot.', ru: 'Первый подъём с пола или из багажника.' },
    ],
    modify: [
      { en: 'Put bags on a bench or step while you rest, so you do not start from the floor again.', ru: 'Когда отдыхаете, ставьте сумки на скамейку или ступеньку, чтобы не поднимать их снова с земли.' },
      { en: 'Pull heavy bags to the edge of the boot before you lift them.', ru: 'Перед подъёмом подтяните тяжёлые сумки к краю багажника.' },
      { en: 'Swap hands often if you have only one bag. Use a trolley for big shopping.', ru: 'Если сумка одна, чаще меняйте руку. Для больших покупок возьмите тележку.' },
    ],
    progress: {
      en: 'Carry light bags in both hands for a minute or two, then add a little weight or distance. Later, a one-sided carry is good training for your trunk.',
      ru: 'Носите лёгкие сумки в обеих руках минуту-две, затем прибавляйте немного веса или расстояния. Позже хорошей тренировкой для корпуса станет переноска в одной руке.',
    },
    mistakes: [
      { en: 'Taking everything at once to save a trip.', ru: 'Тащить всё сразу, чтобы не ходить второй раз.' },
      { en: 'Reaching deep into the boot with straight arms.', ru: 'Тянуться вглубь багажника прямыми руками.' },
    ],
    stop: {
      en: 'Put the bags down if pain runs into your leg. Finish with a lighter load or ask for help.',
      ru: 'Поставьте сумки, если боль отдаёт в ногу. Донесите меньший вес или попросите помочь.',
    },
    clinician: {
      en: 'Mention the heaviest thing you need to carry each week, so your exercises can prepare you for it.',
      ru: 'Расскажите, что самое тяжёлое вам приходится носить каждую неделю, чтобы упражнения к этому готовили.',
    },
    evidence: {
      en: 'We found no trial of how to carry bags with back pain. The tips are about comfort and control.',
      ru: 'Исследований о том, как носить сумки при боли в спине, мы не нашли. Эти советы даны ради удобства и контроля.',
    },
    refs: ['swain-2020'],
    exercises: ['brace', 'side-plank-knees', 'hip-hinge'],
  },
  {
    id: 'cleaning',
    group: 'home',
    name: { en: 'Cleaning and housework', ru: 'Уборка и домашние дела' },
    summary: {
      en: 'Do housework in short rounds and change tasks before one position tires you.',
      ru: 'Убирайтесь короткими заходами и меняйте дела раньше, чем устанете от одной позы.',
    },
    tolerance: [
      { en: 'Time spent bent over a sink, bath or low bed.', ru: 'Сколько времени вы проводите в наклоне над раковиной, ванной или низкой кроватью.' },
      { en: 'Pushing and pulling with straight arms, as with a vacuum cleaner.', ru: 'Движения вперёд-назад на вытянутых руках, например с пылесосом.' },
      { en: 'Doing a week of jobs in one afternoon.', ru: 'Недельная уборка за один раз.' },
    ],
    modify: [
      { en: 'Set a timer for 15 minutes, then sit, walk or switch tasks.', ru: 'Поставьте таймер на 15 минут, потом посидите, походите или смените занятие.' },
      { en: 'Step forward and back with the vacuum cleaner. Use a longer handle if you have to stoop.', ru: 'С пылесосом шагайте вперёд и назад. Если приходится сутулиться, удлините трубу.' },
      { en: 'Kneel on a cushion for low jobs, or put one foot on the ledge of the cupboard under the sink.', ru: 'Низкую работу делайте стоя на коленях на подушке, а у раковины поставьте одну ногу на полочку шкафа.' },
    ],
    progress: {
      en: 'Start with light jobs on two or three days a week. Add the heavy ones, such as scrubbing and moving furniture, one at a time.',
      ru: 'Начните с лёгких дел два-три раза в неделю. Тяжёлые, например мытьё с усилием или перестановку мебели, добавляйте по одному.',
    },
    mistakes: [
      { en: 'Saving everything for your only day off.', ru: 'Откладывать всё на единственный выходной.' },
      { en: 'Leaving all housework to others for weeks, long after the flare has settled.', ru: 'Неделями ничего не делать по дому, хотя обострение давно прошло.' },
    ],
    stop: {
      en: 'Take a break when you catch yourself holding your breath or stiffening. Leave the rest for tomorrow if your leg starts to hurt.',
      ru: 'Сделайте паузу, если заметили, что задерживаете дыхание или напрягаетесь. Если заболела нога, остальное доделаете завтра.',
    },
    clinician: {
      en: 'Name the one job you avoid. It makes a good goal for treatment.',
      ru: 'Назовите дело, которого избегаете. Из него получится хорошая цель лечения.',
    },
    evidence: {
      en: 'We found no trial of housework techniques for back pain. Staying active in general is well supported by guidelines.',
      ru: 'Исследований о том, как убираться при боли в спине, мы не нашли. Совет оставаться активным в целом хорошо подтверждён рекомендациями.',
    },
    refs: ['cochrane-overview-2025', 'nhs-back-pain'],
    exercises: ['hip-hinge', 'standing-extension', 'desk-reset'],
  },
  {
    id: 'driving',
    group: 'travel',
    name: { en: 'Driving', ru: 'Вождение' },
    summary: {
      en: 'Set the seat close enough to press the pedals without reaching, and get out to walk on longer trips.',
      ru: 'Придвиньте сиденье так, чтобы не тянуться к педалям, а в долгой поездке выходите размяться.',
    },
    tolerance: [
      { en: 'Time without a stop.', ru: 'Время в пути без остановок.' },
      { en: 'Vibration and rough roads.', ru: 'Вибрация и плохая дорога.' },
      { en: 'Pressing a heavy clutch or brake when your leg is irritable.', ru: 'Тугое сцепление или тормоз, когда нога и так беспокоит.' },
    ],
    modify: [
      { en: 'Bring the backrest a little more upright and put a thin rolled towel behind your lower back.', ru: 'Поставьте спинку немного ровнее и подложите под поясницу тонкий валик из полотенца.' },
      { en: 'Get in by sitting down first, then turning both legs in.', ru: 'Садитесь в машину так: сначала опуститесь на сиденье, потом занесите обе ноги.' },
      { en: 'Use cruise control on open roads if you have it, and take your wallet out of the back pocket.', ru: 'На свободной трассе включайте круиз-контроль, если он есть, и уберите кошелёк из заднего кармана.' },
    ],
    progress: {
      en: 'Learn how long you can drive before your leg notices. Stop a little earlier than that and add 10 minutes when it stays calm.',
      ru: 'Выясните, сколько вы можете ехать, прежде чем нога даст о себе знать. Останавливайтесь чуть раньше и прибавляйте по 10 минут, если всё спокойно.',
    },
    mistakes: [
      { en: 'Lifting heavy luggage right after hours behind the wheel.', ru: 'Доставать тяжёлый багаж сразу после нескольких часов за рулём.' },
      { en: 'Driving home sleepy because it is only a short distance.', ru: 'Ехать домой, борясь со сном, только потому, что недалеко.' },
    ],
    stop: {
      en: 'Do not drive if your foot feels weak, numb or slow on the pedal. That needs a same-day assessment.',
      ru: 'Не садитесь за руль, если стопа ослабла, онемела или медленно реагирует на педали. С этим нужно обратиться к врачу в тот же день.',
    },
    clinician: {
      en: 'Ask about driving if you take medicine that makes you drowsy or if your leg reacts slowly.',
      ru: 'Спросите, можно ли вам водить, если вы принимаете лекарства, от которых клонит в сон, или если нога реагирует медленно.',
    },
    evidence: {
      en: 'Pooled studies link whole-body vibration at work with back pain and sciatica, roughly doubling the odds. They mostly concern jobs with a lot of vibration, so a normal commute is likely to be different. We found no trial that sets a best interval for breaks.',
      ru: 'Объединённые данные связывают вибрацию всего тела на работе с болью в спине и ишиасом: шансы примерно вдвое выше. Речь в основном о работе с сильной вибрацией, обычная дорога до работы, скорее всего, отличается. Исследований о том, как часто лучше останавливаться, мы не нашли.',
    },
    refs: ['vibration-2015', 'niosh-shift'],
    exercises: ['seated-tilt', 'standing-extension', 'calf-raise'],
  },
  {
    id: 'flying',
    group: 'travel',
    name: { en: 'Flying', ru: 'Перелёт' },
    summary: {
      en: 'Book an aisle seat, get up when it is allowed, and keep your ankles moving.',
      ru: 'Выберите место у прохода, вставайте, когда можно, и двигайте стопами.',
    },
    tolerance: [
      { en: 'Flight length and how easily you can leave your seat.', ru: 'Длительность полёта и то, легко ли вам встать с места.' },
      { en: 'Lifting your bag into the overhead locker.', ru: 'Подъём сумки на верхнюю полку.' },
      { en: 'Queues and long walks with luggage before the flight.', ru: 'Очереди и долгая ходьба с багажом перед вылетом.' },
    ],
    modify: [
      { en: 'Put a folded jacket behind your lower back and change it when it stops feeling good.', ru: 'Подложите под поясницу свёрнутую куртку и меняйте её положение, когда становится неудобно.' },
      { en: 'Walk the aisle every hour or two while you are awake.', ru: 'Пока не спите, каждые час-два проходитесь по салону.' },
      { en: 'Check in the heavy bag, or ask somebody to lift it for you.', ru: 'Тяжёлую сумку сдайте в багаж или попросите кого-нибудь поднять её на полку.' },
    ],
    progress: {
      en: 'If you have not sat for long lately, practise sitting for longer at home in the weeks before, with short breaks.',
      ru: 'Если вы давно подолгу не сидели, за несколько недель до полёта понемногу увеличивайте это время дома, делая короткие паузы.',
    },
    mistakes: [
      { en: 'Staying in your seat the whole way because you do not want to bother your neighbour.', ru: 'Весь полёт не вставать, чтобы не беспокоить соседа.' },
      { en: 'Planning a full day right after landing.', ru: 'Планировать насыщенный день сразу после посадки.' },
    ],
    stop: {
      en: 'Swelling, warmth or pain in one calf can be a blood clot: contact a doctor today. Sudden breathlessness or chest pain is an emergency.',
      ru: 'Отёк, тепло или боль в одной икре могут означать тромб. Свяжитесь с врачом сегодня. При внезапной одышке или боли в груди вызывайте скорую помощь.',
    },
    clinician: {
      en: 'Before a long flight, ask about clot risk if you have had a clot, recent surgery or a clotting disorder in the family.',
      ru: 'Перед долгим перелётом спросите о риске тромбоза, если у вас уже был тромб, недавно была операция или в семье есть нарушения свёртывания крови.',
    },
    evidence: {
      en: 'We found no trial of flying with back pain. Moving your legs and walking every one to two hours is CDC advice for preventing blood clots.',
      ru: 'Исследований о перелётах при боли в спине мы не нашли. Двигать ногами и ходить каждые один-два часа советует CDC для профилактики тромбов.',
    },
    refs: ['cdc-travel-clots'],
    exercises: ['seated-tilt', 'calf-raise', 'standing-extension'],
  },
  {
    id: 'long-travel',
    group: 'travel',
    name: { en: 'Long journeys by car, bus or train', ru: 'Долгие поездки: машина, автобус, поезд' },
    summary: {
      en: 'Plan the stops before you leave. A few minutes on your feet every hour or two makes a long day easier.',
      ru: 'Наметьте остановки до выезда. Несколько минут на ногах каждые час-два заметно облегчают долгий день.',
    },
    tolerance: [
      { en: 'How much freedom you have to stop.', ru: 'Можете ли вы остановиться, когда захотите.' },
      { en: 'Seat shape and vibration.', ru: 'Форма сиденья и вибрация.' },
      { en: 'Lost sleep before the trip.', ru: 'Недосып перед дорогой.' },
    ],
    modify: [
      { en: 'Bring a small towel or cushion, water and a warm layer.', ru: 'Возьмите небольшое полотенце или подушку, воду и тёплую вещь.' },
      { en: 'At each stop, walk first, then do a few easy back bends or hip hinges.', ru: 'На остановке сначала пройдитесь, потом сделайте несколько лёгких прогибов назад или наклонов в тазобедренных суставах.' },
      { en: 'On a bus or train, change seats or stand for part of the way if it is safe.', ru: 'В автобусе или поезде пересаживайтесь или часть пути стойте, если это безопасно.' },
    ],
    progress: {
      en: 'Do a shorter trip first. If your leg is fine the next morning, plan the longer one.',
      ru: 'Сначала съездите недалеко. Если на следующее утро нога в порядке, планируйте поездку подлиннее.',
    },
    mistakes: [
      { en: 'Carrying all the luggage in one go when you arrive.', ru: 'По приезде сразу нести весь багаж.' },
      { en: 'Starting a night drive after a full shift.', ru: 'Отправляться ночью за рулём после полной смены.' },
    ],
    stop: {
      en: 'Take a longer break if leg pain keeps building despite stops. Numbness between the legs or trouble passing urine means emergency care, wherever you are.',
      ru: 'Сделайте длинный перерыв, если боль в ноге растёт, несмотря на остановки. При онемении в промежности или трудностях с мочеиспусканием обращайтесь за экстренной помощью, где бы вы ни были.',
    },
    clinician: {
      en: 'Ask for a short travel plan: what to do at stops, and what to do if a flare starts far from home.',
      ru: 'Попросите короткий план на дорогу: что делать на остановках и как быть, если обострение начнётся далеко от дома.',
    },
    evidence: {
      en: 'We found no trial of travel advice for back pain. The hourly or two-hourly walk is borrowed from advice on preventing blood clots.',
      ru: 'Исследований о поездках при боли в спине мы не нашли. Ходить каждые час-два советуют для профилактики тромбов, отсюда и взят этот интервал.',
    },
    refs: ['cdc-travel-clots', 'vibration-2015'],
    exercises: ['standing-extension', 'hip-hinge', 'calf-raise'],
  },
  {
    id: 'sleeping',
    group: 'rest',
    name: { en: 'Sleeping', ru: 'Сон' },
    summary: {
      en: 'Any position that lets you sleep is a good one. Pillows can take the strain off your back and leg.',
      ru: 'Хороша любая поза, в которой вы спите. Подушки помогают разгрузить спину и ногу.',
    },
    tolerance: [
      { en: 'How your leg feels when you lie flat, curled up or on one side.', ru: 'Как чувствует себя нога, когда вы лежите ровно, свернувшись или на боку.' },
      { en: 'Heat, light and noise during daytime sleep.', ru: 'Жара, свет и шум во время дневного сна.' },
      { en: 'A mattress that sags in the middle.', ru: 'Матрас, продавленный посередине.' },
    ],
    modify: [
      { en: 'On your side, place a pillow between your knees. On your back, put one under them.', ru: 'На боку положите подушку между коленями, на спине под колени.' },
      { en: 'If your leg wakes you, get up, walk for a few minutes and try another position.', ru: 'Если будит нога, встаньте, походите несколько минут и попробуйте другую позу.' },
      { en: 'Bend your knees and turn your whole body together when you roll over.', ru: 'Переворачиваясь, согните колени и поворачивайтесь всем телом.' },
    ],
    progress: {
      en: 'As the flare settles, drop the extra pillows one by one and return to the way you like to sleep.',
      ru: 'Когда обострение стихает, убирайте лишние подушки по одной и возвращайтесь к привычной позе.',
    },
    mistakes: [
      { en: 'Forcing yourself to sleep on your back because someone called it correct.', ru: 'Заставлять себя спать на спине, потому что кто-то назвал это правильным.' },
      { en: 'Spending the whole day in bed to rest your back.', ru: 'Целый день лежать в постели, чтобы дать спине отдохнуть.' },
    ],
    stop: {
      en: 'Book an appointment if pain wakes you every time you sleep and no position helps, or if you are losing weight without trying. With fever or shivering, contact a doctor today.',
      ru: 'Запишитесь к врачу, если боль каждый раз будит вас и не помогает ни одна поза или если вы худеете без причины. При температуре или ознобе свяжитесь с врачом сегодня.',
    },
    clinician: {
      en: 'Describe how many times you wake and what gets you back to sleep.',
      ru: 'Расскажите, сколько раз вы просыпаетесь и что помогает снова уснуть.',
    },
    evidence: {
      en: 'Worse sleep goes along with slower recovery from back pain in studies that followed people over time. Research on positions is thin. In one trial, a medium-firm mattress did better than a firm one.',
      ru: 'В исследованиях, где за людьми наблюдали длительное время, плохой сон сочетался с более медленным восстановлением. Данных о позах мало. В одном исследовании матрас средней жёсткости оказался лучше жёсткого.',
    },
    refs: ['sleep-prognosis-2024', 'cary-2019', 'kovacs-mattress-2003'],
    exercises: ['belly-breathing', 'relaxation', 'knee-rocks'],
  },
  {
    id: 'getting-out-of-bed',
    group: 'rest',
    name: { en: 'Getting out of bed', ru: 'Подъём с кровати' },
    summary: {
      en: 'Roll onto your side, let your legs drop over the edge, and push up with your arms.',
      ru: 'Повернитесь на бок, опустите ноги с кровати и поднимитесь, опираясь на руки.',
    },
    tolerance: [
      { en: 'Stiffness after a long sleep in one position.', ru: 'Скованность после долгого сна в одной позе.' },
      { en: 'Bed height. A very low bed asks more of you.', ru: 'Высота кровати. С очень низкой вставать труднее.' },
      { en: 'Rushing because of an alarm or a phone call.', ru: 'Спешка из-за будильника или звонка.' },
    ],
    modify: [
      { en: 'Move for a minute before you get up: pelvic tilts, knee rocks, ankle circles.', ru: 'Перед тем как встать, минуту подвигайтесь: наклоны таза, покачивания коленями, круги стопами.' },
      { en: 'Sit on the edge for a few breaths, then stand with your hands on your thighs.', ru: 'Посидите на краю несколько вдохов, затем встаньте, опираясь руками на бёдра.' },
      { en: 'Keep a solid chair beside a low bed to push on.', ru: 'Рядом с низкой кроватью поставьте устойчивый стул для опоры.' },
    ],
    progress: {
      en: 'As mornings get easier, go back to getting up in your usual way. The side roll is a tool for bad days, and you can drop it when you no longer need it.',
      ru: 'Когда вставать станет легче, возвращайтесь к привычному способу. Подъём через бок выручает в плохие дни, а потом от него можно отказаться.',
    },
    mistakes: [
      { en: 'Jerking straight up from your back while you are stiff.', ru: 'Рывком садиться из положения лёжа на спине, пока спина скована.' },
      { en: 'Bending down for heavy things in the first minutes.', ru: 'В первые же минуты наклоняться за чем-то тяжёлым.' },
    ],
    stop: {
      en: 'If a leg gives way or feels numb when you stand, sit back down and call for help. Get assessed the same day.',
      ru: 'Если нога подкашивается или немеет, когда вы встаёте, сядьте обратно и позовите на помощь. В тот же день обратитесь к врачу.',
    },
    clinician: {
      en: 'Tell them how long morning stiffness lasts. More than an hour on most days is worth looking into.',
      ru: 'Скажите, сколько длится утренняя скованность. Если почти каждый день больше часа, причину стоит выяснить.',
    },
    evidence: {
      en: 'The side roll is taught widely for comfort, and we found no trial of it. One trial of 85 people with long-lasting back pain found less pain after they learned to limit bending in the early morning.',
      ru: 'Подъём через бок часто советуют ради удобства, исследований о нём мы не нашли. В одном исследовании с 85 участниками с длительной болью в спине стало легче, когда они научились меньше наклоняться в первые часы после сна.',
    },
    refs: ['snook-1998'],
    exercises: ['log-roll', 'pelvic-tilt', 'knee-rocks'],
  },
  {
    id: 'floor-sitting',
    group: 'home',
    name: { en: 'Sitting on the floor', ru: 'Сидение на полу' },
    summary: {
      en: 'You can sit on the floor. Raise your hips on a cushion, lean on a wall and change your legs often.',
      ru: 'Сидеть на полу можно. Подложите подушку под таз, обопритесь спиной о стену и чаще меняйте положение ног.',
    },
    tolerance: [
      { en: 'Hip and knee flexibility. Stiff hips make the lower back round more.', ru: 'Подвижность тазобедренных и коленных суставов. Если они скованы, поясница скругляется сильнее.' },
      { en: 'Whether you have something to lean on.', ru: 'Есть ли на что опереться.' },
      { en: 'How easily you can get up again.', ru: 'Насколько легко вы потом встаёте.' },
    ],
    modify: [
      { en: 'Sit on a firm cushion or folded blanket, so your hips are higher than your knees.', ru: 'Сядьте на плотную подушку или сложенное одеяло, чтобы таз был выше коленей.' },
      { en: 'Alternate: legs crossed, one leg stretched out, kneeling with a cushion, legs to the side.', ru: 'Чередуйте: ноги скрестить, одну вытянуть, сесть на пятки с подушкой, убрать ноги вбок.' },
      { en: 'Get up through one knee with a hand on a chair or table.', ru: 'Вставайте через одно колено, держась за стул или стол.' },
    ],
    progress: {
      en: 'Start with five minutes at a time, for example during tea. Add a few minutes when getting up stays easy, and lower the cushion later.',
      ru: 'Начните с пяти минут, например за чаем. Прибавляйте понемногу, если вставать по-прежнему легко, а подушку сделайте ниже позже.',
    },
    mistakes: [
      { en: 'Sitting through a whole evening without moving, out of politeness.', ru: 'Из вежливости весь вечер просидеть не двигаясь.' },
      { en: 'Working on a laptop on the floor for hours.', ru: 'Часами работать на полу за ноутбуком.' },
    ],
    stop: {
      en: 'Change position if your leg tingles. Tingling from pressure fades within a few minutes. If a numb patch stays, contact a doctor today.',
      ru: 'Смените позу, если ногу покалывает. Если нога просто затекла, это проходит за несколько минут. Если онемевший участок остался, свяжитесь с врачом сегодня.',
    },
    clinician: {
      en: 'If floor sitting matters in your family life, make it a goal and practise getting down and up together.',
      ru: 'Если сидеть на полу для вас и вашей семьи привычно, поставьте это целью и вместе отработайте, как садиться и вставать.',
    },
    evidence: {
      en: 'We found studies of cross-legged sitting and trunk position, and none that shows how floor sitting affects back pain over time. This page is comfort-based.',
      ru: 'Мы нашли работы о позе со скрещёнными ногами и положении корпуса, но ни одной о том, как сидение на полу со временем влияет на боль в спине. Советы даны ради удобства.',
    },
    refs: [],
    exercises: ['hip-flexor-stretch', 'cat-camel', 'sit-to-stand'],
  },
  {
    id: 'stairs',
    group: 'home',
    name: { en: 'Stairs', ru: 'Лестница' },
    summary: {
      en: 'Stairs are good leg training. Hold the rail and slow down on days when your leg is irritable.',
      ru: 'Лестница хорошо тренирует ноги. В дни, когда нога беспокоит, держитесь за перила и идите медленнее.',
    },
    tolerance: [
      { en: 'Number of floors and how fast you go.', ru: 'Количество этажей и скорость.' },
      { en: 'Bags in your hands.', ru: 'Сумки в руках.' },
      { en: 'Strength in the thigh and calf.', ru: 'Сила бедра и икры.' },
    ],
    modify: [
      { en: 'In a flare, go up with the more comfortable leg first and down with the sore leg first.', ru: 'При обострении вверх шагайте сначала с той ноги, которой легче, вниз с той, которая болит.' },
      { en: 'Put your whole foot on the step and lean forward slightly from the hips.', ru: 'Ставьте на ступеньку всю стопу и чуть наклоняйте корпус вперёд от тазобедренных суставов.' },
      { en: 'Rest on the landing. Take the lift for part of the way.', ru: 'Отдыхайте на площадке. Часть пути можно проехать на лифте.' },
    ],
    progress: {
      en: 'Add one floor at a time. When three or four floors feel easy without the rail, try a slightly quicker pace.',
      ru: 'Прибавляйте по одному этажу. Когда три-четыре этажа даются легко без перил, попробуйте идти чуть быстрее.',
    },
    mistakes: [
      { en: 'Pulling yourself up with your arms the whole way.', ru: 'Всю дорогу подтягиваться руками за перила.' },
      { en: 'Running down when you are tired after a shift.', ru: 'Сбегать по лестнице, когда вы устали после смены.' },
    ],
    stop: {
      en: 'Hold on and stop if your knee buckles or your toes catch on the step, and contact a doctor today: this can be new weakness.',
      ru: 'Остановитесь и держитесь за перила, если колено подгибается или носок цепляется за ступеньку, и свяжитесь с врачом сегодня: это может быть новая слабость.',
    },
    clinician: {
      en: 'Ask them to compare single-leg calf raises on both sides. Stairs depend on that strength.',
      ru: 'Попросите сравнить подъёмы на носок на каждой ноге. От этой силы зависит, как вы ходите по лестнице.',
    },
    evidence: {
      en: 'We found no trial of stair climbing for back pain. It counts towards the weekly activity that health guidelines recommend for everyone.',
      ru: 'Исследований о ходьбе по лестнице при боли в спине мы не нашли. Она идёт в счёт недельной активности, которую рекомендуют всем для здоровья.',
    },
    refs: ['who-activity-2020'],
    exercises: ['sit-to-stand', 'calf-raise', 'glute-bridge'],
  },
  {
    id: 'prayer',
    group: 'prayer',
    name: { en: 'Prayer (salah)', ru: 'Намаз (салят)' },
    summary: {
      en: 'Move slowly between positions and use support when you need it. A chair or cushion can carry you through a flare.',
      ru: 'Переходите из одного положения в другое медленно и пользуйтесь опорой, когда она нужна. В период обострения помогут стул или подушка.',
    },
    tolerance: [
      { en: 'How stiff you are. The first prayer after waking may feel harder than later ones.', ru: 'Скованность. Первый намаз после сна может даваться труднее, чем следующие.' },
      { en: 'How deep and how long you bow.', ru: 'Глубина и длительность поясного поклона.' },
      { en: 'Knees, ankles and hips, which decide how comfortable prostration and sitting are.', ru: 'Состояние коленей, голеностопов и тазобедренных суставов: от них зависит, насколько удобны земной поклон и сидение.' },
      { en: 'The number of units in a row, and how quickly you go down and up.', ru: 'Число ракаатов подряд и то, как быстро вы опускаетесь и встаёте.' },
    ],
    modify: [
      { en: 'Standing: place your feet at a comfortable width, keep your knees soft and let both legs share your weight.', ru: 'Стояние: поставьте стопы на удобной ширине, не выпрямляйте колени до упора, распределите вес на обе ноги.' },
      { en: 'Bowing: push your hips back, soften your knees and rest your hands on them so your arms carry some weight. Go lower as it gets easier.', ru: 'Поясной поклон: отведите таз назад, слегка согните колени и обопритесь на них ладонями, чтобы часть веса взяли руки. Наклоняйтесь ниже, когда станет легче.' },
      { en: 'Prostration: go down through one knee and then the other, with a hand on a chair if needed. Let your hands and knees take the weight, and pad your knees with a folded mat.', ru: 'Земной поклон: опускайтесь на одно колено, затем на другое, при необходимости держась за стул. Переносите вес на ладони и колени, под колени положите сложенный коврик.' },
      { en: 'Sitting: put a small cushion between your heels and buttocks, or change how you place your feet.', ru: 'Сидение: положите небольшую подушку между пятками и ягодицами или измените положение стоп.' },
      { en: 'Getting up: put one foot forward, press on your thigh or a chair, and breathe out as you rise.', ru: 'Подъём: поставьте одну ногу вперёд, обопритесь на бедро или стул и на выдохе встаньте.' },
      { en: 'Flare days: use a firm chair without wheels for the parts that hurt and do the rest in your usual way.', ru: 'В дни обострения садитесь на устойчивый стул без колёсиков в тех частях, где больно, а остальное выполняйте как обычно.' },
    ],
    progress: {
      en: 'Return one position at a time. First bow lower, then take away the chair for sitting, then for prostration. Practise the hip hinge and getting up from the floor outside prayer time.',
      ru: 'Возвращайте положения по одному: сначала поклонитесь ниже, затем обходитесь без стула в сидении, потом в земном поклоне. Наклон в тазобедренных суставах и подъём с пола отрабатывайте отдельно, вне намаза.',
    },
    mistakes: [
      { en: 'Dropping quickly onto both knees.', ru: 'Резко опускаться сразу на оба колена.' },
      { en: 'Holding your breath in the bow or when you stand up.', ru: 'Задерживать дыхание в поклоне или при вставании.' },
      { en: 'Pushing through sharp leg pain to keep every position full.', ru: 'Терпеть острую боль в ноге, чтобы выполнить каждое положение полностью.' },
    ],
    stop: {
      en: 'Ease out of the position if pain runs down your leg, and continue in an easier one. With new weakness in a leg, contact a doctor today. Numbness between the legs or trouble passing urine needs emergency care.',
      ru: 'Мягко выйдите из положения, если боль отдаёт в ногу, и продолжайте в более лёгком. При новой слабости в ноге свяжитесь с врачом сегодня. При онемении в промежности или трудностях с мочеиспусканием нужна экстренная помощь.',
    },
    clinician: {
      en: 'Show your physiotherapist the movements and ask which ones to adapt for now. Whether an adapted position is valid is a religious question, so ask a scholar you trust.',
      ru: 'Покажите физиотерапевту эти движения и спросите, какие из них пока изменить. Допустимость изменённого положения относится к религиозным вопросам, их задайте знающему богослову, которому доверяете.',
    },
    evidence: {
      en: 'We found no trials of prayer movements in people with back pain. A 2017 computer model suggested that load on the back during bowing depends on the angles of the back and knees. A 2018 study recorded the muscles of seven adults in the prayer positions. Neither shows that prayer causes or treats back pain, and the tips here are comfort-based.',
      ru: 'Исследований о движениях намаза у людей с болью в спине мы не нашли. Компьютерная модель 2017 года показала, что нагрузка на спину в поясном поклоне зависит от угла наклона спины и сгибания коленей. В работе 2018 года записывали активность мышц у семи взрослых в положениях намаза. Ни одна из них не доказывает, что намаз вызывает или лечит боль в спине, советы здесь даны ради удобства.',
    },
    refs: ['salah-model-2017', 'salah-emg-2018'],
    exercises: ['hip-hinge', 'cat-camel', 'sit-to-stand', 'hip-flexor-stretch'],
  },
];

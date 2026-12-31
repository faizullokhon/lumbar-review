import type { Exercise } from './types'

/**
 * Exercise library.
 * restSec is the rest between sets. For holds, the short pause between repetitions is about 5 seconds.
 * minutes = sets x sides x (reps x time per rep) + rests, rounded up to a whole minute.
 */
export const exercises: Exercise[] = [
  {
    id: 'pelvic-tilt',
    name: { en: 'Pelvic tilt', ru: 'Наклоны таза лёжа' },
    category: 'gentle',
    purpose: {
      en: 'Move the lower back through a small, easy range. A good first exercise after sleep or on a sore day.',
      ru: 'Мягко подвигать поясницей в небольшой амплитуде. Хорошее первое упражнение после сна или в день, когда спина ноет.'
    },
    muscles: { en: 'Lower abdominals, buttocks, small muscles along the lower back', ru: 'Нижние отделы мышц живота, ягодичные мышцы, мелкие мышцы вдоль поясницы' },
    level: 1,
    equipment: ['mat'],
    minutes: 3,
    position: 'lying',
    setup: {
      en: 'Lie on your back with knees bent and feet flat, hip-width apart. Let your arms rest by your sides.',
      ru: 'Лягте на спину, согните колени, стопы поставьте на пол на ширине таза. Руки свободно лежат вдоль тела.'
    },
    steps: [
      { en: 'Notice the small gap between your lower back and the floor.', ru: 'Почувствуйте небольшой просвет между поясницей и полом.' },
      { en: 'Gently tighten your lower belly and roll your pelvis back until the gap gets smaller.', ru: 'Слегка напрягите низ живота и подкрутите таз так, чтобы просвет уменьшился.' },
      { en: 'Pause for a second without pushing through your feet.', ru: 'Задержитесь на секунду, не упираясь стопами в пол.' },
      { en: 'Roll the pelvis the other way until the gap returns, then stop in the middle.', ru: 'Плавно верните таз обратно, пока просвет не появится снова, и остановитесь в среднем положении.' },
      { en: 'Repeat at a slow, even pace, about five seconds for each full tilt.', ru: 'Повторяйте медленно и ровно, около пяти секунд на одно полное движение.' }
    ],
    breathing: { en: 'Breathe out as your back moves towards the floor, breathe in as it comes away.', ru: 'Выдыхайте, когда поясница приближается к полу, вдыхайте, когда она отходит от него.' },
    mistakes: [
      { en: 'Lifting the buttocks off the floor. Keep them heavy.', ru: 'Ягодицы отрываются от пола. Пусть они остаются расслабленными и тяжёлыми.' },
      { en: 'Pressing the back down hard. A third of your strength is plenty.', ru: 'Поясница прижимается к полу изо всех сил. Достаточно трети усилия.' },
      { en: 'Holding your breath or tensing the neck.', ru: 'Задержка дыхания и напряжённая шея.' }
    ],
    easier: { en: 'Make the tilt half the size, or do it in bed before you get up.', ru: 'Уменьшите движение вдвое или делайте его прямо в постели, перед тем как встать.' },
    harder: { en: 'Do the same tilt sitting or on hands and knees, or move on to the glute bridge.', ru: 'Делайте то же движение сидя или на четвереньках либо переходите к ягодичному мостику.' },
    caution: {
      en: 'Suitable for most people. If flattening or arching brings on leg pain, stay in the half of the movement that feels easy.',
      ru: 'Подходит большинству людей. Если при прижимании или прогибе появляется боль в ноге, работайте только в той половине движения, где вам комфортно.'
    },
    stop: {
      en: 'Stop if pain starts to travel further down the leg, or if you notice new numbness or tingling. New weakness in the leg or foot needs a same-day call to a clinician.',
      ru: 'Остановитесь, если боль начинает спускаться ниже по ноге или появляются новое онемение либо покалывание. При новой слабости в ноге или стопе свяжитесь с врачом в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 2, reps: 10, restSec: 30 },
    doseNote: {
      en: 'NHS hospital leaflets suggest about 5 to 12 slow repetitions, up to a few times a day. This is a general teaching range, not a personal prescription.',
      ru: 'В памятках британских больниц (NHS) обычно указывают 5–12 медленных повторений, до нескольких раз в день. Это общий ориентир из практики физиотерапевтов, а не личное назначение.'
    },
    evidenceNote: {
      en: 'We found no trial of pelvic tilts alone. The support is for exercise as a whole, mostly in long-lasting back pain without a specific cause.',
      ru: 'Исследований, где проверяли бы только наклоны таза, мы не нашли. Данные говорят в пользу лечебных упражнений в целом, в основном при хронической неспецифической боли в спине.'
    },
    refs: ['hayden-2021', 'who-lbp-2023', 'kch-low-back-leaflet'],
    quiet: false,
    pose: 'pelvic-tilt'
  },
  {
    id: 'cat-camel',
    name: { en: 'Cat-camel', ru: '«Кошка»: прогиб и округление спины' },
    category: 'gentle',
    purpose: {
      en: 'Warm up the whole spine by moving slowly between rounding and arching. Aim for motion rather than a stretch.',
      ru: 'Размять весь позвоночник, медленно переходя от округления к прогибу. Здесь важно само движение, тянуться до предела незачем.'
    },
    muscles: { en: 'Muscles along the spine, abdominals, muscles around the shoulder blades', ru: 'Мышцы вдоль позвоночника, мышцы живота, мышцы вокруг лопаток' },
    level: 1,
    equipment: ['mat'],
    minutes: 2,
    position: 'floor',
    setup: {
      en: 'Get onto hands and knees. Hands sit under your shoulders, knees under your hips. Put a folded towel under your knees if the floor is hard.',
      ru: 'Встаньте на четвереньки: ладони под плечами, колени под тазобедренными суставами. Если пол жёсткий, подложите под колени сложенное полотенце.'
    },
    steps: [
      { en: 'Let your spine settle in the middle and look at the floor.', ru: 'Найдите среднее положение спины, взгляд направьте в пол.' },
      { en: 'Slowly round your back towards the ceiling and let your head hang.', ru: 'Медленно округлите спину вверх, голову свободно опустите.' },
      { en: 'Without a pause, let your belly sink and your chest lift a little.', ru: 'Без остановки плавно опустите живот и слегка приподнимите грудь.' },
      { en: 'Keep going back and forth, about eight seconds for a full cycle, staying inside the comfortable range.', ru: 'Продолжайте чередовать оба положения, около восьми секунд на полный цикл, оставаясь в комфортной амплитуде.' }
    ],
    breathing: { en: 'Breathe out as you round, breathe in as your chest lifts.', ru: 'На округлении выдыхайте, на прогибе вдыхайте.' },
    mistakes: [
      { en: 'Pushing to the very end of each direction.', ru: 'Доводить движение до упора в каждую сторону.' },
      { en: 'Bending the elbows or rocking the body forwards and back.', ru: 'Сгибать локти или раскачиваться вперёд и назад.' },
      { en: 'Moving only the neck while the lower back stays still.', ru: 'Двигать только шеей, пока поясница остаётся неподвижной.' }
    ],
    easier: { en: 'Do it sitting on a chair with your hands on your thighs, or make each movement smaller.', ru: 'Делайте это сидя на стуле, положив руки на бёдра, или уменьшите амплитуду.' },
    harder: { en: 'Slow each cycle down and move one part of the spine at a time, starting from the tailbone.', ru: 'Замедлите цикл и двигайте позвоночник по частям, начиная с копчика.' },
    caution: {
      en: 'If your wrists or knees complain, rest on your fists or forearms and add padding. If one direction sends pain into the leg, leave that direction out for now.',
      ru: 'Если беспокоят запястья или колени, обопритесь на кулаки или предплечья и подложите что-нибудь мягкое. Если одно из направлений вызывает боль в ноге, пока обходитесь без него.'
    },
    stop: {
      en: 'Stop if leg pain moves lower, if tingling or numbness appears that was not there before, or if the leg feels weaker. Call a clinician the same day about new weakness.',
      ru: 'Прекратите упражнение, если боль опускается ниже по ноге, если возникают покалывание или онемение, которых раньше не было, или если нога стала слабее. О новой слабости сообщите врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 1, reps: 8, restSec: 0 },
    doseNote: {
      en: 'Common teaching is 5 to 10 slow cycles as a warm-up. It is a general range, not a personal prescription.',
      ru: 'Обычно советуют 5–10 медленных циклов в качестве разминки. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Used widely as a warm-up. We found no trial of this movement on its own, so the support comes from exercise programmes in general.',
      ru: 'Упражнение широко применяют как разминку. Исследований именно этого движения мы не нашли, поэтому опираемся на данные о программах упражнений в целом.'
    },
    refs: ['jospt-2021', 'hayden-2021', 'kch-low-back-leaflet'],
    quiet: false,
    pose: 'cat-camel'
  },
  {
    id: 'knee-rocks',
    name: { en: 'Knee rocks', ru: 'Покачивание коленями лёжа' },
    category: 'gentle',
    purpose: {
      en: 'Ease stiffness with a small, relaxed rotation of the lower back and hips.',
      ru: 'Уменьшить скованность с помощью небольшого спокойного вращения в пояснице и тазобедренных суставах.'
    },
    muscles: { en: 'Side abdominals, muscles along the lower back, hip rotators', ru: 'Косые мышцы живота, мышцы вдоль поясницы, ротаторы бедра' },
    level: 1,
    equipment: ['mat'],
    minutes: 2,
    position: 'lying',
    setup: {
      en: 'Lie on your back with knees bent and together, feet flat. Rest your arms out to the sides for balance.',
      ru: 'Лягте на спину, колени согнуты и сведены вместе, стопы на полу. Руки разведите в стороны для устойчивости.'
    },
    steps: [
      { en: 'Let both knees drift slowly to one side, only as far as feels easy.', ru: 'Медленно опустите оба колена в одну сторону, только насколько это легко.' },
      { en: 'Keep both shoulders resting on the floor.', ru: 'Оба плеча остаются на полу.' },
      { en: 'Bring your knees back through the middle and across to the other side.', ru: 'Верните колени через середину и плавно переведите в другую сторону.' },
      { en: 'Keep a gentle rhythm, about four seconds to each side.', ru: 'Держите спокойный ритм, около четырёх секунд на каждую сторону.' }
    ],
    breathing: { en: 'Breathe normally. Let the breath out as your knees go down to the side.', ru: 'Дышите свободно. Выдыхайте, когда колени опускаются в сторону.' },
    mistakes: [
      { en: 'Letting the knees drop quickly.', ru: 'Резко ронять колени.' },
      { en: 'Lifting a shoulder to reach further.', ru: 'Отрывать плечо от пола, чтобы дотянуться дальше.' },
      { en: 'Chasing the floor. The size of the movement does not matter.', ru: 'Стараться достать коленями до пола. Величина движения здесь не важна.' }
    ],
    easier: { en: 'Put a pillow on each side so your knees have something to land on.', ru: 'Положите по подушке с каждой стороны, чтобы колени мягко на них опускались.' },
    harder: { en: 'Pause for three slow breaths on each side, or lift your feet slightly off the floor.', ru: 'Задерживайтесь с каждой стороны на три спокойных вдоха и выдоха или слегка оторвите стопы от пола.' },
    caution: {
      en: 'Rotation can feel sharp during a flare. If one side is sore, work mostly on the easy side for a few days.',
      ru: 'При обострении поворот может вызывать резкие ощущения. Если в одну сторону больно, несколько дней двигайтесь в основном в ту, где легко.'
    },
    stop: {
      en: 'Take a break if the rocking pushes pain further down the leg or brings on fresh numbness or pins and needles. If a leg or foot turns weaker, speak to a clinician the same day.',
      ru: 'Сделайте паузу, если от покачиваний боль уходит ниже по ноге либо появляются новое онемение или «мурашки». Если нога или стопа ослабла, обратитесь к врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 1, reps: 10, restSec: 0, perSide: true },
    doseNote: {
      en: 'One NHS hospital leaflet suggests rocking for 45 to 60 seconds; about 10 each way is similar. General guidance, not a personal prescription.',
      ru: 'В памятке одной из британских больниц (NHS) рекомендуют покачиваться 45–60 секунд, что близко к 10 повторениям в каждую сторону. Это общий ориентир, а не личное назначение.'
    },
    evidenceNote: {
      en: 'A comfort and mobility exercise. We found no trial of knee rocks alone; exercise as a category is what has been studied.',
      ru: 'Упражнение для комфорта и подвижности. Отдельных исследований мы не нашли, изучены лечебные упражнения как группа.'
    },
    refs: ['hayden-2021', 'jospt-2021', 'kch-low-back-leaflet'],
    quiet: false,
    pose: 'knee-rocks'
  },
  {
    id: 'knee-to-chest',
    name: { en: 'Single knee to chest', ru: 'Подтягивание колена к груди' },
    category: 'gentle',
    purpose: {
      en: 'Gently bend the lower back and hip on one side. Many people find it easing after a long time standing.',
      ru: 'Мягко согнуть поясницу и тазобедренный сустав с одной стороны. Многим становится легче после долгого стояния.'
    },
    muscles: { en: 'Buttocks, lower back muscles, back of the hip', ru: 'Ягодичные мышцы, мышцы поясницы, задняя поверхность тазобедренного сустава' },
    level: 1,
    equipment: ['mat'],
    minutes: 2,
    position: 'lying',
    setup: {
      en: 'Lie on your back with both knees bent and feet flat. Rest your head on a thin pillow if your neck feels tight.',
      ru: 'Лягте на спину, согните оба колена, стопы на полу. Если шея напряжена, положите под голову тонкую подушку.'
    },
    steps: [
      { en: 'Lift one knee and hold it with both hands, behind the thigh or over the shin.', ru: 'Поднимите одно колено и обхватите ногу руками под бедром или за голень.' },
      { en: 'Draw the knee towards your chest until you feel a light stretch in the buttock or lower back.', ru: 'Подтяните колено к груди до лёгкого натяжения в ягодице или пояснице.' },
      { en: 'Keep the other foot on the floor and your shoulders loose.', ru: 'Вторая стопа остаётся на полу, плечи расслаблены.' },
      { en: 'Hold for the set time, lower the leg slowly, then change sides.', ru: 'Удерживайте заданное время, медленно опустите ногу и поменяйте сторону.' }
    ],
    breathing: { en: 'Breathe slowly into your belly. With each breath out, let the hip soften a little more.', ru: 'Дышите медленно, животом. С каждым выдохом чуть больше расслабляйте область тазобедренного сустава.' },
    mistakes: [
      { en: 'Pulling hard or bouncing.', ru: 'Тянуть с силой или пружинить.' },
      { en: 'Pressing on a sore kneecap. Hold behind the thigh.', ru: 'Давить на больную коленную чашечку. Держите ногу под бедром.' },
      { en: 'Lifting the head and tensing the neck.', ru: 'Поднимать голову и напрягать шею.' }
    ],
    easier: { en: 'Loop a towel behind your thigh, or bring the knee only halfway up.', ru: 'Заведите полотенце под бедро и тяните за него или подтягивайте колено лишь наполовину.' },
    harder: { en: 'Straighten the resting leg along the floor, or draw both knees in together.', ru: 'Выпрямите вторую ногу на полу или подтяните к груди оба колена сразу.' },
    caution: {
      en: 'This bends the lower back, and disc-related leg pain sometimes dislikes that early on. If your leg gets worse with sitting or bending, try a smaller range or choose lying on your front.',
      ru: 'В этом упражнении поясница сгибается, а боль в ноге, связанная с диском, иногда на это реагирует, особенно в начале. Если ноге хуже от сидения и наклонов, уменьшите амплитуду или выберите положение лёжа на животе.'
    },
    stop: {
      en: 'Let go if the pain spreads lower into the leg, or if tingling or numbness starts. A leg that has become weaker should be checked by a clinician the same day.',
      ru: 'Отпустите колено, если боль распространяется ниже по ноге или начинаются покалывание и онемение. Если нога стала слабее, покажитесь врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'hold', sets: 1, reps: 3, holdSec: 15, restSec: 0, perSide: true },
    doseNote: {
      en: 'Leaflets vary from 5-second to 30-second holds. This is the low end of that general range, not a personal prescription.',
      ru: 'В памятках встречаются удержания от 5 до 30 секунд. Здесь взяты умеренные значения из общего диапазона, это не личное назначение.'
    },
    evidenceNote: {
      en: 'It appears in hospital leaflets for back pain and sciatica. We found no trial of it alone, so the support is for exercise in general.',
      ru: 'Упражнение включают в больничные памятки при боли в пояснице и ишиасе. Отдельных исследований мы не нашли, данные относятся к упражнениям в целом.'
    },
    refs: ['hayden-2021', 'who-lbp-2023', 'mwl-sciatica-leaflet'],
    quiet: false,
    pose: 'knee-to-chest'
  },
  {
    id: 'prone-lying',
    name: { en: 'Lying on your front, propped on elbows', ru: 'Лёжа на животе с опорой на предплечья' },
    category: 'gentle',
    purpose: {
      en: 'Rest in a mild backward bend after hours of sitting, and learn how your symptoms respond to it.',
      ru: 'Отдохнуть в лёгком разгибании после долгого сидения и понять, как на него отвечают ваши симптомы.'
    },
    muscles: { en: 'Mostly a resting position; light work for the shoulders and upper back', ru: 'В основном это положение отдыха; немного работают плечи и верх спины' },
    level: 1,
    equipment: ['mat'],
    minutes: 3,
    position: 'lying',
    setup: {
      en: 'Lie on your front with your legs relaxed and your forehead on your hands. Stay there for a few breaths first.',
      ru: 'Лягте на живот, ноги расслабьте, лоб положите на кисти. Сначала полежите так несколько вдохов и выдохов.'
    },
    steps: [
      { en: 'Bring your elbows under your shoulders and rest on your forearms.', ru: 'Подведите локти под плечи и обопритесь на предплечья.' },
      { en: 'Let your belly, buttocks and legs go heavy on the floor.', ru: 'Расслабьте живот, ягодицы и ноги, пусть они тяжело лежат на полу.' },
      { en: 'Look down so your neck stays long.', ru: 'Смотрите вниз, чтобы шея оставалась вытянутой.' },
      { en: 'Notice where you feel your symptoms during the hold.', ru: 'Во время удержания отметьте, где именно вы чувствуете симптомы.' },
      { en: 'Lower your chest to rest, then check the leg again before the next round.', ru: 'Опуститесь грудью на пол, отдохните и перед следующим подходом снова оцените ощущения в ноге.' }
    ],
    breathing: { en: 'Slow breaths into the belly, so you feel it press lightly against the floor.', ru: 'Медленно дышите животом, чтобы он слегка упирался в пол.' },
    mistakes: [
      { en: 'Clenching the buttocks to protect the back.', ru: 'Сжимать ягодицы, пытаясь защитить поясницу.' },
      { en: 'Sinking between the shoulder blades. Press the forearms down gently.', ru: 'Проваливаться между лопатками. Слегка отталкивайтесь предплечьями от пола.' },
      { en: 'Staying in the position while the leg pain grows.', ru: 'Оставаться в этом положении, когда боль в ноге нарастает.' }
    ],
    easier: { en: 'Stay flat on your front, or put a pillow under your belly.', ru: 'Оставайтесь лёжа на животе без подъёма или положите под живот подушку.' },
    harder: { en: 'Build up to three minutes. The next step is the press-up, which is worth checking with a clinician first.', ru: 'Постепенно дойдите до трёх минут. Следующая ступень, разгибание на прямых руках, требует предварительной консультации специалиста.' },
    caution: {
      en: 'Some people feel their leg pain retreat towards the back here, which is usually a good sign. Others feel worse, especially if standing and walking already bother them. Go by your own response.',
      ru: 'У одних боль в ноге в этом положении отступает ближе к пояснице, обычно это хороший признак. Другим становится хуже, особенно если им и так трудно стоять и ходить. Ориентируйтесь на свою реакцию.'
    },
    stop: {
      en: 'Come down and rest if pain moves away from the back and further into the leg, or if new tingling or numbness shows up. With new weakness, contact a clinician the same day.',
      ru: 'Опуститесь и отдохните, если боль уходит от поясницы дальше в ногу или возникают новые покалывание или онемение. При новой слабости обратитесь к врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'time', sets: 2, seconds: 60, restSec: 30 },
    doseNote: {
      en: 'One to three minutes in total is common physiotherapy teaching. This is a general range, not a personal prescription.',
      ru: 'В практике физиотерапевтов обычно рекомендуют от одной до трёх минут в сумме. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'It is the first step of a McKenzie-style extension series. In one trial of 66 people with a confirmed disc herniation and sciatica, McKenzie exercises plus a booklet gave long-term results similar to a single session of advice. This position was not tested alone.',
      ru: 'Это первая ступень разгибательной серии по методу Маккензи. В исследовании с участием 66 человек с подтверждённой грыжей диска и ишиасом упражнения Маккензи с брошюрой в долгосрочной перспективе дали примерно тот же результат, что и одна консультация с рекомендациями. Само это положение отдельно не проверяли.'
    },
    refs: ['kilpikoski-2024', 'jospt-2021', 'mwl-sciatica-leaflet'],
    quiet: false,
    pose: 'prone-lying'
  },
  {
    id: 'press-up',
    name: { en: 'Press-up from lying (extension in lying)', ru: 'Разгибание лёжа с опорой на руки' },
    category: 'mobility',
    purpose: {
      en: 'Repeated backward bending for people whose clinician found that this direction eases their leg symptoms.',
      ru: 'Повторное разгибание поясницы для тех, у кого специалист установил, что это направление облегчает симптомы в ноге.'
    },
    muscles: { en: 'Arms and shoulders do the lifting; the back and buttocks stay relaxed', ru: 'Работают руки и плечи, спина и ягодицы остаются расслабленными' },
    level: 2,
    equipment: ['mat'],
    minutes: 2,
    position: 'lying',
    setup: {
      en: 'Lie on your front with your hands flat on the floor beside your shoulders, as if starting a push-up.',
      ru: 'Лягте на живот, ладони поставьте на пол рядом с плечами, как перед отжиманием.'
    },
    steps: [
      { en: 'Relax your buttocks and legs completely.', ru: 'Полностью расслабьте ягодицы и ноги.' },
      { en: 'Slowly straighten your arms and lift your chest, leaving your hips on the floor.', ru: 'Медленно выпрямляйте руки и поднимайте грудь, таз при этом остаётся на полу.' },
      { en: 'Go only as high as stays comfortable, let your belly sag, and pause for a second.', ru: 'Поднимайтесь лишь до комфортной высоты, позвольте животу провиснуть и задержитесь на секунду.' },
      { en: 'Lower yourself all the way down with control.', ru: 'Плавно опуститесь до конца.' },
      { en: 'After three repetitions, check your leg. Continue only if it feels the same or better.', ru: 'После трёх повторений оцените ощущения в ноге. Продолжайте, только если ей не хуже или стало легче.' },
      { en: 'When you finish, lie flat for a minute and check once more.', ru: 'Закончив, полежите минуту на животе и проверьте ещё раз.' }
    ],
    breathing: { en: 'Breathe out as you reach the top and let your belly drop. Breathe in on the way down.', ru: 'В верхней точке выдохните и расслабьте живот. Вдыхайте, опускаясь.' },
    mistakes: [
      { en: 'Lifting with the back muscles. Your arms do the work.', ru: 'Подниматься за счёт мышц спины. Работать должны руки.' },
      { en: 'Letting the hips come up, which takes the bend out of the lower back.', ru: 'Отрывать таз от пола: тогда поясница почти не разгибается.' },
      { en: 'Carrying on because the back feels fine while the leg gets worse.', ru: 'Продолжать, потому что спине хорошо, хотя ноге становится хуже.' }
    ],
    easier: { en: 'Go back to resting on your elbows, or place your hands further forward so the bend is smaller.', ru: 'Вернитесь к опоре на предплечья или поставьте ладони дальше вперёд, тогда прогиб станет меньше.' },
    harder: { en: 'Straighten your arms a little further each week if your leg stays calm. Extra pressure or side shifts are for your clinician to add.', ru: 'Если нога спокойна, понемногу увеличивайте высоту подъёма от недели к неделе. Дополнительное давление и смещение таза в сторону добавляет только специалист.' },
    caution: {
      en: 'This suits some people and aggravates others, which is why it waits for an examination. Take extra care if leaning back, standing or walking brings on leg symptoms.',
      ru: 'Одним это упражнение помогает, у других усиливает симптомы, поэтому сначала нужен осмотр. Будьте особенно внимательны, если симптомы в ноге появляются при отклонении назад, стоянии или ходьбе.'
    },
    stop: {
      en: 'Stop the set if pain spreads further down the leg, even when the back feels better. Stop as well for new tingling, numbness or weakness, and call a clinician the same day if the leg is weaker.',
      ru: 'Прервите подход, если боль спускается ниже по ноге, даже когда самой спине легче. Остановитесь и при новых покалывании, онемении или слабости. Если нога ослабла, позвоните врачу в тот же день.'
    },
    needsAssessment: true,
    dose: { kind: 'reps', sets: 1, reps: 10, restSec: 0 },
    doseNote: {
      en: 'Ten repetitions is the usual teaching number. How often to repeat it depends on your response, so ask the clinician who checked you. A general range, not a personal prescription.',
      ru: 'Обычно начинают с десяти повторений. Частота зависит от вашей реакции, поэтому уточните её у специалиста, который вас осматривал. Это общий ориентир, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Studied as part of the McKenzie method. In 66 people with disc herniation and sciatica, the method with a booklet did about as well over two years as one advice session. The sample was small, so a modest difference could have been missed.',
      ru: 'Упражнение изучали в составе метода Маккензи. У 66 человек с грыжей диска и ишиасом метод вместе с брошюрой за два года дал примерно тот же результат, что и одна консультация. Группа была небольшой, поэтому скромную разницу могли не заметить.'
    },
    refs: ['kilpikoski-2024', 'jospt-2021', 'mwl-sciatica-leaflet'],
    quiet: false,
    pose: 'press-up'
  },
  {
    id: 'standing-extension',
    name: { en: 'Standing back bend', ru: 'Прогиб назад стоя' },
    category: 'mobility',
    purpose: {
      en: 'Reverse the bent position after a spell of sitting. It takes under a minute beside your desk.',
      ru: 'Сменить согнутое положение после сидения. Занимает меньше минуты, прямо у рабочего стола.'
    },
    muscles: { en: 'Front of the hips and belly lengthen; back and buttocks steady you', ru: 'Удлиняются мышцы живота и передней поверхности бедра, спина и ягодицы удерживают равновесие' },
    level: 1,
    equipment: ['none'],
    minutes: 1,
    position: 'standing',
    setup: {
      en: 'Stand with feet hip-width apart and place your palms on the back of your pelvis, fingers pointing down. Stand near a desk or wall if you like support.',
      ru: 'Встаньте, стопы на ширине таза, ладони положите сзади на таз пальцами вниз. Если нужна опора, встаньте рядом со столом или стеной.'
    },
    steps: [
      { en: 'Unlock your knees and grow tall.', ru: 'Слегка согните колени и вытянитесь вверх.' },
      { en: 'Lean back slowly over your hands, letting your hips move forward a little.', ru: 'Медленно отклонитесь назад с опорой на ладони, таз при этом немного подаётся вперёд.' },
      { en: 'Pause for a second or two and keep your eyes level.', ru: 'Задержитесь на одну-две секунды, взгляд держите прямо.' },
      { en: 'Return to upright. Each repetition can go slightly further if it feels fine.', ru: 'Вернитесь в вертикальное положение. Если всё хорошо, каждое следующее повторение может быть чуть глубже.' }
    ],
    breathing: { en: 'Breathe in as you grow tall, breathe out as you lean back.', ru: 'Вытягиваясь вверх, вдохните, отклоняясь назад, выдохните.' },
    mistakes: [
      { en: 'Throwing the head back. Let the movement come from the lower back and hips.', ru: 'Запрокидывать голову. Движение идёт от поясницы и таза.' },
      { en: 'Bending the knees deeply to go further.', ru: 'Сильно сгибать колени, чтобы отклониться дальше.' },
      { en: 'Bouncing at the end.', ru: 'Пружинить в конечной точке.' }
    ],
    easier: { en: 'Keep your hands on the desk behind you and lean back only a few degrees.', ru: 'Обопритесь руками о стол позади себя и отклоняйтесь всего на несколько градусов.' },
    harder: { en: 'Add two more repetitions, or hold each one for three breaths.', ru: 'Добавьте ещё два повторения или задерживайтесь в прогибе на три вдоха и выдоха.' },
    caution: {
      en: 'If standing or walking for a while already brings on leg symptoms, leaning back may do the same. Choose a sitting or lying exercise for that day. If you get dizzy easily, keep a hand on something firm.',
      ru: 'Если симптомы в ноге и так появляются при долгом стоянии или ходьбе, прогиб может дать тот же эффект. В такой день выберите упражнение сидя или лёжа. При склонности к головокружению держитесь за устойчивую опору.'
    },
    stop: {
      en: 'Stop if leaning back sends pain further down the leg or sets off new tingling or numbness. If your foot or leg feels newly weak, get same-day medical advice.',
      ru: 'Прекратите упражнение, если при отклонении боль отдаёт ниже в ногу либо появляются новые покалывание или онемение. Если стопа или нога внезапно ослабла, получите консультацию врача в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 1, reps: 8, restSec: 0 },
    doseNote: {
      en: 'Five to ten repetitions is common teaching for a desk break. General guidance, not a personal prescription.',
      ru: 'Для перерыва в работе обычно советуют 5–10 повторений. Это общая рекомендация, а не личное назначение.'
    },
    evidenceNote: {
      en: 'We found no trial of this movement alone. Breaks that involve a change of posture have moderate-quality support for easing discomfort in office workers.',
      ru: 'Отдельных исследований этого движения мы не нашли. Для активных перерывов со сменой позы есть данные среднего качества: у офисных работников они уменьшают дискомфорт.'
    },
    refs: ['waongenngarm-2018', 'jospt-2021'],
    quiet: true,
    pose: 'standing-extension'
  },
  {
    id: 'hip-flexor-stretch',
    name: { en: 'Half-kneeling hip flexor stretch', ru: 'Растяжка сгибателей бедра стоя на одном колене' },
    category: 'mobility',
    purpose: {
      en: 'Open the front of the hip, which stays folded for hours when you sit.',
      ru: 'Растянуть мышцы спереди от тазобедренного сустава, который при сидении часами остаётся согнутым.'
    },
    muscles: { en: 'Hip flexors (iliopsoas) and the front of the thigh', ru: 'Сгибатели бедра (подвздошно-поясничная мышца) и передняя поверхность бедра' },
    level: 1,
    equipment: ['mat'],
    minutes: 2,
    position: 'floor',
    setup: {
      en: 'Kneel on one knee with padding under it. Place the other foot flat in front so both knees are at about 90 degrees. Keep a chair or wall within reach.',
      ru: 'Встаньте на одно колено, подложив под него что-нибудь мягкое. Другую стопу поставьте впереди, чтобы оба колена были согнуты примерно под 90 градусов. Рядом пусть будет стул или стена.'
    },
    steps: [
      { en: 'Stand tall through your upper body.', ru: 'Выпрямите корпус.' },
      { en: 'Tighten the buttock on the kneeling side and tuck your pelvis under slightly.', ru: 'Напрягите ягодицу со стороны опорного колена и слегка подкрутите таз.' },
      { en: 'Shift your whole body forward a few centimetres until the front of that hip stretches lightly.', ru: 'Подайте всё тело вперёд на несколько сантиметров до лёгкого натяжения спереди в тазобедренном суставе.' },
      { en: 'Hold for the set time without arching your lower back.', ru: 'Удерживайте заданное время, не прогибая поясницу.' },
      { en: 'Ease back, repeat, then change sides.', ru: 'Вернитесь назад, повторите и поменяйте сторону.' }
    ],
    breathing: { en: 'Breathe slowly. Use each breath out to keep your ribs down.', ru: 'Дышите медленно. На каждом выдохе мягко опускайте рёбра.' },
    mistakes: [
      { en: 'Leaning into the lower back to feel more stretch.', ru: 'Прогибаться в пояснице ради большего натяжения.' },
      { en: 'Letting the front heel lift.', ru: 'Отрывать пятку передней ноги.' },
      { en: 'Forgetting the pelvic tuck. Without it the stretch mostly disappears.', ru: 'Забывать подкрутить таз. Без этого растяжка почти не работает.' }
    ],
    easier: { en: 'Do it standing in a short split stance with your hands on a desk.', ru: 'Делайте упражнение стоя: одна нога чуть позади, руки на столе.' },
    harder: { en: 'Raise the arm on the kneeling side and lean slightly away from it.', ru: 'Поднимите руку со стороны опорного колена и слегка наклонитесь в противоположную сторону.' },
    caution: {
      en: 'Kneeling can bother a sore knee, so add padding or use the standing version. If the front of the thigh burns or tingles during the stretch, back off, because a nerve may be sensitive there.',
      ru: 'При больном колене подложите что-нибудь мягкое или выберите вариант стоя. Если во время растяжки спереди в бедре жжёт или покалывает, уменьшите натяжение: возможно, нерв в этой зоне раздражён.'
    },
    stop: {
      en: 'Come out of the stretch if pain runs further along the leg, or if tingling or numbness begins. Any new weakness when you stand up is a reason to call a clinician the same day.',
      ru: 'Выйдите из растяжки, если боль идёт дальше по ноге или начинаются покалывание и онемение. Если, вставая, вы заметили новую слабость, свяжитесь с врачом в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'hold', sets: 1, reps: 2, holdSec: 20, restSec: 0, perSide: true },
    doseNote: {
      en: 'Holds of 20 to 30 seconds, two or three times, are common physiotherapy teaching. A general range, not a personal prescription.',
      ru: 'В практике физиотерапевтов приняты удержания по 20–30 секунд, два-три раза. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Stretching is one of the exercise types in the Cochrane review of long-lasting back pain. This particular stretch has no trial we could find.',
      ru: 'Растяжка есть среди видов упражнений, которые оценивали в Кокрейновском обзоре по хронической боли в спине. Исследований именно этой растяжки мы не нашли.'
    },
    refs: ['hayden-2021', 'jospt-2021'],
    quiet: false,
    pose: 'hip-flexor-stretch'
  },
  {
    id: 'hamstring-stretch',
    name: { en: 'Hamstring stretch with a strap', ru: 'Растяжка задней поверхности бедра с ремнём' },
    category: 'mobility',
    purpose: {
      en: 'Loosen the back of the thigh while the floor supports your spine.',
      ru: 'Снять напряжение с мышц задней поверхности бедра, пока спина лежит на опоре.'
    },
    muscles: { en: 'Hamstrings, and the calf if you pull the toes back', ru: 'Мышцы задней поверхности бедра, а если тянуть носок на себя, то и икроножная' },
    level: 1,
    equipment: ['mat', 'strap'],
    minutes: 2,
    position: 'lying',
    setup: {
      en: 'Lie on your back with one knee bent and that foot flat. Loop a strap, belt or towel around the ball of the other foot.',
      ru: 'Лягте на спину, одну ногу согните и поставьте стопу на пол. На другую стопу, под подушечки пальцев, накиньте ремень или полотенце.'
    },
    steps: [
      { en: 'Hold both ends of the strap and lift the leg with the knee slightly bent.', ru: 'Возьмите оба конца ремня и поднимите ногу, слегка согнув колено.' },
      { en: 'Slowly straighten the knee until you feel a light stretch in the middle of the back of the thigh.', ru: 'Медленно выпрямляйте колено до лёгкого натяжения в середине задней поверхности бедра.' },
      { en: 'Keep your tailbone on the floor and your shoulders loose.', ru: 'Копчик остаётся на полу, плечи расслаблены.' },
      { en: 'Hold for the set time, bend the knee, and lower the leg.', ru: 'Удерживайте заданное время, затем согните колено и опустите ногу.' },
      { en: 'Repeat, then change legs.', ru: 'Повторите и поменяйте ногу.' }
    ],
    breathing: { en: 'Long, easy breaths out. If you are holding your breath, the stretch is too strong.', ru: 'Дышите с длинным спокойным выдохом. Если дыхание задерживается, натяжение слишком сильное.' },
    mistakes: [
      { en: 'Forcing the knee straight. A small bend is fine.', ru: 'Выпрямлять колено через силу. Небольшой сгиб допустим.' },
      { en: 'Yanking the toes back, which pulls on the nerve as well as the muscle.', ru: 'Резко тянуть носок на себя: вместе с мышцей натягивается и нерв.' },
      { en: 'Reading a sharp or electric line down the leg as a normal stretch.', ru: 'Принимать за обычную растяжку резкое ощущение, похожее на удар током вдоль ноги.' }
    ],
    easier: { en: 'Keep the knee more bent, or rest the raised heel on a chair or against a door frame.', ru: 'Сильнее согните колено или положите пятку поднятой ноги на стул либо обопритесь ею о дверной косяк.' },
    harder: { en: 'Straighten the other leg along the floor, or hold for up to 30 seconds.', ru: 'Выпрямите вторую ногу на полу или увеличьте удержание до 30 секунд.' },
    caution: {
      en: 'Tightness behind the leg can come from an irritated nerve, and stretching it harder then tends to stir it up. If this brings on your familiar leg pain, leave it out until you have been examined.',
      ru: 'Натянутость сзади в ноге иногда связана с раздражённым нервом, и сильная растяжка тогда лишь усиливает симптомы. Если упражнение вызывает вашу привычную боль в ноге, отложите его до осмотра.'
    },
    stop: {
      en: 'Lower the leg if you feel pain below the knee, or if new tingling or numbness reaches the calf or foot. If the leg feels weaker afterwards, arrange a same-day check.',
      ru: 'Опустите ногу, если боль уходит ниже колена либо в голени или стопе появляются новые покалывание и онемение. Если после упражнения нога кажется слабее, покажитесь врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'hold', sets: 1, reps: 2, holdSec: 20, restSec: 0, perSide: true },
    doseNote: {
      en: 'Two or three holds of 15 to 30 seconds is common teaching. A general range, not a personal prescription.',
      ru: 'Обычно рекомендуют два-три удержания по 15–30 секунд. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Stretching has been studied as one type of exercise for long-lasting back pain. We found no trial of this stretch alone for disc-related leg pain.',
      ru: 'Растяжку изучали как один из видов упражнений при хронической боли в спине. Исследований именно этой растяжки при боли в ноге, связанной с диском, мы не нашли.'
    },
    refs: ['hayden-2021', 'jospt-2021', 'mwl-sciatica-leaflet'],
    quiet: false,
    pose: 'hamstring-stretch'
  },
  {
    id: 'nerve-slider',
    name: { en: 'Sciatic nerve slider', ru: 'Скольжение седалищного нерва (слайдер)' },
    category: 'mobility',
    purpose: {
      en: 'Glide the sciatic nerve gently back and forth. When one end is drawn on, the other is let go, so the nerve is never held on stretch.',
      ru: 'Мягко перемещать седалищный нерв вперёд и назад. Когда с одного конца он натягивается, с другого ослабляется, поэтому нерв не остаётся в натяжении.'
    },
    muscles: { en: 'Aimed at the nerve; the thigh and shin muscles work lightly', ru: 'Упражнение направлено на нерв; мышцы бедра и голени работают слегка' },
    level: 2,
    equipment: ['mat'],
    minutes: 1,
    position: 'lying',
    setup: {
      en: 'Lie on your back with both knees bent. Hold behind one thigh so the hip is at about 90 degrees and the shin hangs relaxed. Use the side your clinician chose.',
      ru: 'Лягте на спину, согните колени. Обхватите одно бедро сзади, чтобы в тазобедренном суставе было около 90 градусов, голень свободно свисает. Работайте той ногой, которую указал специалист.'
    },
    steps: [
      { en: 'Slowly straighten the knee and, at the same time, point your toes away from you.', ru: 'Медленно разгибайте колено и одновременно тяните носок от себя.' },
      { en: 'Stop well before the leg feels tight or tingly.', ru: 'Остановитесь задолго до ощущения натяжения или покалывания.' },
      { en: 'Bend the knee again and, at the same time, draw your toes towards you.', ru: 'Снова согните колено и одновременно потяните носок на себя.' },
      { en: 'Keep the movement smooth, about four seconds there and back, with no holding at either end.', ru: 'Двигайтесь плавно, около четырёх секунд туда и обратно, без задержки в крайних точках.' }
    ],
    breathing: { en: 'Breathe freely and let the rhythm of the leg follow your breath.', ru: 'Дышите свободно, пусть движение ноги подстраивается под дыхание.' },
    mistakes: [
      { en: 'Pulling the toes back while the knee is straight. That turns a glide into a stretch.', ru: 'Тянуть носок на себя при прямом колене. Так скольжение превращается в натяжение.' },
      { en: 'Doing more because it feels easy. Nerves often answer a few hours later.', ru: 'Делать больше, потому что легко. Нерв нередко отвечает через несколько часов.' },
      { en: 'Moving fast or in jerks.', ru: 'Двигаться быстро или рывками.' }
    ],
    easier: { en: 'Straighten the knee only a quarter of the way, or move just the ankle.', ru: 'Разгибайте колено лишь на четверть или двигайте только стопой.' },
    harder: { en: 'Add a few repetitions first. Going further or adding head movement is a step to agree with your clinician.', ru: 'Сначала добавьте несколько повторений. Увеличение амплитуды или движения головой согласуйте со специалистом.' },
    caution: {
      en: 'An irritated nerve root can flare if it is moved too much or too often. That is why this one waits until a clinician has examined you and picked the version.',
      ru: 'Раздражённый корешок может отреагировать обострением на слишком большую амплитуду или частоту. Поэтому начинайте после осмотра, когда специалист подберёт вариант.'
    },
    stop: {
      en: 'Stop at once if tingling, numbness or pain moves further down the leg or lasts after you finish. New weakness, for example trouble lifting the foot, needs medical advice the same day.',
      ru: 'Сразу прекратите упражнение, если покалывание, онемение или боль спускаются ниже по ноге либо не проходят после упражнения. При новой слабости, например если трудно поднять стопу, обратитесь к врачу в тот же день.'
    },
    needsAssessment: true,
    dose: { kind: 'reps', sets: 1, reps: 10, restSec: 0 },
    doseNote: {
      en: 'Ten easy glides is a cautious start from common teaching. Trials used larger doses under supervision. General range, not a personal prescription.',
      ru: 'Десять лёгких движений считаются осторожным началом. В исследованиях нагрузка была больше, под наблюдением специалиста. Это общий ориентир, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Nerve mobilisation itself has been studied: 20 trials with 877 people pointed to less pain and disability. Most trials had a high risk of bias and small ones may have looked better than they were, so confidence is low.',
      ru: 'Саму мобилизацию нерва изучали: в 20 исследованиях с участием 877 человек боль и ограничения уменьшались. Но у большинства работ высок риск систематической ошибки, а небольшие исследования могли завысить эффект, поэтому уверенность низкая.'
    },
    refs: ['lin-2023', 'jospt-2021'],
    quiet: false,
    pose: 'nerve-slider'
  },
  {
    id: 'curl-up',
    name: { en: 'Modified curl-up', ru: 'Неполное скручивание (по Макгиллу)' },
    category: 'core',
    purpose: {
      en: 'Build endurance in the front of the trunk while your lower back stays almost still.',
      ru: 'Развить выносливость мышц живота, пока поясница остаётся почти неподвижной.'
    },
    muscles: { en: 'Front and side abdominals, deep neck flexors', ru: 'Прямая и косые мышцы живота, глубокие сгибатели шеи' },
    level: 2,
    equipment: ['mat'],
    minutes: 2,
    position: 'lying',
    setup: {
      en: 'Lie on your back with one knee bent and the other leg straight. Slide both hands, palms down, under the natural curve of your lower back.',
      ru: 'Лягте на спину, одну ногу согните, другую выпрямите. Подложите обе кисти ладонями вниз под естественный изгиб поясницы.'
    },
    steps: [
      { en: 'Tighten your belly lightly, as if you were about to cough.', ru: 'Слегка напрягите живот, как перед кашлем.' },
      { en: 'Lift your head and shoulders together by two or three centimetres.', ru: 'Поднимите голову и плечи одновременно на два-три сантиметра.' },
      { en: 'Hold for the set time. The pressure on your hands should stay the same.', ru: 'Удерживайте заданное время. Давление поясницы на кисти не должно меняться.' },
      { en: 'Lower slowly, rest for a breath or two, and repeat.', ru: 'Медленно опуститесь, отдохните один-два вдоха и повторите.' },
      { en: 'Swap the bent leg for the next set.', ru: 'В следующем подходе согните другую ногу.' }
    ],
    breathing: { en: 'Keep taking small, light breaths during the hold.', ru: 'Во время удержания продолжайте дышать неглубоко и спокойно.' },
    mistakes: [
      { en: 'Coming up high like a sit-up. This lift is tiny.', ru: 'Подниматься высоко, как при обычном подъёме корпуса. Здесь движение совсем маленькое.' },
      { en: 'Poking the chin forward. Move head and shoulders as one piece.', ru: 'Тянуться подбородком вперёд. Голова и плечи движутся как единое целое.' },
      { en: 'Flattening the lower back onto your hands.', ru: 'Вдавливать поясницу в кисти.' }
    ],
    easier: { en: 'Only take the weight of your head off the floor, or hold for three seconds.', ru: 'Лишь слегка снимите вес головы с пола или удерживайте три секунды.' },
    harder: { en: 'Lift your elbows off the floor as well, or add a repetition to each set. Keep holds at ten seconds or less.', ru: 'Дополнительно оторвите локти от пола или добавьте по одному повторению в подход. Удержание не дольше десяти секунд.' },
    caution: {
      en: 'A sore neck may dislike this one. Support your head with one hand, or train with the dead bug instead. If coughing or straining sets off your leg pain, wait until that settles.',
      ru: 'При боли в шее упражнение может не подойти. Поддерживайте голову одной рукой или выберите «мёртвого жука». Если боль в ноге возникает при кашле или натуживании, подождите, пока это пройдёт.'
    },
    stop: {
      en: 'Lower down and stop if pain runs further along the leg or if new numbness or tingling appears. Speak to a clinician the same day if the leg has lost strength.',
      ru: 'Опуститесь и прекратите упражнение, если боль проходит дальше по ноге или появились новые онемение либо покалывание. Если в ноге стало меньше силы, свяжитесь с врачом в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'hold', sets: 2, reps: 3, holdSec: 8, restSec: 30 },
    doseNote: {
      en: 'Common teaching is holds of 8 to 10 seconds with fewer repetitions in each later set. We start below that. A general range, not a personal prescription.',
      ru: 'Обычно рекомендуют удержания по 8–10 секунд и меньше повторений в каждом следующем подходе. Здесь начало легче. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Muscle activity in this exercise was measured in a laboratory study of eight healthy men. That shows which muscles work, and says nothing about pain. For pain, the support is for trunk strengthening as a group.',
      ru: 'Работу мышц в этом упражнении измеряли в лабораторном исследовании с участием восьми здоровых мужчин. Оно показывает, какие мышцы включаются, но ничего не говорит о боли. Для боли есть данные об укреплении мышц корпуса в целом.'
    },
    refs: ['jospt-2021', 'hayden-2021', 'mcgill-karpowicz-2009'],
    quiet: false,
    pose: 'curl-up'
  },
  {
    id: 'side-plank-knees',
    name: { en: 'Side plank from the knees', ru: 'Боковая планка с опорой на колени' },
    category: 'core',
    purpose: {
      en: 'Train the side of the trunk, which steadies you when you carry, reach or climb stairs.',
      ru: 'Укрепить боковые мышцы корпуса: они удерживают вас, когда вы несёте сумку, тянетесь или идёте по лестнице.'
    },
    muscles: { en: 'Side abdominals, quadratus lumborum, outer hip, shoulder', ru: 'Косые мышцы живота, квадратная мышца поясницы, средняя ягодичная мышца, мышцы плеча' },
    level: 2,
    equipment: ['mat'],
    minutes: 4,
    position: 'floor',
    setup: {
      en: 'Lie on your side with knees bent to about 90 degrees. Prop yourself on your forearm with the elbow right under the shoulder.',
      ru: 'Лягте на бок, согните колени примерно под 90 градусов. Обопритесь на предплечье, локоть точно под плечом.'
    },
    steps: [
      { en: 'Stack your knees and hips, and rest the free hand on your upper hip.', ru: 'Расположите колени и таз друг над другом, свободную руку положите на таз сверху.' },
      { en: 'Press the forearm into the floor and lift your hips.', ru: 'Надавите предплечьем на пол и поднимите таз.' },
      { en: 'Bring your hips forward so your head, hips and knees form one straight line.', ru: 'Подайте таз вперёд, чтобы голова, таз и колени оказались на одной прямой.' },
      { en: 'Hold for the set time, lower with control, and repeat.', ru: 'Удерживайте заданное время, плавно опуститесь и повторите.' },
      { en: 'Do the same on the other side.', ru: 'Выполните то же на другом боку.' }
    ],
    breathing: { en: 'Breathe quietly through the hold. Counting the seconds out loud keeps you from holding your breath.', ru: 'Во время удержания дышите спокойно. Считайте секунды вслух, тогда дыхание не задержится.' },
    mistakes: [
      { en: 'Hips drifting backwards so the body folds.', ru: 'Таз уходит назад, и тело складывается.' },
      { en: 'Sinking into the supporting shoulder.', ru: 'Проваливаться в опорное плечо.' },
      { en: 'Rolling the chest towards the floor.', ru: 'Разворачивать грудь к полу.' }
    ],
    easier: { en: 'Stand sideways to a wall and lean on your forearm, or hold for three to five seconds.', ru: 'Встаньте боком к стене и обопритесь на предплечье или удерживайте по три-пять секунд.' },
    harder: { en: 'Straighten the upper leg first. Later, straighten both and support yourself on your feet.', ru: 'Сначала выпрямите верхнюю ногу. Позже выпрямите обе и опирайтесь на стопы.' },
    caution: {
      en: 'A sore shoulder may not enjoy this. The wall version takes most of the load away. If lying on one side is uncomfortable, train the easier side and come back to the other later.',
      ru: 'При боли в плече упражнение может быть неприятным, вариант у стены снимает большую часть нагрузки. Если на одном боку лежать неудобно, работайте на другом и вернитесь к первому позже.'
    },
    stop: {
      en: 'Stop if the hold sends pain down the leg, or lower than usual, or if you notice tingling or numbness you did not have. If a leg turns weak, get medical advice that same day.',
      ru: 'Прекратите упражнение, если при удержании боль отдаёт в ногу или опускается ниже обычного либо появились покалывание и онемение, которых не было. Если нога ослабла, получите консультацию врача в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'hold', sets: 2, reps: 3, holdSec: 8, restSec: 30, perSide: true },
    doseNote: {
      en: 'Published programmes use holds of about 8 to 15 seconds for a handful of repetitions. This is the lighter end of a general range, not a personal prescription.',
      ru: 'В опубликованных программах встречаются удержания примерно по 8–15 секунд, несколько повторений. Здесь выбрана более лёгкая часть общего диапазона, это не личное назначение.'
    },
    evidenceNote: {
      en: 'The laboratory work on this exercise was done in eight healthy men and measured muscle activity. Pain results come from trunk strengthening programmes, where this is usually one part among several.',
      ru: 'В лаборатории это упражнение изучали у восьми здоровых мужчин и измеряли работу мышц. Данные о боли получены в программах укрепления корпуса, где оно обычно лишь одно из нескольких.'
    },
    refs: ['jospt-2021', 'hayden-2021', 'mcgill-karpowicz-2009', 'aaos-spine-conditioning'],
    quiet: false,
    pose: 'side-plank-knees'
  },
  {
    id: 'bird-dog',
    name: { en: 'Bird dog', ru: '«Птица-собака»: рука и противоположная нога' },
    category: 'core',
    purpose: {
      en: 'Teach your trunk to stay steady while an arm and the opposite leg move.',
      ru: 'Научить корпус оставаться устойчивым, пока двигаются рука и противоположная нога.'
    },
    muscles: { en: 'Back extensors, buttocks, deep abdominals, shoulder muscles', ru: 'Разгибатели спины, ягодичные мышцы, глубокие мышцы живота, мышцы плечевого пояса' },
    level: 2,
    equipment: ['mat'],
    minutes: 4,
    position: 'floor',
    setup: {
      en: 'Start on hands and knees, hands under shoulders and knees under hips. Find a middle position for your back, neither rounded nor arched.',
      ru: 'Встаньте на четвереньки: ладони под плечами, колени под тазобедренными суставами. Найдите среднее положение спины, без округления и без прогиба.'
    },
    steps: [
      { en: 'Tighten your belly lightly.', ru: 'Слегка напрягите живот.' },
      { en: 'Slide one foot back along the floor until the leg is straight, then lift it to hip height at most.', ru: 'Скользите одной стопой назад по полу, пока нога не выпрямится, затем поднимите её не выше уровня таза.' },
      { en: 'Reach the opposite arm forward, thumb up.', ru: 'Вытяните вперёд противоположную руку большим пальцем вверх.' },
      { en: 'Hold for the set time with your pelvis level, as if a cup of tea stood on your lower back.', ru: 'Удерживайте заданное время, таз ровный, будто на пояснице стоит чашка чая.' },
      { en: 'Bring hand and knee back to the floor and change sides.', ru: 'Верните ладонь и колено на пол и поменяйте сторону.' }
    ],
    breathing: { en: 'Breathe out as you reach. Keep breathing during the hold.', ru: 'Вытягиваясь, выдыхайте. Во время удержания не задерживайте дыхание.' },
    mistakes: [
      { en: 'Kicking the leg high, which arches the lower back.', ru: 'Высоко поднимать ногу: поясница при этом прогибается.' },
      { en: 'Letting the pelvis roll open to the side.', ru: 'Разворачивать таз в сторону.' },
      { en: 'Looking up and tightening the neck. Keep your eyes on the floor.', ru: 'Смотреть вверх и напрягать шею. Взгляд направлен в пол.' }
    ],
    easier: { en: 'Move only the leg, or only the arm, and keep the toes touching the floor.', ru: 'Двигайте только ногой или только рукой, носок оставляйте на полу.' },
    harder: { en: 'Draw small slow squares in the air with the hand and foot, or add one repetition per side.', ru: 'Медленно рисуйте в воздухе небольшие квадраты рукой и ногой или добавьте по одному повторению на сторону.' },
    caution: {
      en: 'Pad your knees and rest on your fists if your wrists hurt. If lifting the leg gives you leg pain, keep the foot on the floor and slide it only.',
      ru: 'Подложите под колени что-нибудь мягкое, а при боли в запястьях опирайтесь на кулаки. Если подъём ноги вызывает в ней боль, оставляйте стопу на полу и только скользите.'
    },
    stop: {
      en: 'Come back to hands and knees and finish there if leg pain spreads lower or if numbness or tingling begins. A new loss of strength means a same-day call to a clinician.',
      ru: 'Вернитесь на четвереньки и закончите, если боль опускается ниже по ноге либо начинаются онемение или покалывание. Если появилась новая слабость, позвоните врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'hold', sets: 2, reps: 4, holdSec: 5, restSec: 30, perSide: true },
    doseNote: {
      en: 'Programmes use holds from 5 to 15 seconds. Five seconds is a modest start in that general range, not a personal prescription.',
      ru: 'В программах встречаются удержания от 5 до 15 секунд. Пять секунд подходят для спокойного начала. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Its muscle activity was measured in eight healthy men. For symptoms, guidelines support trunk muscle training as a category, with firmer support for back pain than for leg pain.',
      ru: 'Работу мышц в этом упражнении измеряли у восьми здоровых мужчин. Если говорить о симптомах, рекомендации поддерживают тренировку мышц корпуса как группу упражнений, причём при боли в спине данные надёжнее, чем при боли в ноге.'
    },
    refs: ['jospt-2021', 'hayden-2021', 'mcgill-karpowicz-2009', 'aaos-spine-conditioning'],
    quiet: false,
    pose: 'bird-dog'
  },
  {
    id: 'dead-bug',
    name: { en: 'Dead bug', ru: '«Мёртвый жук»: рука и нога лёжа на спине' },
    category: 'core',
    purpose: {
      en: 'Practise keeping your trunk quiet while your arms and legs move, with the floor supporting your back.',
      ru: 'Тренировать устойчивость корпуса при движении рук и ног, когда спина лежит на полу.'
    },
    muscles: { en: 'Deep and front abdominals, hip flexors, shoulders', ru: 'Глубокие мышцы и прямая мышца живота, сгибатели бедра, плечи' },
    level: 2,
    equipment: ['mat'],
    minutes: 3,
    position: 'lying',
    setup: {
      en: 'Lie on your back. Raise your arms towards the ceiling and lift your legs one at a time so hips and knees are bent to about 90 degrees.',
      ru: 'Лягте на спину. Поднимите руки к потолку, затем по очереди поднимите ноги, согнув их в тазобедренных и коленных суставах примерно под 90 градусов.'
    },
    steps: [
      { en: 'Tighten your belly so your lower back rests lightly on the floor.', ru: 'Напрягите живот, чтобы поясница мягко лежала на полу.' },
      { en: 'Slowly lower one arm behind your head and the opposite heel towards the floor.', ru: 'Медленно опускайте одну руку за голову, а противоположную пятку к полу.' },
      { en: 'Go only as far as your back can stay still.', ru: 'Опускайте лишь до того момента, пока спина остаётся неподвижной.' },
      { en: 'Bring both back to the start, then use the other arm and leg.', ru: 'Верните руку и ногу в исходное положение и повторите другой парой.' }
    ],
    breathing: { en: 'Breathe out while the arm and leg go down, breathe in as they return.', ru: 'Выдыхайте, опуская руку и ногу, вдыхайте, возвращая их.' },
    mistakes: [
      { en: 'Letting the lower back lift away as the leg goes down.', ru: 'Позволять пояснице отрываться от пола, когда нога опускается.' },
      { en: 'Rushing. Each repetition takes about five seconds.', ru: 'Торопиться. Одно повторение занимает около пяти секунд.' },
      { en: 'Pressing the head into the floor.', ru: 'Вдавливать затылок в пол.' }
    ],
    easier: { en: 'Keep your arms still and just tap one heel at a time, or keep both feet on the floor and slide one out.', ru: 'Руки держите неподвижно и лишь касайтесь пола пятками по очереди или оставьте стопы на полу и скользите одной вперёд.' },
    harder: { en: 'Straighten the lowering leg more, or pause for two seconds at the bottom.', ru: 'Сильнее выпрямляйте опускаемую ногу или задерживайтесь внизу на две секунды.' },
    caution: {
      en: 'Holding both legs in the air is work for the front of the hips. If that pulls on your back, start with one foot on the floor.',
      ru: 'Удержание обеих ног на весу нагружает сгибатели бедра. Если от этого тянет поясницу, начните с одной стопой на полу.'
    },
    stop: {
      en: 'Put both feet down if pain moves further along the leg or a new tingling or numb patch appears. If you notice new weakness, contact a clinician the same day.',
      ru: 'Поставьте обе стопы на пол, если боль уходит дальше по ноге или появился новый участок покалывания либо онемения. Заметив новую слабость, обратитесь к врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 2, reps: 6, restSec: 45, perSide: true },
    doseNote: {
      en: 'Six to ten slow repetitions a side is common physiotherapy teaching. A general range, not a personal prescription.',
      ru: 'В практике физиотерапевтов обычно назначают 6–10 медленных повторений на каждую сторону. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'We found no trial of the dead bug alone. Core and motor control programmes help long-lasting back pain about as well as other types of exercise.',
      ru: 'Отдельных исследований «мёртвого жука» мы не нашли. При хронической боли в спине программы на мышцы корпуса и контроль движений помогают примерно так же, как другие виды упражнений.'
    },
    refs: ['jospt-2021', 'hayden-2021'],
    quiet: false,
    pose: 'dead-bug'
  },
  {
    id: 'brace',
    name: { en: 'Abdominal brace practice', ru: 'Напряжение мышц живота (брейсинг)' },
    category: 'control',
    purpose: {
      en: 'Learn to tighten your trunk on purpose and to let it go again. Useful just before you lift something.',
      ru: 'Научиться осознанно напрягать корпус и так же осознанно расслаблять его. Пригодится перед подъёмом тяжестей.'
    },
    muscles: { en: 'The whole ring of trunk muscles: abdominals, sides and back', ru: 'Весь мышечный корсет: живот, бока и спина' },
    level: 1,
    equipment: ['none'],
    minutes: 2,
    position: 'standing',
    setup: {
      en: 'Stand tall with your feet hip-width apart and your hands on the sides of your waist, fingers pointing forward. Once you know the feeling, you can do it sitting at your desk with your hands free.',
      ru: 'Встаньте прямо, стопы на ширине таза, ладони положите на бока у талии пальцами вперёд. Когда поймёте ощущение, можно выполнять упражнение сидя за рабочим столом, без помощи рук.'
    },
    steps: [
      { en: 'Let your belly go soft first.', ru: 'Сначала полностью расслабьте живот.' },
      { en: 'Tighten as if someone were about to nudge you. You should feel the muscles firm up under your fingers all the way round.', ru: 'Напрягите корпус так, будто вас сейчас слегка толкнут. Под пальцами мышцы должны уплотниться со всех сторон.' },
      { en: 'Use about a third of your full strength.', ru: 'Прикладывайте примерно треть полной силы.' },
      { en: 'Hold for the set time while you keep breathing.', ru: 'Удерживайте заданное время и продолжайте дышать.' },
      { en: 'Relax fully for about five seconds before the next one.', ru: 'Полностью расслабьтесь примерно на пять секунд перед следующим повторением.' }
    ],
    breathing: { en: 'Small, regular breaths. If you cannot speak a short sentence, ease off.', ru: 'Дышите неглубоко и ровно. Если не получается произнести короткую фразу, ослабьте напряжение.' },
    mistakes: [
      { en: 'Sucking the belly in. Keep your waist the same width.', ru: 'Втягивать живот. Талия должна оставаться той же ширины.' },
      { en: 'Bracing at full power.', ru: 'Напрягаться изо всех сил.' },
      { en: 'Staying braced all shift. Your back needs to relax as well.', ru: 'Держать напряжение всю смену. Спине нужно и расслабляться.' }
    ],
    easier: { en: 'Learn it lying on your back with knees bent, hold for five seconds, or cough lightly once to find the right muscles.', ru: 'Освойте упражнение лёжа на спине с согнутыми коленями, удерживайте по пять секунд или один раз слегка кашляните, чтобы почувствовать нужные мышцы.' },
    harder: { en: 'Hold the brace while you stand up from a chair, lift one foot, or pick up a light bag.', ru: 'Сохраняйте напряжение, когда встаёте со стула, поднимаете одну ногу или берёте лёгкую сумку.' },
    caution: {
      en: 'Holding your breath while bracing raises blood pressure for a moment, so keep the breath moving, especially if you have heart or blood pressure problems.',
      ru: 'Если при напряжении задерживать дыхание, давление на время повышается. Дышите непрерывно, особенно при болезнях сердца или проблемах с давлением.'
    },
    stop: {
      en: 'Let go if bracing sends pain further into the leg or brings on new tingling or numbness. For new weakness in a leg or foot, ring a clinician the same day.',
      ru: 'Расслабьтесь, если от напряжения боль уходит дальше в ногу или появляются новые покалывание либо онемение. При новой слабости в ноге или стопе позвоните врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'hold', sets: 1, reps: 5, holdSec: 10, restSec: 0 },
    doseNote: {
      en: 'Five holds of about ten seconds is common teaching for learning the skill. General guidance, not a personal prescription.',
      ru: 'Для освоения навыка обычно предлагают пять удержаний примерно по десять секунд. Это общая рекомендация, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Bracing is a skill taught inside trunk training programmes. We found no trial showing that bracing practice alone reduces pain.',
      ru: 'Этому навыку учат в рамках программ тренировки корпуса. Исследований, которые показали бы, что одна только такая тренировка уменьшает боль, мы не нашли.'
    },
    refs: ['jospt-2021', 'hayden-2021', 'aaos-spine-conditioning'],
    quiet: true,
    pose: 'brace'
  },
  {
    id: 'rock-back',
    name: { en: 'Hands-and-knees rock-back', ru: 'Отведение таза назад на четвереньках' },
    category: 'control',
    purpose: {
      en: 'Practise bending at the hips while your back keeps its shape. It prepares you for the hip hinge and for getting down to the floor.',
      ru: 'Учиться сгибаться в тазобедренных суставах, сохраняя форму спины. Подготавливает к наклону и к тому, чтобы опускаться на пол.'
    },
    muscles: { en: 'Buttocks, deep abdominals, back muscles, shoulders', ru: 'Ягодичные мышцы, глубокие мышцы живота, мышцы спины, плечи' },
    level: 1,
    equipment: ['mat'],
    minutes: 2,
    position: 'floor',
    setup: {
      en: 'Start on hands and knees with your knees slightly wider than your hips. Let your back settle in a comfortable middle position.',
      ru: 'Встаньте на четвереньки, колени чуть шире таза. Найдите удобное среднее положение спины.'
    },
    steps: [
      { en: 'Tighten your belly just a little.', ru: 'Совсем немного напрягите живот.' },
      { en: 'Slowly move your hips back towards your heels.', ru: 'Медленно отводите таз назад, к пяткам.' },
      { en: 'Stop at the point where your lower back would start to round.', ru: 'Остановитесь там, где поясница вот-вот начнёт округляться.' },
      { en: 'Push gently through your hands and glide back to the start.', ru: 'Мягко оттолкнитесь руками и вернитесь в исходное положение.' }
    ],
    breathing: { en: 'Breathe in as you go back, breathe out as you come forward.', ru: 'Отводя таз, вдыхайте, возвращаясь, выдыхайте.' },
    mistakes: [
      { en: 'Dropping onto the heels at the end.', ru: 'Резко садиться на пятки в конце.' },
      { en: 'Shrugging the shoulders towards the ears.', ru: 'Поднимать плечи к ушам.' },
      { en: 'Moving fast and losing the position of the back.', ru: 'Двигаться быстро и терять положение спины.' }
    ],
    easier: { en: 'Rock back only a hand’s width, or put a cushion between your heels and buttocks.', ru: 'Отводите таз всего на ширину ладони или положите подушку между пятками и ягодицами.' },
    harder: { en: 'Rock back, then raise one arm forward without shifting your body.', ru: 'Отведите таз назад и поднимите вперёд одну руку, не смещая корпус.' },
    caution: {
      en: 'Deep knee bending can bother sore knees, so shorten the movement. If you simply want a resting stretch, letting your back round at the end is fine as long as your leg stays calm.',
      ru: 'При больных коленях глубокое сгибание может быть неприятным, уменьшите амплитуду. Если вам хочется просто отдохнуть в этой позе, спина может и округлиться, если симптомы в ноге при этом не усиливаются.'
    },
    stop: {
      en: 'Stop if rocking back draws pain further down the leg or brings numbness or tingling you did not have before. New weakness calls for same-day medical advice.',
      ru: 'Прекратите упражнение, если при отведении таза боль тянется ниже по ноге или возникают онемение и покалывание, которых раньше не было. Новая слабость требует консультации врача в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 2, reps: 8, restSec: 30 },
    doseNote: {
      en: 'Eight or so slow repetitions is ordinary physiotherapy teaching. No trial set this number. It is a general range, not a personal prescription.',
      ru: 'Около восьми медленных повторений соответствуют обычной практике физиотерапевтов. Это число не взято из исследования. Общий ориентир, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Movement control training as a category is supported by a guideline for long-lasting back pain. We found no study of this drill alone.',
      ru: 'Тренировку контроля движений как группу упражнений поддерживают клинические рекомендации по хронической боли в спине. Исследований одного этого упражнения мы не нашли.'
    },
    refs: ['jospt-2021', 'hayden-2021'],
    quiet: false,
    pose: 'rock-back'
  },
  {
    id: 'pallof-press',
    name: { en: 'Pallof press', ru: 'Жим Паллофа' },
    category: 'core',
    purpose: {
      en: 'Train your trunk to resist twisting while your arms move.',
      ru: 'Научить корпус сопротивляться скручиванию, пока двигаются руки.'
    },
    muscles: { en: 'Side abdominals, deep trunk muscles, buttocks, shoulders', ru: 'Косые мышцы живота, глубокие мышцы корпуса, ягодичные мышцы, плечи' },
    level: 3,
    equipment: ['band', 'cable'],
    minutes: 4,
    position: 'standing',
    setup: {
      en: 'Fix a band or set a cable at chest height. Stand side-on to it, feet shoulder-width apart, knees soft, and hold the handle at your chest with both hands.',
      ru: 'Закрепите эспандер или установите блок на уровне груди. Встаньте к нему боком, стопы на ширине плеч, колени слегка согнуты, рукоять держите обеими руками у груди.'
    },
    steps: [
      { en: 'Step away until you feel a light pull to the side.', ru: 'Отойдите настолько, чтобы почувствовать лёгкую тягу в сторону.' },
      { en: 'Tighten your belly and buttocks a little.', ru: 'Слегка напрягите живот и ягодицы.' },
      { en: 'Press your hands straight out in front of your chest without letting your body turn.', ru: 'Выпрямите руки перед грудью, не позволяя корпусу повернуться.' },
      { en: 'Pause for two seconds.', ru: 'Задержитесь на две секунды.' },
      { en: 'Bring your hands back slowly. Finish the set, then face the other way.', ru: 'Медленно верните руки к груди. Закончив подход, повернитесь к опоре другим боком.' }
    ],
    breathing: { en: 'Breathe out as you press, breathe in as your hands return.', ru: 'На жиме выдыхайте, возвращая руки, вдыхайте.' },
    mistakes: [
      { en: 'Using so much resistance that the hips or shoulders turn.', ru: 'Брать такое сопротивление, при котором таз или плечи разворачиваются.' },
      { en: 'Leaning away from the band.', ru: 'Отклоняться в сторону от эспандера.' },
      { en: 'Locking the knees.', ru: 'Полностью выпрямлять и «запирать» колени.' }
    ],
    easier: { en: 'Stand closer to the anchor, use a lighter band, or press only halfway out.', ru: 'Встаньте ближе к точке крепления, возьмите эспандер полегче или выпрямляйте руки наполовину.' },
    harder: { en: 'Step further away, or do it half kneeling.', ru: 'Отойдите дальше или выполняйте упражнение стоя на одном колене.' },
    caution: {
      en: 'This adds load to a trunk that may still be sensitive, so get it approved after an examination. Check that the band is undamaged and firmly fixed before each set.',
      ru: 'Упражнение даёт нагрузку на корпус, который ещё может быть чувствительным, поэтому приступайте после осмотра и с одобрения специалиста. Перед каждым подходом проверяйте, что эспандер цел и надёжно закреплён.'
    },
    stop: {
      en: 'Set the handle down if the press brings pain further into the leg, new pins and needles, or numbness. If the leg is weaker than before, speak to a clinician the same day.',
      ru: 'Отпустите рукоять, если при жиме боль уходит дальше в ногу или появляются новые «мурашки» либо онемение. Если нога слабее, чем раньше, свяжитесь с врачом в тот же день.'
    },
    needsAssessment: true,
    dose: { kind: 'reps', sets: 2, reps: 8, restSec: 60, perSide: true },
    doseNote: {
      en: 'Two or three sets of 8 to 10 a side is common teaching in rehab and gyms. A general range, not a personal prescription.',
      ru: 'В реабилитации и тренажёрном зале обычно делают два-три подхода по 8–10 повторений на сторону. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'We found no trial of this exercise for back or leg pain. The support is for trunk strengthening as a group.',
      ru: 'Исследований этого упражнения при боли в спине или ноге мы не нашли. Данные относятся к укреплению мышц корпуса в целом.'
    },
    refs: ['jospt-2021', 'hayden-2021', 'who-lbp-2023'],
    quiet: false,
    pose: 'pallof-press'
  },
  {
    id: 'suitcase-carry',
    name: { en: 'Suitcase carry', ru: 'Ходьба с грузом в одной руке' },
    category: 'core',
    purpose: {
      en: 'Walk upright with weight in one hand. It trains the side of your trunk for real bags and boxes.',
      ru: 'Ходить ровно с весом в одной руке. Готовит боковые мышцы корпуса к настоящим сумкам и коробкам.'
    },
    muscles: { en: 'Side abdominals, quadratus lumborum, outer hip, grip', ru: 'Косые мышцы живота, квадратная мышца поясницы, средняя ягодичная мышца, мышцы кисти' },
    level: 3,
    equipment: ['dumbbell'],
    minutes: 3,
    position: 'walking',
    setup: {
      en: 'Clear a straight path of about ten metres. Put one dumbbell beside your foot, a weight you could hold for a minute without strain.',
      ru: 'Освободите прямую дорожку примерно в десять метров. Поставьте рядом со стопой одну гантель такого веса, который вы легко удержите минуту.'
    },
    steps: [
      { en: 'Bend at your hips and knees and pick the weight up close to your leg.', ru: 'Согните ноги в тазобедренных и коленных суставах и поднимите вес вплотную к ноге.' },
      { en: 'Stand tall with both shoulders level.', ru: 'Выпрямитесь, плечи на одном уровне.' },
      { en: 'Walk at a calm pace with short, even steps for the set time.', ru: 'Идите спокойно, короткими ровными шагами заданное время.' },
      { en: 'Put the weight down with control and change hands.', ru: 'Плавно поставьте вес и поменяйте руку.' }
    ],
    breathing: { en: 'Breathe in time with your steps. Avoid holding your breath.', ru: 'Дышите в такт шагам, не задерживайте дыхание.' },
    mistakes: [
      { en: 'Leaning towards the weight or away from it.', ru: 'Наклоняться к весу или в противоположную сторону.' },
      { en: 'Letting the weight bump against your leg.', ru: 'Позволять гантели биться о ногу.' },
      { en: 'Dropping it at the end with a rounded, tired back.', ru: 'Бросать вес в конце, согнувшись от усталости.' }
    ],
    easier: { en: 'Hold a light shopping bag, or carry something in each hand to share the load.', ru: 'Возьмите лёгкую сумку или распределите вес на обе руки.' },
    harder: { en: 'Add ten seconds first. After a few easy sessions, take the next size of dumbbell.', ru: 'Сначала добавьте десять секунд. После нескольких лёгких занятий возьмите следующую по весу гантель.' },
    caution: {
      en: 'A one-sided load asks more of the lower back than the same weight split between two hands. Have it approved after an examination, and start lighter than your arm would like.',
      ru: 'Груз с одной стороны нагружает поясницу сильнее, чем тот же вес в двух руках. Сначала пройдите осмотр и получите одобрение специалиста, а вес возьмите меньше, чем позволяет рука.'
    },
    stop: {
      en: 'Put the weight down if pain runs further down the leg, or if your foot starts to tingle or go numb. A foot that catches or slaps the floor is new weakness and needs same-day medical advice.',
      ru: 'Поставьте вес, если боль опускается ниже по ноге либо стопа начинает неметь или покалывать. Если стопа цепляется за пол или шлёпает, это новая слабость, нужна консультация врача в тот же день.'
    },
    needsAssessment: true,
    dose: { kind: 'time', sets: 2, seconds: 20, restSec: 45, perSide: true },
    doseNote: {
      en: 'Two to four carries of 20 to 30 metres a side is common teaching. Twenty seconds covers roughly the lower end. A general range, not a personal prescription.',
      ru: 'Обычно советуют два-четыре прохода по 20–30 метров с каждой стороны. Двадцать секунд примерно соответствуют нижней границе. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'We found no trial of loaded carries as a treatment for back pain. The reasoning is that strengthening in general helps and that carrying is an everyday task.',
      ru: 'Исследований ходьбы с грузом как способа лечения боли в спине мы не нашли. Логика такая: укрепление мышц в целом помогает, а носить вещи приходится каждый день.'
    },
    refs: ['jospt-2021', 'hayden-2021'],
    quiet: false,
    pose: 'suitcase-carry'
  },
  {
    id: 'glute-bridge',
    name: { en: 'Glute bridge', ru: 'Ягодичный мостик' },
    category: 'hip',
    purpose: {
      en: 'Wake up and strengthen the buttocks, which share the work with your lower back when you stand and lift.',
      ru: 'Включить и укрепить ягодичные мышцы: они делят нагрузку с поясницей, когда вы встаёте и поднимаете вещи.'
    },
    muscles: { en: 'Buttocks, hamstrings, deep trunk muscles', ru: 'Ягодичные мышцы, задняя поверхность бедра, глубокие мышцы корпуса' },
    level: 1,
    equipment: ['mat'],
    minutes: 3,
    position: 'lying',
    setup: {
      en: 'Lie on your back with knees bent, feet flat and hip-width apart. Your heels should be a hand’s length from your buttocks.',
      ru: 'Лягте на спину, согните колени, стопы на полу на ширине таза. От пяток до ягодиц примерно длина ладони.'
    },
    steps: [
      { en: 'Tighten your belly a little and squeeze your buttocks.', ru: 'Слегка напрягите живот и сожмите ягодицы.' },
      { en: 'Push through your heels and lift your hips until shoulders, hips and knees line up.', ru: 'Надавите пятками на пол и поднимите таз, пока плечи, таз и колени не окажутся на одной линии.' },
      { en: 'Pause for a second and feel the work in your buttocks.', ru: 'Задержитесь на секунду и почувствуйте работу ягодиц.' },
      { en: 'Lower slowly over two to three seconds.', ru: 'Медленно опускайтесь две-три секунды.' }
    ],
    breathing: { en: 'Breathe out as you lift, breathe in as you lower.', ru: 'Поднимая таз, выдыхайте, опуская, вдыхайте.' },
    mistakes: [
      { en: 'Lifting so high that the lower back arches.', ru: 'Поднимать таз так высоко, что поясница прогибается.' },
      { en: 'Letting the knees fall in or drift apart.', ru: 'Сводить или разводить колени.' },
      { en: 'Feeling it only in the hamstrings. Bring your heels a little closer.', ru: 'Чувствовать работу только в задней поверхности бедра. Подвиньте пятки чуть ближе.' }
    ],
    easier: { en: 'Lift only halfway, or squeeze the buttocks without lifting.', ru: 'Поднимайте таз наполовину или просто напрягайте ягодицы без подъёма.' },
    harder: { en: 'Hold the top for five seconds, then move on to lifting one foot off the floor at the top.', ru: 'Удерживайте верхнее положение пять секунд, затем переходите к варианту, где наверху одна стопа отрывается от пола.' },
    caution: {
      en: 'Hamstring cramp is common at first and harmless; rest and shorten the hold. If the top position bothers your back, stay lower.',
      ru: 'В начале заднюю поверхность бедра часто сводит судорогой. Это не опасно: отдохните и сократите удержание. Если верхнее положение неприятно для поясницы, поднимайтесь ниже.'
    },
    stop: {
      en: 'Rest if the lift sends pain further down the leg or starts new tingling or numbness. If the leg feels weaker, get checked the same day.',
      ru: 'Прервитесь, если при подъёме боль отдаёт ниже в ногу или появляются новые покалывание и онемение. Если нога стала слабее, покажитесь врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 2, reps: 10, restSec: 45 },
    doseNote: {
      en: 'Two or three sets of 10 to 15 is common physiotherapy teaching. A general range, not a personal prescription.',
      ru: 'В практике физиотерапевтов обычно назначают два-три подхода по 10–15 повторений. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Bridges appear in many exercise programmes for back pain. The programmes were studied as a whole, and we found no trial of the bridge alone.',
      ru: 'Мостик входит во многие программы упражнений при боли в спине. Изучали программы целиком, исследований одного мостика мы не нашли.'
    },
    refs: ['jospt-2021', 'hayden-2021', 'aaos-spine-conditioning'],
    quiet: false,
    pose: 'glute-bridge'
  },
  {
    id: 'clamshell',
    name: { en: 'Clamshell', ru: '«Ракушка»: разведение коленей лёжа на боку' },
    category: 'hip',
    purpose: {
      en: 'Strengthen the outer hip, which keeps your pelvis level when you walk.',
      ru: 'Укрепить наружные мышцы таза, которые удерживают его ровно при ходьбе.'
    },
    muscles: { en: 'Side and deep buttock muscles', ru: 'Средняя ягодичная мышца и глубокие ротаторы бедра' },
    level: 1,
    equipment: ['mat'],
    minutes: 4,
    position: 'lying',
    setup: {
      en: 'Lie on your side with knees bent and feet together. Rest your head on your arm or a pillow, and put your upper hand on your hip.',
      ru: 'Лягте на бок, согните колени, стопы вместе. Голову положите на руку или подушку, верхнюю руку на таз.'
    },
    steps: [
      { en: 'Stack your hips one above the other.', ru: 'Расположите тазовые кости точно друг над другом.' },
      { en: 'Keep your feet touching and slowly lift the upper knee.', ru: 'Не разъединяя стоп, медленно поднимите верхнее колено.' },
      { en: 'Stop before your pelvis starts to roll back.', ru: 'Остановитесь до того, как таз начнёт отклоняться назад.' },
      { en: 'Pause for a second, then lower slowly.', ru: 'Задержитесь на секунду и медленно опустите колено.' },
      { en: 'Finish the set, then turn onto the other side.', ru: 'Закончив подход, перевернитесь на другой бок.' }
    ],
    breathing: { en: 'Breathe out as the knee opens, breathe in as it closes.', ru: 'Поднимая колено, выдыхайте, опуская, вдыхайте.' },
    mistakes: [
      { en: 'Rolling the whole body back to lift the knee higher.', ru: 'Отклонять всё тело назад, чтобы поднять колено выше.' },
      { en: 'Swinging the knee open quickly.', ru: 'Делать мах коленом.' },
      { en: 'Gripping with the front of the hip. You should feel it in the side of the buttock.', ru: 'Работать передней поверхностью бедра. Напряжение должно ощущаться сбоку в ягодице.' }
    ],
    easier: { en: 'Lie with your back against a wall and open the knee only a few centimetres.', ru: 'Лягте спиной вплотную к стене и поднимайте колено всего на несколько сантиметров.' },
    harder: { en: 'Put a light band just above your knees.', ru: 'Наденьте лёгкую ленту чуть выше коленей.' },
    caution: {
      en: 'If lying on your side presses on a sore hip, put a pillow between your knees or do the standing band walk instead.',
      ru: 'Если лёжа на боку вы чувствуете давление на болезненный тазобедренный сустав, положите подушку между коленями или замените упражнение шагами с лентой стоя.'
    },
    stop: {
      en: 'Stop if pain begins to run down the leg or goes lower than before, or if you feel new tingling or numbness. Weakness that is new, such as a knee that gives way, needs a same-day call to a clinician.',
      ru: 'Прекратите упражнение, если боль начинает отдавать в ногу или опускается ниже, чем раньше, либо возникают новые покалывание и онемение. При новой слабости, например если подкашивается колено, позвоните врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 2, reps: 10, restSec: 30, perSide: true },
    doseNote: {
      en: 'Two or three sets of 12 to 15 is common teaching; ten is a gentle way in. A general range, not a personal prescription.',
      ru: 'Обычно рекомендуют два-три подхода по 12–15 повторений, десяти достаточно для мягкого начала. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Hip strengthening is often added to back programmes. We found no trial of clamshells alone, so rely on the evidence for exercise in general.',
      ru: 'Укрепление мышц таза часто добавляют в программы для спины. Отдельных исследований «ракушки» мы не нашли, поэтому опираемся на данные об упражнениях в целом.'
    },
    refs: ['hayden-2021', 'jospt-2021'],
    quiet: false,
    pose: 'clamshell'
  },
  {
    id: 'side-leg-raise',
    name: { en: 'Side-lying leg raise', ru: 'Подъём прямой ноги лёжа на боку' },
    category: 'hip',
    purpose: {
      en: 'Strengthen the side of the hip with a longer lever than the clamshell.',
      ru: 'Укрепить боковую поверхность таза с более длинным рычагом, чем в «ракушке».'
    },
    muscles: { en: 'Side buttock muscles, side of the trunk', ru: 'Средняя и малая ягодичные мышцы, боковые мышцы корпуса' },
    level: 2,
    equipment: ['mat'],
    minutes: 4,
    position: 'lying',
    setup: {
      en: 'Lie on your side with the lower knee bent for balance. Straighten the upper leg in line with your body, or slightly behind it.',
      ru: 'Лягте на бок, нижнюю ногу согните для устойчивости. Верхнюю выпрямите на одной линии с телом или чуть позади.'
    },
    steps: [
      { en: 'Turn the toes of the upper foot slightly towards the floor.', ru: 'Слегка разверните носок верхней ноги к полу.' },
      { en: 'Tighten your belly lightly and lift the leg to about hip height.', ru: 'Немного напрягите живот и поднимите ногу примерно до уровня таза.' },
      { en: 'Pause for a second with your pelvis still.', ru: 'Задержитесь на секунду, таз неподвижен.' },
      { en: 'Lower over two to three seconds without letting the leg drop.', ru: 'Опускайте ногу две-три секунды, не роняя её.' },
      { en: 'Finish the set, then change sides.', ru: 'Закончив подход, поменяйте сторону.' }
    ],
    breathing: { en: 'Breathe out on the way up, breathe in on the way down.', ru: 'На подъёме выдыхайте, на опускании вдыхайте.' },
    mistakes: [
      { en: 'Lifting very high, which tips the pelvis instead of working the hip.', ru: 'Поднимать ногу слишком высоко: тогда наклоняется таз, а бедро почти не работает.' },
      { en: 'Letting the leg drift forward.', ru: 'Позволять ноге уходить вперёд.' },
      { en: 'Turning the toes up, which moves the work to the front of the thigh.', ru: 'Разворачивать носок вверх: нагрузка смещается на переднюю поверхность бедра.' }
    ],
    easier: { en: 'Bend the upper knee a little, or use the clamshell for a week or two first.', ru: 'Немного согните колено верхней ноги или сначала неделю-другую делайте «ракушку».' },
    harder: { en: 'Hold each lift for three seconds, or add a light band above the knees.', ru: 'Удерживайте каждый подъём три секунды или наденьте лёгкую ленту выше коленей.' },
    caution: {
      en: 'Tenderness at the outside of the hip can flare with too many repetitions. Do fewer, more slowly, and use a pillow under your waist if that side feels unsupported.',
      ru: 'Если наружная часть бедра болезненна, большое число повторений может её раздражать. Делайте меньше и медленнее, а под талию при необходимости подложите подушку.'
    },
    stop: {
      en: 'Stop if lifting the leg brings on pain that travels below where you usually feel it, or if skin feels newly numb or tingly. If you suddenly cannot lift the leg as before, contact a clinician the same day.',
      ru: 'Прекратите упражнение, если при подъёме ноги боль уходит ниже привычного места или кожа начинает неметь либо покалывать. Если вы вдруг не можете поднять ногу так, как раньше, обратитесь к врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 2, reps: 8, restSec: 30, perSide: true },
    doseNote: {
      en: 'Common teaching is two or three sets of about 12. Eight is a lighter start. A general range, not a personal prescription.',
      ru: 'Обычно назначают два-три подхода примерно по 12 повторений. Восемь подходят для лёгкого начала. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'We found no trial of this exercise alone for back or leg pain. It belongs to the strengthening group that guidelines support.',
      ru: 'Исследований этого упражнения отдельно при боли в спине или ноге мы не нашли. Оно относится к силовым упражнениям, которые поддерживают клинические рекомендации.'
    },
    refs: ['jospt-2021', 'hayden-2021'],
    quiet: false,
    pose: 'side-leg-raise'
  },
  {
    id: 'hip-hinge',
    name: { en: 'Hip hinge with a stick', ru: 'Наклон в тазобедренных суставах с палкой' },
    category: 'control',
    purpose: {
      en: 'Learn to bend from the hips so your legs share the load. Handy for sinks, low shelves and light lifting.',
      ru: 'Научиться наклоняться за счёт тазобедренных суставов, чтобы ноги брали на себя часть нагрузки. Пригодится у раковины, у нижней полки и при подъёме лёгких вещей.'
    },
    muscles: { en: 'Buttocks, hamstrings, back extensors', ru: 'Ягодичные мышцы, задняя поверхность бедра, разгибатели спины' },
    level: 1,
    equipment: ['stick'],
    minutes: 2,
    position: 'standing',
    setup: {
      en: 'Stand with feet hip-width apart. Hold a broomstick along your back so it touches your head, upper back and tailbone. One hand is behind your neck, the other behind your lower back.',
      ru: 'Встаньте, стопы на ширине таза. Держите палку или черенок швабры вдоль спины так, чтобы она касалась затылка, верха спины и копчика. Одна рука за шеей, другая за поясницей.'
    },
    steps: [
      { en: 'Soften your knees and leave them there.', ru: 'Слегка согните колени и сохраняйте этот угол.' },
      { en: 'Push your hips straight back, as if closing a drawer behind you.', ru: 'Отведите таз прямо назад, будто закрываете им ящик.' },
      { en: 'Let your chest tip forward while the stick keeps its three points of contact.', ru: 'Корпус наклоняется вперёд, палка по-прежнему касается трёх точек.' },
      { en: 'Stop when you feel a light pull in your hamstrings.', ru: 'Остановитесь, когда почувствуете лёгкое натяжение по задней поверхности бёдер.' },
      { en: 'Squeeze your buttocks and bring your hips forward to stand.', ru: 'Напрягите ягодицы и верните таз вперёд, выпрямляясь.' }
    ],
    breathing: { en: 'Breathe in as you tip forward, breathe out as you stand up.', ru: 'Наклоняясь, вдыхайте, выпрямляясь, выдыхайте.' },
    mistakes: [
      { en: 'Turning it into a squat by bending the knees more and more.', ru: 'Всё сильнее сгибать колени и превращать наклон в приседание.' },
      { en: 'Losing contact with the stick at the tailbone or the head.', ru: 'Терять контакт палки с копчиком или затылком.' },
      { en: 'Leaning back at the top.', ru: 'Отклоняться назад в верхней точке.' }
    ],
    easier: { en: 'Stand a hand’s length in front of a wall and simply touch it with your buttocks.', ru: 'Встаньте спиной к стене на расстоянии ладони и просто касайтесь её ягодицами.' },
    harder: { en: 'Put the stick away and slide your hands down your thighs, or hinge on one leg with a hand on a table.', ru: 'Уберите палку и скользите ладонями по бёдрам или выполняйте наклон на одной ноге, держась за стол.' },
    caution: {
      en: 'This is one comfortable way to bend, and backs are built to bend in others too. If bending forward brings on your leg pain, make the movement smaller for now.',
      ru: 'Это один из удобных способов наклоняться, спина рассчитана и на другие. Если наклон вперёд вызывает боль в ноге, пока уменьшите амплитуду.'
    },
    stop: {
      en: 'Straighten up and stop if bending drives pain further down the leg or brings on tingling or numbness that is new. A leg that feels newly weak is a reason for a same-day call.',
      ru: 'Выпрямитесь и прекратите упражнение, если при наклоне боль продвигается ниже по ноге или появляются новые покалывание и онемение. Новая слабость в ноге требует звонка врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 2, reps: 8, restSec: 30 },
    doseNote: {
      en: 'Two or three sets of about ten is ordinary teaching for learning the pattern. A general range, not a personal prescription.',
      ru: 'Для освоения движения обычно делают два-три подхода примерно по десять повторений. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Movement control training is supported as a category. We found no trial showing that hinging prevents back injury, so treat it as a useful skill.',
      ru: 'Тренировку контроля движений поддерживают как группу упражнений. Исследований, доказывающих, что такой наклон предотвращает травмы спины, мы не нашли. Относитесь к нему как к полезному навыку.'
    },
    refs: ['jospt-2021', 'hayden-2021'],
    quiet: false,
    pose: 'hip-hinge'
  },
  {
    id: 'sit-to-stand',
    name: { en: 'Sit to stand', ru: 'Вставание со стула' },
    category: 'hip',
    purpose: {
      en: 'Strengthen your legs and hips with a movement you already do all day.',
      ru: 'Укрепить ноги и мышцы таза движением, которое вы и так делаете целый день.'
    },
    muscles: { en: 'Front of the thighs, buttocks, trunk muscles', ru: 'Передняя поверхность бедра, ягодичные мышцы, мышцы корпуса' },
    level: 1,
    equipment: ['chair'],
    minutes: 2,
    position: 'sitting',
    setup: {
      en: 'Sit near the front of a firm chair that cannot roll. Place your feet hip-width apart, slightly behind your knees.',
      ru: 'Сядьте ближе к краю устойчивого стула без колёс. Стопы поставьте на ширине таза, чуть позади коленей.'
    },
    steps: [
      { en: 'Cross your arms over your chest or reach them forward.', ru: 'Скрестите руки на груди или вытяните их вперёд.' },
      { en: 'Lean your chest forward from the hips until your nose is over your toes.', ru: 'Наклоните корпус вперёд, сгибаясь в тазобедренных суставах, пока нос не окажется над носками.' },
      { en: 'Push through your whole foot and stand up tall.', ru: 'Оттолкнитесь всей стопой и полностью выпрямитесь.' },
      { en: 'Move your hips back and lower yourself slowly until you touch the chair.', ru: 'Отведите таз назад и медленно опускайтесь, пока не коснётесь стула.' }
    ],
    breathing: { en: 'Breathe in before you move, breathe out as you stand.', ru: 'Перед движением вдохните, вставая, выдохните.' },
    mistakes: [
      { en: 'Dropping onto the seat.', ru: 'Плюхаться на сиденье.' },
      { en: 'Letting the knees fall towards each other.', ru: 'Сводить колени внутрь.' },
      { en: 'Rocking for momentum. Slow down or use a higher seat.', ru: 'Раскачиваться для разгона. Двигайтесь медленнее или возьмите стул повыше.' }
    ],
    easier: { en: 'Push off with your hands, or raise the seat with a firm cushion.', ru: 'Помогайте себе руками или положите на сиденье плотную подушку.' },
    harder: { en: 'Use a lower chair, take three seconds to sit down, or hold a light weight at your chest.', ru: 'Возьмите стул пониже, опускайтесь три секунды или держите лёгкий вес у груди.' },
    caution: {
      en: 'Sore knees usually prefer a higher seat. If you have been sitting for a long time, take the first repetition slowly.',
      ru: 'При боли в коленях обычно удобнее высокое сиденье. После долгого сидения первое повторение делайте медленно.'
    },
    stop: {
      en: 'Sit down and rest if standing up sends pain further into the leg or gives you new tingling or numbness. If one leg can no longer push as it did, speak to a clinician the same day.',
      ru: 'Сядьте и отдохните, если при вставании боль уходит дальше в ногу или появляются новые покалывание и онемение. Если одна нога перестала отталкиваться так, как прежде, свяжитесь с врачом в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 2, reps: 8, restSec: 45 },
    doseNote: {
      en: 'An NHS hospital back leaflet uses 8 to 12 repetitions. A general range, not a personal prescription.',
      ru: 'В памятке одной из британских больниц (NHS) по боли в спине указано 8–12 повторений. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'It is strength work through a daily task. We found no trial of it alone for back pain; strengthening as a category is supported.',
      ru: 'Это силовая работа в форме повседневного движения. Отдельных исследований при боли в спине мы не нашли, силовые упражнения как группа имеют подтверждение.'
    },
    refs: ['hayden-2021', 'who-lbp-2023', 'kch-low-back-leaflet'],
    quiet: false,
    pose: 'sit-to-stand'
  },
  {
    id: 'split-squat',
    name: { en: 'Supported split squat', ru: 'Приседание в разножке с опорой' },
    category: 'hip',
    purpose: {
      en: 'Build strength one leg at a time while your trunk stays upright and lightly loaded.',
      ru: 'Развивать силу каждой ноги по отдельности, пока корпус остаётся вертикальным и мало нагруженным.'
    },
    muscles: { en: 'Front of the thighs, buttocks, hip stabilisers', ru: 'Передняя поверхность бедра, ягодичные мышцы, мышцы, стабилизирующие таз' },
    level: 3,
    equipment: ['chair', 'mat'],
    minutes: 3,
    position: 'standing',
    setup: {
      en: 'Stand beside a heavy chair or a wall and rest one hand on it. Take a long step so one foot is in front and the other behind, with the back heel up.',
      ru: 'Встаньте рядом с тяжёлым стулом или стеной и положите на опору руку. Сделайте длинный шаг: одна стопа впереди, другая сзади, задняя пятка приподнята.'
    },
    steps: [
      { en: 'Keep your feet as wide as your hips so you feel stable.', ru: 'Расставьте стопы по ширине таза, чтобы стоять устойчиво.' },
      { en: 'Lower straight down by bending both knees.', ru: 'Опускайтесь строго вниз, сгибая оба колена.' },
      { en: 'Stop halfway, or where you still feel in full control.', ru: 'Остановитесь на полпути или там, где полностью контролируете движение.' },
      { en: 'Push through the front heel and come up.', ru: 'Оттолкнитесь передней пяткой и поднимитесь.' },
      { en: 'Finish the set, then swap legs.', ru: 'Закончив подход, поменяйте ноги.' }
    ],
    breathing: { en: 'Breathe in on the way down, breathe out as you push up.', ru: 'Опускаясь, вдыхайте, поднимаясь, выдыхайте.' },
    mistakes: [
      { en: 'Standing on a tightrope, one foot directly behind the other.', ru: 'Ставить стопы на одну линию, как на канате.' },
      { en: 'Letting the front knee cave in.', ru: 'Заваливать переднее колено внутрь.' },
      { en: 'Arching the lower back to stay upright.', ru: 'Прогибать поясницу, чтобы удержать корпус прямо.' }
    ],
    easier: { en: 'Lower only a few centimetres and hold the support with both hands.', ru: 'Опускайтесь всего на несколько сантиметров и держитесь за опору обеими руками.' },
    harder: { en: 'Go a little lower, then let go of the support. Weights come later and with approval.', ru: 'Приседайте немного глубже, затем уберите опору. Отягощения добавляйте позже и с одобрения специалиста.' },
    caution: {
      en: 'Weakness from an irritated root sometimes shows first in single-leg work. That is why an examination comes before this one. Sore knees may need a smaller range.',
      ru: 'Слабость из-за раздражения корешка порой впервые заметна именно в упражнениях на одну ногу. Поэтому сначала нужен осмотр. При боли в коленях уменьшите глубину.'
    },
    stop: {
      en: 'Stand up and stop if pain moves further down either leg, or if tingling or numbness appears for the first time. A leg that shakes or gives way far more than the other needs a same-day check.',
      ru: 'Выпрямитесь и прекратите упражнение, если боль опускается ниже по любой ноге или впервые появляются покалывание и онемение. Если одна нога дрожит или подкашивается заметно сильнее другой, покажитесь врачу в тот же день.'
    },
    needsAssessment: true,
    dose: { kind: 'reps', sets: 2, reps: 6, restSec: 60, perSide: true },
    doseNote: {
      en: 'Two or three sets of about 8 a side is common teaching, so six is a careful start. A general range, not a personal prescription.',
      ru: 'Обычно делают два-три подхода примерно по 8 повторений на каждую ногу, шесть подойдут для осторожного начала. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'We found no trial of split squats for back or leg pain. Strengthening in general is what guidelines support.',
      ru: 'Исследований приседаний в разножке при боли в спине или ноге мы не нашли. Клинические рекомендации поддерживают силовые упражнения в целом.'
    },
    refs: ['hayden-2021', 'who-lbp-2023'],
    quiet: false,
    pose: 'split-squat'
  },
  {
    id: 'step-up',
    name: { en: 'Step-up', ru: 'Подъём на ступеньку' },
    category: 'hip',
    purpose: {
      en: 'Strengthen each leg for stairs and walking, and practise balance.',
      ru: 'Укрепить каждую ногу для лестниц и ходьбы и потренировать равновесие.'
    },
    muscles: { en: 'Front of the thighs, buttocks, calves', ru: 'Передняя поверхность бедра, ягодичные мышцы, икры' },
    level: 2,
    equipment: ['step'],
    minutes: 3,
    position: 'standing',
    setup: {
      en: 'Stand in front of a low, stable step, about 10 to 15 centimetres high. Have a rail or wall within reach.',
      ru: 'Встаньте перед низкой устойчивой ступенькой высотой около 10–15 сантиметров. Рядом должны быть перила или стена.'
    },
    steps: [
      { en: 'Place one whole foot on the step.', ru: 'Поставьте на ступеньку всю стопу.' },
      { en: 'Lean slightly forward and push through that foot to stand up on the step.', ru: 'Слегка наклонитесь вперёд и, отталкиваясь этой стопой, поднимитесь на ступеньку.' },
      { en: 'Touch down with the other foot at the top.', ru: 'Наверху приставьте вторую ногу.' },
      { en: 'Step back down slowly with the same foot you added last.', ru: 'Медленно спуститесь, первой опуская ту ногу, которую приставили.' },
      { en: 'Finish the set, then lead with the other leg.', ru: 'Закончив подход, начинайте с другой ноги.' }
    ],
    breathing: { en: 'Breathe out as you step up, breathe in as you come down.', ru: 'Поднимаясь, выдыхайте, спускаясь, вдыхайте.' },
    mistakes: [
      { en: 'Bouncing off the foot on the floor. The leg on the step does the work.', ru: 'Подпрыгивать за счёт нижней ноги. Работать должна нога на ступеньке.' },
      { en: 'Letting the pelvis drop to one side.', ru: 'Допускать, чтобы таз проседал в сторону.' },
      { en: 'Placing only the toes on the step.', ru: 'Ставить на ступеньку только носок.' }
    ],
    easier: { en: 'Use a lower step, such as a thick stable board, and hold the rail.', ru: 'Возьмите ступеньку пониже, например толстую устойчивую доску, и держитесь за перила.' },
    harder: { en: 'Lower yourself over three seconds, or use a normal stair height.', ru: 'Спускайтесь три секунды или перейдите на обычную высоту лестничной ступени.' },
    caution: {
      en: 'Tired legs after a long shift trip more easily, so keep a hand near the rail. Sore knees usually do better with a lower step.',
      ru: 'После длинной смены усталые ноги легче спотыкаются, поэтому держите руку у перил. При боли в коленях обычно помогает более низкая ступенька.'
    },
    stop: {
      en: 'Stop if stepping up brings pain lower into the leg, or new tingling or numbness in the shin or foot. If your toes start to catch on the step, that can be weakness; call a clinician the same day.',
      ru: 'Прекратите упражнение, если при подъёме боль опускается ниже по ноге либо в голени или стопе появляются новые покалывание и онемение. Если носок стал цепляться за ступеньку, это может быть слабость: позвоните врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 2, reps: 8, restSec: 45, perSide: true },
    doseNote: {
      en: 'An NHS hospital back leaflet uses 8 to 12 on each leg. A general range, not a personal prescription.',
      ru: 'В памятке одной из британских больниц (NHS) указано 8–12 повторений на каждую ногу. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'It is taught in the later stage of some back programmes. We found no trial of step-ups alone.',
      ru: 'Упражнение включают в более поздний этап некоторых программ для спины. Отдельных исследований мы не нашли.'
    },
    refs: ['hayden-2021', 'who-lbp-2023', 'kch-low-back-leaflet'],
    quiet: false,
    pose: 'step-up'
  },
  {
    id: 'band-walk',
    name: { en: 'Sideways band walk', ru: 'Шаги в сторону с лентой' },
    category: 'hip',
    purpose: {
      en: 'Strengthen the outer hips on your feet, where you use them most.',
      ru: 'Укрепить наружные мышцы таза в положении стоя, где они нужны больше всего.'
    },
    muscles: { en: 'Side buttock muscles, thighs, trunk muscles', ru: 'Средняя ягодичная мышца, мышцы бедра и корпуса' },
    level: 2,
    equipment: ['band'],
    minutes: 3,
    position: 'standing',
    setup: {
      en: 'Put a light loop band just above your knees. Stand with feet hip-width apart, knees slightly bent and hips a little back.',
      ru: 'Наденьте лёгкую ленту-петлю чуть выше коленей. Встаньте, стопы на ширине таза, колени немного согнуты, таз чуть отведён назад.'
    },
    steps: [
      { en: 'Step to the side with one foot, wide enough to stretch the band.', ru: 'Шагните одной ногой в сторону так, чтобы лента натянулась.' },
      { en: 'Bring the other foot in slowly, leaving some tension on the band.', ru: 'Медленно приставьте вторую ногу, сохраняя натяжение ленты.' },
      { en: 'Keep your toes and knees pointing forward.', ru: 'Носки и колени смотрят вперёд.' },
      { en: 'Take all the steps one way, then come back leading with the other leg.', ru: 'Сделайте все шаги в одну сторону, затем вернитесь, начиная с другой ноги.' }
    ],
    breathing: { en: 'Breathe evenly, roughly one breath for every two steps.', ru: 'Дышите ровно, примерно один вдох и выдох на два шага.' },
    mistakes: [
      { en: 'Swaying the upper body from side to side.', ru: 'Раскачивать корпус из стороны в сторону.' },
      { en: 'Letting the band pull your knees inwards.', ru: 'Позволять ленте сводить колени внутрь.' },
      { en: 'Dragging the trailing foot.', ru: 'Волочить приставную ногу.' }
    ],
    easier: { en: 'Do it without a band, or stand straighter.', ru: 'Выполняйте шаги без ленты или стойте прямее.' },
    harder: { en: 'Move the band down to your ankles, or bend your knees a little more.', ru: 'Опустите ленту к лодыжкам или чуть сильнее согните колени.' },
    caution: {
      en: 'Clear the floor and wear shoes that grip. If the half-bent position tires your back, take breaks standing upright.',
      ru: 'Освободите пол и наденьте нескользящую обувь. Если в полусогнутом положении устаёт спина, делайте паузы стоя прямо.'
    },
    stop: {
      en: 'Stop if pain spreads down the leg or past the point where you normally feel it, or with new numbness or tingling. If balance on one leg becomes clearly worse, ask a clinician about it the same day.',
      ru: 'Прекратите упражнение, если боль распространяется вниз по ноге или заходит дальше обычного места либо появились новые онемение и покалывание. Если стоять на одной ноге стало явно труднее, сообщите об этом врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 2, reps: 8, restSec: 45, perSide: true },
    doseNote: {
      en: 'Common teaching is two or three rounds of about ten steps each way. A general range, not a personal prescription.',
      ru: 'Обычно делают два-три круга примерно по десять шагов в каждую сторону. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'We found no trial of band walks for back pain. They count as hip strengthening within a wider programme.',
      ru: 'Исследований шагов с лентой при боли в спине мы не нашли. В общей программе они относятся к укреплению мышц таза.'
    },
    refs: ['jospt-2021', 'hayden-2021'],
    quiet: false,
    pose: 'band-walk'
  },
  {
    id: 'graded-walk',
    name: { en: 'Graded walking', ru: 'Дозированная ходьба' },
    category: 'walking',
    purpose: {
      en: 'Build up regular walking in small steps. It is the habit with the best evidence for keeping back pain from returning soon.',
      ru: 'Постепенно выработать привычку регулярно ходить. Именно у ходьбы самые убедительные данные: боль в спине возвращается позже.'
    },
    muscles: { en: 'Legs, buttocks, trunk muscles, heart and lungs', ru: 'Ноги, ягодичные мышцы, мышцы корпуса, сердце и лёгкие' },
    level: 1,
    equipment: ['none'],
    minutes: 10,
    position: 'walking',
    setup: {
      en: 'Wear comfortable shoes and choose a flat, well-lit route where you can turn back or sit down at any point.',
      ru: 'Наденьте удобную обувь и выберите ровный освещённый маршрут, где в любой момент можно повернуть назад или присесть.'
    },
    steps: [
      { en: 'Start slowly for the first two minutes.', ru: 'Первые две минуты идите медленно.' },
      { en: 'Settle into a pace at which you can still talk in full sentences.', ru: 'Затем перейдите на темп, при котором можете говорить целыми предложениями.' },
      { en: 'Let your arms swing and keep your steps a natural length.', ru: 'Свободно двигайте руками, длина шага естественная.' },
      { en: 'Slow down again for the last minute.', ru: 'В последнюю минуту снова замедлитесь.' },
      { en: 'Write down the minutes and how your back and leg feel, now and the next day.', ru: 'Запишите минуты и ощущения в спине и ноге сразу после прогулки и на следующий день.' }
    ],
    breathing: { en: 'Breathe naturally. If you are too breathless to talk, slow down.', ru: 'Дышите естественно. Если из-за одышки трудно говорить, сбавьте темп.' },
    mistakes: [
      { en: 'Doubling your time on a good day.', ru: 'В хороший день увеличивать время вдвое.' },
      { en: 'Stopping completely after one sore day. Shorten the walk instead.', ru: 'Совсем бросать после одного неудачного дня. Просто сократите прогулку.' },
      { en: 'Walking stiffly to protect the back.', ru: 'Идти скованно, оберегая спину.' }
    ],
    easier: { en: 'Split it into two walks of five minutes, or walk indoors along a corridor.', ru: 'Разделите прогулку на две по пять минут или ходите по коридору в помещении.' },
    harder: { en: 'Add one or two minutes a week while the next day stays calm. A common goal is 30 minutes, five times a week, over several months.', ru: 'Добавляйте одну-две минуты в неделю, если на следующий день всё спокойно. Обычная цель: 30 минут пять раз в неделю, на это уходит несколько месяцев.' },
    caution: {
      en: 'In the main trial, people in the walking group reported more foot and leg complaints, so increase the time slowly. If walking itself brings on leg pain that eases when you sit, tell a clinician.',
      ru: 'В основном исследовании в группе ходьбы чаще встречались жалобы на стопы и ноги, поэтому увеличивайте время медленно. Если боль в ноге возникает именно при ходьбе и проходит, когда вы садитесь, расскажите об этом врачу.'
    },
    stop: {
      en: 'Slow down, then sit, if pain moves further down the leg or your foot becomes numb or tingly. A foot that slaps the ground or toes that keep catching can be new weakness, so seek medical advice the same day.',
      ru: 'Замедлитесь, а затем присядьте, если боль опускается ниже по ноге либо стопа немеет или покалывает. Если стопа шлёпает по земле или носок цепляется, это может быть новая слабость: обратитесь к врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'time', sets: 1, seconds: 600, restSec: 0 },
    doseNote: {
      en: 'In the WalkBack trial, people aimed for five walks a week of at least 30 minutes by month six, with a physiotherapist setting the pace. Ten minutes is our cautious starting point, not a personal prescription.',
      ru: 'В исследовании WalkBack участники стремились к шестому месяцу ходить пять раз в неделю не менее 30 минут, а темп задавал физиотерапевт. Десять минут мы предлагаем как осторожное начало, это общий ориентир, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Walking itself was tested, together with education. The trial included 701 people who had recently recovered from back pain. Half of the programme group had a new limiting episode by day 208, and half of the other group by day 112. Their back pain had no specific cause, so results may differ for disc-related leg pain.',
      ru: 'Здесь изучали саму ходьбу вместе с обучением. Участвовал 701 человек, у которых боль в спине недавно прошла. С программой половина столкнулась с новым эпизодом, мешающим обычным делам, к 208-му дню, а без неё уже к 112-му. Боль у них была неспецифической, поэтому при боли в ноге, связанной с диском, результат может отличаться.'
    },
    refs: ['walkback-lancet', 'who-lbp-2023', 'who-activity-2020'],
    quiet: false,
    pose: 'graded-walk'
  },
  {
    id: 'bike',
    name: { en: 'Easy stationary bike', ru: 'Лёгкая езда на велотренажёре' },
    category: 'walking',
    purpose: {
      en: 'Get your heart working without impact. A useful option on days when walking is uncomfortable.',
      ru: 'Потренировать сердце без ударов по суставам. Хороший вариант в дни, когда ходить неудобно.'
    },
    muscles: { en: 'Thighs, buttocks, calves, heart and lungs', ru: 'Мышцы бёдер, ягодичные мышцы, икры, сердце и лёгкие' },
    level: 1,
    equipment: ['bike'],
    minutes: 10,
    position: 'sitting',
    setup: {
      en: 'Set the seat so your knee stays slightly bent at the bottom of the stroke. Raise the handlebars so you do not have to reach far.',
      ru: 'Отрегулируйте седло так, чтобы в нижней точке колено оставалось слегка согнутым. Руль поднимите, чтобы не приходилось далеко тянуться.'
    },
    steps: [
      { en: 'Pedal for two minutes with almost no resistance.', ru: 'Две минуты крутите педали почти без сопротивления.' },
      { en: 'Add a little resistance until your legs work but talking is easy.', ru: 'Добавьте немного сопротивления: ноги работают, но разговаривать легко.' },
      { en: 'Shift your position every few minutes. Sit up, lean forward, then sit up again.', ru: 'Каждые несколько минут меняйте положение: сядьте прямо, наклонитесь вперёд, снова выпрямитесь.' },
      { en: 'Ease off for the last two minutes and get down slowly.', ru: 'В последние две минуты снизьте нагрузку и не торопясь сойдите с тренажёра.' }
    ],
    breathing: { en: 'Steady breathing that lets you hold a conversation.', ru: 'Ровное дыхание, при котором можно поддерживать разговор.' },
    mistakes: [
      { en: 'A seat so high that your hips rock from side to side.', ru: 'Слишком высокое седло: таз раскачивается из стороны в сторону.' },
      { en: 'Hunching over low handlebars for the whole ride.', ru: 'Всё время сидеть согнувшись над низким рулём.' },
      { en: 'Grinding against heavy resistance.', ru: 'Продавливать педали с большим сопротивлением.' }
    ],
    easier: { en: 'Ride for five minutes, or use a recumbent bike with a backrest.', ru: 'Катайтесь пять минут или выберите горизонтальный велотренажёр со спинкой.' },
    harder: { en: 'Add two minutes a week, up to about 20 or 30, before you add resistance.', ru: 'Добавляйте по две минуты в неделю, примерно до 20–30 минут, и лишь потом увеличивайте сопротивление.' },
    caution: {
      en: 'Cycling keeps the lower back bent. If your leg gets worse with sitting, try a more upright position or choose walking.',
      ru: 'На велосипеде поясница остаётся согнутой. Если ноге хуже от сидения, попробуйте более вертикальную посадку или выберите ходьбу.'
    },
    stop: {
      en: 'Get off if pain works its way further down the leg, or if you notice new tingling or numbness in the leg, the foot or the saddle area. Numbness between the legs that stays after you get off, or new leg weakness, needs medical help straight away.',
      ru: 'Сойдите с тренажёра, если боль опускается ниже по ноге либо возникают новые покалывание или онемение в ноге, стопе или промежности. Если онемение в промежности не проходит после остановки или появилась слабость в ноге, немедленно обратитесь за медицинской помощью.'
    },
    needsAssessment: false,
    dose: { kind: 'time', sets: 1, seconds: 600, restSec: 0 },
    doseNote: {
      en: 'We found no trial-based starting dose for cycling with this problem. Ten easy minutes follows general teaching on graded activity and is not a personal prescription.',
      ru: 'Начальной дозы для велотренажёра, проверенной в исследованиях при такой проблеме, мы не нашли. Десять спокойных минут соответствуют общим принципам постепенной нагрузки, это не личное назначение.'
    },
    evidenceNote: {
      en: 'Aerobic exercise is one of the types that help long-lasting back pain. Cycling was not singled out in the sources we read, and people differ in how they tolerate it.',
      ru: 'Аэробная нагрузка относится к видам упражнений, которые помогают при хронической боли в спине. В прочитанных нами источниках велотренажёр отдельно не оценивали, а переносят его по-разному.'
    },
    refs: ['hayden-2021', 'jospt-2021', 'who-activity-2020'],
    quiet: false,
    pose: 'bike'
  },
  {
    id: 'water-walk',
    name: { en: 'Water walking or easy swimming', ru: 'Ходьба в воде или спокойное плавание' },
    category: 'walking',
    purpose: {
      en: 'Move with less weight on your spine and legs, because the water carries part of you.',
      ru: 'Двигаться с меньшей нагрузкой на позвоночник и ноги: часть веса берёт на себя вода.'
    },
    muscles: { en: 'Legs, buttocks, trunk, shoulders, heart and lungs', ru: 'Ноги, ягодичные мышцы, корпус, плечи, сердце и лёгкие' },
    level: 1,
    equipment: ['pool'],
    minutes: 15,
    position: 'water',
    setup: {
      en: 'Choose a warm pool with water between your waist and your chest, and with a rail close by. Go when a lifeguard or another person is there.',
      ru: 'Выберите тёплый бассейн, где вода от пояса до груди, а рядом есть поручень. Приходите, когда там есть спасатель или кто-то ещё.'
    },
    steps: [
      { en: 'Walk forwards slowly for about three minutes, heel first.', ru: 'Около трёх минут медленно идите вперёд, ставя ногу с пятки.' },
      { en: 'Walk backwards, then sideways, with your trunk upright.', ru: 'Пройдите спиной вперёд, затем боком, корпус держите прямо.' },
      { en: 'If you like swimming, add a few easy lengths with rests. Backstroke or a gentle crawl suits many people.', ru: 'Если любите плавать, добавьте несколько спокойных отрезков с отдыхом. Многим подходит плавание на спине или лёгкий кроль.' },
      { en: 'Finish with two minutes of slow walking and climb out by the steps.', ru: 'Закончите двумя минутами медленной ходьбы и выйдите по ступеням.' }
    ],
    breathing: { en: 'Breathe steadily. When swimming, breathe out into the water and avoid holding your breath.', ru: 'Дышите ровно. Когда плывёте, выдыхайте в воду и не задерживайте дыхание.' },
    mistakes: [
      { en: 'Swimming breaststroke with the head held up the whole time.', ru: 'Плыть брассом, всё время держа голову над водой.' },
      { en: 'Staying in too long because the water hides the effort.', ru: 'Задерживаться слишком долго: в воде усталость менее заметна.' },
      { en: 'Bouncing on tiptoe.', ru: 'Подпрыгивать на носках.' }
    ],
    easier: { en: 'Hold the rail and walk for five minutes.', ru: 'Держитесь за поручень и ходите пять минут.' },
    harder: { en: 'Add three to five minutes a week, or push the water with open palms as you walk.', ru: 'Добавляйте по три-пять минут в неделю или при ходьбе отталкивайте воду раскрытыми ладонями.' },
    caution: {
      en: 'Skip the pool with an open wound, a fever or seizures that are not controlled, and when you are very sleepy after a night shift. If arching bothers your back, breaststroke may be the stroke to leave until later.',
      ru: 'Откажитесь от бассейна при открытой ране, повышенной температуре, неконтролируемых судорогах и при сильной сонливости после ночной смены. Если прогиб неприятен для поясницы, брасс лучше отложить.'
    },
    stop: {
      en: 'Move to the edge and get out if pain travels lower in the leg, or if a leg goes numb or tingles. If a leg feels weak, ask for help getting out and call a clinician the same day.',
      ru: 'Подойдите к бортику и выйдите, если боль спускается ниже по ноге либо нога немеет или покалывает. Если чувствуете слабость в ноге, попросите помочь вам выйти и позвоните врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'time', sets: 1, seconds: 900, restSec: 0 },
    doseNote: {
      en: 'The trial used 60-minute sessions twice a week for 12 weeks. Fifteen easy minutes is our cautious starting point, not a personal prescription.',
      ru: 'В исследовании занимались по 60 минут дважды в неделю в течение 12 недель. Пятнадцать спокойных минут мы предлагаем как осторожное начало, это общий ориентир, а не личное назначение.'
    },
    evidenceNote: {
      en: 'A 12-week water programme was tested in 113 adults with long-lasting back pain. A year later they had less disability than people treated with heat and electrical stimulation. That group did no exercise, so we cannot tell whether water or movement made the difference.',
      ru: '12-недельную программу занятий в воде проверили у 113 взрослых с хронической болью в спине. Через год ограничений у них было меньше, чем у тех, кого лечили теплом и электростимуляцией. Вторая группа не занималась, поэтому неясно, помогла вода или само движение.'
    },
    refs: ['peng-2022', 'jospt-2021', 'hayden-2021'],
    quiet: false,
    pose: 'water-walk'
  },
  {
    id: 'desk-reset',
    name: { en: 'Two-minute desk reset', ru: 'Двухминутная разминка у стола' },
    category: 'work',
    purpose: {
      en: 'Break up long sitting. Stand, reach and march for two minutes, then carry on with your work.',
      ru: 'Прервать долгое сидение. Встаньте, потянитесь, пошагайте на месте две минуты и возвращайтесь к работе.'
    },
    muscles: { en: 'Legs, hips, back, shoulders', ru: 'Ноги, мышцы таза, спина, плечи' },
    level: 1,
    equipment: ['none'],
    minutes: 2,
    position: 'standing',
    setup: {
      en: 'Push your chair back and stand where you have an arm’s length of free space.',
      ru: 'Отодвиньте кресло и встаньте так, чтобы вокруг было свободно на длину вытянутой руки.'
    },
    steps: [
      { en: 'Stand up and shake out your legs for a few breaths.', ru: 'Встаньте и в течение нескольких вдохов и выдохов мягко потряхивайте ногами.' },
      { en: 'Reach both arms overhead, then to each side, for about 30 seconds.', ru: 'Около 30 секунд тянитесь обеими руками вверх, затем в каждую сторону.' },
      { en: 'March on the spot for about a minute, lifting your knees to a comfortable height.', ru: 'Примерно минуту шагайте на месте, поднимая колени на удобную высоту.' },
      { en: 'Finish with two gentle back bends or shoulder rolls.', ru: 'Закончите двумя мягкими прогибами назад или вращениями плеч.' },
      { en: 'Sit down again in a slightly different position from before.', ru: 'Снова сядьте, но немного иначе, чем раньше.' }
    ],
    breathing: { en: 'Breathe in as you reach up, breathe out as your arms come down. March with normal breathing.', ru: 'Поднимая руки, вдыхайте, опуская, выдыхайте. Во время шагов дышите обычно.' },
    mistakes: [
      { en: 'Waiting until your back hurts before you get up.', ru: 'Вставать только тогда, когда спина уже болит.' },
      { en: 'Standing still with your phone for two minutes.', ru: 'Две минуты стоять неподвижно с телефоном.' },
      { en: 'Skipping the break because the last one was missed. The next one still counts.', ru: 'Пропускать перерыв, раз предыдущий не состоялся. Следующий всё равно полезен.' }
    ],
    easier: { en: 'When colleagues are close, just stand and shift your weight from foot to foot.', ru: 'Если рядом коллеги, просто встаньте и переносите вес с ноги на ногу.' },
    harder: { en: 'Walk to get water or climb one flight of stairs.', ru: 'Сходите за водой или поднимитесь на один лестничный пролёт.' },
    caution: {
      en: 'Easy for most people. Stand up slowly if you tend to get light-headed, and hold the desk while you march if your leg is sore.',
      ru: 'Подходит почти всем. Если у вас бывает головокружение, вставайте медленно. Если болит нога, во время шагов держитесь за стол.'
    },
    stop: {
      en: 'Pause if marching sends pain further down the leg, or if standing brings new numbness or tingling. If a leg feels weak when you get up, phone a clinician the same day.',
      ru: 'Остановитесь, если от шагов боль уходит ниже по ноге или стоя вы чувствуете новое онемение либо покалывание. Если при вставании нога кажется слабой, позвоните врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'time', sets: 1, seconds: 120, restSec: 0 },
    doseNote: {
      en: 'A review of office trials suggests two to three minutes of light activity about every 30 minutes. This is a general range, not a personal prescription.',
      ru: 'Обзор исследований в офисах предлагает две-три минуты лёгкой активности примерно каждые 30 минут. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Active breaks have been studied, this exact routine has not. One review found moderate-quality evidence that active breaks with a change of posture reduce discomfort. The newer review covers six small trials with 232 people.',
      ru: 'Активные перерывы изучали, этот конкретный комплекс не проверяли. Один обзор нашёл данные среднего качества о том, что активные перерывы со сменой позы уменьшают дискомфорт. Более новый обзор охватывает шесть небольших исследований с участием 232 человек.'
    },
    refs: ['radwan-2022', 'waongenngarm-2018'],
    quiet: false,
    pose: 'desk-reset'
  },
  {
    id: 'calf-raise',
    name: { en: 'Standing calf raise', ru: 'Подъём на носки стоя' },
    category: 'work',
    purpose: {
      en: 'Get your lower legs moving during a standing spell, right at the desk.',
      ru: 'Дать работу голеням, пока вы стоите, прямо у рабочего стола.'
    },
    muscles: { en: 'Calves and small muscles of the feet', ru: 'Икроножные и камбаловидные мышцы, мелкие мышцы стоп' },
    level: 1,
    equipment: ['none'],
    minutes: 2,
    position: 'standing',
    setup: {
      en: 'Stand facing your desk or a wall with your fingertips resting on it. Place your feet hip-width apart.',
      ru: 'Встаньте лицом к столу или стене и слегка касайтесь опоры кончиками пальцев. Стопы на ширине таза.'
    },
    steps: [
      { en: 'Spread your weight over both feet.', ru: 'Распределите вес на обе стопы.' },
      { en: 'Rise onto the balls of your feet.', ru: 'Поднимитесь на носки.' },
      { en: 'Pause for a second at the top.', ru: 'Задержитесь наверху на секунду.' },
      { en: 'Lower your heels slowly to the floor.', ru: 'Медленно опустите пятки на пол.' }
    ],
    breathing: { en: 'Breathe out as you rise, breathe in as you lower.', ru: 'Поднимаясь, выдыхайте, опускаясь, вдыхайте.' },
    mistakes: [
      { en: 'Rolling onto the outer edge of the feet.', ru: 'Заваливаться на наружный край стоп.' },
      { en: 'Dropping the heels quickly.', ru: 'Резко опускать пятки.' },
      { en: 'Leaning your weight on your hands.', ru: 'Переносить вес на руки.' }
    ],
    easier: { en: 'Sit down and lift your heels from there.', ru: 'Поднимайте пятки сидя.' },
    harder: { en: 'Shift more weight onto one foot, then work towards single-leg raises.', ru: 'Переносите больше веса на одну ногу и постепенно переходите к подъёмам на одной ноге.' },
    caution: {
      en: 'A sore Achilles tendon may need fewer repetitions. If one heel clearly cannot rise as high as the other, mention it at your examination, because it tells the clinician something about the nerve.',
      ru: 'При боли в ахилловом сухожилии сократите число повторений. Если одна пятка явно поднимается ниже другой, скажите об этом на осмотре: для врача это важная информация о работе нерва.'
    },
    stop: {
      en: 'Stop if pain moves further down the leg towards the calf or foot, or if new tingling or numbness begins there. If you suddenly cannot rise on one foot, that is new weakness, so get medical advice the same day.',
      ru: 'Прекратите упражнение, если боль опускается ниже по ноге, к икре или стопе, либо там появляются новые покалывание и онемение. Если вы вдруг не можете подняться на носок одной ноги, это новая слабость: обратитесь к врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 2, reps: 10, restSec: 30 },
    doseNote: {
      en: 'About ten at a time is common teaching for a work break. No trial set this number. General guidance, not a personal prescription.',
      ru: 'Для рабочего перерыва обычно предлагают около десяти повторений за раз. Это число не взято из исследования. Общая рекомендация, а не личное назначение.'
    },
    evidenceNote: {
      en: 'The support is for active breaks at work, where light leg movements like this are typical. We found no trial of calf raises for back pain.',
      ru: 'Данные относятся к активным перерывам на работе, где такие лёгкие движения ногами обычны. Исследований подъёмов на носки при боли в спине мы не нашли.'
    },
    refs: ['radwan-2022', 'waongenngarm-2018'],
    quiet: true,
    pose: 'calf-raise'
  },
  {
    id: 'seated-tilt',
    name: { en: 'Seated pelvic tilt', ru: 'Наклоны таза сидя' },
    category: 'work',
    purpose: {
      en: 'Change the load on your lower back without leaving your chair. Nobody around you will notice.',
      ru: 'Изменить нагрузку на поясницу, не вставая с кресла. Окружающие этого не заметят.'
    },
    muscles: { en: 'Lower abdominals, small muscles along the spine, hip flexors', ru: 'Нижние отделы мышц живота, мелкие мышцы вдоль позвоночника, сгибатели бедра' },
    level: 1,
    equipment: ['chair'],
    minutes: 1,
    position: 'sitting',
    setup: {
      en: 'Move forward from the backrest and sit on your sitting bones with both feet flat.',
      ru: 'Отодвиньтесь от спинки и сядьте на седалищные бугры, обе стопы стоят на полу.'
    },
    steps: [
      { en: 'Roll your pelvis back so your lower back rounds a little.', ru: 'Отклоните таз назад, чтобы поясница слегка округлилась.' },
      { en: 'Roll it forward so your lower back arches a little.', ru: 'Наклоните таз вперёд, чтобы поясница слегка прогнулась.' },
      { en: 'Keep your chest and shoulders almost still.', ru: 'Грудная клетка и плечи почти неподвижны.' },
      { en: 'After the last one, settle wherever it feels easiest to sit.', ru: 'После последнего повторения остановитесь в том положении, в котором сидеть удобнее всего.' }
    ],
    breathing: { en: 'Breathe out as you round, breathe in as you arch.', ru: 'Округляя поясницу, выдыхайте, прогибая, вдыхайте.' },
    mistakes: [
      { en: 'Moving the shoulders instead of the pelvis.', ru: 'Двигать плечами вместо таза.' },
      { en: 'Going to the end of the range each time.', ru: 'Каждый раз доводить движение до предела.' },
      { en: 'Trying to hold one perfect posture afterwards. Changing position matters more.', ru: 'Пытаться потом удерживать одну идеальную позу. Важнее менять положение.' }
    ],
    easier: { en: 'Move in the direction that feels good and leave the other out.', ru: 'Двигайтесь только в приятную сторону, другую пропустите.' },
    harder: { en: 'Add small tilts to the left and right, or draw slow circles with your pelvis.', ru: 'Добавьте небольшие наклоны таза влево и вправо или медленно описывайте тазом круги.' },
    caution: {
      en: 'Safe for most people. If sitting itself is what stirs up your leg, stand up first and use this later.',
      ru: 'Подходит почти всем. Если симптомы в ноге вызывает само сидение, сначала встаньте, а к этому упражнению вернитесь позже.'
    },
    stop: {
      en: 'Leave it if the movement sends pain further down the leg or brings on tingling or numbness you have not had. Get same-day advice from a clinician for new weakness in the leg.',
      ru: 'Прекратите упражнение, если от движения боль уходит дальше по ноге или возникают покалывание и онемение, которых не было. При новой слабости в ноге получите консультацию врача в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 1, reps: 10, restSec: 0 },
    doseNote: {
      en: 'Ten small tilts now and then through the shift is common teaching, with no trial behind the number. General guidance, not a personal prescription.',
      ru: 'Обычно советуют по десять небольших наклонов время от времени в течение смены. Исследований, подтверждающих это число, нет. Общая рекомендация, а не личное назначение.'
    },
    evidenceNote: {
      en: 'This is mainly for comfort. Studies of work breaks favour getting up and changing posture, so treat this as an extra for moments when you cannot stand.',
      ru: 'Упражнение в первую очередь для комфорта. Исследования перерывов говорят в пользу того, чтобы вставать и менять позу, поэтому используйте его как дополнение, когда встать нельзя.'
    },
    refs: ['waongenngarm-2018', 'radwan-2022'],
    quiet: true,
    pose: 'seated-tilt'
  },
  {
    id: 'chest-opener',
    name: { en: 'Doorway chest opener', ru: 'Раскрытие груди в дверном проёме' },
    category: 'work',
    purpose: {
      en: 'Ease the front of your chest and shoulders after hours of typing.',
      ru: 'Снять напряжение спереди в груди и плечах после многих часов за клавиатурой.'
    },
    muscles: { en: 'Chest muscles, front of the shoulders', ru: 'Грудные мышцы, передняя часть плеч' },
    level: 1,
    equipment: ['wall'],
    minutes: 1,
    position: 'standing',
    setup: {
      en: 'Stand in a doorway with your elbows bent and at about shoulder height. Rest your forearms on the frame on both sides.',
      ru: 'Встаньте в дверном проёме, локти согнуты примерно на уровне плеч. Упритесь предплечьями в косяки с обеих сторон.'
    },
    steps: [
      { en: 'Put one foot forward and tighten your belly a little.', ru: 'Одну ногу поставьте вперёд и слегка напрягите живот.' },
      { en: 'Shift your weight onto the front foot until your chest stretches lightly.', ru: 'Перенесите вес на переднюю ногу до лёгкого натяжения в груди.' },
      { en: 'Let your shoulders drop away from your ears and hold for the set time.', ru: 'Опустите плечи и удерживайте заданное время.' },
      { en: 'Step back, relax, and repeat with the other foot in front.', ru: 'Отступите, расслабьтесь и повторите, выставив вперёд другую ногу.' }
    ],
    breathing: { en: 'Breathe slowly into the front and sides of your ribs.', ru: 'Дышите медленно, направляя вдох в переднюю и боковые части рёбер.' },
    mistakes: [
      { en: 'Arching the lower back to push the chest forward.', ru: 'Прогибать поясницу, выталкивая грудь вперёд.' },
      { en: 'Poking the chin out.', ru: 'Выдвигать подбородок вперёд.' },
      { en: 'Hanging on the shoulder joints.', ru: 'Повисать на плечевых суставах.' }
    ],
    easier: { en: 'Do one arm at a time against a wall, or lower your elbows.', ru: 'Работайте одной рукой у стены или опустите локти ниже.' },
    harder: { en: 'Raise your elbows slightly, or add a third hold.', ru: 'Поднимите локти чуть выше или добавьте третье удержание.' },
    caution: {
      en: 'If your shoulder has ever dislocated or catches when you lift it, keep your elbows low and the stretch light.',
      ru: 'Если у вас был вывих плеча или плечо «цепляет» при подъёме, держите локти ниже, а натяжение слабым.'
    },
    stop: {
      en: 'Step back if your hand tingles or goes numb, or if you feel pain in your lower back or leg that spreads further down. New weakness in an arm or leg needs medical advice the same day.',
      ru: 'Отступите, если рука немеет или покалывает либо боль в пояснице или ноге распространяется ниже. При новой слабости в руке или ноге обратитесь к врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'hold', sets: 1, reps: 2, holdSec: 20, restSec: 0 },
    doseNote: {
      en: 'Two holds of about 20 seconds is ordinary stretching advice. A general range, not a personal prescription.',
      ru: 'Два удержания примерно по 20 секунд соответствуют обычным советам по растяжке. Это общий ориентир, а не личное назначение.'
    },
    evidenceNote: {
      en: 'For comfort. We found no trial showing that it changes lower back or leg pain. The useful part is probably standing up and moving.',
      ru: 'Упражнение для комфорта. Исследований, которые показали бы влияние на боль в пояснице или ноге, мы не нашли. Польза, вероятно, в том, что вы встаёте и двигаетесь.'
    },
    refs: ['waongenngarm-2018', 'radwan-2022'],
    quiet: false,
    pose: 'chest-opener'
  },
  {
    id: 'belly-breathing',
    name: { en: 'Belly breathing', ru: 'Диафрагмальное дыхание (животом)' },
    category: 'breathing',
    purpose: {
      en: 'Slow yourself down after a shift or before sleep, and let the muscles around your trunk loosen.',
      ru: 'Успокоиться после смены или перед сном и дать расслабиться мышцам вокруг корпуса.'
    },
    muscles: { en: 'Diaphragm and the muscles between the ribs', ru: 'Диафрагма и межрёберные мышцы' },
    level: 1,
    equipment: ['none'],
    minutes: 5,
    position: 'lying',
    setup: {
      en: 'Lie on your back with a pillow under your knees, or sit back in your chair at work. Rest one hand on your chest and the other on your belly.',
      ru: 'Лягте на спину, подложив подушку под колени, или на работе откиньтесь на спинку кресла. Одну руку положите на грудь, другую на живот.'
    },
    steps: [
      { en: 'Let your shoulders and jaw go loose.', ru: 'Расслабьте плечи и нижнюю челюсть.' },
      { en: 'Breathe in through your nose for about four seconds and let your belly rise under your hand.', ru: 'Вдыхайте через нос около четырёх секунд, пусть живот приподнимется под рукой.' },
      { en: 'Breathe out slowly for about six seconds and feel your belly sink.', ru: 'Медленно выдыхайте около шести секунд и почувствуйте, как живот опускается.' },
      { en: 'Keep the hand on your chest almost still.', ru: 'Рука на груди почти не двигается.' },
      { en: 'Carry on for the set time. When your mind wanders, return to the next breath out.', ru: 'Продолжайте заданное время. Если отвлеклись, вернитесь к следующему выдоху.' }
    ],
    breathing: { en: 'The breath out is longer than the breath in. Keep both soft and quiet.', ru: 'Выдох длиннее вдоха, оба мягкие и тихие.' },
    mistakes: [
      { en: 'Taking very deep breaths. Normal size is enough.', ru: 'Дышать слишком глубоко. Достаточно обычного объёма.' },
      { en: 'Pushing the belly out with your muscles.', ru: 'Выпячивать живот усилием мышц.' },
      { en: 'Straining to reach the count. Shorten it if you need to.', ru: 'Через силу дотягивать до счёта. При необходимости сократите его.' }
    ],
    easier: { en: 'Breathe in for three seconds and out for four, for two minutes.', ru: 'Вдыхайте три секунды, выдыхайте четыре, всего две минуты.' },
    harder: { en: 'Do it sitting or standing without your hands, or stretch it to ten minutes before sleep.', ru: 'Делайте упражнение сидя или стоя без помощи рук или продлите его до десяти минут перед сном.' },
    caution: {
      en: 'Slow breathing can make you light-headed if you breathe too deeply. If you have lung disease, or if focusing on breathing makes you anxious, keep your natural rhythm.',
      ru: 'Если дышать слишком глубоко, может закружиться голова. При болезни лёгких или если внимание к дыханию вызывает тревогу, сохраняйте свой естественный ритм.'
    },
    stop: {
      en: 'Return to normal breathing if you feel dizzy or your fingers tingle. If pain starts moving further down the leg in this position, or you notice new numbness or weakness there, change position and call a clinician the same day about the weakness.',
      ru: 'Вернитесь к обычному дыханию, если закружилась голова или покалывает пальцы. Если в этом положении боль уходит ниже по ноге либо вы заметили там новое онемение или слабость, смените позу, а о слабости сообщите врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'time', sets: 1, seconds: 300, restSec: 0 },
    doseNote: {
      en: 'About five minutes is common relaxation teaching. A general range, not a personal prescription.',
      ru: 'Около пяти минут обычно рекомендуют для расслабления. Это общий ориентир, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Breathing exercises have been tested in 11 small trials with 383 people with low back pain. The average drop in pain was small, about half a point out of ten, and the trials had weaknesses. Use it mainly to wind down.',
      ru: 'Дыхательные упражнения проверяли в 11 небольших исследованиях с участием 383 человек с болью в пояснице. В среднем боль уменьшалась незначительно, примерно на полбалла из десяти, а качество работ было невысоким. Используйте упражнение прежде всего, чтобы успокоиться.'
    },
    refs: ['shi-2023-breathing'],
    quiet: true,
    pose: 'belly-breathing'
  },
  {
    id: 'relaxation',
    name: { en: 'Muscle relaxation', ru: 'Прогрессивная мышечная релаксация' },
    category: 'breathing',
    purpose: {
      en: 'Let go of tension through your whole body by tightening and releasing one area at a time. Good before daytime sleep.',
      ru: 'Снять напряжение во всём теле, поочерёдно напрягая и расслабляя разные группы мышц. Хорошо подходит перед дневным сном.'
    },
    muscles: { en: 'Whole body, one group after another', ru: 'Всё тело, группа за группой' },
    level: 1,
    equipment: ['chair'],
    minutes: 10,
    position: 'lying',
    setup: {
      en: 'Lie on your back somewhere dim and quiet. Rest your lower legs on a chair seat, or put a pillow under your knees if you are in bed. Put your phone away once the timer is running.',
      ru: 'Лягте на спину в тихом полутёмном месте. Голени положите на сиденье стула, а в кровати подложите подушку под колени. Запустив таймер, уберите телефон.'
    },
    steps: [
      { en: 'Curl your toes gently for five seconds, then let them go for ten.', ru: 'Мягко сожмите пальцы ног на пять секунд, затем расслабьте на десять.' },
      { en: 'Move up through calves, thighs and buttocks, tensing lightly and releasing each in turn.', ru: 'Поднимайтесь выше: голени, бёдра, ягодицы. Каждую группу слегка напрягите и отпустите.' },
      { en: 'Continue with belly, hands, arms and shoulders.', ru: 'Продолжайте: живот, кисти, руки, плечи.' },
      { en: 'Finish with your jaw, eyes and forehead.', ru: 'Закончите челюстью, глазами и лбом.' },
      { en: 'Lie still for the time that is left and notice how heavy your body feels.', ru: 'Оставшееся время лежите спокойно и отмечайте, каким тяжёлым стало тело.' }
    ],
    breathing: { en: 'Breathe in as you tense, and let a long breath out go with the release.', ru: 'Напрягая мышцы, вдыхайте, отпуская, делайте длинный выдох.' },
    mistakes: [
      { en: 'Tensing at full strength. Half is plenty.', ru: 'Напрягаться изо всех сил. Половины усилия вполне достаточно.' },
      { en: 'Hurrying through the releasing part, which matters most.', ru: 'Торопиться на фазе расслабления, а она здесь главная.' },
      { en: 'Judging yourself for not feeling relaxed at once.', ru: 'Ругать себя за то, что расслабиться сразу не получилось.' }
    ],
    easier: { en: 'Skip the tensing. Just move your attention through each area and let it soften.', ru: 'Не напрягайте мышцы. Просто переводите внимание с одной области на другую и расслабляйте её.' },
    harder: { en: 'Practise releasing without tensing first, or use a one-minute version during a break.', ru: 'Учитесь расслабляться без предварительного напряжения или делайте минутную версию в перерыве.' },
    caution: {
      en: 'Leave out any area that is sore or cramps easily, often the calf or the buttock. If quiet lying brings up distressing thoughts, keep your eyes open or choose a slow walk.',
      ru: 'Пропускайте болезненные места и те, где легко возникает судорога, чаще всего это икра или ягодица. Если в тишине приходят тяжёлые мысли, не закрывайте глаза или выберите спокойную прогулку.'
    },
    stop: {
      en: 'Change position if pain begins to spread further down the leg while you lie there, or if tingling or numbness shows up that is new. If a leg feels weak when you get up, contact a clinician the same day.',
      ru: 'Смените положение, если лёжа вы чувствуете, что боль распространяется ниже по ноге или появились новые покалывание и онемение. Если, вставая, вы заметили слабость в ноге, свяжитесь с врачом в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'time', sets: 1, seconds: 600, restSec: 0 },
    doseNote: {
      en: 'About ten minutes is a common length for a short version. A general range, not a personal prescription.',
      ru: 'Короткая версия обычно занимает около десяти минут. Это общий ориентир, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Relaxation training was included in a 2010 Cochrane review of behavioural treatment for long-lasting back pain. Most comparisons in it rested on low or very low quality evidence. Treat this as a way to unwind.',
      ru: 'Обучение релаксации входило в Кокрейновский обзор 2010 года о поведенческой терапии хронической боли в спине. Большинство сравнений в нём опиралось на данные низкого или очень низкого качества. Воспринимайте упражнение как способ расслабиться.'
    },
    refs: ['cochrane-behavioural-2010'],
    quiet: false,
    pose: 'relaxation'
  },
  {
    id: 'goblet-squat',
    name: { en: 'Goblet squat to a box', ru: 'Приседание с гантелью у груди до скамьи' },
    category: 'strength',
    purpose: {
      en: 'Bring load back to your legs with a clear stopping point, so depth stays under your control.',
      ru: 'Вернуть ногам нагрузку с понятной конечной точкой, чтобы вы всегда контролировали глубину.'
    },
    muscles: { en: 'Front of the thighs, buttocks, trunk muscles, upper back', ru: 'Передняя поверхность бедра, ягодичные мышцы, мышцы корпуса, верх спины' },
    level: 3,
    equipment: ['dumbbell', 'chair'],
    minutes: 3,
    position: 'standing',
    setup: {
      en: 'Stand in front of a firm box or bench at about knee height. Hold one light dumbbell upright against your chest with both hands. Feet are a little wider than your hips.',
      ru: 'Встаньте перед устойчивой скамьёй или ящиком высотой примерно до колена. Обеими руками держите лёгкую гантель вертикально у груди. Стопы чуть шире таза.'
    },
    steps: [
      { en: 'Take a breath in and tighten your belly.', ru: 'Вдохните и напрягите живот.' },
      { en: 'Sit back and down, letting your knees follow the line of your toes.', ru: 'Опускайтесь назад и вниз, колени идут по линии носков.' },
      { en: 'Touch the box lightly without sitting down fully.', ru: 'Слегка коснитесь скамьи, не садясь на неё полностью.' },
      { en: 'Push the floor away and stand tall.', ru: 'Оттолкнитесь ногами от пола и полностью выпрямитесь.' }
    ],
    breathing: { en: 'Breathe in on the way down, breathe out as you pass the hardest point on the way up.', ru: 'Опускаясь, вдыхайте, выдыхайте после самой трудной точки подъёма.' },
    mistakes: [
      { en: 'Dropping onto the box.', ru: 'Падать на скамью.' },
      { en: 'Letting the weight drift away from the chest and pull you forward.', ru: 'Отводить гантель от груди: она тянет вас вперёд.' },
      { en: 'Lifting the heels.', ru: 'Отрывать пятки от пола.' }
    ],
    easier: { en: 'Use a higher box, or do it without the dumbbell.', ru: 'Возьмите скамью повыше или приседайте без гантели.' },
    harder: { en: 'Add one or two repetitions a week, then a slightly heavier dumbbell. Lower the box last.', ru: 'Добавляйте одно-два повторения в неделю, затем возьмите гантель чуть тяжелее. Высоту скамьи уменьшайте в последнюю очередь.' },
    caution: {
      en: 'Loaded squatting raises pressure in the trunk and compresses the lower back, which most backs handle well once they are prepared. Get it cleared after an examination and begin on a calm week.',
      ru: 'При приседании с весом растут давление внутри корпуса и нагрузка на поясницу. Подготовленная спина обычно хорошо это переносит. Получите одобрение специалиста после осмотра и начинайте в спокойную неделю.'
    },
    stop: {
      en: 'Put the weight down if pain shoots or creeps further down the leg, or if you feel new tingling or numbness. If a leg buckles or feels weaker, stop training and speak to a clinician the same day.',
      ru: 'Поставьте гантель, если боль простреливает или постепенно опускается ниже по ноге либо появились новые покалывание и онемение. Если нога подкашивается или ослабла, прекратите тренировку и свяжитесь с врачом в тот же день.'
    },
    needsAssessment: true,
    dose: { kind: 'reps', sets: 2, reps: 8, restSec: 75 },
    doseNote: {
      en: 'Two sets of eight with a light weight is common beginner teaching. A general range, not a personal prescription. Your clinician may set something different.',
      ru: 'Два подхода по восемь повторений с лёгким весом обычны для начинающих. Это общий ориентир, а не личное назначение. Специалист может подобрать другую нагрузку.'
    },
    evidenceNote: {
      en: 'We found no trial of goblet squats for back or leg pain. Strengthening as a category has guideline support, mostly for long-lasting back pain.',
      ru: 'Исследований такого приседания при боли в спине или ноге мы не нашли. Силовые упражнения как группу поддерживают клинические рекомендации, в основном при хронической боли в спине.'
    },
    refs: ['hayden-2021', 'jospt-2021', 'who-lbp-2023'],
    quiet: false,
    pose: 'goblet-squat'
  },
  {
    id: 'raised-deadlift',
    name: { en: 'Light deadlift from a raised height', ru: 'Лёгкая становая тяга с возвышения' },
    category: 'strength',
    purpose: {
      en: 'Practise picking things up with a light load that starts higher than the floor.',
      ru: 'Отработать подъём предметов с лёгким весом, который стоит выше уровня пола.'
    },
    muscles: { en: 'Buttocks, hamstrings, back extensors, grip', ru: 'Ягодичные мышцы, задняя поверхность бедра, разгибатели спины, мышцы кисти' },
    level: 3,
    equipment: ['dumbbell', 'step'],
    minutes: 3,
    position: 'standing',
    setup: {
      en: 'Put a light kettlebell or dumbbell on a sturdy step or box so the handle sits between knee and mid-shin height. Stand close to it with feet hip-width apart.',
      ru: 'Поставьте лёгкую гирю или гантель на прочную ступеньку или ящик, чтобы рукоять была между коленом и серединой голени. Встаньте вплотную, стопы на ширине таза.'
    },
    steps: [
      { en: 'Hinge at the hips with soft knees and take hold of the handle.', ru: 'Наклонитесь, отводя таз назад и слегка согнув колени, и возьмитесь за рукоять.' },
      { en: 'Tighten your belly and let your arms hang long.', ru: 'Напрягите живот, руки оставьте прямыми.' },
      { en: 'Push the floor away and stand up, keeping the weight close to your legs.', ru: 'Оттолкнитесь ногами от пола и выпрямитесь, удерживая вес близко к ногам.' },
      { en: 'Stand tall without leaning back.', ru: 'Наверху стойте прямо, не отклоняясь назад.' },
      { en: 'Push your hips back and return the weight to the step under control.', ru: 'Отведите таз назад и плавно верните вес на ступеньку.' }
    ],
    breathing: { en: 'Breathe in before you lift, breathe out as you reach the top.', ru: 'Перед подъёмом вдохните, наверху выдохните.' },
    mistakes: [
      { en: 'Starting with the weight too far in front of you.', ru: 'Начинать, когда вес стоит слишком далеко впереди.' },
      { en: 'Jerking it off the step.', ru: 'Срывать вес рывком.' },
      { en: 'Lowering it with the back only, with stiff legs.', ru: 'Опускать вес одной спиной, на прямых ногах.' }
    ],
    easier: { en: 'Raise the step, or go back to the hip hinge with a stick.', ru: 'Поднимите ступеньку выше или вернитесь к наклону с палкой.' },
    harder: { en: 'First add repetitions up to ten, then weight, and only then lower the starting height.', ru: 'Сначала увеличьте число повторений до десяти, затем вес и лишь потом уменьшайте высоту.' },
    caution: {
      en: 'This is the most demanding lift in the library for the lower back, so an examination and approval come first. Pick a day when you slept well, and use a weight that feels almost too easy.',
      ru: 'Из всех упражнений библиотеки это сильнее всего нагружает поясницу, поэтому сначала осмотр и одобрение специалиста. Выберите день, когда вы выспались, и возьмите вес, который кажется даже слишком лёгким.'
    },
    stop: {
      en: 'Put it down and finish for the day if pain spreads further into the leg, or if new pins and needles or numbness appear during or after the set. New weakness, such as a foot that drags, needs same-day medical care.',
      ru: 'Поставьте вес и закончите на сегодня, если боль распространяется дальше в ногу либо во время подхода или после него появились новые «мурашки» или онемение. Новая слабость, например если стопа волочится, требует обращения к врачу в тот же день.'
    },
    needsAssessment: true,
    dose: { kind: 'reps', sets: 2, reps: 6, restSec: 90 },
    doseNote: {
      en: 'Low repetitions with a light weight is common teaching for learning the lift. The trial we found was supervised, and its abstract gives no exact load. A general range, not a personal prescription.',
      ru: 'Чтобы освоить технику, обычно начинают с малого числа повторений и лёгкого веса. В найденном нами исследовании занятия шли под наблюдением, точный вес в аннотации не указан. Это общий ориентир, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Deadlifts were tested in 70 people with recurring mechanical back pain. Pain fell about as much as with light motor control exercises, while daily activities improved more in the light exercise group. That is a different group from people with disc-related leg pain.',
      ru: 'Становую тягу проверяли у 70 человек с повторяющейся механической болью в спине. Боль уменьшилась примерно так же, как при лёгких упражнениях на контроль движений, а повседневная активность больше улучшилась в группе лёгких упражнений. Участники отличались от людей с болью в ноге, связанной с диском.'
    },
    refs: ['aasa-2015', 'jospt-2021', 'hayden-2021'],
    quiet: false,
    pose: 'raised-deadlift'
  },
  {
    id: 'farmer-carry',
    name: { en: 'Farmer carry', ru: '«Прогулка фермера»: ходьба с весом в обеих руках' },
    category: 'strength',
    purpose: {
      en: 'Walk with an even load in both hands. It trains grip, posture and steady walking together.',
      ru: 'Ходить с одинаковым весом в обеих руках. Одновременно тренируются хват, осанка и устойчивая походка.'
    },
    muscles: { en: 'Grip, shoulders, trunk muscles, legs', ru: 'Мышцы кисти, плечи, мышцы корпуса, ноги' },
    level: 3,
    equipment: ['dumbbell'],
    minutes: 2,
    position: 'walking',
    setup: {
      en: 'Clear a straight, dry path of about ten metres. Place two equal dumbbells beside your feet, light enough to hold for a minute.',
      ru: 'Освободите прямую сухую дорожку примерно в десять метров. Поставьте по бокам от стоп две одинаковые гантели, которые вы легко удержите минуту.'
    },
    steps: [
      { en: 'Bend your hips and knees and pick both weights up together.', ru: 'Согните ноги в тазобедренных и коленных суставах и поднимите обе гантели одновременно.' },
      { en: 'Stand tall, shoulders down, arms long by your sides.', ru: 'Выпрямитесь, плечи опущены, руки свободно вытянуты вдоль тела.' },
      { en: 'Walk with short, quiet steps for the set time.', ru: 'Идите короткими тихими шагами заданное время.' },
      { en: 'Turn with small steps, without twisting on the spot.', ru: 'Поворачивайтесь мелкими шагами, не скручиваясь на месте.' },
      { en: 'Stop first, then lower both weights with your legs.', ru: 'Сначала остановитесь, затем опустите обе гантели, приседая.' }
    ],
    breathing: { en: 'Short, regular breaths in step with your walking.', ru: 'Короткие ровные вдохи и выдохи в ритме ходьбы.' },
    mistakes: [
      { en: 'Shrugging the shoulders to hold the weight.', ru: 'Поднимать плечи, чтобы удержать вес.' },
      { en: 'Leaning back or rushing.', ru: 'Отклоняться назад или торопиться.' },
      { en: 'Carrying on after your grip starts to slip.', ru: 'Продолжать, когда гантели уже выскальзывают из рук.' }
    ],
    easier: { en: 'Carry two light shopping bags for ten seconds.', ru: 'Пронесите две лёгкие сумки в течение десяти секунд.' },
    harder: { en: 'Build up to 30 or 40 seconds, then increase the weight in the smallest step you have.', ru: 'Доведите время до 30–40 секунд, затем увеличьте вес на минимальный доступный шаг.' },
    caution: {
      en: 'Weight in the hands adds load to the spine with every step, so this waits for an examination and approval. With high blood pressure, keep the weights light and never hold your breath.',
      ru: 'Вес в руках добавляет нагрузку на позвоночник при каждом шаге, поэтому сначала нужны осмотр и одобрение специалиста. При повышенном давлении берите лёгкий вес и не задерживайте дыхание.'
    },
    stop: {
      en: 'Lower the weights if pain reaches further down the leg or a foot goes numb or tingly. If a foot starts to drag or slap, that is weakness, and it needs medical advice the same day.',
      ru: 'Опустите гантели, если боль доходит ниже по ноге либо стопа немеет или покалывает. Если стопа начинает волочиться или шлёпать, это слабость, нужна консультация врача в тот же день.'
    },
    needsAssessment: true,
    dose: { kind: 'time', sets: 2, seconds: 20, restSec: 60 },
    doseNote: {
      en: 'Short carries of 20 to 40 seconds are common gym teaching. We found no trial-based dose for back pain. A general range, not a personal prescription.',
      ru: 'В тренажёрном зале обычно делают короткие проходы по 20–40 секунд. Дозы, проверенной в исследованиях при боли в спине, мы не нашли. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'We found no trial of farmer carries as a treatment for back pain. They fit under general strengthening and practise a real task.',
      ru: 'Исследований «прогулки фермера» как способа лечения боли в спине мы не нашли. Упражнение относится к общей силовой подготовке и отрабатывает реальную задачу.'
    },
    refs: ['jospt-2021', 'hayden-2021'],
    quiet: false,
    pose: 'farmer-carry'
  },
  {
    id: 'supported-row',
    name: { en: 'Supported row', ru: 'Тяга гантели с опорой' },
    category: 'strength',
    purpose: {
      en: 'Strengthen your upper back while a bench takes the weight of your trunk.',
      ru: 'Укрепить верх спины, пока вес корпуса берёт на себя опора.'
    },
    muscles: { en: 'Upper back, back of the shoulders, arms', ru: 'Мышцы верха спины, задняя часть плеч, руки' },
    level: 3,
    equipment: ['dumbbell', 'chair'],
    minutes: 4,
    position: 'standing',
    setup: {
      en: 'Stand in front of a bench or a sturdy chair that cannot slide, one foot a step behind the other, knees soft. Lean forward and rest one hand on it. Hold a light dumbbell in the free hand.',
      ru: 'Встаньте перед скамьёй или устойчивым стулом, который не скользит: одна стопа на шаг позади другой, колени слегка согнуты. Наклонитесь и обопритесь на опору одной рукой. В свободной руке держите лёгкую гантель.'
    },
    steps: [
      { en: 'Hinge at your hips until your trunk is close to level, with your back in a comfortable middle position.', ru: 'Отведите таз назад и наклоните корпус почти до горизонтали, спина в удобном среднем положении.' },
      { en: 'Let the weight hang under your shoulder.', ru: 'Гантель свободно висит под плечом.' },
      { en: 'Draw your elbow back towards your hip.', ru: 'Потяните локоть назад, в сторону таза.' },
      { en: 'Pause for a second, then lower slowly.', ru: 'Задержитесь на секунду и медленно опустите.' },
      { en: 'Finish the set, then change sides.', ru: 'Закончив подход, поменяйте сторону.' }
    ],
    breathing: { en: 'Breathe out as you pull, breathe in as you lower.', ru: 'На тяге выдыхайте, опуская, вдыхайте.' },
    mistakes: [
      { en: 'Twisting the trunk to heave the weight up.', ru: 'Разворачивать корпус, чтобы закинуть вес наверх.' },
      { en: 'Shrugging towards the ear.', ru: 'Поднимать плечо к уху.' },
      { en: 'Sagging between the shoulder blade and the supporting arm.', ru: 'Проваливаться на опорной руке, расслабляя область лопатки.' }
    ],
    easier: { en: 'Lie chest-down on an inclined bench, or pull a band while sitting upright.', ru: 'Лягте грудью на наклонную скамью или тяните эспандер сидя прямо.' },
    harder: { en: 'Add repetitions up to twelve, then take the next dumbbell. Rows without support come later.', ru: 'Доведите число повторений до двенадцати, затем возьмите следующую гантель. Тягу без опоры оставьте на потом.' },
    caution: {
      en: 'Even with support, leaning forward may disturb a sensitive back, so have it approved after an examination. If the lean is tiring, rest your hand on something higher, such as a table, so you stand more upright.',
      ru: 'Даже с опорой наклон вперёд может раздражать чувствительную спину, поэтому приступайте после осмотра и с одобрения специалиста. Если наклон утомляет, выберите опору повыше, например стол, чтобы корпус был ближе к вертикали.'
    },
    stop: {
      en: 'Put the dumbbell down if leaning or pulling sends pain further along the leg, or brings on numbness or tingling that is new. If a leg or an arm has turned weaker, ask a clinician the same day.',
      ru: 'Поставьте гантель, если от наклона или тяги боль уходит дальше по ноге либо появились новые онемение и покалывание. Если нога или рука стала слабее, обратитесь к врачу в тот же день.'
    },
    needsAssessment: true,
    dose: { kind: 'reps', sets: 2, reps: 8, restSec: 60, perSide: true },
    doseNote: {
      en: 'Two sets of eight to twelve with a light weight is common beginner teaching. A general range, not a personal prescription.',
      ru: 'Для начинающих обычны два подхода по 8–12 повторений с лёгким весом. Это общий диапазон, а не личное назначение.'
    },
    evidenceNote: {
      en: 'We found no trial of rows for lower back or leg pain. General strengthening is supported, and this is one part of a balanced programme.',
      ru: 'Исследований этой тяги при боли в пояснице или ноге мы не нашли. Общая силовая подготовка имеет подтверждение, а упражнение дополняет сбалансированную программу.'
    },
    refs: ['hayden-2021', 'who-lbp-2023'],
    quiet: false,
    pose: 'supported-row'
  },
  {
    id: 'floor-transfer',
    name: { en: 'Getting down to the floor and up again', ru: 'Опуститься на пол и встать' },
    category: 'functional',
    purpose: {
      en: 'Make getting down and up again smooth and predictable, so sitting or resting on the floor feels easy.',
      ru: 'Сделать спуск на пол и подъём плавными и привычными, чтобы спокойно сидеть и отдыхать на полу.'
    },
    muscles: { en: 'Thighs, buttocks, trunk muscles, arms', ru: 'Мышцы бёдер, ягодичные мышцы, мышцы корпуса, руки' },
    level: 1,
    equipment: ['chair', 'mat'],
    minutes: 2,
    position: 'floor',
    setup: {
      en: 'Put a steady chair beside a mat, with its back against a wall. Stand facing the seat.',
      ru: 'Поставьте рядом с ковриком устойчивый стул, спинкой к стене. Встаньте лицом к сиденью.'
    },
    steps: [
      { en: 'Rest your hands on the seat and take one foot back.', ru: 'Положите руки на сиденье и отведите одну ногу назад.' },
      { en: 'Lower that knee to the mat, then the other one.', ru: 'Опустите на коврик это колено, затем второе.' },
      { en: 'Place your hands on the floor and lower yourself onto one hip to sit.', ru: 'Поставьте руки на пол и сядьте, опускаясь на одно бедро.' },
      { en: 'To get up, roll back onto hands and knees and move to the chair.', ru: 'Чтобы встать, вернитесь на четвереньки и подойдите к стулу.' },
      { en: 'Put your hands on the seat and bring one foot flat in front of you.', ru: 'Обопритесь руками о сиденье и поставьте вперёд одну стопу.' },
      { en: 'Lean forward and push up through that foot and your hands.', ru: 'Наклонитесь вперёд и поднимитесь, отталкиваясь стопой и руками.' }
    ],
    breathing: { en: 'Breathe out during the effort, when you lower and when you push up. Pause between stages if you need to.', ru: 'Выдыхайте на усилии: когда опускаетесь и когда поднимаетесь. При необходимости отдыхайте между этапами.' },
    mistakes: [
      { en: 'Bending over from straight legs and dropping down.', ru: 'Наклоняться на прямых ногах и падать на пол.' },
      { en: 'Pulling on a chair that can tip or slide.', ru: 'Тянуть за стул, который может опрокинуться или поехать.' },
      { en: 'Rushing the last push.', ru: 'Торопиться на последнем движении.' }
    ],
    easier: { en: 'Kneel on a thick cushion, or practise only as far as half kneeling and back.', ru: 'Опускайтесь коленом на толстую подушку или отрабатывайте только положение на одном колене и обратно.' },
    harder: { en: 'Use one hand on the chair, then none. Practise leading with either leg.', ru: 'Опирайтесь одной рукой, затем обходитесь без рук. Тренируйте подъём с каждой ноги.' },
    caution: {
      en: 'If you feel unsteady, have someone nearby the first time. When one leg is sore, lead with the more comfortable one.',
      ru: 'Если чувствуете себя неустойчиво, в первый раз попросите кого-нибудь побыть рядом. Если одна нога болит, начинайте с той, которой удобнее.'
    },
    stop: {
      en: 'Rest where you are if the movement sends pain further down the leg, or if a leg starts to tingle or feel numb. If a leg cannot take your weight as it used to, get help to stand and call a clinician the same day.',
      ru: 'Отдохните в том положении, в котором находитесь, если от движения боль уходит ниже по ноге либо нога начинает неметь или покалывать. Если нога не держит вес, как раньше, встаньте с чьей-либо помощью и позвоните врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 1, reps: 3, restSec: 0 },
    doseNote: {
      en: 'Three slow rounds are enough to learn it. The number is our suggestion based on ordinary physiotherapy teaching, a general guide and not a personal prescription.',
      ru: 'Чтобы освоить движение, достаточно трёх медленных повторений. Число предложено нами по обычной практике физиотерапевтов, это общий ориентир, а не личное назначение.'
    },
    evidenceNote: {
      en: 'This is practice of a daily skill. We found no trial of it for back pain. Guidelines support staying active, and this makes that easier.',
      ru: 'Это тренировка бытового навыка. Исследований при боли в спине мы не нашли. Клинические рекомендации советуют сохранять активность, с этим навыком это проще.'
    },
    refs: ['who-lbp-2023'],
    quiet: false,
    pose: 'floor-transfer'
  },
  {
    id: 'log-roll',
    name: { en: 'Log roll out of bed', ru: 'Подъём с кровати через бок' },
    category: 'functional',
    purpose: {
      en: 'Get out of bed with less strain on a stiff or sore back. Most useful in the first minute after waking.',
      ru: 'Вставать с кровати с меньшей нагрузкой, когда спина скована или болит. Полезнее всего сразу после пробуждения.'
    },
    muscles: { en: 'Arms and side of the trunk do the lifting; the back stays quiet', ru: 'Поднимают руки и боковые мышцы корпуса, поясница остаётся спокойной' },
    level: 1,
    equipment: ['none'],
    minutes: 2,
    position: 'lying',
    setup: {
      en: 'Lie on your back near the edge of the bed and bend both knees.',
      ru: 'Лягте на спину ближе к краю кровати и согните оба колена.'
    },
    steps: [
      { en: 'Roll onto your side, moving shoulders, hips and knees together.', ru: 'Повернитесь на бок так, чтобы плечи, таз и колени двигались вместе.' },
      { en: 'Slide your feet over the edge of the bed.', ru: 'Свесьте стопы с края кровати.' },
      { en: 'Push up with your elbow and your other hand while your legs go down.', ru: 'Оттолкнитесь локтем и другой рукой, пока ноги опускаются вниз.' },
      { en: 'Sit on the edge for a few breaths.', ru: 'Посидите на краю, сделайте несколько вдохов и выдохов.' },
      { en: 'Place your feet under you, lean forward and stand. Reverse the steps to lie down.', ru: 'Подведите стопы под себя, наклонитесь вперёд и встаньте. Чтобы лечь, выполните всё в обратном порядке.' }
    ],
    breathing: { en: 'Breathe out as you push up to sitting. Holding your breath makes it feel harder.', ru: 'Поднимаясь в положение сидя, выдыхайте. С задержкой дыхания вставать труднее.' },
    mistakes: [
      { en: 'Sitting straight up from your back.', ru: 'Садиться рывком прямо из положения на спине.' },
      { en: 'Turning the shoulders first and dragging the hips behind.', ru: 'Сначала поворачивать плечи, а таз подтягивать следом.' },
      { en: 'Standing up at once while still sleepy.', ru: 'Сразу вставать, ещё не проснувшись.' }
    ],
    easier: { en: 'Do a few gentle knee rocks first, or use a pillow between your knees while you roll.', ru: 'Сначала мягко покачайте коленями или поворачивайтесь с подушкой между коленями.' },
    harder: { en: 'When your back feels fine, get up any way you like. There is no need to do this for ever.', ru: 'Когда спина не беспокоит, вставайте как удобно. Делать так всегда не нужно.' },
    caution: {
      en: 'Wait on the edge of the bed if you tend to get dizzy on waking. If lying on one side is painful, get out on the other side.',
      ru: 'Если после сна у вас кружится голова, немного посидите на краю кровати. Если на одном боку лежать больно, вставайте с другой стороны.'
    },
    stop: {
      en: 'Pause and lie back down if rolling pushes pain further down the leg or a leg becomes numb or tingly. If a leg or foot feels weak when you stand, sit down and call a clinician the same day.',
      ru: 'Остановитесь и снова лягте, если при повороте боль уходит ниже по ноге либо нога немеет или покалывает. Если, встав, вы чувствуете слабость в ноге или стопе, сядьте и позвоните врачу в тот же день.'
    },
    needsAssessment: false,
    dose: { kind: 'reps', sets: 1, reps: 3, restSec: 0 },
    doseNote: {
      en: 'Practise three times to learn it, then use it when you get up. General teaching, not a personal prescription.',
      ru: 'Чтобы запомнить, повторите три раза, а потом используйте каждый раз, когда встаёте. Это общая рекомендация, а не личное назначение.'
    },
    evidenceNote: {
      en: 'Health services teach this for comfort. We found no trial showing that it reduces pain or protects a disc.',
      ru: 'Медицинские службы учат этому приёму ради комфорта. Исследований, которые показали бы, что он уменьшает боль или защищает диск, мы не нашли.'
    },
    refs: ['alberta-log-roll'],
    quiet: false,
    pose: 'log-roll'
  }
];

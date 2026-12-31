import type { EvidenceItem } from './types';

/*
 * How grade is set. It rates how well the approach (or the statement, when there is no approach) holds up
 * for back pain with possible disc-related leg pain. Population match counts as much as study quality.
 *   strong        consistent evidence that includes people with sciatica, or in the group the claim names
 *   moderate      good evidence with one main gap, usually that it comes from nonspecific back pain
 *   mixed         studies or guidelines disagree, or a link is seen and the cause is open
 *   insufficient  too few studies, or the wrong group of people, to say
 *   unsupported   tested without benefit, or guidelines advise against it
 */
export const evidence: EvidenceItem[] = [
  {
    id: 'mri-without-symptoms',
    topic: 'condition',
    claim: {
      en: 'Disc changes are common on scans of people who feel fine, including people in their twenties.',
      ru: 'Изменения дисков часто находят на МРТ у людей без жалоб, в том числе в двадцать с небольшим лет.',
    },
    grade: 'strong',
    population: {
      en: '3,110 people without back pain, 33 studies.',
      ru: '3110 человек без боли в спине, 33 исследования.',
    },
    basis: {
      en: 'A large review looked at the very group the claim is about. Later sources agree with it.',
      ru: 'Крупный обзор изучал именно ту группу, о которой идёт речь. Более поздние источники с ним согласны.',
    },
    effect: {
      en: 'At age 20 the modelled share was 37% for disc degeneration, 30% for bulges and 29% for protrusions. The figures come from a model over varied studies. They cannot say whether your own finding causes pain.',
      ru: 'В 20 лет расчётная доля составила 37% для дегенерации дисков, 30% для выбуханий и 29% для протрузий. Это расчёт по разнородным исследованиям. Он не говорит, вызывает ли боль именно ваша находка.',
    },
    refs: ['brinjikji-2015', 'wfns-stenosis-2020', 'nhs-slipped-disc'],
  },
  {
    id: 'mri-size-and-symptoms',
    topic: 'condition',
    claim: {
      en: 'The size of a disc finding does not tell you how much it should hurt or how you will recover.',
      ru: 'По размеру находки на МРТ нельзя судить ни о силе боли, ни о том, как пойдёт восстановление.',
    },
    grade: 'moderate',
    population: {
      en: 'People with sciatica: 160 scanned once, and 283 scanned again after a year.',
      ru: 'Люди с ишиасом: 160 человек обследовали однократно, ещё 283 повторно через год.',
    },
    basis: {
      en: 'Two direct studies point the same way. Both are single studies, and one is from 2001.',
      ru: 'Два прямых исследования дают один и тот же ответ. Но их всего два, и одно вышло в 2001 году.',
    },
    effect: {
      en: 'After a year, a herniation was still visible in 35% of people who had recovered and in 33% of those who had not. Repeat measurements of the same scan can differ by 15 to 20%.',
      ru: 'Через год грыжа была видна у 35% выздоровевших и у 33% тех, кто не выздоровел. Повторные измерения одного снимка могут расходиться на 15–20%.',
    },
    refs: ['karppinen-2001', 'barzouhi-2013', 'sport-mri-2008'],
  },
  {
    id: 'resorption-by-type',
    topic: 'condition',
    claim: {
      en: 'Some disc material shrinks by itself. Small protrusions do this less often than larger herniations.',
      ru: 'Часть выпячиваний со временем уменьшается сама. С небольшими протрузиями это бывает реже, чем с крупными грыжами.',
    },
    grade: 'moderate',
    population: {
      en: '2,233 people with a lumbar disc herniation treated without surgery, 31 studies.',
      ru: '2233 человека с грыжей поясничного диска, которых лечили без операции, 31 исследование.',
    },
    basis: {
      en: 'The group fits well. Only people who were scanned again could be counted, and studies defined shrinkage in different ways.',
      ru: 'Группа подходящая. Но в расчёт попали только те, кому сделали повторную МРТ, а уменьшение определяли по-разному.',
    },
    effect: {
      en: 'Shrinkage was seen in 13% of bulges, 38% of protrusions, 67% of extrusions and 88% of sequestered fragments, mostly within 6 months. People often feel better without any change on the scan, and no exercise has been shown to cause shrinkage.',
      ru: 'Уменьшение отмечено у 13% выбуханий, 38% протрузий, 67% экструзий и 88% секвестров, чаще всего в первые 6 месяцев. Самочувствие нередко улучшается и без изменений на снимке. Ни для одного упражнения не доказано, что оно вызывает уменьшение.',
    },
    conflict: {
      en: 'Some papers quote 60 to 90% for herniations as a whole. That mixes all types, so it does not describe small protrusions.',
      ru: 'В некоторых работах приводят 60–90% для грыж в целом. Это все типы вместе, к небольшим протрузиям такая цифра не относится.',
    },
    refs: ['zou-2024', 'wfns-conservative-2024'],
  },
  {
    id: 'leg-pain-course',
    topic: 'condition',
    claim: {
      en: 'Most people with leg pain from the back improve over weeks to months. For some it takes longer or comes and goes.',
      ru: 'Боль в ноге, идущая от спины, у большинства ослабевает за недели или месяцы. У части людей это длится дольше или идёт волнами.',
    },
    grade: 'moderate',
    population: {
      en: 'People with sciatica in family practice and in Dutch hospital trials.',
      ru: 'Люди с ишиасом: пациенты семейных врачей и участники исследований в больницах Нидерландов.',
    },
    basis: {
      en: 'Several direct studies agree on the direction. They measure improvement in different ways, so the percentages vary.',
      ru: 'Несколько прямых исследований сходятся в общем направлении. Улучшение в них измеряли по-разному, поэтому проценты расходятся.',
    },
    effect: {
      en: '87% reported improvement at 12 weeks in one trial. In a family practice study, 55% had clearly less disability at 12 months. At 5 years, about 8% had never recovered and at least 23% had complaints that came and went.',
      ru: 'В одном исследовании через 12 недель улучшение отметили 87%. Среди пациентов семейных врачей через 12 месяцев заметно лучше справлялись с делами 55%. Через 5 лет около 8% так и не выздоровели, а минимум у 23% жалобы то появлялись, то уходили.',
    },
    conflict: {
      en: 'Specialist societies are more hopeful: 70 to 80% within 4 to 12 weeks, or 9 in 10 within weeks. The family practice study asked for a clear drop in disability and found fewer.',
      ru: 'Профессиональные общества настроены оптимистичнее: 70–80% за 4–12 недель или 9 из 10 за несколько недель. В исследовании у семейных врачей требовалось заметное снижение ограничений, и доля оказалась меньше.',
    },
    refs: ['vroomen-1999', 'atlas-2018', 'lequin-2013', 'nhs-sciatica', 'aapmr-now-radiculopathy', 'aapmr-radiculopathy-patient', 'aans-herniated-disc'],
  },
  {
    id: 'walking-recurrence',
    topic: 'exercise',
    claim: {
      en: 'A gradual walking plan with some coaching pushes back the next bout of back pain.',
      ru: 'Постепенная программа ходьбы с поддержкой специалиста отодвигает следующий приступ боли в спине.',
    },
    grade: 'moderate',
    population: {
      en: '701 adults who had just recovered from nonspecific back pain. Average age 54, 81% women.',
      ru: '701 взрослый сразу после эпизода неспецифической боли в спине. Средний возраст 54 года, 81% женщины.',
    },
    basis: {
      en: 'One large, good trial. It took people without a specific diagnosis and does not report on leg pain. Walking was tested together with education.',
      ru: 'Одно крупное качественное исследование. Брали людей без установленного диагноза, о боли в ноге данных нет, а ходьбу проверяли вместе с обучением.',
    },
    effect: {
      en: 'The next limiting episode came after a median of 208 days, against 112 days without the plan. The goal was 30 minutes five times a week by month 6. Foot and leg complaints were more common in walkers, so build up slowly.',
      ru: 'Следующий приступ, мешавший обычным делам, наступал в среднем через 208 дней против 112 без программы (медиана). Целью были 30 минут пять раз в неделю к шестому месяцу. Жалобы на стопы и ноги у ходивших были чаще, поэтому прибавляйте понемногу.',
    },
    refs: ['walkback-lancet', 'walkback-2024'],
  },
  {
    id: 'exercise-general',
    topic: 'exercise',
    claim: {
      en: 'Regular exercise eases back pain. For leg pain the gain over simple advice to stay active is small.',
      ru: 'Регулярные упражнения уменьшают боль в спине. При боли в ноге выигрыш по сравнению с советом больше двигаться невелик.',
    },
    grade: 'moderate',
    population: {
      en: 'Mostly people with chronic nonspecific back pain. In 100 of the 249 trials some also had leg pain. Five separate trials covered sciatica.',
      ru: 'В основном люди с хронической неспецифической болью в спине. В 100 из 249 исследований у части участников болела и нога. Отдельно ишиасу посвящены пять исследований.',
    },
    basis: {
      en: 'Moderate certainty for chronic back pain. For sciatica the evidence is thinner, and guidelines still suggest exercise for both.',
      ru: 'Для хронической боли в спине уверенность умеренная. По ишиасу данных меньше, но рекомендации советуют упражнения в обоих случаях.',
    },
    effect: {
      en: 'Back pain: about 15 points lower out of 100 than with no treatment or usual care. Sciatica: about 11 points less leg pain in the short term than with advice alone, and no difference later.',
      ru: 'Боль в спине: примерно на 15 пунктов из 100 ниже, чем без лечения или при обычной помощи. Ишиас: на первых порах боль в ноге примерно на 11 пунктов ниже, чем при одних советах, позже разницы нет.',
    },
    refs: ['hayden-2021', 'cochrane-overview-2025', 'fernandez-2015', 'nice-ng59', 'who-lbp-2023'],
  },
  {
    id: 'no-single-best-exercise',
    topic: 'exercise',
    claim: {
      en: 'No exercise method has clearly won for disc-related leg pain. Pick one you tolerate and will keep doing.',
      ru: 'Ни одна методика упражнений не показала явного преимущества при боли в ноге из-за диска. Выбирайте ту, которую хорошо переносите и готовы продолжать.',
    },
    grade: 'mixed',
    population: {
      en: 'Nonspecific back pain in the large reviews, confirmed radiculopathy in small trials.',
      ru: 'В крупных обзорах неспецифическая боль в спине, в небольших исследованиях подтверждённая радикулопатия.',
    },
    basis: {
      en: 'Large reviews disagree on ranking, and none of them studied leg pain from a disc.',
      ru: 'Крупные обзоры расходятся в том, что лучше, и ни один не изучал боль в ноге из-за диска.',
    },
    conflict: {
      en: 'A network analysis of 217 trials put Pilates, McKenzie therapy and functional restoration ahead in chronic back pain. A Cochrane review found trunk control work no better than other exercise. The authors of the network analysis still advise doing what you enjoy.',
      ru: 'Сетевой анализ 217 исследований поставил вперёд пилатес, метод Маккензи и функциональное восстановление при хронической боли в спине. Кокрейновский обзор не нашёл преимуществ упражнений на контроль корпуса перед другими. Авторы сетевого анализа всё равно советуют выбирать то, что нравится.',
    },
    refs: ['hayden-nma-2021', 'saragiotto-2016', 'shinde-2026', 'nhs-slipped-disc'],
  },
  {
    id: 'mckenzie',
    topic: 'exercise',
    claim: {
      en: 'The McKenzie method is a reasonable option after an assessment. In sciatica it did as well as good advice, and no better.',
      ru: 'Метод Маккензи вполне уместен после осмотра. При ишиасе он дал такой же результат, как грамотные советы.',
    },
    grade: 'mixed',
    population: {
      en: '66 people with sciatica and a confirmed herniation, plus large reviews of nonspecific back pain.',
      ru: '66 человек с ишиасом и подтверждённой грыжей, а также крупные обзоры по неспецифической боли в спине.',
    },
    basis: {
      en: 'The one direct trial was small and found no difference at 24 months.',
      ru: 'Единственное прямое исследование было небольшим и не нашло разницы через 24 месяца.',
    },
    effect: {
      en: 'Both groups improved. Overall 29% had surgery, with no clear difference between them.',
      ru: 'Стало лучше в обеих группах. Операцию в сумме сделали 29%, явной разницы между группами не было.',
    },
    conflict: {
      en: 'In chronic nonspecific back pain, a network analysis ranked McKenzie therapy among the better types.',
      ru: 'При хронической неспецифической боли в спине сетевой анализ отнёс метод Маккензи к более действенным.',
    },
    refs: ['kilpikoski-2024', 'hayden-nma-2021'],
  },
  {
    id: 'core-stability',
    topic: 'exercise',
    claim: {
      en: 'Core stability work is a good option. It has not been shown to beat other exercise.',
      ru: 'Упражнения на стабилизацию корпуса полезны. Преимущества перед другими упражнениями у них не нашли.',
    },
    grade: 'moderate',
    population: {
      en: '2,431 people with chronic nonspecific back pain, 29 trials.',
      ru: '2431 человек с хронической неспецифической болью в спине, 29 исследований.',
    },
    basis: {
      en: 'A solid review of trunk control exercise. It did not test the McGill trio (curl-up, side plank, bird dog) as a set, and it did not study leg pain. The study of that trio measured muscle activity in 8 healthy men.',
      ru: 'Основательный обзор упражнений на контроль корпуса. Тройку Макгилла (скручивание, боковая планка, «птица-собака») как комплекс он не проверял, боль в ноге тоже не изучал. Сама тройка изучена по работе мышц у 8 здоровых мужчин.',
    },
    effect: {
      en: 'About 13 points less pain out of 100 in the long term than with minimal care.',
      ru: 'В отдалённые сроки боль примерно на 13 пунктов из 100 ниже, чем при минимальной помощи.',
    },
    refs: ['saragiotto-2016', 'mcgill-karpowicz-2009'],
  },
  {
    id: 'nerve-glides',
    topic: 'exercise',
    claim: {
      en: 'Gentle nerve glides may ease leg pain for a while. Learn them from a clinician first.',
      ru: 'Мягкое скольжение нерва может на время уменьшить боль в ноге. Сначала освойте его со специалистом.',
    },
    grade: 'mixed',
    population: {
      en: '877 people with lumbar radiculopathy, 20 trials.',
      ru: '877 человек с поясничной радикулопатией, 20 исследований.',
    },
    basis: {
      en: 'The group fits well. But 13 of 20 trials had a high risk of bias, results differed widely, and studies without an effect were probably never published.',
      ru: 'Группа подходящая. Но у 13 из 20 исследований высокий риск ошибок, результаты сильно различались, а работы без эффекта, вероятно, не публиковали.',
    },
    effect: {
      en: 'The pooled effect looks large, and it is probably overstated. Treatment lasted 2 to 6 weeks, and how long relief holds is unclear.',
      ru: 'Сводный эффект выглядит большим и, вероятно, завышен. Лечение длилось 2–6 недель, насколько хватает результата, неизвестно.',
    },
    refs: ['lin-2023', 'shinde-2026'],
  },
  {
    id: 'strength-training',
    topic: 'exercise',
    claim: {
      en: 'Strength training is a sound choice once symptoms are steady. Heavier weight has not been shown to matter much for pain.',
      ru: 'Силовые тренировки подходят, когда симптомы стали стабильными. Большой вес, судя по данным, на боль почти не влияет.',
    },
    grade: 'mixed',
    population: {
      en: 'Adults with chronic back pain: 778 people in one review, 408 in another.',
      ru: 'Взрослые с хронической болью в спине: 778 человек в одном обзоре и 408 в другом.',
    },
    basis: {
      en: 'Two reviews differ on how much load adds. Neither studied disc-related leg pain.',
      ru: 'Два обзора по-разному оценивают пользу отягощений. Боль в ноге из-за диска не изучал ни один.',
    },
    effect: {
      en: 'Weights eased pain by about half a point out of 10 more than exercise without them.',
      ru: 'С отягощениями боль снижалась примерно на полбалла из 10 сильнее, чем без них.',
    },
    conflict: {
      en: 'The 2025 review calls the results comparable. The 2021 review found back and hip strength work better than general exercise over 12 to 16 weeks.',
      ru: 'Обзор 2025 года называет результаты сопоставимыми. В обзоре 2021 года силовая работа на спину и бёдра за 12–16 недель превзошла общие упражнения.',
    },
    refs: ['ranzani-2025', 'tataryn-2021'],
  },
  {
    id: 'swimming',
    topic: 'exercise',
    claim: {
      en: 'Guided exercise in water helped people with chronic back pain. Swimming laps has not been tested in the same way.',
      ru: 'Занятия в воде с инструктором помогли людям с хронической болью в спине. Обычное плавание так не проверяли.',
    },
    grade: 'insufficient',
    population: {
      en: '113 adults with chronic back pain, average age 31.',
      ru: '113 взрослых с хронической болью в спине, средний возраст 31 год.',
    },
    basis: {
      en: 'One trial, a different activity and a different kind of pain. If swimming feels good to you, that is a fair reason to keep it.',
      ru: 'Одно исследование, другой вид нагрузки и другая боль. Если после плавания вам легче, это хороший повод продолжать.',
    },
    effect: {
      en: 'Disability was 3.6 points out of 24 lower at one year than after TENS and infrared heat.',
      ru: 'Через год ограничения были на 3,6 балла из 24 меньше, чем после ЧЭНС и инфракрасного прогревания.',
    },
    refs: ['peng-2022', 'nhs-back-pain'],
  },
  {
    id: 'sitting-as-cause',
    topic: 'work',
    claim: {
      en: 'Sitting at work has not been shown to cause back pain by itself. Long sitting can still make existing pain worse.',
      ru: 'Не доказано, что сидячая работа сама по себе вызывает боль в спине. Уже имеющуюся боль долгое сидение усилить может.',
    },
    grade: 'mixed',
    population: {
      en: 'Workers in 24 studies, and a summary of 41 reviews on posture and load.',
      ru: 'Работающие люди в 24 исследованиях, а также сводка 41 обзора о позах и нагрузках.',
    },
    basis: {
      en: 'One review found no link. A later summary found reviews on both sides. None of them asked about flares in people who already have leg pain.',
      ru: 'Один обзор связи не нашёл. Более поздняя сводка показала обзоры с разными выводами. Об обострениях у людей, у которых уже болит нога, там речи нет.',
    },
    conflict: {
      en: 'The NHS advises against sitting for long spells with sciatica, and one of its pages lists long sitting among the causes of a slipped disc.',
      ru: 'NHS советует при ишиасе долго не сидеть, а на одной из его страниц долгое сидение названо среди причин грыжи диска.',
    },
    refs: ['roffey-2010', 'swain-2020', 'nhs-sciatica', 'nhs-slipped-disc'],
  },
  {
    id: 'movement-breaks',
    topic: 'work',
    claim: {
      en: 'Get up and move for a couple of minutes at regular intervals. Breaks where you change posture help more than sitting still.',
      ru: 'Регулярно вставайте и двигайтесь пару минут. Перерывы со сменой позы помогают лучше, чем отдых сидя.',
    },
    grade: 'moderate',
    population: {
      en: 'Office workers in 11 trials, and 232 more in a second review.',
      ru: 'Офисные работники: 11 исследований и ещё 232 человека во втором обзоре.',
    },
    basis: {
      en: 'Moderate-quality evidence for active breaks with a posture change. The right interval is unproven, and leg pain was not studied.',
      ru: 'Для активных перерывов со сменой позы данные среднего качества. Лучший интервал не установлен, боль в ноге не изучали.',
    },
    effect: {
      en: 'Tested plans ran from 20 seconds to 30 minutes. A common one is 2 to 3 minutes of light movement every 30 minutes. Productivity did not suffer.',
      ru: 'Проверяли перерывы от 20 секунд до 30 минут. Частый вариант: 2–3 минуты лёгкого движения каждые 30 минут. Работе это не мешало.',
    },
    refs: ['waongenngarm-2018', 'radwan-2022'],
  },
  {
    id: 'sit-stand-desks',
    topic: 'work',
    claim: {
      en: 'A sit-stand desk may ease discomfort a little. It is a convenience and has not been tested as a treatment.',
      ru: 'Стол с регулировкой высоты может немного уменьшить дискомфорт. Это удобство, как лечение его не проверяли.',
    },
    grade: 'insufficient',
    population: {
      en: 'Mostly people without back pain, 8 pooled studies.',
      ru: 'В основном люди без боли в спине, 8 объединённых исследований.',
    },
    basis: {
      en: 'The authors say studies in people who already have back pain are missing.',
      ru: 'Сами авторы пишут, что исследований среди людей с уже имеющейся болью в спине не хватает.',
    },
    effect: {
      en: 'About 0.3 to 0.5 points less discomfort on a 10-point scale.',
      ru: 'Дискомфорт ниже примерно на 0,3–0,5 балла по 10-балльной шкале.',
    },
    refs: ['sitstand-2018'],
  },
  {
    id: 'prolonged-standing',
    topic: 'work',
    claim: {
      en: 'Standing still for a long time can bring on back pain too. Switch between sitting, standing and walking.',
      ru: 'Долго стоять на месте спине тоже тяжело. Чередуйте сидение, стояние и ходьбу.',
    },
    grade: 'insufficient',
    population: {
      en: '40 office workers in a one-hour lab test.',
      ru: '40 офисных работников, часовой лабораторный опыт.',
    },
    basis: {
      en: 'One small lab study. Reviews of standing at work disagree on whether it causes back pain.',
      ru: 'Одно небольшое лабораторное исследование. Обзоры о работе стоя расходятся в том, вызывает ли она боль в спине.',
    },
    effect: {
      en: 'The share with back pain rose from 15% to 40% after 30 minutes of standing.',
      ru: 'Через 30 минут стояния доля людей с болью в спине выросла с 15% до 40%.',
    },
    refs: ['standing-2022', 'swain-2020'],
  },
  {
    id: 'ergonomic-chairs',
    topic: 'work',
    claim: {
      en: 'An adjustable chair is a comfort choice. An expensive one has no proven advantage for your back.',
      ru: 'Регулируемое кресло выбирают ради удобства. Польза дорогой модели для спины не доказана.',
    },
    grade: 'insufficient',
    population: {
      en: 'Seated workers in 5 studies, only one of them in an office.',
      ru: 'Люди с сидячей работой, 5 исследований, и только одно в офисе.',
    },
    basis: {
      en: 'Small studies with weak methods and no long-term results. Posture guides from safety agencies cite no trials.',
      ru: 'Небольшие исследования со слабой методикой и без отдалённых результатов. Памятки служб охраны труда на исследования не ссылаются.',
    },
    effect: {
      en: 'All five reported less discomfort right after the change.',
      ru: 'Во всех пяти сразу после замены дискомфорт уменьшился.',
    },
    refs: ['chair-2012', 'hse-dse', 'aaos-desk'],
  },
  {
    id: 'night-work',
    topic: 'work',
    claim: {
      en: 'Night workers report back pain more often. Nobody has shown that the night shift is the cause.',
      ru: 'У работающих ночью спина болит чаще. Что причина именно в ночных сменах, не доказано.',
    },
    grade: 'mixed',
    population: {
      en: 'Employees in 40 studies, many of them in health care.',
      ru: 'Работники из 40 исследований, многие из них медики.',
    },
    basis: {
      en: 'These studies show a link and cannot show a cause. Lifting patients may explain part of it.',
      ru: 'Такие исследования показывают связь, а причину установить не могут. Отчасти её может объяснять подъём пациентов.',
    },
    effect: {
      en: 'Odds were about 1.5 times higher with night shifts. Outside health care the link with shift work was weaker (1.2 times) and could be chance.',
      ru: 'При ночных сменах шансы выше примерно в 1,5 раза. Вне медицины связь со сменной работой слабее (в 1,2 раза) и может быть случайной.',
    },
    conflict: {
      en: 'Rotating shifts showed no link in the same analysis.',
      ru: 'Для скользящих смен в том же анализе связи не нашли.',
    },
    refs: ['shiftwork-lbp-2023'],
  },
  {
    id: 'sleep-and-pain',
    topic: 'sleep',
    claim: {
      en: 'Poor sleep and back pain often go together, and each may make the other worse. Protecting your sleep is worth the effort.',
      ru: 'Плохой сон и боль в спине часто идут рядом и могут усиливать друг друга. Беречь сон имеет смысл.',
    },
    grade: 'mixed',
    population: {
      en: '19,170 people with back pain in follow-up studies, and mostly healthy people in sleep-loss experiments.',
      ru: '19 170 человек с болью в спине в наблюдательных исследованиях и в основном здоровые люди в опытах с недосыпом.',
    },
    basis: {
      en: 'Three reviews agree on the link. Certainty is low, and better sleep has not been proven to cure back pain.',
      ru: 'Три обзора подтверждают связь. Уверенность в данных низкая, и не доказано, что хороший сон излечивает спину.',
    },
    effect: {
      en: 'Poor sleep went with 1.5 times higher odds of back pain. A night without sleep lowered pain tolerance in healthy people. Results in people with chronic pain are unclear.',
      ru: 'При плохом сне шансы боли в спине выше в 1,5 раза. У здоровых людей бессонная ночь снижала переносимость боли. Для людей с хронической болью результаты неясны.',
    },
    refs: ['sleep-backpain-2020', 'sleep-deprivation-pain-2022', 'sleep-prognosis-2024'],
  },
  {
    id: 'caffeine-timing',
    topic: 'sleep',
    claim: {
      en: 'Stop caffeine at least 6 hours before you plan to sleep, whatever the clock says.',
      ru: 'Откажитесь от кофеина минимум за 6 часов до сна, в какое бы время суток вы ни ложились.',
    },
    grade: 'insufficient',
    population: {
      en: '12 healthy good sleepers, aged 19 to 48, sleeping at night.',
      ru: '12 здоровых людей 19–48 лет без проблем со сном, спали ночью.',
    },
    basis: {
      en: 'A careful placebo-controlled experiment, but very small and without day sleepers. The advice costs little, so it is worth trying.',
      ru: 'Аккуратный опыт с плацебо, но очень маленький, и спящих днём в нём не было. Попробовать совет ничего не стоит.',
    },
    effect: {
      en: 'A large dose (400 mg) 6 hours before bed cost more than an hour of sleep on the monitor. People did not clearly notice it themselves.',
      ru: 'Большая доза (400 мг) за 6 часов до сна отняла больше часа сна по данным монитора. Сами люди этого почти не замечали.',
    },
    refs: ['drake-caffeine-2013'],
  },
  {
    id: 'mattress',
    topic: 'sleep',
    claim: {
      en: 'If you are buying a mattress, medium-firm is a sensible starting point. Your comfort decides.',
      ru: 'Если покупаете матрас, начните со средней жёсткости. Главное, чтобы вам было удобно.',
    },
    grade: 'insufficient',
    population: {
      en: '313 adults with chronic back pain. People whose pain spread away from the back were left out.',
      ru: '313 взрослых с хронической болью в спине. Тех, у кого боль отдавала в другие места, не включали.',
    },
    basis: {
      en: 'One good trial from 2003 that left out people with spreading pain.',
      ru: 'Одно качественное исследование 2003 года, куда не брали людей с отдающей болью.',
    },
    effect: {
      en: 'After 90 days, people on medium-firm mattresses did better than those on firm ones for pain in bed and daily limits.',
      ru: 'Через 90 дней на матрасах средней жёсткости боль в постели и ограничения уменьшились сильнее, чем на жёстких.',
    },
    refs: ['kovacs-mattress-2003'],
  },
  {
    id: 'pain-education',
    topic: 'life',
    claim: {
      en: 'Clear, calm information helps you stay active. Extra teaching sessions add little to pain relief.',
      ru: 'Понятная и спокойная информация помогает оставаться активным. Дополнительные занятия боль почти не уменьшают.',
    },
    grade: 'mixed',
    population: {
      en: 'Nonspecific back pain, chronic in the WHO guideline and recent in the trial.',
      ru: 'Неспецифическая боль в спине: хроническая в рекомендациях ВОЗ, недавняя в исследовании.',
    },
    basis: {
      en: 'NICE advises information for everyone. WHO backs structured education with very low certainty, and a careful trial found no extra pain relief.',
      ru: 'NICE советует информировать всех. ВОЗ поддерживает структурированное обучение при очень низкой уверенности в данных, а тщательное исследование дополнительного обезболивания не нашло.',
    },
    effect: {
      en: 'Two extra hours of teaching did not lower pain at 3 months. Daily limits were slightly fewer for the first 3 months.',
      ru: 'Два дополнительных часа обучения не снизили боль через 3 месяца. Ограничений в быту первые 3 месяца было немного меньше.',
    },
    refs: ['who-lbp-2023', 'nice-ng59', 'traeger-2019'],
  },
  {
    id: 'bed-rest',
    topic: 'life',
    claim: {
      en: 'Long bed rest does not speed recovery. Rest briefly if you need to, then get moving again.',
      ru: 'Долгий постельный режим не ускоряет выздоровление. При необходимости отдохните недолго и снова начинайте двигаться.',
    },
    grade: 'strong',
    population: {
      en: '183 people with sciatica, and people with recent back pain in a Cochrane overview.',
      ru: '183 человека с ишиасом, а также люди с недавней болью в спине в кокрейновском обзоре.',
    },
    basis: {
      en: 'A direct trial in sciatica, a Cochrane overview and the NHS and NICE all point the same way.',
      ru: 'Прямое исследование при ишиасе, кокрейновский обзор, NHS и NICE сходятся в выводах.',
    },
    effect: {
      en: 'After 12 weeks, 87% felt better both with two weeks of bed rest and without it.',
      ru: 'Через 12 недель улучшение отметили 87% как после двух недель в постели, так и без них.',
    },
    refs: ['vroomen-1999', 'cochrane-overview-2025', 'nhs-sciatica', 'nice-ng59'],
  },
  {
    id: 'heat',
    topic: 'life',
    claim: {
      en: 'Warmth can take the edge off for a few days. Keep it comfortable, and avoid it on numb skin.',
      ru: 'Тепло может на несколько дней смягчить боль. Грейте до приятного тепла и не прикладывайте к онемевшей коже.',
    },
    grade: 'moderate',
    population: {
      en: 'People with recent nonspecific back pain. The heat wrap result comes from 258 of them.',
      ru: 'Люди с недавней неспецифической болью в спине. Данные о согревающем поясе получены на 258 из них.',
    },
    basis: {
      en: 'A few older trials agree. None looked at leg pain, although the NHS suggests heat packs for sciatica.',
      ru: 'Несколько давних исследований согласуются друг с другом. Боль в ноге они не изучали, хотя NHS советует тепло и при ишиасе.',
    },
    effect: {
      en: 'Pain was about 1 point lower on a 5-point scale after 5 days. Evidence on cold is too weak to judge.',
      ru: 'Через 5 дней боль была примерно на 1 балл ниже по 5-балльной шкале. О холоде данных слишком мало.',
    },
    refs: ['cochrane-heat-2006', 'acp-2017', 'nhs-sciatica'],
  },
  {
    id: 'manual-therapy',
    topic: 'treatment',
    claim: {
      en: 'Massage or manual therapy can give short-term comfort. Use it alongside exercise.',
      ru: 'Массаж и мануальная терапия могут на время принести облегчение. Сочетайте их с упражнениями.',
    },
    grade: 'mixed',
    population: {
      en: 'Mostly nonspecific back pain. Trials in radiculopathy are few and small.',
      ru: 'В основном неспецифическая боль в спине. При радикулопатии исследований мало, и они небольшие.',
    },
    basis: {
      en: 'Guidelines allow it with conditions, and certainty is very low.',
      ru: 'Рекомендации допускают её с оговорками, уверенность в данных очень низкая.',
    },
    conflict: {
      en: 'WHO says it may be offered for chronic pain. NICE accepts it only together with exercise. A Cochrane overview found manipulation probably no better than placebo for function in recent back pain.',
      ru: 'ВОЗ допускает её при хронической боли. NICE принимает только вместе с упражнениями. По кокрейновскому обзору, манипуляции при недавней боли, вероятно, влияют на функцию не лучше плацебо.',
    },
    refs: ['who-lbp-2023', 'nice-ng59', 'cochrane-overview-2025', 'shinde-2026'],
  },
  {
    id: 'acupuncture',
    topic: 'treatment',
    claim: {
      en: 'Acupuncture eased long-lasting sciatica in one good trial. Guidelines disagree about it.',
      ru: 'В одном качественном исследовании иглоукалывание уменьшило давний ишиас. Рекомендации на этот счёт расходятся.',
    },
    grade: 'mixed',
    population: {
      en: '220 adults with chronic sciatica from a herniated disc, average age 51, all in China.',
      ru: '220 взрослых в Китае с хроническим ишиасом из-за грыжи диска, средний возраст 51 год.',
    },
    basis: {
      en: 'The group fits closely, and there is only one such trial. Nobody has shown that it changes the disc.',
      ru: 'Группа очень близкая, но такое исследование одно. Влияние на сам диск никто не показал.',
    },
    effect: {
      en: 'Leg pain fell by 16 points out of 100 more than with sham at 4 weeks, and by about 11 at one year.',
      ru: 'Через 4 недели боль в ноге снизилась на 16 пунктов из 100 сильнее, чем при имитации, через год примерно на 11.',
    },
    conflict: {
      en: 'NICE advises against it, in a recommendation from 2016 that predates this trial. WHO says needling may be offered for chronic back pain.',
      ru: 'NICE иглоукалывание не советует, но эта рекомендация 2016 года вышла раньше исследования. ВОЗ допускает его при хронической боли в спине.',
    },
    refs: ['tu-2024', 'nice-ng59', 'who-lbp-2023', 'cochrane-overview-2025'],
  },
  {
    id: 'tens-and-traction',
    topic: 'treatment',
    claim: {
      en: 'TENS and traction are not worth relying on. Studies show little or no benefit.',
      ru: 'На ЧЭНС и вытяжение рассчитывать не стоит. Исследования почти не показали пользы.',
    },
    grade: 'unsupported',
    population: {
      en: 'For traction, 2,762 people with back pain, with and without sciatica. For TENS, chronic back pain.',
      ru: 'По вытяжению 2762 человека с болью в спине, с ишиасом и без него. По ЧЭНС хроническая боль в спине.',
    },
    basis: {
      en: 'WHO and NICE both advise against routine use. The traction review included people with sciatica.',
      ru: 'И ВОЗ, и NICE не советуют применять их в обычной практике. В обзор по вытяжению входили и люди с ишиасом.',
    },
    effect: {
      en: 'Traction made little or no difference to pain or function. A few studies reported more pain or worse nerve signs.',
      ru: 'Вытяжение почти не влияло на боль и функцию. В отдельных работах отмечали усиление боли или неврологических признаков.',
    },
    refs: ['cochrane-traction-2013', 'who-lbp-2023', 'nice-ng59', 'cochrane-overview-2025'],
  },
  {
    id: 'belts',
    topic: 'treatment',
    claim: {
      en: 'A back belt does not prevent back pain, and guidelines advise against it for routine care.',
      ru: 'Поясничный корсет не предупреждает боль в спине, и рекомендации не советуют его для обычного лечения.',
    },
    grade: 'unsupported',
    population: {
      en: '14,437 people in prevention studies and 1,361 in treatment studies, all with nonspecific back pain in mind.',
      ru: '14 437 человек в исследованиях профилактики и 1361 в исследованиях лечения, речь о неспецифической боли в спине.',
    },
    basis: {
      en: 'Moderate evidence that belts do not prevent pain. NICE and WHO both advise against them, and NICE includes sciatica.',
      ru: 'Данные среднего качества: для профилактики корсет бесполезен. NICE и ВОЗ не советуют его, причём NICE имеет в виду и ишиас.',
    },
    refs: ['cochrane-supports-2008', 'nice-ng59', 'who-lbp-2023'],
  },
  {
    id: 'inversion-tables',
    topic: 'treatment',
    claim: {
      en: 'Inversion tables have barely been studied. Ask a clinician before you hang upside down.',
      ru: 'Инверсионные столы почти не изучены. Прежде чем висеть вниз головой, спросите врача.',
    },
    grade: 'insufficient',
    population: {
      en: '24 people waiting for disc surgery, and 85 people in a later study without random assignment.',
      ru: '24 человека в очереди на операцию на диске и 85 человек в более позднем исследовании без случайного распределения.',
    },
    basis: {
      en: 'Both studies come from the same team. The only randomised one was tiny.',
      ru: 'Обе работы сделала одна и та же группа. Единственное исследование со случайным распределением было крошечным.',
    },
    effect: {
      en: 'Fewer people went on to surgery. In the randomised pilot, pain and disability did not differ between the groups.',
      ru: 'До операции дошло меньше людей. В пилотном исследовании со случайным распределением группы не различались по боли и ограничениям.',
    },
    refs: ['inversion-2012', 'mendelow-2021', 'cochrane-traction-2013'],
  },
  {
    id: 'nsaids',
    topic: 'treatment',
    claim: {
      en: 'Anti-inflammatory medicines may help some people for a short time. For sciatica the benefit is unclear and the risks are real.',
      ru: 'Противовоспалительные препараты ненадолго помогают части людей. При ишиасе польза неясна, а риски вполне реальны.',
    },
    grade: 'mixed',
    population: {
      en: '1,651 people with sciatica, 10 trials.',
      ru: '1651 человек с ишиасом, 10 исследований.',
    },
    basis: {
      en: 'Low to very low certainty in the right group. Check with a pharmacist or doctor before you take them.',
      ru: 'Группа подходящая, но уверенность низкая или очень низкая. Перед приёмом посоветуйтесь с фармацевтом или врачом.',
    },
    effect: {
      en: 'Pain relief was no clearer than with placebo. Slightly more people felt better overall, and side effects were about 1.4 times as common.',
      ru: 'Боль снижалась не заметнее, чем от плацебо. В целом лучше стало чуть большему числу людей, а побочные эффекты встречались примерно в 1,4 раза чаще.',
    },
    conflict: {
      en: 'A neurosurgical committee (WFNS) says they may help pain from a herniated disc. NICE warns of limited benefit in sciatica. WHO allows them for chronic back pain.',
      ru: 'Комитет нейрохирургов WFNS считает, что они могут уменьшать боль при грыже диска. NICE предупреждает об ограниченной пользе при ишиасе. ВОЗ допускает их при хронической боли в спине.',
    },
    refs: ['cochrane-nsaid-sciatica-2016', 'wfns-conservative-2024', 'nice-ng59', 'who-lbp-2023', 'nhs-nsaids'],
  },
  {
    id: 'paracetamol',
    topic: 'treatment',
    claim: {
      en: 'Paracetamol by itself did not speed recovery from back pain.',
      ru: 'Один парацетамол не ускорил выздоровление при боли в спине.',
    },
    grade: 'unsupported',
    population: {
      en: '1,652 adults with recent nonspecific back pain.',
      ru: '1652 взрослых с недавней неспецифической болью в спине.',
    },
    basis: {
      en: 'A large placebo-controlled trial. NICE advises against using it alone, and the NHS says it is unlikely to help sciatica. There is no direct sciatica trial in this library.',
      ru: 'Крупное исследование с плацебо. NICE не советует применять его отдельно, а NHS пишет, что при ишиасе он вряд ли поможет. Прямого исследования при ишиасе в этой библиотеке нет.',
    },
    effect: {
      en: 'Median recovery took 17 days with paracetamol and 16 days with placebo.',
      ru: 'Выздоровление занимало 17 дней с парацетамолом и 16 дней с плацебо (медиана).',
    },
    refs: ['pace-2014', 'nice-ng59', 'nhs-sciatica', 'nhs-paracetamol'],
  },
  {
    id: 'gabapentinoids',
    topic: 'treatment',
    claim: {
      en: 'Pregabalin did not help sciatica and caused more side effects.',
      ru: 'Прегабалин при ишиасе не помог, а побочных эффектов было больше.',
    },
    grade: 'unsupported',
    population: {
      en: '209 adults with acute or chronic sciatica.',
      ru: '209 взрослых с острым или хроническим ишиасом.',
    },
    basis: {
      en: 'A direct placebo-controlled trial. NICE advises against gabapentinoids for sciatica. If you already take one, talk to your doctor before you change anything.',
      ru: 'Прямое исследование с плацебо. NICE не советует габапентиноиды при ишиасе. Если вы уже принимаете такой препарат, ничего не меняйте без врача.',
    },
    effect: {
      en: 'Leg pain at 8 weeks was 3.7 out of 10 with pregabalin and 3.1 with placebo. Dizziness was more common.',
      ru: 'Через 8 недель боль в ноге составила 3,7 балла из 10 с прегабалином и 3,1 с плацебо. Головокружение встречалось чаще.',
    },
    refs: ['mathieson-2017', 'nice-ng59', 'who-lbp-2023'],
  },
  {
    id: 'epidural-injections',
    topic: 'treatment',
    claim: {
      en: 'An epidural steroid injection may ease leg pain for up to 3 months. Experts disagree on whether it is worth it.',
      ru: 'Эпидуральная инъекция стероида может облегчить боль в ноге на срок до 3 месяцев. Стоит ли её делать, эксперты спорят.',
    },
    grade: 'mixed',
    population: {
      en: 'Radicular pain. The American review pooled neck and low back at any duration, the BMJ work covered 3 months or longer.',
      ru: 'Корешковая боль. Американский обзор объединил шею и поясницу при любой давности, работа BMJ охватила боль от 3 месяцев.',
    },
    basis: {
      en: 'Two large 2025 analyses reach different conclusions. They looked at different durations and counted success in different ways.',
      ru: 'Два крупных анализа 2025 года пришли к разным выводам. В них разная давность боли и разное понимание успеха.',
    },
    effect: {
      en: 'American Academy of Neurology: 24% more people reported short-term success on pain. BMJ: about half a point less pain out of 10 than sham in chronic cases, which counts as little to no difference.',
      ru: 'Американская академия неврологии: краткосрочный успех по боли отметили на 24% больше людей. BMJ: при хронической боли разница с имитацией около половины балла из 10, то есть почти никакой.',
    },
    conflict: {
      en: 'The BMJ panel strongly advises against epidurals for radicular pain of 3 months or longer. NICE says to consider one for acute, severe sciatica. The American Academy of Pain Medicine has objected to the BMJ methods, mainly on facet joint and radiofrequency studies. This is a question for a specialist.',
      ru: 'Группа BMJ настоятельно не советует такие инъекции при корешковой боли от 3 месяцев. NICE допускает их при остром тяжёлом ишиасе. Американская академия медицины боли оспорила методы BMJ, в основном по работам о фасеточных суставах и радиочастотном лечении. Решать это нужно со специалистом.',
    },
    refs: ['aan-armon-2025', 'bmj-nma-2025', 'bmj-guideline-2025', 'nice-ng59', 'aapm-critique-2025', 'fda-epidural'],
  },
  {
    id: 'discectomy-timing',
    topic: 'treatment',
    claim: {
      en: 'In selected people surgery eases leg pain sooner. The advantage shrinks over the following year.',
      ru: 'При строгом отборе операция быстрее снимает боль в ноге. В течение года это преимущество уменьшается.',
    },
    grade: 'moderate',
    population: {
      en: 'People with sciatica, a matching herniation on the scan and a reason to consider surgery.',
      ru: 'Люди с ишиасом, соответствующей грыжей на снимке и показаниями к обсуждению операции.',
    },
    basis: {
      en: 'Several direct trials agree on faster relief. Pooled certainty is low, because many people changed groups and nobody could be blinded. Signs of nerve loss follow a different, urgent path.',
      ru: 'Несколько прямых исследований подтверждают более быстрое облегчение. Общая уверенность низкая: многие переходили из группы в группу, а ослепление невозможно. При нарастающих неврологических нарушениях порядок другой, срочный.',
    },
    effect: {
      en: 'Leg pain was about 12 points out of 100 lower in the first 3 months and 2 points lower at one year. Of those who started without surgery, 44% had it within two years.',
      ru: 'В первые 3 месяца боль в ноге ниже примерно на 12 пунктов из 100, через год на 2. Среди начавших без операции 44% прооперировали в течение двух лет.',
    },
    conflict: {
      en: 'After 4 to 12 months of sciatica, one trial found a larger gain: 2.8 against 5.2 out of 10 at 6 months.',
      ru: 'При ишиасе длительностью 4–12 месяцев одно исследование нашло более заметную разницу: 2,8 против 5,2 балла из 10 через 6 месяцев.',
    },
    refs: ['liu-2023', 'peul-2008', 'lequin-2013', 'bailey-2020', 'sport-lurie-2014', 'wfns-surgery-2024'],
  },
  {
    id: 'supplements',
    topic: 'treatment',
    claim: {
      en: 'No supplement has been shown to repair a disc or treat sciatica. Correcting a proven deficiency is a separate matter.',
      ru: 'Ни одна добавка не доказала, что восстанавливает диск или лечит ишиас. Восполнение подтверждённого дефицита относится к другим задачам.',
    },
    grade: 'unsupported',
    population: {
      en: 'Low back pain of various kinds. Nobody studied young adults with protrusions.',
      ru: 'Боль в пояснице разного происхождения. Молодых людей с протрузиями никто не изучал.',
    },
    basis: {
      en: 'Glucosamine and vitamin D did no better than placebo. Findings on B vitamins conflict.',
      ru: 'Глюкозамин и витамин D оказались не лучше плацебо. Данные о витаминах группы B противоречивы.',
    },
    effect: {
      en: 'Glucosamine: the disability score was the same as with placebo after 6 months. Vitamin D: no clear difference in pain over 8 trials. Very high doses of vitamin B6 taken for a long time can damage nerves.',
      ru: 'Глюкозамин: через 6 месяцев оценка ограничений такая же, как с плацебо. Витамин D: явной разницы в боли по 8 исследованиям нет. Очень высокие дозы витамина B6 при долгом приёме сами могут повредить нервы.',
    },
    refs: ['wilkens-2010', 'vitd-2018', 'hoffmann-2025', 'ods-b6'],
  },
  {
    id: 'psychological-programmes',
    topic: 'treatment',
    claim: {
      en: 'Psychological support may help some people live better with long-lasting pain. Major guidelines currently disagree.',
      ru: 'Психологическая помощь может облегчить жизнь с длительной болью. Крупные рекомендации сейчас расходятся.',
    },
    grade: 'mixed',
    population: {
      en: 'Chronic nonspecific back pain, with or without leg pain.',
      ru: 'Хроническая неспецифическая боль в спине с болью в ноге или без неё.',
    },
    basis: {
      en: 'WHO supports it with very low certainty. NICE withdrew its advice in July 2026.',
      ru: 'ВОЗ поддерживает её при очень низкой уверенности в данных. NICE в июле 2026 года отозвал свою рекомендацию.',
    },
    effect: {
      en: 'About 5 points less pain out of 100 than with usual care, and probably no change in function.',
      ru: 'Боль ниже примерно на 5 пунктов из 100, чем при обычной помощи, функция, вероятно, не меняется.',
    },
    conflict: {
      en: 'WHO (2023) says cognitive behavioural therapy and team-based care may be offered. NICE removed its advice on psychological therapy and on combined programmes, partly because some of the research behind it had been retracted.',
      ru: 'ВОЗ (2023) допускает когнитивно-поведенческую терапию и помощь команды специалистов. NICE убрал советы о психотерапии и комбинированных программах, отчасти потому, что часть исследований, на которых они держались, отозвана.',
    },
    refs: ['who-lbp-2023', 'nice-ng59', 'cochrane-overview-2025', 'cochrane-behavioural-2010'],
  },
];

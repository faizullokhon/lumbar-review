import type { T } from './types';

export type LevelId = 'L1-L2' | 'L2-L3' | 'L3-L4' | 'L4-L5' | 'L5-S1';

export interface Level {
  id: LevelId;
  name: T;
  role: T;
  /** Root that crosses the back of this disc and leaves one level lower. */
  traversingRoot: string;
  /** Root that leaves through the foramen at this level. */
  exitingRoot: string;
  rootPattern: T;
  cannotTell: T;
}

/* Root patterns are general teaching, not taken from one study. They overlap between people, and each entry says so. */
export const levels: Level[] = [
  {
    id: 'L1-L2',
    name: { en: 'Disc between L1 and L2', ru: 'Диск между L1 и L2' },
    role: {
      en: 'The top lumbar disc. In most adults the spinal cord ends close to this level. Below it the canal holds a bundle of nerve roots.',
      ru: 'Самый верхний поясничный диск. У большинства взрослых спинной мозг заканчивается примерно здесь. Ниже в канале идёт пучок нервных корешков.',
    },
    traversingRoot: 'L2',
    exitingRoot: 'L1',
    rootPattern: {
      en: 'A change towards the back and side of this disc is closest to the L2 root: upper front of the thigh, and lifting the knee. The L1 root leaves here and is usually linked with the groin. This is general teaching, and the areas overlap between people.',
      ru: 'При изменениях в задне-боковой части этого диска ближе всего лежит корешок L2: верхняя часть передней поверхности бедра, подъём колена. Корешок L1 выходит на этом уровне, с ним обычно связывают область паха. Это общие схемы, у разных людей зоны перекрываются.',
    },
    cannotTell: {
      en: 'The drawing cannot say where your symptoms come from. Groin and front-of-thigh pain also has causes outside the spine, such as the hip.',
      ru: 'По рисунку нельзя понять, откуда идут ваши симптомы. У боли в паху и спереди бедра бывают причины вне позвоночника, например тазобедренный сустав.',
    },
  },
  {
    id: 'L2-L3',
    name: { en: 'Disc between L2 and L3', ru: 'Диск между L2 и L3' },
    role: {
      en: 'An upper lumbar disc. It shares bending and turning with its neighbours and passes load from the trunk down to the pelvis.',
      ru: 'Один из верхних поясничных дисков. Вместе с соседними участвует в наклонах и поворотах и передаёт нагрузку от туловища к тазу.',
    },
    traversingRoot: 'L3',
    exitingRoot: 'L2',
    rootPattern: {
      en: 'A change towards the back and side of this disc is closest to the L3 root: front of the thigh down to the inner knee, and straightening the knee. The L2 root leaves through the foramen here. This is general teaching, and the areas overlap between people.',
      ru: 'При изменениях в задне-боковой части этого диска ближе всего лежит корешок L3: передняя поверхность бедра до внутренней стороны колена, разгибание колена. Корешок L2 выходит через отверстие на этом уровне. Это общие схемы, у разных людей зоны перекрываются.',
    },
    cannotTell: {
      en: 'The drawing cannot separate an L2 pattern from an L3 pattern. They sit side by side on the thigh, so a clinician compares strength, feeling and reflexes.',
      ru: 'Рисунок не поможет отличить корешок L2 от L3. Их зоны на бедре лежат рядом, поэтому врач сравнивает силу, чувствительность и рефлексы.',
    },
  },
  {
    id: 'L3-L4',
    name: { en: 'Disc between L3 and L4', ru: 'Диск между L3 и L4' },
    role: {
      en: 'The middle of the lumbar curve. L3 usually sits furthest forward, and this disc takes a good share of bending.',
      ru: 'Середина поясничного изгиба. Позвонок L3 обычно выдвинут вперёд больше других, а этот диск берёт на себя заметную часть наклона.',
    },
    traversingRoot: 'L4',
    exitingRoot: 'L3',
    rootPattern: {
      en: 'A protrusion just off the midline, or a narrow lateral recess, is closest to the L4 root: front of the thigh, across the knee to the inner shin, straightening the knee and the knee reflex. The L3 root leaves through the L3–L4 foramen, so a change further out to the side is closer to L3. This is general teaching, and the areas overlap between people.',
      ru: 'При протрузии чуть в стороне от средней линии или сужении латерального кармана ближе всего лежит корешок L4: передняя поверхность бедра, через колено к внутренней стороне голени, разгибание колена и коленный рефлекс. Корешок L3 выходит через отверстие L3–L4, поэтому изменения дальше в стороне ближе к L3. Это общие схемы, у разных людей зоны перекрываются.',
    },
    cannotTell: {
      en: 'The drawing cannot show whether this disc is irritating a root. Many people with the same words in a report have no leg pain at all.',
      ru: 'По рисунку не видно, раздражает ли этот диск корешок. У многих людей с такой же формулировкой в заключении нога совсем не болит.',
    },
  },
  {
    id: 'L4-L5',
    name: { en: 'Disc between L4 and L5', ru: 'Диск между L4 и L5' },
    role: {
      en: 'One of the two lowest discs. They do much of the forward and backward bending, and most lumbar disc findings that cause leg symptoms are at these two levels.',
      ru: 'Один из двух нижних дисков. На них приходится большая часть сгибания и разгибания, и чаще всего именно на этих двух уровнях находят изменения, которые дают симптомы в ноге.',
    },
    traversingRoot: 'L5',
    exitingRoot: 'L4',
    rootPattern: {
      en: 'A protrusion just off the midline, or a narrow lateral recess, is closest to the L5 root: outer thigh and shin, top of the foot, big toe, and lifting the foot and big toe. The L4 root leaves through the L4–L5 foramen, so a change further out to the side is closer to L4. This is general teaching, and the areas overlap between people.',
      ru: 'При протрузии чуть в стороне от средней линии или сужении латерального кармана ближе всего лежит корешок L5: наружная поверхность бедра и голени, тыл стопы, большой палец, подъём стопы и большого пальца. Корешок L4 выходит через отверстие L4–L5, поэтому изменения дальше в стороне ближе к L4. Это общие схемы, у разных людей зоны перекрываются.',
    },
    cannotTell: {
      en: 'The drawing cannot confirm that L5 is involved. Pain on the outer leg can also come from the hip, the muscles or a nerve near the knee. An examination is what links a level to symptoms.',
      ru: 'Рисунок не подтверждает, что затронут именно L5. Боль по наружной стороне ноги бывает и от тазобедренного сустава, мышц или нерва возле колена. Связать уровень с симптомами помогает осмотр.',
    },
  },
  {
    id: 'L5-S1',
    name: { en: 'Disc between L5 and the sacrum', ru: 'Диск между L5 и крестцом' },
    role: {
      en: 'The lowest disc, where the mobile spine meets the sacrum. It is wedge-shaped and sits on a slope, taller in front than at the back.',
      ru: 'Самый нижний диск, место перехода подвижного позвоночника в крестец. Он клиновидный и лежит под наклоном: спереди выше, чем сзади.',
    },
    traversingRoot: 'S1',
    exitingRoot: 'L5',
    rootPattern: {
      en: 'A protrusion just off the midline, or a narrow lateral recess, is closest to the S1 root: back of the thigh, calf, outer edge and sole of the foot, rising on tiptoe and the ankle reflex. The L5 root leaves through the L5–S1 foramen, so a change further out to the side is closer to L5. This is general teaching, and the areas overlap between people.',
      ru: 'При протрузии чуть в стороне от средней линии или сужении латерального кармана ближе всего лежит корешок S1: задняя поверхность бедра, икра, наружный край и подошва стопы, подъём на носки и ахиллов рефлекс. Корешок L5 выходит через отверстие L5–S1, поэтому изменения дальше в стороне ближе к L5. Это общие схемы, у разных людей зоны перекрываются.',
    },
    cannotTell: {
      en: 'The drawing cannot tell an S1 root from a tight calf or hamstring, or from pain that starts in the joints of the pelvis. Tiptoe strength, feeling and the ankle reflex are checked in person.',
      ru: 'По рисунку не отличить корешок S1 от напряжения икры или задней поверхности бедра и от боли из суставов таза. Подъём на носки, чувствительность и ахиллов рефлекс проверяют на осмотре.',
    },
  },
];

export type StructureId =
  | 'vertebra' | 'disc' | 'nucleus' | 'annulus' | 'canal' | 'cauda'
  | 'root' | 'foramen' | 'recess' | 'facet' | 'spinous' | 'ligament';

export interface Structure { id: StructureId; name: T; what: T; does: T; inReports: T }

export const structures: Structure[] = [
  {
    id: 'vertebra',
    name: { en: 'Vertebra', ru: 'Позвонок' },
    what: {
      en: 'A bone of the spine. The thick front part is the body. Behind it a bony arch closes around the canal.',
      ru: 'Кость позвоночника. Массивная передняя часть называется телом. Сзади к нему примыкает костная дуга, которая замыкает канал.',
    },
    does: {
      en: 'The body carries weight. The arch protects the nerves and gives muscles and ligaments a place to attach.',
      ru: 'Тело несёт вес. Дуга защищает нервные структуры и служит местом крепления мышц и связок.',
    },
    inReports: {
      en: 'Look for words about height, alignment and endplates. "Height preserved" means the body keeps its normal shape.',
      ru: 'В заключении пишут о высоте, расположении и замыкательных пластинках. «Высота тел сохранена» значит, что форма обычная.',
    },
  },
  {
    id: 'disc',
    name: { en: 'Disc', ru: 'Межпозвонковый диск' },
    what: {
      en: 'A firm, flexible pad between two vertebral bodies. It is attached to them all round, so it cannot slip out of place.',
      ru: 'Плотная упругая прокладка между телами двух позвонков. Диск сращён с ними по всему краю, поэтому «выскочить» он не может.',
    },
    does: {
      en: 'Lets the spine bend and turn, and spreads load across the bones.',
      ru: 'Позволяет позвоночнику наклоняться и поворачиваться и распределяет нагрузку между костями.',
    },
    inReports: {
      en: 'Bulge, protrusion and extrusion describe the shape of the edge. "Lower signal" or "degeneration" describes water content and wear. All of these are also seen in people without pain.',
      ru: 'Выбухание, протрузия и экструзия описывают форму края. «Снижение сигнала» и «дегенерация» говорят о содержании воды и возрастных изменениях. Всё это находят и у людей без боли.',
    },
  },
  {
    id: 'nucleus',
    name: { en: 'Nucleus', ru: 'Пульпозное ядро' },
    what: {
      en: 'The softer, water-rich centre of the disc.',
      ru: 'Мягкая центральная часть диска, богатая водой.',
    },
    does: {
      en: 'Spreads pressure evenly. It takes up water when you lie down and loses some during the day.',
      ru: 'Равномерно распределяет давление. Когда вы лежите, набирает воду, а в течение дня часть её теряет.',
    },
    inReports: {
      en: 'Shows bright on T2 images when it holds plenty of water. "Dehydrated" or "darker" means less water, and that becomes more common with age.',
      ru: 'На Т2-снимках яркое, если воды много. «Дегидратация» или «снижение сигнала» значит, что воды меньше. С возрастом это встречается всё чаще.',
    },
  },
  {
    id: 'annulus',
    name: { en: 'Annulus', ru: 'Фиброзное кольцо' },
    what: {
      en: 'The tough outer ring of the disc, built from many crossed layers of fibre.',
      ru: 'Прочная наружная часть диска из множества перекрещенных слоёв волокон.',
    },
    does: {
      en: 'Holds the centre in and ties the two vertebrae together.',
      ru: 'Удерживает ядро внутри и связывает два соседних позвонка.',
    },
    inReports: {
      en: 'You may read "annular fissure" or "annular tear". It is a small gap in the fibres. It is also found in people without pain, and the word "tear" does not mean a recent injury.',
      ru: 'Можно встретить «трещина (разрыв) фиброзного кольца». Это небольшой дефект волокон. Его находят и у людей без боли, и слово «разрыв» не означает недавнюю травму.',
    },
  },
  {
    id: 'canal',
    name: { en: 'Spinal canal', ru: 'Позвоночный канал' },
    what: {
      en: 'The space behind the vertebral bodies and discs, enclosed by the bony arches.',
      ru: 'Пространство позади тел позвонков и дисков, ограниченное костными дугами.',
    },
    does: {
      en: 'Gives the nerve roots a protected route down the back.',
      ru: 'Защищённый путь, по которому нервные корешки спускаются вниз.',
    },
    inReports: {
      en: '"Stenosis" means narrowing, usually graded mild, moderate or severe. The grade describes space on the scan. It does not measure pain.',
      ru: '«Стеноз» означает сужение, обычно с оценкой: лёгкое, умеренное, выраженное. Оценка говорит о месте на снимке и не измеряет боль.',
    },
  },
  {
    id: 'cauda',
    name: { en: 'Cauda equina', ru: 'Конский хвост' },
    what: {
      en: 'The bundle of nerve roots below the end of the spinal cord. It floats in fluid inside a soft sleeve called the dural sac.',
      ru: 'Пучок нервных корешков ниже окончания спинного мозга. Он свободно лежит в жидкости внутри мягкой оболочки, дурального мешка.',
    },
    does: {
      en: 'Carries signals to and from the legs, bladder, bowel and pelvic area.',
      ru: 'Проводит сигналы к ногам, мочевому пузырю, кишечнику и области таза и обратно.',
    },
    inReports: {
      en: 'Usually described as normal, or with a note such as "contacts the dural sac". New numbness between the legs, or a new change in bladder or bowel control, needs emergency care whatever the report says.',
      ru: 'Обычно пишут, что изменений нет, или отмечают контакт с дуральным мешком. Если появилось онемение в промежности или изменился контроль мочеиспускания либо стула, нужна экстренная помощь, что бы ни было в заключении.',
    },
  },
  {
    id: 'root',
    name: { en: 'Nerve root', ru: 'Нервный корешок' },
    what: {
      en: 'The start of a nerve as it leaves the dural sac. Each root crosses one disc, then leaves under the pedicle of the vertebra it is named after.',
      ru: 'Начало нерва там, где он выходит из дурального мешка. Корешок проходит мимо вышележащего диска и выходит под ножкой позвонка, по которому назван.',
    },
    does: {
      en: 'Links one part of the leg with the spinal cord: feeling, strength and reflexes.',
      ru: 'Связывает свой участок ноги со спинным мозгом: чувствительность, сила, рефлексы.',
    },
    inReports: {
      en: '"Contact", "displacement" and "compression" describe how close a disc is to a root. Contact alone can be there without symptoms.',
      ru: '«Контакт», «смещение» и «компрессия» описывают, насколько близко диск к корешку. Сам по себе контакт может не давать симптомов.',
    },
  },
  {
    id: 'foramen',
    name: { en: 'Foramen', ru: 'Межпозвонковое отверстие' },
    what: {
      en: 'The side opening between two vertebrae. There is one on each side at every level.',
      ru: 'Боковое отверстие между двумя позвонками. На каждом уровне их два, справа и слева.',
    },
    does: {
      en: 'Lets the nerve root leave the spine.',
      ru: 'Через него нервный корешок выходит из позвоночника.',
    },
    inReports: {
      en: '"Foraminal narrowing" refers to this opening. At L4–L5 the root inside it is L4.',
      ru: '«Фораминальный стеноз» или «сужение межпозвонкового отверстия» относится к этому месту. На уровне L4–L5 внутри него лежит корешок L4.',
    },
  },
  {
    id: 'recess',
    name: { en: 'Lateral recess', ru: 'Латеральный карман' },
    what: {
      en: 'The side corner of the canal, between the back of the disc and the facet joint, just before the foramen.',
      ru: 'Боковой угол канала между задним краем диска и фасеточным суставом, прямо перед межпозвонковым отверстием.',
    },
    does: {
      en: 'Holds the root that is on its way to leave one level lower.',
      ru: 'Здесь лежит корешок, который выйдет на уровень ниже.',
    },
    inReports: {
      en: '"Lateral recess" or "subarticular" narrowing refers to this corner. At L4–L5 the root inside it is L5.',
      ru: '«Сужение латерального (бокового) кармана», «латеральный рецессус» или «субартикулярная зона» относятся к этому углу. На уровне L4–L5 здесь лежит корешок L5.',
    },
  },
  {
    id: 'facet',
    name: { en: 'Facet joint', ru: 'Фасеточный сустав' },
    what: {
      en: 'One of a pair of small joints at the back of each level, lined with cartilage like other joints.',
      ru: 'Один из двух небольших суставов сзади на каждом уровне. Покрыт хрящом, как и другие суставы. Полное название: дугоотростчатый.',
    },
    does: {
      en: 'Guides bending and limits twisting.',
      ru: 'Направляет движение при наклонах и ограничивает скручивание.',
    },
    inReports: {
      en: '"Facet arthropathy", "hypertrophy" or "spondyloarthrosis" describes wear or thickening. It is common with age, and on its own it does not show where pain comes from.',
      ru: '«Спондилоартроз», «артроз» или «гипертрофия фасеточных суставов» говорит об износе или утолщении. С возрастом это частая находка, и сама по себе она не показывает источник боли.',
    },
  },
  {
    id: 'spinous',
    name: { en: 'Spinous process', ru: 'Остистый отросток' },
    what: {
      en: 'The part of the vertebra that points backwards. These are the bumps you can feel along the middle of your back.',
      ru: 'Часть позвонка, направленная назад. Это бугорки, которые прощупываются по средней линии спины.',
    },
    does: {
      en: 'Works as a lever for muscles and ligaments.',
      ru: 'Служит рычагом для мышц и связок.',
    },
    inReports: {
      en: 'Rarely mentioned. Small differences in size or direction are usual.',
      ru: 'Упоминают редко. Небольшие различия в размере и направлении обычны.',
    },
  },
  {
    id: 'ligament',
    name: { en: 'Long ligaments', ru: 'Продольные связки' },
    what: {
      en: 'Two long bands. One runs down the front of the vertebral bodies, the other down the back of them, inside the canal.',
      ru: 'Две длинные связки. Передняя идёт по передней поверхности тел позвонков, задняя по задней, внутри канала.',
    },
    does: {
      en: 'Hold the column together. The front band limits bending back, the rear band limits bending forward.',
      ru: 'Удерживают столб позвонков. Передняя ограничивает разгибание, задняя сгибание.',
    },
    inReports: {
      en: '"Subligamentous" means disc material has stayed under the rear band. "Ligamentum flavum" is a different ligament, at the back of the canal.',
      ru: '«Подсвязочная» значит, что ткань диска осталась под задней продольной связкой. «Жёлтая связка» это другая связка, она лежит в задней части канала.',
    },
  },
];

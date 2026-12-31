import type { GlossaryTerm } from './types';

export const glossary: GlossaryTerm[] = [
  // The scan itself
  {
    id: 'mri',
    term: { en: 'MRI', ru: 'МРТ' },
    plain: {
      en: 'Magnetic resonance imaging. It takes pictures with a strong magnet and radio waves, without X-rays. It shows soft tissue such as discs and nerve roots well.',
      ru: 'Магнитно-резонансная томография. Снимки получают с помощью сильного магнита и радиоволн, без рентгеновского излучения. Хорошо видны мягкие ткани: диски, нервные корешки.',
    },
    also: ['magnetic resonance imaging', 'МР-томография', 'магнитно-резонансная томография'],
  },
  {
    id: 'dicom',
    term: { en: 'DICOM', ru: 'Формат DICOM' },
    plain: {
      en: 'The file format in which the original scan images are stored. Ask for the DICOM files on a disc or by link, because another doctor can study them far better than a photo or a printed film.',
      ru: 'Формат файлов, в котором хранятся исходные снимки. Попросите записать DICOM на диск или прислать ссылку: другому врачу они дадут намного больше, чем фотография или плёнка.',
    },
    also: ['.dcm', 'дайком', 'диком', 'диск с исследованием'],
  },
  {
    id: 't1',
    term: { en: 'T1 image', ru: 'T1-взвешенное изображение' },
    plain: {
      en: 'One way of taking the pictures. Fat looks bright and fluid looks dark. It is good for the shape of the bones and the fat around the nerve roots.',
      ru: 'Один из режимов съёмки. Жир на таких снимках яркий, жидкость тёмная. По ним удобно оценивать форму костей и жировую ткань вокруг корешков.',
    },
    also: ['T1', 'T1-weighted', 'T1W', 'T1-ВИ', 'T1 ВИ', 'Т1', 'Т1-ВИ'],
  },
  {
    id: 't2',
    term: { en: 'T2 image', ru: 'T2-взвешенное изображение' },
    plain: {
      en: 'Another way of taking the pictures. Fluid looks bright, so a disc with plenty of water is light and a drier disc is dark.',
      ru: 'Другой режим съёмки. Жидкость на нём яркая, поэтому диск, в котором много воды, выглядит светлым, а более сухой диск выглядит тёмным.',
    },
    also: ['T2', 'T2-weighted', 'T2W', 'T2-ВИ', 'T2 ВИ', 'Т2', 'Т2-ВИ'],
  },
  {
    id: 'stir',
    term: { en: 'STIR', ru: 'Режим STIR' },
    plain: {
      en: 'A setting that turns the signal from fat down, so swelling and extra fluid stand out. Radiologists use it to look for bone swelling, inflammation or injury.',
      ru: 'Режим, в котором сигнал от жира подавлен, поэтому отёк и лишняя жидкость хорошо заметны. С его помощью ищут отёк кости, воспаление или травму.',
    },
    also: ['fat suppression', 'fat-sat', 'жироподавление', 'режим с подавлением жира', 'стир'],
  },
  {
    id: 'sagittal',
    term: { en: 'Sagittal view', ru: 'Сагиттальная проекция' },
    plain: {
      en: 'A side view, as if the body were cut from front to back. It shows all the lumbar discs in one column.',
      ru: 'Вид сбоку: тело как будто разрезано спереди назад. На таком снимке все поясничные диски видны одним столбиком.',
    },
    also: ['sagittal', 'SAG', 'сагиттальный срез', 'сагиттальная плоскость'],
  },
  {
    id: 'axial',
    term: { en: 'Axial view', ru: 'Аксиальная проекция' },
    plain: {
      en: 'A slice straight across the body at one level. It shows the canal and the nerve roots. The left side of your body is usually on the right side of the picture.',
      ru: 'Поперечный срез на одном уровне. На нём видны канал и нервные корешки. Левая сторона тела обычно находится на снимке справа.',
    },
    also: ['axial', 'transverse', 'AX', 'поперечный срез', 'аксиальный срез'],
  },
  {
    id: 'contrast',
    term: { en: 'Contrast', ru: 'Контрастирование' },
    plain: {
      en: 'A gadolinium-based liquid given into a vein that makes some tissues stand out. It is used for specific questions, such as infection, a tumour or scar tissue after surgery.',
      ru: 'Введение в вену препарата гадолиния, чтобы некоторые ткани стали заметнее. К нему прибегают при конкретных вопросах: инфекция, опухоль, рубец после операции.',
    },
    also: ['gadolinium', 'enhancement', 'гадолиний', 'контраст', 'накопление контраста'],
  },
  {
    id: 'signal',
    term: { en: 'Signal intensity', ru: 'Интенсивность сигнала' },
    plain: {
      en: 'How bright or dark a spot looks on the picture. High or hyperintense means bright. Low or hypointense means dark.',
      ru: 'Насколько светлым или тёмным выглядит участок на снимке. Гиперинтенсивный значит яркий, гипоинтенсивный значит тёмный.',
    },
    also: ['hyperintense', 'hypointense', 'isointense', 'гиперинтенсивный', 'гипоинтенсивный', 'изоинтенсивный', 'МР-сигнал', 'снижение сигнала'],
  },

  // Position and levels
  {
    id: 'segment',
    term: { en: 'Level or segment', ru: 'Уровень, или сегмент' },
    plain: {
      en: 'Two neighbouring vertebrae and the disc between them. The five lumbar vertebrae are numbered L1 to L5 from top to bottom, and S1 is the top of the sacrum. A disc is named after the bones above and below it.',
      ru: 'Два соседних позвонка и диск между ними. Пять поясничных позвонков нумеруют сверху вниз от L1 до L5, S1 обозначает первый крестцовый позвонок. Диск называют по позвонкам, между которыми он лежит.',
    },
    also: ['L1', 'L2', 'L3', 'L4', 'L5', 'S1', 'ПДС', 'позвоночно-двигательный сегмент', 'motion segment'],
  },
  {
    id: 'lordosis',
    term: { en: 'Lordosis', ru: 'Лордоз' },
    plain: {
      en: 'The natural inward curve of the lower back. A report may call it flattened or straightened. Muscle tension or simply lying in the scanner can do that, and on its own it says little about pain.',
      ru: 'Естественный изгиб поясницы вперёд. В заключении могут написать, что он сглажен или выпрямлен. Так бывает при напряжении мышц или просто из-за положения лёжа в томографе, само по себе это мало говорит о боли.',
    },
    also: ['lumbar curve', 'flattened lordosis', 'loss of lordosis', 'лордоз сглажен', 'лордоз выпрямлен', 'поясничный изгиб'],
  },
  {
    id: 'scoliosis',
    term: { en: 'Scoliosis', ru: 'Сколиоз' },
    plain: {
      en: 'A sideways curve of the spine with some rotation. Small curves are common. A temporary tilt during a pain flare is a different thing and often settles.',
      ru: 'Боковой изгиб позвоночника с небольшим поворотом. Лёгкие изгибы встречаются часто. Временный перекос при обострении боли устроен иначе и нередко проходит.',
    },
    also: ['sideways curve', 'antalgic tilt', 'анталгический сколиоз', 'боковое искривление'],
  },
  {
    id: 'spondylolisthesis',
    term: { en: 'Spondylolisthesis', ru: 'Спондилолистез' },
    plain: {
      en: 'One vertebra has moved a little forwards or backwards over the next. Reports grade the amount. Many people with a small slip have few or no symptoms.',
      ru: 'Один позвонок немного сместился вперёд или назад относительно соседнего. В заключении указывают степень. При небольшом смещении симптомов часто мало или совсем нет.',
    },
    also: ['listhesis', 'retrolisthesis', 'anterolisthesis', 'листез', 'ретролистез', 'антелистез', 'смещение позвонка'],
  },

  // The disc
  {
    id: 'disc',
    term: { en: 'Intervertebral disc', ru: 'Межпозвонковый диск' },
    plain: {
      en: 'The flexible pad between two vertebrae. It lets the spine bend and spreads load. It is firmly attached, so it cannot slip out as a whole.',
      ru: 'Гибкая прокладка между двумя позвонками. Она позволяет спине сгибаться и распределяет нагрузку. Диск прочно прикреплён и целиком выскочить не может.',
    },
    also: ['disk', 'IVD', 'МПД', 'межпозвоночный диск'],
  },
  {
    id: 'nucleus',
    term: { en: 'Nucleus pulposus', ru: 'Пульпозное ядро' },
    plain: {
      en: 'The soft, water-rich centre of the disc.',
      ru: 'Мягкая середина диска, в которой много воды.',
    },
    also: ['nucleus', 'студенистое ядро', 'ядро диска'],
  },
  {
    id: 'annulus',
    term: { en: 'Annulus fibrosus', ru: 'Фиброзное кольцо' },
    plain: {
      en: 'The tough outer ring of the disc, made of layers of fibres.',
      ru: 'Прочная наружная часть диска из нескольких слоёв волокон.',
    },
    also: ['annulus', 'anulus fibrosus', 'фиброзное кольцо диска'],
  },
  {
    id: 'annular-fissure',
    term: { en: 'Annular fissure', ru: 'Трещина фиброзного кольца' },
    plain: {
      en: 'A gap between the fibres of the outer ring. On T2 images it can show as a small bright spot. It is also seen in people without pain and does not prove an injury.',
      ru: 'Щель между волокнами фиброзного кольца. На T2 она может выглядеть как маленькая яркая точка. Её находят и у людей без боли, сама по себе она не доказывает травму.',
    },
    also: ['annular tear', 'HIZ', 'high-intensity zone', 'разрыв фиброзного кольца', 'надрыв фиброзного кольца', 'зона высокой интенсивности'],
  },
  {
    id: 'hydration',
    term: { en: 'Disc hydration', ru: 'Гидратация диска' },
    plain: {
      en: 'How much water the disc holds. Reduced hydration, or dehydration, means the disc looks darker on T2. It increases with age and is common without pain. Drinking more water does not reverse it.',
      ru: 'Содержание воды в диске. Сниженная гидратация, или дегидратация, означает, что на T2 диск выглядит темнее. С возрастом это встречается чаще, в том числе у людей без боли. Если больше пить, картина не изменится.',
    },
    also: ['desiccation', 'dehydration', 'dark disc', 'black disc', 'дегидратация', 'снижение гидратации', 'чёрный диск'],
  },
  {
    id: 'disc-height',
    term: { en: 'Disc height', ru: 'Высота диска' },
    plain: {
      en: 'The distance between two vertebrae at the disc. Reduced height is one sign of a changing disc. It does not tell you how much pain to expect.',
      ru: 'Расстояние между двумя позвонками на уровне диска. Снижение высоты служит одним из признаков изменений в диске. О силе боли оно не говорит.',
    },
    also: ['disc space narrowing', 'loss of disc height', 'снижение высоты диска', 'высота диска снижена'],
  },
  {
    id: 'pfirrmann',
    term: { en: 'Pfirrmann grade', ru: 'Степень по Pfirrmann' },
    plain: {
      en: 'A scale from I to V for how a disc looks on T2 images. Grade I is bright and tall, grade V is dark and flat. It describes appearance and says nothing about pain.',
      ru: 'Шкала от I до V, по которой оценивают вид диска на T2. Степень I означает яркий и высокий диск, степень V означает тёмный и плоский. Шкала описывает внешний вид и ничего не говорит о боли.',
    },
    also: ['Pfirrmann', 'Пфиррман', 'по Пфирману', 'степень дегенерации'],
  },
  {
    id: 'bulge',
    term: { en: 'Disc bulge', ru: 'Выбухание диска' },
    plain: {
      en: 'The disc edge extends slightly past the bone around most of its outline. Under the current naming rules it is not counted as a herniation. It is common without symptoms.',
      ru: 'Край диска немного выходит за границы позвонка почти по всей окружности. По современным правилам это не считается грыжей. Часто встречается без симптомов.',
    },
    also: ['bulging disc', 'diffuse bulge', 'циркулярное выбухание', 'диффузное выбухание', 'пролабирование'],
  },
  {
    id: 'herniation',
    term: { en: 'Disc herniation', ru: 'Грыжа диска' },
    plain: {
      en: 'Disc material has moved beyond the normal edge in one area, less than a quarter of the way round. It is the general word for protrusion, extrusion and sequestration. In Russian reports, the word for hernia often means only the larger types.',
      ru: 'Материал диска вышел за его обычный край на ограниченном участке, меньше четверти окружности. Это общее название для протрузии, экструзии и секвестра. В русскоязычных заключениях грыжей часто называют только более крупные варианты.',
    },
    also: ['slipped disc', 'herniated disc', 'prolapse', 'грыжа', 'межпозвоночная грыжа', 'пролапс'],
  },
  {
    id: 'protrusion',
    term: { en: 'Protrusion', ru: 'Протрузия' },
    plain: {
      en: 'A type of herniation with a wide base: the part that sticks out is narrower than where it starts. It is common on scans of people with no back pain. The word describes a shape and does not measure damage.',
      ru: 'Вид грыжи с широким основанием: выступающая часть уже, чем её начало. Часто встречается на снимках людей, у которых спина не болит. Слово описывает форму и не измеряет тяжесть повреждения.',
    },
    also: ['disc protrusion', 'протрузия диска', 'протрузии', 'протрузия МПД'],
  },
  {
    id: 'extrusion',
    term: { en: 'Extrusion', ru: 'Экструзия' },
    plain: {
      en: 'A herniation in which the part outside the disc is wider than its base. Extrusions shrink over time more often than protrusions do.',
      ru: 'Грыжа, у которой вышедшая часть шире своего основания. Экструзии со временем уменьшаются чаще, чем протрузии.',
    },
    also: ['extruded disc', 'экструзия диска', 'экструдированная грыжа'],
  },
  {
    id: 'sequestration',
    term: { en: 'Sequestration', ru: 'Секвестр' },
    plain: {
      en: 'A piece of disc material that has lost its connection with the disc. It sounds alarming, yet this type is the one most often absorbed by the body.',
      ru: 'Фрагмент, который потерял связь с диском. Звучит тревожно, но именно такие фрагменты организм рассасывает чаще всего.',
    },
    also: ['sequestered fragment', 'free fragment', 'секвестрация', 'секвестрированная грыжа', 'свободный фрагмент'],
  },
  {
    id: 'migration',
    term: { en: 'Migration', ru: 'Миграция' },
    plain: {
      en: 'Herniated material has moved up or down from its disc. Cranial means upwards, caudal means downwards.',
      ru: 'Материал грыжи сместился вверх или вниз от своего диска. Краниально значит вверх, каудально значит вниз.',
    },
    also: ['migrated', 'cranial', 'caudal', 'краниально', 'каудально', 'мигрировавший фрагмент'],
  },
  {
    id: 'location',
    term: { en: 'Central, paracentral, foraminal', ru: 'Срединная, парамедианная, фораминальная' },
    plain: {
      en: 'Words for where a herniation points: the middle, just beside the middle, or the opening where the root leaves. The location decides which root is nearby.',
      ru: 'Слова о том, куда направлена грыжа: по центру, чуть сбоку от центра или в отверстие, где выходит корешок. От этого зависит, какой корешок рядом.',
    },
    also: ['median', 'paramedian', 'subarticular', 'extraforaminal', 'медианная', 'парамедиальная', 'заднебоковая', 'экстрафораминальная', 'субартикулярная'],
  },

  // Wear and bone
  {
    id: 'osteochondrosis',
    term: { en: 'Osteochondrosis (disc degeneration)', ru: 'Остеохондроз' },
    plain: {
      en: 'In Russian-language reports this is a broad word for age-related change in discs and the bone beside them. English reports say disc degeneration. It is very common, is not a disease that spreads, and does not explain pain on its own.',
      ru: 'В русскоязычных заключениях так называют возрастные изменения дисков и соседней кости. В английских пишут о дегенерации диска. Встречается очень часто, по организму не распространяется и само по себе боль не объясняет.',
    },
    also: ['degenerative disc disease', 'DDD', 'disc degeneration', 'дегенерация диска', 'дегенеративно-дистрофические изменения', 'ДДИ', 'остеохондроз поясничного отдела'],
  },
  {
    id: 'spondylosis',
    term: { en: 'Spondylosis', ru: 'Спондилёз' },
    plain: {
      en: 'A general word for age-related change in the spine, usually small bone growths along the edges of the vertebrae.',
      ru: 'Общее название возрастных изменений позвоночника. Обычно имеют в виду небольшие костные выросты по краям позвонков.',
    },
    also: ['degenerative changes', 'спондилез', 'деформирующий спондилёз'],
  },
  {
    id: 'osteophyte',
    term: { en: 'Osteophyte', ru: 'Остеофит' },
    plain: {
      en: 'A small bony growth at the edge of a vertebra or joint. It forms slowly and often causes no symptoms. It matters mainly when it narrows the space around a nerve root.',
      ru: 'Небольшой костный вырост на краю позвонка или сустава. Он растёт медленно и часто никак не ощущается. Значение он имеет, если сужает место вокруг корешка.',
    },
    also: ['bone spur', 'spur', 'остеофиты', 'краевые костные разрастания', 'костный шип'],
  },
  {
    id: 'endplate',
    term: { en: 'Endplate', ru: 'Замыкательная пластинка' },
    plain: {
      en: 'The thin layer that separates the disc from the bone of the vertebra. The disc gets much of its nutrition through it.',
      ru: 'Тонкий слой между диском и телом позвонка. Через него диск получает большую часть питания.',
    },
    also: ['end plate', 'vertebral endplate', 'замыкательные пластины', 'концевая пластинка'],
  },
  {
    id: 'modic',
    term: { en: 'Modic changes', ru: 'Изменения Modic' },
    plain: {
      en: 'Signal changes in the bone next to a disc. Type 1 looks like swelling, type 2 like fat, type 3 like denser bone. Their link with pain is debated, and they do not decide treatment on their own.',
      ru: 'Изменения сигнала в кости рядом с диском. Тип 1 выглядит как отёк, тип 2 как жир, тип 3 как уплотнение кости. Их связь с болью остаётся спорной, и сами по себе они не определяют лечение.',
    },
    also: ['Modic', 'Modic 1', 'Modic 2', 'Modic 3', 'Модик', 'изменения по типу Modic'],
  },
  {
    id: 'schmorl',
    term: { en: 'Schmorl’s node', ru: 'Узел Шморля' },
    plain: {
      en: 'A small dent where disc material has pressed into the bone above or below. It is a frequent chance finding and usually needs no treatment.',
      ru: 'Небольшая вмятина там, где материал диска вдавился в кость выше или ниже. Обычно это случайная находка, лечения она чаще всего не требует.',
    },
    also: ['Schmorl node', 'intravertebral herniation', 'грыжа Шморля', 'узлы Шморля', 'хрящевой узел'],
  },
  {
    id: 'hemangioma',
    term: { en: 'Vertebral hemangioma', ru: 'Гемангиома позвонка' },
    plain: {
      en: 'A harmless cluster of blood vessels inside the bone, usually found by chance. Most never cause symptoms. The report will say if yours has features that need follow-up.',
      ru: 'Доброкачественное скопление сосудов внутри позвонка, обычно случайная находка. Большинство никогда не вызывает симптомов. Если есть признаки, за которыми нужно следить, это укажут в заключении.',
    },
    also: ['haemangioma', 'гемангиома', 'гемангиома тела позвонка'],
  },
  {
    id: 'facet-joints',
    term: { en: 'Facet joints', ru: 'Дугоотростчатые суставы' },
    plain: {
      en: 'Small paired joints at the back of the spine that guide movement. Arthrosis here means wear of these joints, which becomes more common with age.',
      ru: 'Небольшие парные суставы в задней части позвоночника, они направляют движение. Артроз означает износ этих суставов, с возрастом он встречается чаще.',
    },
    also: ['zygapophyseal joints', 'facet arthrosis', 'фасеточные суставы', 'спондилоартроз', 'артроз дугоотростчатых суставов', 'межпозвонковые суставы'],
  },
  {
    id: 'ligamentum-flavum',
    term: { en: 'Ligamentum flavum', ru: 'Жёлтая связка' },
    plain: {
      en: 'An elastic ligament along the back wall of the spinal canal. If it thickens, it can take up some of the space in the canal.',
      ru: 'Эластичная связка на задней стенке позвоночного канала. Если она утолщается, места в канале становится меньше.',
    },
    also: ['yellow ligament', 'hypertrophy of ligamentum flavum', 'желтая связка', 'гипертрофия жёлтых связок'],
  },

  // Nerves and space
  {
    id: 'spinal-canal',
    term: { en: 'Spinal canal', ru: 'Позвоночный канал' },
    plain: {
      en: 'The tunnel behind the vertebral bodies that holds the nerves. A report often gives its width in millimetres. The number means little without your symptoms and an examination.',
      ru: 'Туннель позади тел позвонков, где проходят нервы. В заключении часто указывают его размер в миллиметрах. Без ваших симптомов и осмотра эта цифра мало что значит.',
    },
    also: ['vertebral canal', 'sagittal diameter', 'спинномозговой канал', 'сагиттальный размер канала', 'ПЗ размер'],
  },
  {
    id: 'stenosis',
    term: { en: 'Stenosis', ru: 'Стеноз' },
    plain: {
      en: 'Narrowing. It can affect the canal, the lateral recess or the foramen. Some people have narrowing on a scan and no symptoms.',
      ru: 'Сужение. Оно может касаться канала, латерального кармана или межпозвонкового отверстия. У некоторых людей на снимке есть сужение, а симптомов нет.',
    },
    also: ['narrowing', 'spinal stenosis', 'стеноз позвоночного канала', 'сужение канала'],
  },
  {
    id: 'dural-sac',
    term: { en: 'Dural (thecal) sac', ru: 'Дуральный мешок' },
    plain: {
      en: 'The covering that holds the nerve roots and the fluid around them. Reports often say a disc touches or indents it. That describes contact and does not mean that nerves are damaged.',
      ru: 'Оболочка, внутри которой лежат нервные корешки и жидкость вокруг них. В заключениях часто пишут, что диск касается мешка или деформирует его. Это описание контакта, о повреждении нервов оно не говорит.',
    },
    also: ['thecal sac', 'dural tube', 'dura', 'ДМ', 'твёрдая мозговая оболочка', 'деформация дурального мешка', 'компрессия дурального мешка'],
  },
  {
    id: 'lateral-recess',
    term: { en: 'Lateral recess', ru: 'Латеральный карман' },
    plain: {
      en: 'The side part of the canal, where a root runs just before it leaves. A disc change towards the side can narrow it.',
      ru: 'Боковая часть канала, где корешок проходит перед самым выходом. Изменение диска, направленное вбок, может её сузить.',
    },
    also: ['subarticular zone', 'recess stenosis', 'латеральный рецессус', 'боковой карман', 'корешковый канал'],
  },
  {
    id: 'foramen',
    term: { en: 'Foramen and foraminal narrowing', ru: 'Межпозвонковое отверстие и фораминальное сужение' },
    plain: {
      en: 'The foramen is the opening on each side where a nerve root leaves the spine. Foraminal narrowing means there is less room in it. It matters when it matches the side and pattern of your symptoms.',
      ru: 'Через это отверстие с каждой стороны корешок выходит из позвоночника. Фораминальное сужение означает, что места в нём меньше. Важно, совпадает ли оно со стороной и характером ваших симптомов.',
    },
    also: ['neural foramen', 'foraminal stenosis', 'neuroforaminal narrowing', 'фораминальный стеноз', 'фораминальное сужение', 'форамен', 'сужение межпозвонковых отверстий'],
  },
  {
    id: 'nerve-root',
    term: { en: 'Nerve root', ru: 'Корешок' },
    plain: {
      en: 'The first part of a nerve as it leaves the canal. Lumbar roots supply feeling and strength to certain areas of the leg, which is why a clinician checks reflexes, strength and sensation.',
      ru: 'Начальный участок нерва у выхода из канала. Поясничные корешки отвечают за чувствительность и силу в определённых зонах ноги, поэтому врач проверяет рефлексы, силу и чувствительность.',
    },
    also: ['radix', 'spinal nerve root', 'нервный корешок', 'спинномозговой корешок', 'корешки'],
  },
  {
    id: 'compression',
    term: { en: 'Contact, displacement, compression', ru: 'Контакт, смещение, компрессия' },
    plain: {
      en: 'Three degrees of how a disc meets a root: it touches it, pushes it aside or squeezes it. Even contact can be present without symptoms, so it has to match your examination.',
      ru: 'Три степени того, как диск соприкасается с корешком: касается, отодвигает или сдавливает. Контакт бывает и без симптомов, поэтому его сопоставляют с данными осмотра.',
    },
    also: ['nerve root compression', 'impingement', 'abutment', 'компримирует', 'компрессия корешка', 'контактирует с корешком', 'сдавление', 'защемление нерва'],
  },
  {
    id: 'cauda-equina',
    term: { en: 'Cauda equina', ru: 'Конский хвост' },
    plain: {
      en: 'The bundle of nerve roots in the lower canal. In a report it is simply anatomy. Strong pressure on it is rare and is an emergency: numbness between the legs, new trouble with bladder or bowel, or weakness in both legs.',
      ru: 'Пучок нервных корешков в нижней части канала. В заключении это просто название структуры. Сильное сдавление встречается редко и требует экстренной помощи. Его признаки: онемение в промежности, новые нарушения мочеиспускания или стула, слабость в обеих ногах.',
    },
    also: ['CES', 'cauda equina syndrome', 'синдром конского хвоста', 'корешки конского хвоста'],
  },
  {
    id: 'conus',
    term: { en: 'Conus medullaris', ru: 'Мозговой конус' },
    plain: {
      en: 'The lower tip of the spinal cord, usually near the first or second lumbar vertebra. Reports note its position as a routine check.',
      ru: 'Нижний конец спинного мозга, обычно на уровне первого или второго поясничного позвонка. Его положение отмечают в заключении в обычном порядке.',
    },
    also: ['conus', 'конус спинного мозга', 'conus medullaris'],
  },
  {
    id: 'epidural-fat',
    term: { en: 'Epidural fat', ru: 'Эпидуральная клетчатка' },
    plain: {
      en: 'Normal fatty tissue between the dural sac and the bone. When it is preserved around a root, there is still free space there.',
      ru: 'Обычная жировая ткань между дуральным мешком и костью. Если вокруг корешка она сохранена, значит, свободное место там есть.',
    },
    also: ['epidural space', 'эпидуральный жир', 'эпидуральное пространство', 'перидуральная клетчатка'],
  },
  {
    id: 'radiculopathy',
    term: { en: 'Radiculopathy', ru: 'Радикулопатия' },
    plain: {
      en: 'Loss of root function: weaker muscles, less feeling or a weaker reflex. It is diagnosed by examination. A scan alone cannot confirm it.',
      ru: 'Нарушение работы корешка: слабее мышцы, хуже чувствительность или снижен рефлекс. Диагноз ставят при осмотре. Одного снимка для этого недостаточно.',
    },
    also: ['radiculitis', 'корешковый синдром', 'радикулит', 'дискогенная радикулопатия'],
  },
  {
    id: 'sciatica',
    term: { en: 'Sciatica (radicular pain)', ru: 'Ишиас (корешковая боль)' },
    plain: {
      en: 'Pain that travels from the back or buttock down the leg because a root is irritated. It often eases within weeks to months, though it can take longer or return.',
      ru: 'Боль, которая идёт от поясницы или ягодицы вниз по ноге из-за раздражения корешка. Часто она стихает за недели или месяцы, но бывает и дольше, и может вернуться.',
    },
    also: ['radicular pain', 'leg pain', 'люмбоишиалгия', 'корешковая боль', 'боль отдаёт в ногу', 'иррадиация'],
  },
  {
    id: 'conclusion',
    term: { en: 'Impression (conclusion)', ru: 'Заключение' },
    plain: {
      en: 'The radiologist’s short summary at the end of the report. It describes the pictures. A diagnosis and a plan come after a clinician has combined it with your story and an examination.',
      ru: 'Краткий итог рентгенолога в конце описания. Он относится к снимкам. Диагноз и план появляются, когда врач сопоставит его с вашим рассказом и осмотром.',
    },
    also: ['impression', 'radiology report', 'findings', 'описание МРТ', 'протокол исследования', 'МР-картина', 'МР-признаки'],
  },
];

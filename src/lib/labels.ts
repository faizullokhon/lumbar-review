import type { T } from '../content/types';
import type { BreakKind, CheckMoment } from './model';
export const kindName: Record<BreakKind, T> = {
  move: { en: 'Stand and move', ru: 'Встать и подвигаться' }, walk: { en: 'Short walk', ru: 'Короткая прогулка' }, meal: { en: 'Meal break', ru: 'Перерыв на еду' },
  desk: { en: 'Set up the desk', ru: 'Настроить рабочее место' }, checkin: { en: 'End-of-shift check-in', ru: 'Отметка в конце смены' }, water: { en: 'Drink some water', ru: 'Выпить воды' },
  mobility: { en: 'Gentle mobility', ru: 'Лёгкая разминка' }, exercise: { en: 'Exercise session', ru: 'Упражнения' }, winddown: { en: 'Wind down', ru: 'Подготовка ко сну' }, light: { en: 'Light', ru: 'Свет' },
};
export const kindHint: Record<BreakKind, T> = {
  move: { en: 'Stand up, reach, march on the spot or walk to get water.', ru: 'Встаньте, потянитесь, пошагайте на месте или сходите за водой.' },
  walk: { en: 'Leave the desk. A corridor or a stairwell is enough.', ru: 'Отойдите от стола. Хватит коридора или лестницы.' },
  meal: { en: 'Eat away from the screen and change position.', ru: 'Поешьте не за экраном и смените позу.' },
  desk: { en: 'Feet supported, screen at eye level, keyboard close.', ru: 'Стопы на опоре, экран на уровне глаз, клавиатура рядом.' },
  checkin: { en: 'Ten seconds: back, leg, done.', ru: 'Десять секунд: спина, нога, готово.' },
  water: { en: 'A reason to stand up as well.', ru: 'Заодно повод встать.' }, mobility: { en: 'Slow and comfortable.', ru: 'Медленно и комфортно.' },
  exercise: { en: 'Your saved session.', ru: 'Ваша сохранённая тренировка.' }, winddown: { en: 'Dim the lights and slow down.', ru: 'Приглушите свет и замедлитесь.' }, light: { en: 'Bright early, dim late.', ru: 'Ярко в начале, приглушённо в конце.' },
};
export const momentName: Record<CheckMoment, T> = {
  waking: { en: 'After waking', ru: 'После сна' }, before: { en: 'Before work', ru: 'Перед работой' }, during: { en: 'During work', ru: 'Во время работы' },
  after: { en: 'After work', ru: 'После работы' }, exercise: { en: 'After exercise', ru: 'После упражнений' }, other: { en: 'Another time', ru: 'Другое время' },
};
export const activityWords: [string, T][] = [
  ['sitting', { en: 'Sitting', ru: 'Сидение' }], ['standing', { en: 'Standing', ru: 'Стояние' }], ['walking', { en: 'Walking', ru: 'Ходьба' }], ['lying', { en: 'Lying down', ru: 'Лежание' }],
  ['bending', { en: 'Bending', ru: 'Наклоны' }], ['lifting', { en: 'Lifting', ru: 'Подъём тяжестей' }], ['exercise', { en: 'Exercise', ru: 'Упражнения' }], ['swimming', { en: 'Swimming', ru: 'Плавание' }],
  ['heat', { en: 'Warmth', ru: 'Тепло' }], ['sleep', { en: 'Sleep', ru: 'Сон' }], ['stress', { en: 'Stress', ru: 'Стресс' }], ['cough', { en: 'Coughing or sneezing', ru: 'Кашель или чихание' }],
];
export const reachWords: [('' | 'none' | 'buttock' | 'thigh' | 'calf' | 'foot'), T][] = [
  ['buttock', { en: 'Buttock', ru: 'Ягодица' }], ['thigh', { en: 'Thigh', ru: 'Бедро' }], ['calf', { en: 'Below the knee', ru: 'Ниже колена' }], ['foot', { en: 'Foot', ru: 'Стопа' }],
];
export const sideWords: [('left' | 'right' | 'both'), T][] = [['left', { en: 'Left', ru: 'Левая' }], ['right', { en: 'Right', ru: 'Правая' }], ['both', { en: 'Both', ru: 'Обе' }]];
export const dayShort: T[] = [{ en: 'Mon', ru: 'Пн' }, { en: 'Tue', ru: 'Вт' }, { en: 'Wed', ru: 'Ср' }, { en: 'Thu', ru: 'Чт' }, { en: 'Fri', ru: 'Пт' }, { en: 'Sat', ru: 'Сб' }, { en: 'Sun', ru: 'Вс' }];
export const equipmentWords: Record<string, T> = {
  none: { en: 'Nothing', ru: 'Ничего' }, mat: { en: 'Mat', ru: 'Коврик' }, chair: { en: 'Chair', ru: 'Стул' }, wall: { en: 'Wall', ru: 'Стена' }, band: { en: 'Band', ru: 'Эспандер' }, dumbbell: { en: 'Weight', ru: 'Отягощение' },
  step: { en: 'Step', ru: 'Ступенька' }, cable: { en: 'Cable machine', ru: 'Блочный тренажёр' }, stick: { en: 'Stick', ru: 'Палка' }, strap: { en: 'Strap or towel', ru: 'Ремень или полотенце' }, bike: { en: 'Bike', ru: 'Велотренажёр' }, pool: { en: 'Pool', ru: 'Бассейн' },
};
export const categoryWords: Record<string, T> = {
  gentle: { en: 'Gentle movement', ru: 'Мягкие движения' }, mobility: { en: 'Mobility', ru: 'Подвижность' }, core: { en: 'Trunk stability', ru: 'Стабильность корпуса' }, control: { en: 'Control', ru: 'Контроль движения' },
  hip: { en: 'Hips and glutes', ru: 'Таз и ягодицы' }, walking: { en: 'Walking and cardio', ru: 'Ходьба и кардио' }, work: { en: 'At work', ru: 'На работе' }, breathing: { en: 'Breathing and rest', ru: 'Дыхание и отдых' },
  functional: { en: 'Everyday tasks', ru: 'Бытовые движения' }, strength: { en: 'Strength and gym', ru: 'Сила и зал' },
};

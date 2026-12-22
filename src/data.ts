export const MONTHS = [
  { name: 'Июнь', warm: 92, hot: 9 },
  { name: 'Июль', warm: 127, hot: 14 },
  { name: 'Август', warm: 176, hot: 18 },
];

export const FUNNELS = {
  warm: { label: 'Тёплые контакты', values: [64, 18, 7] },
  hot: { label: 'Горячие заявки', values: [82, 61, 43] },
};
export type FunnelKey = keyof typeof FUNNELS;
export const FUNNEL_STEPS = ['Начали диалог', 'Оформили заказ или внесли деньги', 'Полностью оплатили за 14 дней'];

export const CONTRACTOR = [
  ['Менеджеров в штате', '12'],
  ['В смене в среднем', '9,2'],
  ['Попыток звонка на менеджера в день', '96'],
  ['Сообщений на менеджера в день', '118'],
  ['Телефон, включая гудки', '128 мин в день'],
  ['Зафиксированная активность', '6,2 ч в день'],
];

export const REQUIRED_HOURS = 48;
export const SHIFT_HOURS = 7;
export const RESERVE = 0.2; // допущение: в ТЗ размер резерва не задан
export const NEEDED_IN_SHIFT = Math.ceil(REQUIRED_HOURS / SHIFT_HOURS); // 7

export function staffFor(inShift: number) {
  const base = Math.ceil((inShift * 7) / 5); // 7 дней в неделю, график 5/2
  return { base, withReserve: Math.ceil(base * (1 + RESERVE)) };
}

export const format = (n: number) => n.toFixed(1).replace('.', ',');

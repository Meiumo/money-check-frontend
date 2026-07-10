import type { CategorySplit, Merchant, Transaction, TxDayGroup } from './types';

export const CAT_BG: Record<string, string> = {
  Продукты: 'rgba(242,197,124,0.32)',
  Транспорт: 'rgba(168,196,162,0.35)',
  Кафе: 'rgba(201,168,212,0.32)',
  Покупки: 'rgba(143,184,201,0.32)',
  Развлечения: 'rgba(143,184,201,0.32)',
  Здоровье: 'rgba(212,168,168,0.32)',
  Перевод: 'rgba(184,168,143,0.32)',
  Связь: 'rgba(184,168,143,0.32)',
};

export const CAT_COLOR: Record<string, string> = {
  Продукты: '#8a6a2e',
  Транспорт: '#4f7355',
  Кафе: '#7a5a86',
  Покупки: '#3f6b7c',
  Развлечения: '#3f6b7c',
  Здоровье: '#8a5555',
  Перевод: '#6e5f45',
  Связь: '#6e5f45',
};

export const BANK_OPTIONS = ['Т-Банк', 'Сбербанк', 'Альфа-Банк'];
export const CATEGORY_OPTIONS = [
  'Продукты',
  'Транспорт',
  'Кафе',
  'Покупки',
  'Развлечения',
  'Здоровье',
  'Перевод',
];
export const MONTH_OPTIONS = ['Июль', 'Июнь'];

export const TX_DAYS: TxDayGroup[] = [
  {
    label: 'Сегодня',
    date: '6 июля',
    txs: [
      { time: '14:22', name: 'Пятёрочка', category: 'Продукты', bank: 'Т-Банк', amount: 1240 },
      { time: '09:07', name: 'Яндекс Go', category: 'Транспорт', bank: 'Т-Банк', amount: 418 },
      { time: '08:41', name: 'Самокат', category: 'Продукты', bank: 'Сбербанк', amount: 690 },
    ],
  },
  {
    label: 'Вчера',
    date: '5 июля',
    txs: [
      { time: '21:03', name: 'Кофемания', category: 'Кафе', bank: 'Альфа-Банк', amount: 690 },
      { time: '18:35', name: 'Wildberries', category: 'Покупки', bank: 'Т-Банк', amount: 2350 },
      { time: '13:12', name: 'Кинотеатр Каро', category: 'Развлечения', bank: 'Сбербанк', amount: 900 },
    ],
  },
  {
    label: '3 июля',
    date: '',
    txs: [
      { time: '16:50', name: 'СберМаркет', category: 'Продукты', bank: 'Сбербанк', amount: 2210 },
      { time: '11:20', name: 'Т-Банк', category: 'Перевод', bank: 'Т-Банк', amount: 5000 },
      { time: '09:55', name: 'Аптека Ригла', category: 'Здоровье', bank: 'Альфа-Банк', amount: 540 },
    ],
  },
];

export const TX_DAYS_MORE: TxDayGroup[] = [
  {
    label: '2 июля',
    date: '',
    txs: [
      { time: '19:12', name: 'Магнит', category: 'Продукты', bank: 'Сбербанк', amount: 830 },
      { time: '08:15', name: 'Яндекс Go', category: 'Транспорт', bank: 'Т-Банк', amount: 365 },
    ],
  },
  {
    label: '1 июля',
    date: '',
    txs: [
      { time: '20:40', name: 'Ozon', category: 'Покупки', bank: 'Т-Банк', amount: 1540 },
      { time: '12:05', name: 'Кофемания', category: 'Кафе', bank: 'Альфа-Банк', amount: 450 },
      { time: '10:00', name: 'МТС', category: 'Связь', bank: 'Сбербанк', amount: 600 },
    ],
  },
];

export const matchTx = (
  tx: Transaction,
  bank: string | null,
  cat: string | null,
  big: boolean,
): boolean =>
  (!bank || tx.bank === bank) &&
  (!cat || tx.category === cat) &&
  (!big || tx.amount > 1000);

export const TX_RETURNS = '+1 120 ₽';

export const CATEGORY_SPLIT_BAR: Array<{ width: string; color: string }> = [
  { width: '28%', color: '#f2c57c' },
  { width: '21%', color: '#a8c4a2' },
  { width: '16%', color: '#c9a8d4' },
  { width: '12%', color: '#8fb8c9' },
  { width: '9%', color: '#d4a8a8' },
  { width: '', color: '#e4dfd7' }, // flex: 1 remainder
];

export const CATEGORY_SPLIT: CategorySplit[] = [
  { name: 'Продукты', swatch: '#f2c57c', amount: '9 840 ₽' },
  { name: 'Транспорт', swatch: '#a8c4a2', amount: '7 200 ₽' },
  { name: 'Кафе', swatch: '#c9a8d4', amount: '5 430 ₽' },
  { name: 'Остальное', swatch: '#e4dfd7', amount: '12 096 ₽', muted: true },
];

export const TOP_MERCHANTS: Merchant[] = [
  { rank: 1, name: 'Пятёрочка', visits: '6 виз.', amount: '4 320 ₽' },
  { rank: 2, name: 'Wildberries', visits: '2 виз.', amount: '3 890 ₽' },
  { rank: 3, name: 'Яндекс Go', visits: '8 виз.', amount: '2 940 ₽' },
  { rank: 4, name: 'Кофемания', visits: '4 виз.', amount: '2 610 ₽' },
];

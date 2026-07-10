import type {
  Account,
  DashTx,
  HeroStats,
  Period,
  RhythmBar,
  Upcoming,
  WatchBudget,
} from './types';

export const HERO_BY_PERIOD: Record<Period, HeroStats> = {
  today: {
    label: 'сегодня, 6 июля',
    sum: '4 120',
    delta: '+6%',
    up: true,
    prev: '3 890 ₽',
    avg: '4 120 ₽',
    ops: '5',
    big: '4 120 ₽',
  },
  week: {
    label: '30 июня - 6 июля',
    sum: '38 210',
    delta: '+9%',
    up: true,
    prev: '35 040 ₽',
    avg: '5 459 ₽',
    ops: '52',
    big: '7 750 ₽',
  },
  month: {
    label: '1 - 6 июля',
    sum: '34 566',
    delta: '+12%',
    up: true,
    prev: '30 860 ₽',
    avg: '5 761 ₽',
    ops: '47',
    big: '7 750 ₽',
  },
  quarter: {
    label: 'апрель - июнь',
    sum: '512 400',
    delta: '−2%',
    up: false,
    prev: '522 800 ₽',
    avg: '5 631 ₽',
    ops: '611',
    big: '12 300 ₽',
  },
};

export const FORECAST = {
  amount: '168 400 ₽',
  badge: 'в рамках среднего',
  spent: 'Потрачено 34 566 ₽',
  pct: 21,
  free: '133 834 ₽',
};

// weekday amber / weekend light / overspend red, mirroring the prototype bars
const RHYTHM_RAW: Array<[number, number, number, string]> = [
  [8, 94, 56, '#e8a33d'],
  [26, 78, 72, '#e8a33d'],
  [44, 101, 49, '#e8a33d'],
  [62, 55, 95, '#e8a33d'],
  [80, 82, 68, '#f2c57c'],
  [98, 41, 109, '#f2c57c'],
  [116, 15, 135, '#d66b5c'],
  [134, 108, 42, '#e8a33d'],
  [152, 87, 63, '#e8a33d'],
  [170, 66, 84, '#e8a33d'],
  [188, 96, 54, '#e8a33d'],
  [206, 47, 103, '#f2c57c'],
  [224, 76, 74, '#f2c57c'],
  [242, 31, 119, '#e8a33d'],
  [260, 92, 58, '#e8a33d'],
  [278, 99, 51, '#e8a33d'],
  [296, 69, 81, '#e8a33d'],
  [314, 59, 91, '#e8a33d'],
  [332, 85, 65, '#f2c57c'],
  [350, 73, 77, '#f2c57c'],
  [368, 24, 126, '#d66b5c'],
  [386, 104, 46, '#e8a33d'],
  [404, 82, 68, '#e8a33d'],
  [422, 61, 89, '#e8a33d'],
  [440, 75, 75, '#e8a33d'],
  [458, 38, 112, '#f2c57c'],
  [476, 89, 61, '#f2c57c'],
  [494, 64, 86, '#e8a33d'],
  [512, 83, 67, '#e8a33d'],
  [530, 49, 101, '#d99a3d'],
];

export const RHYTHM_BARS: RhythmBar[] = RHYTHM_RAW.map(([x, y, h, fill]) => ({
  x,
  y,
  h,
  fill,
}));

export const RHYTHM_AVG_LABEL = 'среднее 5 761 ₽/день';

export const ACCOUNTS_TOTAL = '284 320 ₽';

export const ACCOUNTS: Account[] = [
  {
    id: 'tbank',
    name: 'Т-Банк',
    badge: 'Т',
    badgeBg: '#292520',
    badgeColor: '#f5d9a8',
    balance: '142 100 ₽',
    synced: 'обновлён 03:14',
    statusColor: '#6b9b7c',
    statusText: 'обновлён 03:14',
    statusTextColor: '#a8a196',
  },
  {
    id: 'sber',
    name: 'Сбербанк',
    badge: 'С',
    badgeBg: '#6b9b7c',
    badgeColor: '#fff',
    balance: '98 400 ₽',
    synced: 'обновлён 02:58',
    statusColor: '#6b9b7c',
    statusText: 'обновлён 02:58',
    statusTextColor: '#a8a196',
  },
  {
    id: 'alfa',
    name: 'Альфа-Банк',
    badge: 'А',
    badgeBg: '#d66b5c',
    badgeColor: '#fff',
    balance: '43 820 ₽',
    synced: 'ждёт код 2FA',
    statusColor: '#e8a33d',
    statusText: 'ждёт код 2FA',
    statusTextColor: '#d99a3d',
  },
];

export const DASH_TXS: DashTx[] = [
  {
    id: '1',
    name: 'Пятёрочка',
    time: '14:22',
    category: 'Продукты',
    amount: '−1 240 ₽',
    avatar: 'П',
    avatarBg: 'rgba(242,197,124,0.32)',
    avatarColor: '#8a6a2e',
  },
  {
    id: '2',
    name: 'Яндекс Go',
    time: '09:07',
    category: 'Транспорт',
    amount: '−418 ₽',
    avatar: 'Я',
    avatarBg: 'rgba(168,196,162,0.35)',
    avatarColor: '#4f7355',
  },
  {
    id: '3',
    name: 'Кофемания',
    time: '21:03',
    category: 'Кафе',
    amount: '−690 ₽',
    avatar: 'К',
    avatarBg: 'rgba(201,168,212,0.32)',
    avatarColor: '#7a5a86',
  },
  {
    id: '4',
    name: 'Wildberries',
    time: '18:35',
    category: 'Покупки',
    amount: '−2 350 ₽',
    avatar: 'W',
    avatarBg: 'rgba(143,184,201,0.32)',
    avatarColor: '#3f6b7c',
  },
  {
    id: '5',
    name: 'Аптека Ригла',
    time: '09:55',
    category: 'Здоровье',
    amount: '−540 ₽',
    avatar: 'Р',
    avatarBg: 'rgba(212,168,168,0.32)',
    avatarColor: '#8a5555',
  },
  {
    id: '6',
    name: 'ВкусВилл',
    time: '08:41',
    category: 'Продукты',
    amount: '−1 180 ₽',
    avatar: 'В',
    avatarBg: 'rgba(242,197,124,0.32)',
    avatarColor: '#8a6a2e',
  },
];

export const INSIGHT_HTML =
  'На <em>кафе и рестораны</em> уходит заметно больше обычного, уже <em class="accent">+34%</em> к июню. Основной прирост, вечера пятницы.';

export const WATCH_BUDGETS: WatchBudget[] = [
  {
    name: 'Транспорт',
    swatch: '#a8c4a2',
    spentLimit: '7 200 / 8 000',
    spentLimitColor: '#c0574a',
    pct: 90,
    barBg: 'linear-gradient(90deg, #e8a33d, #d66b5c)',
  },
  {
    name: 'Кафе',
    swatch: '#c9a8d4',
    spentLimit: '5 430 / 6 400',
    spentLimitColor: '#d99a3d',
    pct: 85,
    barBg: '#e8a33d',
  },
  {
    name: 'Продукты',
    swatch: '#f2c57c',
    spentLimit: '9 840 / 12 000',
    spentLimitColor: '#6b655c',
    pct: 82,
    barBg: '#e8a33d',
  },
];

export const UPCOMING: Upcoming[] = [
  {
    name: 'Яндекс Плюс',
    date: '2 авг',
    amount: '299 ₽',
    iconBg: 'rgba(143,184,201,0.28)',
    iconColor: '#3f6b7c',
  },
  {
    name: 'World Class',
    date: '5 авг',
    amount: '3 900 ₽',
    iconBg: 'rgba(168,196,162,0.32)',
    iconColor: '#4f7355',
  },
  {
    name: 'iCloud+',
    date: '8 авг',
    amount: '149 ₽',
    iconBg: 'rgba(184,168,143,0.30)',
    iconColor: '#6e5f45',
  },
];

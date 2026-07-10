import type { BudgetCard, SmallBudget } from './types';

export const BUDGET_SUMMARY = {
  monthLabel: 'Июль · день 6 из 31',
  monthPct: 19,
  detail: {
    passed: '19%',
    spentWeek: '77%',
  },
  totalLimits: '44 400 ₽',
  spent: '34 190 ₽',
  free: '10 210 ₽',
};

export const NEW_CAT_OPTIONS = ['Покупки', 'Переводы', 'Связь'];
export const NEW_AMT_OPTIONS = [3000, 5000, 7000, 10000];

// spent baseline per category, used when a new limit is created
export const SPENT_MAP: Record<string, number> = {
  Покупки: 2350,
  Переводы: 5000,
  Связь: 600,
};

export const CLOSE_BUDGETS: BudgetCard[] = [
  {
    name: 'Транспорт',
    swatch: '#a8c4a2',
    pct: 90,
    pctColor: '#c0574a',
    spent: '7 200',
    limit: '/ 8 000 ₽',
    remainText: 'осталось 800 ₽ · 3 дня',
    remainColor: '#c0574a',
    barBg: 'linear-gradient(90deg, #e8a33d, #d66b5c)',
    borderColor: '#f3e0d8',
  },
  {
    name: 'Кафе',
    swatch: '#c9a8d4',
    pct: 85,
    pctColor: '#d99a3d',
    spent: '5 430',
    limit: '/ 6 400 ₽',
    remainText: 'осталось 970 ₽',
    remainColor: '#d99a3d',
    barBg: '#e8a33d',
    borderColor: '#f3e7cf',
  },
  {
    name: 'Продукты',
    swatch: '#f2c57c',
    pct: 82,
    pctColor: '#6b9b7c',
    spent: '9 840',
    limit: '/ 12 000 ₽',
    remainText: 'осталось 2 160 ₽',
    remainColor: '#6b655c',
    barBg: '#e8a33d',
    borderColor: '#f0ede8',
  },
];

export const OTHER_BUDGETS: SmallBudget[] = [
  { name: 'Развлечения', swatch: '#8fb8c9', spentLimit: '4 120 / 6 000', pct: 69 },
  { name: 'Здоровье', swatch: '#d4a8a8', spentLimit: '3 210 / 5 000', pct: 64 },
  { name: 'Дом', swatch: '#b8a88f', spentLimit: '2 890 / 5 000', pct: 58 },
  { name: 'Подписки', swatch: '#a2b8a8', spentLimit: '1 490 / 2 000', pct: 74 },
];

import type { AnalyticsCategory, Anomaly, DonutSegment } from './types';

export const KPI = [
  { label: 'Июль (прогноз)', value: '168 400 ₽', delta: '−4%', deltaColor: '#6b9b7c' },
  { label: 'Июнь (факт)', value: '175 900 ₽', delta: '+9%', deltaColor: '#c0574a' },
  { label: 'Среднее за 6 мес', value: '164 200 ₽', delta: '', deltaColor: '' },
  { label: 'Сбережения / мес', value: '31 600 ₽', delta: '16%', deltaColor: '#6b9b7c' },
];

export const DONUT_TOTAL = '34 566 ₽';

export const DONUT_SEGMENTS: DonutSegment[] = [
  { color: '#f2c57c', dash: 125.3, rotate: -90 },
  { color: '#a8c4a2', dash: 91.5, rotate: 12.5 },
  { color: '#c9a8d4', dash: 69.1, rotate: 87.4 },
  { color: '#8fb8c9', dash: 52.4, rotate: 143.9 },
  { color: '#d4a8a8', dash: 40.9, rotate: 186.8 },
  { color: '#b8a88f', dash: 36.9, rotate: 220.3 },
  { color: '#a2b8a8', dash: 23.8, rotate: 250.4 },
];

export const ANALYTICS_CATEGORIES: AnalyticsCategory[] = [
  { name: 'Продукты', swatch: '#f2c57c', amount: '9 840 ₽', share: '28%', delta: '−6%', deltaColor: '#6b9b7c' },
  { name: 'Транспорт', swatch: '#a8c4a2', amount: '7 200 ₽', share: '21%', delta: '+18%', deltaColor: '#c0574a' },
  { name: 'Кафе и рестораны', swatch: '#c9a8d4', amount: '5 430 ₽', share: '16%', delta: '+34%', deltaColor: '#c0574a', highlight: true },
  { name: 'Развлечения', swatch: '#8fb8c9', amount: '4 120 ₽', share: '12%', delta: '−11%', deltaColor: '#6b9b7c' },
  { name: 'Здоровье', swatch: '#d4a8a8', amount: '3 210 ₽', share: '9%', delta: '±0%', deltaColor: '#a8a196' },
  { name: 'Дом', swatch: '#b8a88f', amount: '2 890 ₽', share: '8%', delta: '−3%', deltaColor: '#6b9b7c' },
];

export const TREND_GRID = [40, 110, 180, 250];
export const TREND_WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

// three switchable series
export const TREND_LINES = {
  food: { color: '#f2c57c', points: '0,180 90,150 180,165 270,120 360,140 450,95 540,110 640,70' },
  cafe: { color: '#c9a8d4', points: '0,220 90,210 180,190 270,205 360,175 450,195 540,150 640,165' },
  transport: { color: '#a8c4a2', points: '0,200 90,175 180,185 270,140 360,160 450,120 540,135 640,100' },
};

export const ANOMALIES: Anomaly[] = [
  {
    id: 'a1',
    title: 'Такси в <strong>3×</strong> больше обычного',
    meta: '15 июня · +2 400 ₽ к среднему дню',
    iconBg: 'rgba(214,107,92,0.12)',
    iconColor: '#d66b5c',
    icon: 'spike',
  },
  {
    id: 'a2',
    title: 'Новый регулярный платёж',
    meta: '«Яндекс Плюс» · списывается ежемесячно с 2 июня',
    iconBg: 'rgba(232,163,61,0.14)',
    iconColor: '#d99a3d',
    icon: 'clock',
  },
];

export const FORECAST_GRID = [60, 140, 220];

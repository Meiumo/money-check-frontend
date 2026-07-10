import type { LogEntry } from './types';

export const BOT_TOKEN = '7381024956:AAH3kQ9mPzXvL2wNfR8jT5yBdC1eG6hU0oI';
export const BOT_TOKEN_MASKED = '7381024956:AAH3•••••••••••••••••••••••';

export const CHAT_ID = '184 220 917';
export const LAST_ALERT = 'вчера, 19:42';

export const WEEKLY_OPTIONS = [
  'понедельник · 09:00',
  'понедельник · 18:00',
  'суббота · 10:00',
];

export const SYNC_INTERVALS = ['15м', '1ч', '6ч', 'ночью'];
export const THRESHOLDS = [50, 80, 90, 100] as const;

export const DATA_META = '18 402 операции с января 2024 · 24,6 МБ';

export const INITIAL_LOGS: LogEntry[] = [
  { time: '03:14', text: 't-bank: 12 новых операций', color: '#6b9b7c' },
  { time: '02:58', text: 'sber: ok, без изменений', color: '#6b9b7c' },
  { time: '02:41', text: 'alfa: 2FA required → tg', color: '#e8a33d' },
  { time: '02:40', text: 'tunnel: up 14d 6h', color: '#6b9b7c' },
];

export const BANK_CARDS = [
  { id: 'tbank', name: 'Т-Банк', badge: 'Т', badgeBg: '#292520', badgeColor: '#f5d9a8', mask: '•• 4512' },
  { id: 'alfa', name: 'Альфа-Банк', badge: 'А', badgeBg: '#d66b5c', badgeColor: '#fff', mask: '•• 7830' },
  { id: 'sber', name: 'Сбербанк', badge: 'С', badgeBg: '#6b9b7c', badgeColor: '#fff', mask: '•• 1194' },
];

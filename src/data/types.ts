// Domain types. Mock layer fills these now; a backend client will later
// return the same shapes, so screens never touch raw API payloads.

export type Period = 'today' | 'week' | 'month' | 'quarter';
export type AnalyticsTab = 'cats' | 'trends' | 'anom' | 'forecast';
export type ScreenId = 'dash' | 'tx' | 'budg' | 'ana' | 'set';

export interface HeroStats {
  label: string;
  sum: string;
  delta: string;
  up: boolean;
  prev: string;
  avg: string;
  ops: string;
  big: string;
}

export interface Account {
  id: string;
  name: string;
  badge: string; // single-letter avatar
  badgeBg: string;
  badgeColor: string;
  balance: string;
  synced: string;
  statusColor: string;
  statusText: string;
  statusTextColor: string;
}

export interface RhythmBar {
  x: number;
  y: number;
  h: number;
  fill: string;
}

export interface DashTx {
  id: string;
  name: string;
  time: string;
  category: string;
  amount: string;
  avatar: string;
  avatarBg: string;
  avatarColor: string;
}

export interface WatchBudget {
  name: string;
  swatch: string;
  spentLimit: string;
  spentLimitColor: string;
  pct: number;
  barBg: string;
}

export interface Upcoming {
  name: string;
  date: string;
  amount: string;
  iconBg: string;
  iconColor: string;
}

export interface Transaction {
  time: string;
  name: string;
  category: string;
  bank: string;
  amount: number;
}

export interface TxDayGroup {
  label: string;
  date: string;
  txs: Transaction[];
}

export interface Merchant {
  rank: number;
  name: string;
  visits: string;
  amount: string;
}

export interface CategorySplit {
  name: string;
  swatch: string;
  amount: string;
  muted?: boolean;
}

export interface BudgetCard {
  name: string;
  swatch: string;
  pct: number;
  pctColor: string;
  spent: string;
  limit: string;
  remainText: string;
  remainColor: string;
  barBg: string;
  borderColor: string;
}

export interface SmallBudget {
  name: string;
  swatch: string;
  spentLimit: string;
  pct: number;
}

export interface AnalyticsCategory {
  name: string;
  swatch: string;
  amount: string;
  share: string;
  delta: string;
  deltaColor: string;
  highlight?: boolean;
}

export interface DonutSegment {
  color: string;
  dash: number;
  rotate: number;
}

export interface Anomaly {
  id: string;
  title: string;
  meta: string;
  iconBg: string;
  iconColor: string;
  icon: 'spike' | 'clock';
}

export interface LogEntry {
  time: string;
  text: string;
  color: string;
}

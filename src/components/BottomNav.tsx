import type { ScreenId } from '@/data/types';
import {
  NavAnalyticsIcon,
  NavBudgetIcon,
  NavHomeIcon,
  NavSettingsIcon,
  NavTxIcon,
} from './icons';
import styles from './BottomNav.module.css';

const ITEMS: Array<{ id: ScreenId; label: string; Icon: typeof NavHomeIcon }> = [
  { id: 'dash', label: 'Обзор', Icon: NavHomeIcon },
  { id: 'tx', label: 'Транзакции', Icon: NavTxIcon },
  { id: 'budg', label: 'Бюджеты', Icon: NavBudgetIcon },
  { id: 'ana', label: 'Аналитика', Icon: NavAnalyticsIcon },
  { id: 'set', label: 'Настройки', Icon: NavSettingsIcon },
];

interface BottomNavProps {
  screen: ScreenId;
  onGoto: (s: ScreenId) => void;
}

export function BottomNav({ screen, onGoto }: BottomNavProps) {
  return (
    <>
      <div className={styles.scrim} />
      <nav className={styles.nav}>
        {/* edge refraction ring: strong blur only along the rim, clear centre */}
        <span className={styles.ring} />
        {ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => onGoto(id)}
            className={`${styles.item} ${screen === id ? styles.active : ''}`}
          >
            <Icon />
            {label}
          </button>
        ))}
      </nav>
    </>
  );
}

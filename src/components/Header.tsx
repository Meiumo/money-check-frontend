import { AnimatePresence, motion } from 'motion/react';
import type { Period, ScreenId } from '@/data/types';
import { SegGroup } from './SegGroup';
import { AlertIcon, BellIcon, MailIcon } from './icons';
import styles from './Header.module.css';

const TITLES: Record<ScreenId, string> = {
  dash: 'Обзор',
  tx: 'Транзакции',
  budg: 'Бюджеты',
  ana: 'Аналитика',
  set: 'Настройки',
};

const PERIODS: Array<{ id: Period; label: string }> = [
  { id: 'today', label: 'Сегодня' },
  { id: 'week', label: 'Неделя' },
  { id: 'month', label: 'Месяц' },
  { id: 'quarter', label: 'Квартал' },
];

interface HeaderProps {
  screen: ScreenId;
  period: Period;
  onPeriod: (p: Period) => void;
  notifOpen: boolean;
  notifBadge: boolean;
  onBell: () => void;
  onNotifClear: () => void;
  onGoto: (s: ScreenId) => void;
}

export function Header({
  screen,
  period,
  onPeriod,
  notifOpen,
  notifBadge,
  onBell,
  onNotifClear,
  onGoto,
}: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.title}>
        <span className={styles.eyebrow}>Личные финансы</span>
        <h1 className={styles.h1}>{TITLES[screen]}</h1>
      </div>

      <div className={styles.right}>
        <AnimatePresence initial={false}>
          {screen === 'dash' && (
            <motion.div
              key="period"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <SegGroup
                options={PERIODS.map((p) => ({ value: p.id, label: p.label }))}
                value={period}
                onSelect={onPeriod}
                className={styles.segment}
                itemClassName={styles.segBtn}
                indicatorStyle={{ background: 'var(--bg)', borderRadius: '9px' }}
                activeStyle={{ color: 'var(--text)' }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className={styles.sync}>
          <span className={styles.syncDot} />
          <span className={styles.syncText}>Синхронизировано</span>
          <span className={styles.syncTime}>6 июля, 03:14</span>
        </div>

        <div className={styles.bellWrap}>
          <button onClick={onBell} className={styles.bell} aria-label="Уведомления">
            <BellIcon />
            {notifBadge && <span className={styles.badge}>2</span>}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                className={styles.notif}
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
              <div className={styles.notifHead}>
                <span className={styles.notifTitle}>Уведомления</span>
                <button onClick={onNotifClear} className={styles.notifClear}>
                  прочитать все
                </button>
              </div>
              <button
                onClick={() => onGoto('budg')}
                className={styles.notifItem}
              >
                <span
                  className={styles.notifIcon}
                  style={{ background: 'rgba(214,107,92,0.12)', color: '#d66b5c' }}
                >
                  <AlertIcon />
                </span>
                <span className={styles.notifBody}>
                  <span className={styles.notifName}>Лимит «Транспорт» почти исчерпан</span>
                  <span className={styles.notifMeta}>90% · осталось 800 ₽</span>
                </span>
              </button>
              <button onClick={() => onGoto('set')} className={styles.notifItem}>
                <span
                  className={styles.notifIcon}
                  style={{ background: 'rgba(232,163,61,0.14)', color: '#d99a3d' }}
                >
                  <MailIcon />
                </span>
                <span className={styles.notifBody}>
                  <span className={styles.notifName}>Альфа-Банк ждёт код 2FA</span>
                  <span className={styles.notifMeta}>открой Настройки → Банки</span>
                </span>
              </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

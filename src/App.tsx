import { useState } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './screens/Dashboard';
import { Transactions } from './screens/Transactions';
import { Budgets } from './screens/Budgets';
import { Analytics } from './screens/Analytics';
import { Settings } from './screens/Settings';
import { AnimatePresence, motion } from 'motion/react';
import type { Period, ScreenId } from './data/types';
import { slideVariants } from './anim/variants';
import styles from './App.module.css';

const SCREEN_ORDER: ScreenId[] = ['dash', 'tx', 'budg', 'ana', 'set'];

export function App() {
  const [screen, setScreen] = useState<ScreenId>('dash');
  const [period, setPeriod] = useState<Period>('month');
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifCleared, setNotifCleared] = useState(false);
  // +1 when moving to a tab further right, -1 when further left; drives slide.
  const [dir, setDir] = useState(1);

  const goto = (s: ScreenId) => {
    if (s !== screen) {
      setDir(SCREEN_ORDER.indexOf(s) > SCREEN_ORDER.indexOf(screen) ? 1 : -1);
    }
    setScreen(s);
    setNotifOpen(false);
  };

  return (
    <>
      <Header
        screen={screen}
        period={period}
        onPeriod={setPeriod}
        notifOpen={notifOpen}
        notifBadge={!notifCleared}
        onBell={() => setNotifOpen((v) => !v)}
        onNotifClear={() => {
          setNotifCleared(true);
          setNotifOpen(false);
        }}
        onGoto={goto}
      />

      <main className={styles.main}>
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div
            key={screen}
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className={styles.screen}
          >
            {screen === 'dash' && <Dashboard period={period} onGoto={goto} />}
            {screen === 'tx' && <Transactions />}
            {screen === 'budg' && <Budgets />}
            {screen === 'ana' && <Analytics />}
            {screen === 'set' && <Settings />}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav screen={screen} onGoto={goto} />
    </>
  );
}

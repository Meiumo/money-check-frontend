import { useMemo, useState } from 'react';
import { SearchIcon, FilterIcon } from '@/components/icons';
import { fmtRub } from '@/data/format';
import {
  BANK_OPTIONS,
  CATEGORY_OPTIONS,
  CAT_BG,
  CAT_COLOR,
  CATEGORY_SPLIT,
  CATEGORY_SPLIT_BAR,
  MONTH_OPTIONS,
  matchTx,
  TOP_MERCHANTS,
  TX_DAYS,
  TX_DAYS_MORE,
  TX_RETURNS,
} from '@/data/transactions';
import type { TxDayGroup } from '@/data/types';
import { AnimatePresence, motion } from 'motion/react';
import { Rise, Stagger } from '@/anim/motion';
import styles from './Transactions.module.css';

type MenuKey = 'bank' | 'cat' | 'month' | null;

export function Transactions() {
  const [bank, setBank] = useState<string | null>(null);
  const [cat, setCat] = useState<string | null>(null);
  const [big, setBig] = useState(false);
  const [month, setMonth] = useState('Июль');
  const [menu, setMenu] = useState<MenuKey>(null);
  const [more, setMore] = useState(false);
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const anyFilter = !!(bank || cat || big || month === 'Июнь' || q);

  const matchQuery = (name: string, category: string, amount: number) =>
    !q ||
    name.toLowerCase().includes(q) ||
    category.toLowerCase().includes(q) ||
    String(amount).includes(q);

  const { days, flat } = useMemo(() => {
    const all: TxDayGroup[] = more ? TX_DAYS.concat(TX_DAYS_MORE) : TX_DAYS;
    const filtered =
      month === 'Июнь'
        ? []
        : all
            .map((d) => ({
              ...d,
              txs: d.txs.filter(
                (t) => matchTx(t, bank, cat, big) && matchQuery(t.name, t.category, t.amount),
              ),
            }))
            .filter((d) => d.txs.length > 0);
    const flatList = filtered.flatMap((d) => d.txs);
    return { days: filtered, flat: flatList };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bank, cat, big, month, more, q]);

  const txTotal = flat.reduce((a, x) => a + x.amount, 0);
  const txMax = flat.reduce((a, x) => Math.max(a, x.amount), 0);
  const txAvg = flat.length ? Math.round(txTotal / flat.length) : 0;

  const isEmpty = days.length === 0 && month !== 'Июнь';
  const isJune = month === 'Июнь';

  const toggleMenu = (k: Exclude<MenuKey, null>) =>
    setMenu((m) => (m === k ? null : k));

  const resetAll = () => {
    setBank(null);
    setCat(null);
    setBig(false);
    setMonth('Июль');
    setMenu(null);
    setQuery('');
  };

  return (
    <div className={styles.grid}>
      {/* LEFT */}
      <div>
        <section className={styles.searchRow}>
          <div className={styles.search}>
            <SearchIcon />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по мерчанту, категории, сумме…"
              className={styles.searchInput}
            />
            {query ? (
              <button className={styles.searchClear} onClick={() => setQuery('')} aria-label="Очистить">
                ✕
              </button>
            ) : (
              <span className={styles.kbd}>⌘K</span>
            )}
          </div>
          <button
            className={`${styles.filterBtn} ${big ? styles.filterBtnOn : ''}`}
            onClick={() => setBig((v) => !v)}
            aria-label="Крупные операции"
            title="Только крупные (> 1 000 ₽)"
          >
            <FilterIcon />
          </button>
        </section>

        <section className={styles.chips}>
          <button
            onClick={resetAll}
            className={`${styles.chip} ${!anyFilter ? styles.chipOn : ''}`}
          >
            Все
          </button>

          <ChipMenu
            label={bank ?? 'Все банки'}
            active={!!bank}
            open={menu === 'bank'}
            onToggle={() => toggleMenu('bank')}
            options={BANK_OPTIONS}
            selected={bank}
            onPick={(n) => {
              setBank(bank === n ? null : n);
              setMenu(null);
            }}
          />
          <ChipMenu
            label={cat ?? 'Категория'}
            active={!!cat}
            open={menu === 'cat'}
            onToggle={() => toggleMenu('cat')}
            options={CATEGORY_OPTIONS}
            selected={cat}
            onPick={(n) => {
              setCat(cat === n ? null : n);
              setMenu(null);
            }}
          />
          <ChipMenu
            label={month}
            active={month !== 'Июль'}
            open={menu === 'month'}
            onToggle={() => toggleMenu('month')}
            options={MONTH_OPTIONS}
            selected={month}
            onPick={(n) => {
              setMonth(n);
              setMenu(null);
            }}
            minWidth={130}
          />

          <button
            onClick={() => setBig((v) => !v)}
            className={`${styles.chip} ${big ? styles.chipOn : ''}`}
          >
            &gt; 1 000 ₽
          </button>
        </section>

        {/* keyed on filters so the feed re-plays its rise on every filter change */}
        <Stagger key={`${bank}|${cat}|${big}|${month}|${more}`}>
          {days.map((d) => {
            const total = d.txs.reduce((a, x) => a + x.amount, 0);
            const note = `${d.date ? d.date + ' · ' : ''}−${fmtRub(total)} ₽`;
            return (
              <Rise key={d.label}>
                <div className={styles.dayHead}>
                  <span className={styles.dayLabel}>{d.label}</span>
                  <span className={styles.dayNote}>{note}</span>
                </div>
                <div className={`card ${styles.dayCard}`}>
                  {d.txs.map((t, i) => (
                    <div
                      key={`${t.name}-${i}`}
                      className={styles.txRow}
                      style={i > 0 ? { borderTop: '1px solid var(--line)' } : undefined}
                    >
                      <span className={styles.txTime}>{t.time}</span>
                      <span className={styles.txName}>{t.name}</span>
                      <span
                        className={styles.txCat}
                        style={{ background: CAT_BG[t.category], color: CAT_COLOR[t.category] }}
                      >
                        {t.category}
                      </span>
                      <span className={styles.txAmount}>−{fmtRub(t.amount)} ₽</span>
                    </div>
                  ))}
                </div>
              </Rise>
            );
          })}
        </Stagger>

        {isEmpty && (
          <div className={styles.stub}>
            <div className={styles.stubTitle}>Ничего не найдено</div>
            <div className={styles.stubText}>
              Под выбранные фильтры нет операций. Сбрось часть условий.
            </div>
          </div>
        )}

        {isJune && (
          <div className={styles.stub}>
            <div className={styles.stubTitle}>Июнь в архиве</div>
            <div className={styles.stubText}>Данные за июнь доступны в разделе Аналитика.</div>
          </div>
        )}

        {!more && !anyFilter && (
          <button onClick={() => setMore(true)} className={styles.moreBtn}>
            показать ещё 38 операций
          </button>
        )}
      </div>

      {/* RIGHT RAIL */}
      <Stagger className={styles.rail}>
        <Rise className={`card ${styles.railCard}`}>
          <div className={styles.railLabel}>Сумма за период</div>
          <div className={styles.railSum}>{fmtRub(txTotal)} ₽</div>
          <div className={styles.metricGrid}>
            <Metric label="Операций" value={String(flat.length)} />
            <Metric label="Средний чек" value={`${fmtRub(txAvg)} ₽`} />
            <Metric label="Крупнейшая" value={`${fmtRub(txMax)} ₽`} />
            <Metric label="Возвраты" value={TX_RETURNS} valueColor="var(--green)" />
          </div>
        </Rise>

        <Rise className={`card ${styles.railCard}`}>
          <h3 className={styles.h3}>Структура периода</h3>
          <div className={styles.splitBar}>
            {CATEGORY_SPLIT_BAR.map((s, i) => (
              <span
                key={i}
                style={s.width ? { width: s.width, background: s.color } : { flex: 1, background: s.color }}
              />
            ))}
          </div>
          <div className={styles.splitList}>
            {CATEGORY_SPLIT.map((c) => (
              <div key={c.name} className={styles.splitRow}>
                <span className={styles.swatch} style={{ background: c.swatch }} />
                <span className={styles.splitName} style={c.muted ? { color: 'var(--text-3)' } : undefined}>
                  {c.name}
                </span>
                <span
                  className={`mono ${styles.splitAmount}`}
                  style={c.muted ? { color: 'var(--text-3)' } : undefined}
                >
                  {c.amount}
                </span>
              </div>
            ))}
          </div>
        </Rise>

        <Rise className={`card ${styles.railCard}`}>
          <h3 className={styles.h3}>Топ мерчантов</h3>
          <div className={styles.merchList}>
            {TOP_MERCHANTS.map((m) => (
              <div key={m.rank} className={styles.merchRow}>
                <span className={styles.merchRank}>{m.rank}</span>
                <span className={styles.merchName}>{m.name}</span>
                <span className={styles.merchVisits}>{m.visits}</span>
                <span className={styles.merchAmount}>{m.amount}</span>
              </div>
            ))}
          </div>
        </Rise>
      </Stagger>
    </div>
  );
}

function Metric({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <div>
      <div className={styles.metricLabel}>{label}</div>
      <div className={styles.metricValue} style={valueColor ? { color: valueColor } : undefined}>
        {value}
      </div>
    </div>
  );
}

interface ChipMenuProps {
  label: string;
  active: boolean;
  open: boolean;
  onToggle: () => void;
  options: string[];
  selected: string | null;
  onPick: (n: string) => void;
  minWidth?: number;
}

function ChipMenu({ label, active, open, onToggle, options, selected, onPick, minWidth = 170 }: ChipMenuProps) {
  return (
    <div className={styles.chipWrap}>
      <button onClick={onToggle} className={`${styles.chip} ${active ? styles.chipOn : ''}`}>
        {label}{' '}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'inline-block' }}
        >
          ⌄
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.menu}
            style={{ minWidth }}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {options.map((o) => (
              <button
                key={o}
                onClick={() => onPick(o)}
                className={`${styles.opt} ${selected === o ? styles.optOn : ''}`}
              >
                {selected === o && (
                  <motion.span
                    layoutId={`menu-${label}`}
                    className={styles.optIndicator}
                    transition={{ type: 'spring', stiffness: 520, damping: 40 }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{o}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

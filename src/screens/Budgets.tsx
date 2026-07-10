import { useState } from 'react';
import { ProgressBar } from '@/components/ProgressBar';
import { SegGroup } from '@/components/SegGroup';
import { SparkleIcon } from '@/components/icons';
import { fmtRub } from '@/data/format';
import {
  BUDGET_SUMMARY,
  CLOSE_BUDGETS,
  NEW_AMT_OPTIONS,
  NEW_CAT_OPTIONS,
  OTHER_BUDGETS,
  SPENT_MAP,
} from '@/data/budgets';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT } from '@/anim/variants';
import { Rise, Stagger } from '@/anim/motion';
import styles from './Budgets.module.css';

interface ExtraLimit {
  name: string;
  spentLimit: string;
  pct: number;
}

export function Budgets() {
  const [addOpen, setAddOpen] = useState(false);
  const [newCat, setNewCat] = useState('Покупки');
  const [newAmt, setNewAmt] = useState(7000);
  const [extra, setExtra] = useState<ExtraLimit[]>([]);
  const [sugDone, setSugDone] = useState(false);

  const addLimit = (name: string, amt: number) => {
    setAddOpen(false);
    setExtra((prev) => {
      if (prev.some((l) => l.name === name)) return prev;
      const spent = SPENT_MAP[name] ?? 0;
      const pct = Math.min(100, Math.round((spent / amt) * 100));
      return [
        ...prev,
        { name, spentLimit: `${fmtRub(spent)} / ${fmtRub(amt)}`, pct },
      ];
    });
  };

  const hasPokupki = extra.some((l) => l.name === 'Покупки');
  const hasPerevody = extra.some((l) => l.name === 'Переводы');
  const suggestionDone = sugDone || hasPokupki;

  return (
    <Stagger>
      {/* summary strip */}
      <Rise className={`card ${styles.summary}`}>
        <div>
          <div className={styles.sumLabel}>{BUDGET_SUMMARY.monthLabel}</div>
          <div style={{ marginBottom: 8 }}>
            <ProgressBar pct={BUDGET_SUMMARY.monthPct} fill="var(--text)" />
          </div>
          <div className={styles.sumDetail}>
            пройдено <span className="mono" style={{ color: 'var(--text-2)' }}>{BUDGET_SUMMARY.detail.passed}</span> месяца - потрачено{' '}
            <span className="mono" style={{ color: 'var(--text-2)' }}>{BUDGET_SUMMARY.detail.spentWeek}</span> лимитов недели
          </div>
        </div>
        <SumStat label="Всего лимитов" value={BUDGET_SUMMARY.totalLimits} />
        <SumStat label="Потрачено" value={BUDGET_SUMMARY.spent} />
        <SumStat label="Свободно" value={BUDGET_SUMMARY.free} valueColor="var(--green)" />
      </Rise>

      <Rise className={styles.titleRow}>
        <h2 className={styles.h2}>Близко к лимиту</h2>
        <button onClick={() => setAddOpen((v) => !v)} className={styles.addBtn}>
          {addOpen ? 'закрыть' : '+ добавить лимит'}
        </button>
      </Rise>

      <AnimatePresence initial={false}>
        {addOpen && (
          <motion.div
            key="addForm"
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: 'auto', marginBottom: 26 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            transition={{ height: { duration: 0.3, ease: EASE_OUT }, opacity: { duration: 0.2 } }}
            style={{ overflow: 'hidden' }}
          >
            <section className={styles.addForm}>
              <div className={styles.addTitle}>Новый лимит</div>
              <div className={styles.addLabel}>Категория</div>
              <SegGroup
                options={NEW_CAT_OPTIONS.map((n) => ({ value: n, label: n }))}
                value={newCat}
                onSelect={setNewCat}
                className={styles.addChips}
                itemClassName={styles.chip}
                gap={8}
                indicatorStyle={{ background: 'rgba(245, 217, 168, 0.9)', border: '1px solid var(--amber)', borderRadius: 'var(--r-pill)', boxShadow: '0 1px 4px rgba(232,163,61,0.25)' }}
                activeStyle={{ color: 'var(--amber-deep)', fontWeight: 600 }}
              />
              <div className={styles.addLabel}>Лимит в месяц</div>
              <SegGroup
                options={NEW_AMT_OPTIONS.map((a) => ({ value: a, label: `${fmtRub(a)} ₽` }))}
                value={newAmt}
                onSelect={setNewAmt}
                className={styles.addChips}
                itemClassName={styles.chip}
                gap={8}
                indicatorStyle={{ background: 'rgba(245, 217, 168, 0.9)', border: '1px solid var(--amber)', borderRadius: 'var(--r-pill)', boxShadow: '0 1px 4px rgba(232,163,61,0.25)' }}
                activeStyle={{ color: 'var(--amber-deep)', fontWeight: 600 }}
              />
              <button onClick={() => addLimit(newCat, newAmt)} className={styles.confirmBtn} style={{ marginTop: 22 }}>
                Создать лимит
              </button>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      <Rise className={styles.closeGrid}>
        {CLOSE_BUDGETS.map((b) => (
          <div key={b.name} className={styles.closeCard} style={{ borderColor: b.borderColor }}>
            <div className={styles.closeHead}>
              <div className={styles.closeName}>
                <span className={styles.closeSwatch} style={{ background: b.swatch }} />
                {b.name}
              </div>
              <span className="mono" style={{ fontSize: 11, fontWeight: 600, color: b.pctColor }}>
                {b.pct}%
              </span>
            </div>
            <div className={styles.closeSum}>
              {b.spent} <span className={styles.closeLimit}>{b.limit}</span>
            </div>
            <div style={{ margin: '16px 0 10px' }}>
              <ProgressBar pct={b.pct} fill={b.barBg} height={9} />
            </div>
            <div className="mono" style={{ fontSize: 12, fontWeight: 500, color: b.remainColor }}>
              {b.remainText}
            </div>
          </div>
        ))}
      </Rise>

      <Rise className={styles.h2muted}>Остальные лимиты</Rise>
      <Rise className={styles.smallGrid}>
        {OTHER_BUDGETS.map((b) => (
          <div key={b.name} className={styles.smallCard}>
            <div className={styles.smallHead}>
              <span className={styles.smallSwatch} style={{ background: b.swatch }} />
              <span className={styles.smallName}>{b.name}</span>
            </div>
            <div className={styles.smallSum}>{b.spentLimit}</div>
            <div style={{ marginTop: 10 }}>
              <ProgressBar pct={b.pct} fill="var(--amber)" height={6} />
            </div>
          </div>
        ))}
      </Rise>

      <AnimatePresence>
        {extra.length > 0 && (
          <section className={styles.smallGrid} style={{ marginTop: 14 }}>
            {extra.map((l) => (
              <motion.div
                key={l.name}
                className={styles.smallCard}
                style={{ borderColor: '#dcebdf' }}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              >
              <div className={styles.smallHead}>
                <span className={styles.smallSwatch} style={{ background: '#6b9b7c' }} />
                <span className={styles.smallName}>{l.name}</span>
                <span className={styles.newTag}>новый</span>
              </div>
              <div className={styles.smallSum}>{l.spentLimit}</div>
              <div style={{ marginTop: 10 }}>
                <ProgressBar pct={l.pct} fill="var(--amber)" height={6} />
              </div>
              </motion.div>
            ))}
          </section>
        )}
      </AnimatePresence>

      <Rise className={styles.h2muted} style={{ marginTop: 38 }}>Без лимита</Rise>
      <Rise className={styles.noLimitGrid}>
        <div className={styles.noLimit}>
          <span className={styles.smallSwatch} style={{ background: '#8fb8c9' }} />
          <div style={{ flex: 1 }}>
            <div className={styles.smallName}>Покупки</div>
            <div className={styles.noLimitMeta}>
              в июле уже <span className="mono">2 350 ₽</span>
            </div>
          </div>
          {!hasPokupki ? (
            <button onClick={() => addLimit('Покупки', 7000)} className={styles.setBtn}>
              задать
            </button>
          ) : (
            <span className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--green)' }}>
              7 000 ₽ ✓
            </span>
          )}
        </div>

        <div className={styles.noLimit}>
          <span className={styles.smallSwatch} style={{ background: '#b8a88f' }} />
          <div style={{ flex: 1 }}>
            <div className={styles.smallName}>Переводы</div>
            <div className={styles.noLimitMeta}>
              в июле уже <span className="mono">5 000 ₽</span>
            </div>
          </div>
          {!hasPerevody && (
            <button onClick={() => addLimit('Переводы', 10000)} className={styles.setBtn}>
              задать
            </button>
          )}
        </div>

        <div className={styles.suggestion}>
          <SparkleIcon size={18} style={{ color: 'var(--amber-dark)' }} />
          <div className={styles.sugText}>
            По тратам июня для «Покупок» подойдёт лимит <span className="mono" style={{ fontWeight: 600 }}>7 000 ₽</span>
          </div>
          {suggestionDone ? (
            <span className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--green)' }}>✓</span>
          ) : (
            <button
              onClick={() => {
                addLimit('Покупки', 7000);
                setSugDone(true);
              }}
              className={styles.okBtn}
            >
              ок
            </button>
          )}
        </div>
      </Rise>
    </Stagger>
  );
}

function SumStat({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <div className={styles.sumStat}>
      <div className={styles.sumStatLabel}>{label}</div>
      <div className={styles.sumStatValue} style={valueColor ? { color: valueColor } : undefined}>
        {value}
      </div>
    </div>
  );
}

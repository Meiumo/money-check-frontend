import { useState } from 'react';
import { CheckIcon, ClockIcon, SpikeIcon } from '@/components/icons';
import {
  ANALYTICS_CATEGORIES,
  ANOMALIES,
  DONUT_SEGMENTS,
  DONUT_TOTAL,
  FORECAST_GRID,
  KPI,
  TREND_GRID,
  TREND_LINES,
  TREND_WEEKDAYS,
} from '@/data/analytics';
import { AnimatePresence, motion } from 'motion/react';
import type { AnalyticsTab } from '@/data/types';
import { slideVariants } from '@/anim/variants';
import { Rise, Stagger } from '@/anim/motion';
import styles from './Analytics.module.css';

const TABS: Array<{ id: AnalyticsTab; label: string }> = [
  { id: 'cats', label: 'Категории' },
  { id: 'trends', label: 'Тренды' },
  { id: 'anom', label: 'Аномалии' },
  { id: 'forecast', label: 'Прогноз' },
];

const TAB_ORDER: AnalyticsTab[] = ['cats', 'trends', 'anom', 'forecast'];

export function Analytics() {
  const [tab, setTab] = useState<AnalyticsTab>('cats');
  const [dir, setDir] = useState(1);

  const pickTab = (t: AnalyticsTab) => {
    if (t !== tab) {
      setDir(TAB_ORDER.indexOf(t) > TAB_ORDER.indexOf(tab) ? 1 : -1);
    }
    setTab(t);
  };

  return (
    <div>
      <Stagger className={styles.kpiStrip}>
        {KPI.map((k) => (
          <Rise key={k.label} className={styles.kpi}>
            <div className={styles.kpiLabel}>{k.label}</div>
            <div className={styles.kpiValue}>
              <span className="mono" style={{ fontWeight: 600, fontSize: 19 }}>{k.value}</span>
              {k.delta && (
                <span className="mono" style={{ fontWeight: 600, fontSize: 11.5, color: k.deltaColor }}>
                  {k.delta}
                </span>
              )}
            </div>
          </Rise>
        ))}
      </Stagger>

      <section className={styles.tabs}>
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => pickTab(t.id)}
            className={styles.tab}
            style={{
              color: tab === t.id ? 'var(--text)' : 'var(--text-2)',
              fontWeight: tab === t.id ? 600 : 500,
              position: 'relative',
            }}
          >
            {t.label}
            {tab === t.id && (
              <motion.span
                layoutId="anaTabUnderline"
                className={styles.tabUnderline}
                transition={{ type: 'spring', stiffness: 500, damping: 40 }}
              />
            )}
          </button>
        ))}
      </section>

      <AnimatePresence mode="popLayout" custom={dir} initial={false}>
        <motion.div
          key={tab}
          custom={dir}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          {tab === 'cats' && <Categories />}
          {tab === 'trends' && <Trends />}
          {tab === 'anom' && <Anomalies />}
          {tab === 'forecast' && <Forecast />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Categories() {
  return (
    <div className={styles.catsGrid}>
      <div className={styles.donutWrap}>
        <svg width="240" height="240" viewBox="0 0 180 180">
          {DONUT_SEGMENTS.map((s, i) => (
            <circle
              key={i}
              cx="90"
              cy="90"
              r="70"
              fill="none"
              stroke={s.color}
              strokeWidth="24"
              strokeDasharray={`${s.dash} 439.8`}
              transform={`rotate(${s.rotate} 90 90)`}
            />
          ))}
        </svg>
        <div className={styles.donutCenter}>
          <div className={styles.donutLabel}>Всего</div>
          <div className={styles.donutTotal}>{DONUT_TOTAL}</div>
        </div>
      </div>

      <Stagger className={styles.catList}>
        <div className={styles.catHeader}>
          <span style={{ width: 11 }} />
          <span style={{ flex: 1 }}>Категория</span>
          <span style={{ width: 74, textAlign: 'right' }}>Сумма</span>
          <span style={{ width: 42, textAlign: 'right' }}>Доля</span>
          <span style={{ width: 60, textAlign: 'right' }}>К июню</span>
        </div>
        {ANALYTICS_CATEGORIES.map((c) => (
          <Rise
            key={c.name}
            className={styles.catRow}
            style={c.highlight ? { background: 'rgba(201,168,212,0.08)' } : undefined}
          >
            <span className={styles.catSwatch} style={{ background: c.swatch }} />
            <span className={styles.catName}>{c.name}</span>
            <span className={`mono ${styles.catAmount}`}>{c.amount}</span>
            <span className={`mono ${styles.catShare}`}>{c.share}</span>
            <span className={`mono ${styles.catDelta}`} style={{ color: c.deltaColor }}>
              {c.delta}
            </span>
          </Rise>
        ))}
      </Stagger>
    </div>
  );
}

function Trends() {
  const [food, setFood] = useState(true);
  const [cafe, setCafe] = useState(true);
  const [transport, setTransport] = useState(false);

  const lineStyle = (on: boolean) => ({ opacity: on ? 1 : 0.07, transition: 'opacity .25s' });

  return (
    <div>
      <div className={styles.trendChips}>
        <TrendChip on={food} color="#8a6a2e" bg="rgba(242,197,124,0.28)" swatch="#f2c57c" label="Продукты" onClick={() => setFood((v) => !v)} />
        <TrendChip on={cafe} color="#7a5a86" bg="rgba(201,168,212,0.28)" swatch="#c9a8d4" label="Кафе" onClick={() => setCafe((v) => !v)} />
        <TrendChip
          on={transport}
          color="#4f7355"
          bg="rgba(168,196,162,0.30)"
          swatch="#a8c4a2"
          swatchHidden={!transport}
          label={transport ? 'Транспорт' : '+ Транспорт'}
          onClick={() => setTransport((v) => !v)}
        />
      </div>
      <div className={`card ${styles.chartCard}`}>
        <svg width="100%" viewBox="0 0 640 280" preserveAspectRatio="none" style={{ display: 'block' }}>
          {TREND_GRID.map((y) => (
            <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="#f0ede8" strokeWidth="1" />
          ))}
          <polyline style={lineStyle(transport)} fill="none" stroke={TREND_LINES.transport.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points={TREND_LINES.transport.points} />
          <polyline style={lineStyle(food)} fill="none" stroke={TREND_LINES.food.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points={TREND_LINES.food.points} />
          <polyline style={lineStyle(cafe)} fill="none" stroke={TREND_LINES.cafe.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points={TREND_LINES.cafe.points} />
        </svg>
        <div className={styles.trendAxis}>
          {TREND_WEEKDAYS.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function TrendChip({
  on,
  color,
  bg,
  swatch,
  swatchHidden,
  label,
  onClick,
}: {
  on: boolean;
  color: string;
  bg: string;
  swatch: string;
  swatchHidden?: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={styles.trendChip}
      style={{
        background: on ? bg : 'var(--surface-muted)',
        color: on ? color : 'var(--text-3)',
        fontWeight: on ? 600 : 500,
      }}
    >
      <span
        className={styles.trendSwatch}
        style={{ background: swatch, display: swatchHidden ? 'none' : 'inline-block' }}
      />
      {label}
    </button>
  );
}

function Anomalies() {
  const [a1, setA1] = useState(true);
  const [a2, setA2] = useState(true);
  const setters = { a1: setA1, a2: setA2 };
  const visible = { a1, a2 };

  return (
    <div className={styles.anomList}>
      <AnimatePresence initial={false}>
        {ANOMALIES.map((a) => {
          if (!visible[a.id as keyof typeof visible]) return null;
          return (
            <motion.div
              key={a.id}
              className={styles.anomSlot}
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 12 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ height: { duration: 0.28, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.18 } }}
              style={{ overflow: 'hidden' }}
            >
              <div className={styles.anomCard}>
                <div className={styles.anomIcon} style={{ background: a.iconBg, color: a.iconColor }}>
                  {a.icon === 'spike' ? <SpikeIcon /> : <ClockIcon size={20} />}
                </div>
                <div className={styles.anomBody}>
                  <div className={styles.anomTitle} dangerouslySetInnerHTML={{ __html: a.title }} />
                  <div className={styles.anomMeta}>{a.meta}</div>
                </div>
                <button
                  onClick={() => setters[a.id as keyof typeof setters](false)}
                  className={styles.anomBtn}
                >
                  ок, понятно
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      <div className={styles.anomDone}>
        <div className={styles.anomIcon} style={{ background: 'rgba(107,155,124,0.16)', color: '#6b9b7c' }}>
          <CheckIcon size={20} />
        </div>
        <div className={styles.anomBody}>
          <div className={styles.anomDoneTitle}>Больше аномалий не найдено</div>
          <div className={styles.anomDoneMeta}>Ты укладываешься в свои обычные паттерны трат.</div>
        </div>
      </div>
    </div>
  );
}

function Forecast() {
  return (
    <div>
      <div className={styles.foreHead}>
        <div>
          <div className={styles.foreLabel}>Прогноз на конец месяца</div>
          <div className={styles.foreSum}>168 400 ₽</div>
        </div>
        <span className={styles.foreBadge}>в рамках среднего</span>
      </div>
      <div className={`card ${styles.chartCard}`}>
        <svg width="100%" viewBox="0 0 640 280" preserveAspectRatio="none" style={{ display: 'block' }}>
          {FORECAST_GRID.map((y) => (
            <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="#f0ede8" strokeWidth="1" />
          ))}
          <polygon fill="rgba(232,163,61,0.12)" points="380,120 460,100 540,90 640,60 640,150 540,150 460,150 380,120" />
          <polyline fill="none" stroke="#292520" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points="0,230 90,205 180,200 270,160 380,135" />
          <polyline fill="none" stroke="#e8a33d" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" strokeLinejoin="round" points="380,135 460,115 540,105 640,80" />
          <circle cx="380" cy="135" r="4.5" fill="#292520" stroke="#fafaf8" strokeWidth="2" />
        </svg>
        <div className={styles.foreLegend}>
          <span className={styles.foreLegItem}>
            <span className={styles.foreLegLine} style={{ background: '#292520' }} />
            Факт
          </span>
          <span className={styles.foreLegItem}>
            <span
              className={styles.foreLegLine}
              style={{ background: 'repeating-linear-gradient(90deg, #e8a33d 0 5px, transparent 5px 9px)' }}
            />
            Прогноз
          </span>
          <span className={styles.foreLegItem}>
            <span className={styles.foreLegBand} />
            Доверительный интервал
          </span>
        </div>
      </div>
    </div>
  );
}

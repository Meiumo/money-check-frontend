import type { Period, ScreenId } from '@/data/types';
import { ProgressBar } from '@/components/ProgressBar';
import { ArrowUpRightIcon, CheckIcon, ClockIcon, SparkleIcon } from '@/components/icons';
import {
  ACCOUNTS,
  ACCOUNTS_TOTAL,
  DASH_TXS,
  FORECAST,
  HERO_BY_PERIOD,
  INSIGHT_HTML,
  RHYTHM_AVG_LABEL,
  RHYTHM_BARS,
  UPCOMING,
  WATCH_BUDGETS,
} from '@/data/dashboard';
import { AnimatePresence, motion } from 'motion/react';
import { Rise, Stagger } from '@/anim/motion';
import styles from './Dashboard.module.css';

interface DashboardProps {
  period: Period;
  onGoto: (s: ScreenId) => void;
}

export function Dashboard({ period, onGoto }: DashboardProps) {
  const hero = HERO_BY_PERIOD[period];

  return (
    <Stagger className={styles.wrap}>
      {/* ROW 1: hero + forecast */}
      <Rise className={styles.row}>
        <div className={`card ${styles.hero}`}>
          <div className={styles.heroSpark}>
            <svg width="300" height="90" viewBox="0 0 300 90">
              <defs>
                <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e8a33d" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#e8a33d" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon
                fill="url(#spark)"
                points="0,66 25,58 50,62 75,44 100,50 125,34 150,40 175,26 200,34 225,18 250,28 275,12 300,20 300,90 0,90"
              />
              <polyline
                fill="none"
                stroke="#e8a33d"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="0,66 25,58 50,62 75,44 100,50 125,34 150,40 175,26 200,34 225,18 250,28 275,12 300,20"
              />
              <circle cx="275" cy="12" r="4" fill="#e8a33d" stroke="#fafaf8" strokeWidth="2.5" />
            </svg>
          </div>
          <div className={styles.heroInner}>
            <AnimatePresence mode="wait">
              <motion.div
                key={period}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={styles.heroEyebrow}>Вы потратили · {hero.label}</div>
                <div className={styles.heroSum}>
                  {hero.sum} <span className={styles.heroCur}>₽</span>
                </div>
                <div className={styles.heroDeltaRow}>
                  <span
                    className={styles.heroDelta}
                    style={{
                      background: hero.up ? 'rgba(214,107,92,0.12)' : 'rgba(107,155,124,0.14)',
                      color: hero.up ? '#c0574a' : '#58836a',
                    }}
                  >
                    <ArrowUpRightIcon
                      style={{ transform: hero.up ? 'none' : 'rotate(90deg)' }}
                    />
                    {hero.delta}
                  </span>
                  <span className={styles.heroPrev}>
                    к прошлому периоду · <span className="mono" style={{ color: 'var(--text-2)' }}>{hero.prev}</span>
                  </span>
                </div>
                <div className={styles.heroStats}>
                  <Stat label="Среднее / день" value={hero.avg} />
                  <Stat label="Операций" value={hero.ops} />
                  <Stat label="Крупнейший день" value={hero.big} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className={`card ${styles.forecast}`}>
          <div className={styles.foreLabel}>Прогноз на конец месяца</div>
          <div className={styles.foreSum}>{FORECAST.amount}</div>
          <span className={styles.foreBadge}>
            <CheckIcon />
            {FORECAST.badge}
          </span>
          <div className={styles.foreBottom}>
            <div className={styles.foreBar}>
              <span>{FORECAST.spent}</span>
              <span className="mono" style={{ color: 'var(--text-3)' }}>{FORECAST.pct}%</span>
            </div>
            <ProgressBar pct={FORECAST.pct} fill="var(--amber)" />
            <div className={styles.foreFree}>
              Свободно к трате{' '}
              <span className="mono" style={{ fontWeight: 600, color: 'var(--green)' }}>
                {FORECAST.free}
              </span>
            </div>
          </div>
        </div>
      </Rise>

      {/* ROW 2: rhythm + accounts */}
      <Rise className={styles.row}>
        <div className={`card ${styles.rhythm}`}>
          <div className={styles.rhythmHead}>
            <h2 className={styles.h2}>Ритм трат</h2>
            <span className={styles.rhythmAvg}>{RHYTHM_AVG_LABEL}</span>
          </div>
          <svg width="100%" viewBox="0 0 560 172" preserveAspectRatio="none" className={styles.rhythmSvg}>
            <line x1="0" y1="51" x2="560" y2="51" stroke="#e8a33d" strokeWidth="1.2" strokeDasharray="4 5" opacity="0.65" />
            <g>
              {RHYTHM_BARS.map((b, i) => (
                <rect key={i} x={b.x} y={b.y} width="11" height={b.h} rx="2.5" fill={b.fill} />
              ))}
            </g>
          </svg>
          <div className={styles.rhythmAxis}>
            <span>1 июн</span>
            <span>8</span>
            <span>15</span>
            <span>22</span>
            <span>30</span>
          </div>
          <div className={styles.rhythmLegend}>
            <LegendDot color="#e8a33d" label="Будни" />
            <LegendDot color="#f2c57c" label="Выходные" />
            <LegendDot color="#d66b5c" label="Перерасход" />
            <span className={styles.legendAvg}>
              <span className={styles.legendDash} />
              Среднее
            </span>
          </div>
        </div>

        <div className={`card ${styles.accounts}`}>
          <div className={styles.foreLabel}>Всего на счетах</div>
          <div className={styles.accTotal}>{ACCOUNTS_TOTAL}</div>
          <Stagger className={styles.accList}>
            {ACCOUNTS.map((a) => (
              <Rise key={a.id} className={styles.accRow}>
                <span
                  className={styles.accBadge}
                  style={{ background: a.badgeBg, color: a.badgeColor }}
                >
                  {a.badge}
                </span>
                <div className={styles.accMeta}>
                  <div className={styles.accName}>{a.name}</div>
                  <div className={styles.accStatus}>
                    <span className={styles.accDot} style={{ background: a.statusColor }} />
                    <span style={{ color: a.statusTextColor }}>{a.statusText}</span>
                  </div>
                </div>
                <span className={styles.accBalance}>{a.balance}</span>
              </Rise>
            ))}
          </Stagger>
        </div>
      </Rise>

      {/* ROW 3: transactions + rail */}
      <Rise className={styles.rowStart}>
        <div>
          <div className={styles.txHead}>
            <h2 className={styles.h2}>Последние транзакции</h2>
            <button onClick={() => onGoto('tx')} className={styles.linkBtn}>
              показать все <span style={{ fontSize: 15 }}>→</span>
            </button>
          </div>
          <Stagger className={`card ${styles.txList}`}>
            {DASH_TXS.map((t, i) => (
              <Rise
                key={t.id}
                className={styles.txRow}
                style={i < DASH_TXS.length - 1 ? { borderBottom: '1px solid var(--line)' } : undefined}
              >
                <span className={styles.txAvatar} style={{ background: t.avatarBg, color: t.avatarColor }}>
                  {t.avatar}
                </span>
                <div className={styles.txBody}>
                  <div className={styles.txName}>{t.name}</div>
                  <div className={styles.txMeta}>
                    <span className="mono">{t.time}</span> · {t.category}
                  </div>
                </div>
                <span className={styles.txAmount}>{t.amount}</span>
              </Rise>
            ))}
          </Stagger>
        </div>

        <div className={styles.rail}>
          <div className={styles.insight}>
            <div className={styles.insightHead}>
              <SparkleIcon />
              <span>Инсайт недели</span>
            </div>
            <p className={styles.insightText} dangerouslySetInnerHTML={{ __html: INSIGHT_HTML }} />
          </div>

          <div className={`card ${styles.railCard}`}>
            <div className={styles.railHead}>
              <h3 className={styles.h3}>Под контролем</h3>
              <button onClick={() => onGoto('budg')} className={styles.railLink}>все →</button>
            </div>
            <div className={styles.watchList}>
              {WATCH_BUDGETS.map((w) => (
                <div key={w.name}>
                  <div className={styles.watchTop}>
                    <span className={styles.watchName}>
                      <span className={styles.swatch} style={{ background: w.swatch }} />
                      {w.name}
                    </span>
                    <span className="mono" style={{ fontSize: 11.5, color: w.spentLimitColor }}>
                      {w.spentLimit}
                    </span>
                  </div>
                  <ProgressBar pct={w.pct} fill={w.barBg} height={6} />
                </div>
              ))}
            </div>
          </div>

          <div className={`card ${styles.railCard}`}>
            <h3 className={styles.h3} style={{ marginBottom: 16 }}>Скоро спишется</h3>
            <Stagger className={styles.upList}>
              {UPCOMING.map((u) => (
                <Rise key={u.name} className={styles.upRow}>
                  <span className={styles.upIcon} style={{ background: u.iconBg, color: u.iconColor }}>
                    <ClockIcon />
                  </span>
                  <div className={styles.upBody}>
                    <div className={styles.upName}>{u.name}</div>
                    <div className={styles.upDate}>{u.date}</div>
                  </div>
                  <span className={styles.upAmount}>{u.amount}</span>
                </Rise>
              ))}
            </Stagger>
          </div>
        </div>
      </Rise>
    </Stagger>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className={styles.statLabel}>{label}</div>
      <div className={styles.statValue}>{value}</div>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className={styles.legendItem}>
      <span className={styles.legendSwatch} style={{ background: color }} />
      {label}
    </span>
  );
}

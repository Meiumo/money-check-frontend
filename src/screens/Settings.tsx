import { useState } from 'react';
import { Toggle } from '@/components/Toggle';
import { CopyIcon, DownloadIcon, RefreshIcon } from '@/components/icons';
import {
  BANK_CARDS,
  BOT_TOKEN,
  BOT_TOKEN_MASKED,
  CHAT_ID,
  DATA_META,
  INITIAL_LOGS,
  LAST_ALERT,
  SYNC_INTERVALS,
  THRESHOLDS,
  WEEKLY_OPTIONS,
} from '@/data/settings';
import { AnimatePresence, motion } from 'motion/react';
import type { LogEntry } from '@/data/types';
import { EASE_OUT, riseItem } from '@/anim/variants';
import { Stagger } from '@/anim/motion';
import { SegGroup } from '@/components/SegGroup';
import styles from './Settings.module.css';

type DangerKey = 'banks' | 'history';

export function Settings() {
  // banks + 2FA
  const [tTime, setTTime] = useState('сегодня, 03:14');
  const [sTime, setSTime] = useState('сегодня, 02:58');
  const [alfaOk, setAlfaOk] = useState(false);
  const [twofaOpen, setTwofaOpen] = useState(false);
  const [twofaVal, setTwofaVal] = useState('');

  // telegram
  const [tokenShown, setTokenShown] = useState(false);
  const [copied, setCopied] = useState(false);
  const [testSent, setTestSent] = useState(false);

  // notifications
  const [thr, setThr] = useState<Record<number, boolean>>({ 50: false, 80: true, 90: true, 100: true });
  const [tgAlerts, setTgAlerts] = useState(true);
  const [tgAnoms, setTgAnoms] = useState(true);
  const [weekly, setWeekly] = useState(false);
  const [weeklyIdx, setWeeklyIdx] = useState(0);
  const [fwd2fa, setFwd2fa] = useState(true);

  // sync + data + theme + danger
  const [syncInt, setSyncInt] = useState('1ч');
  const [backup, setBackup] = useState(true);
  const [csvDone, setCsvDone] = useState(false);
  const [jsonDone, setJsonDone] = useState(false);
  const [darkNote, setDarkNote] = useState(false);
  const [dangerArm, setDangerArm] = useState<DangerKey | null>(null);
  const [dangerDone, setDangerDone] = useState<DangerKey | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);

  const addLog = (text: string, color: string) => {
    const time = new Date().toTimeString().slice(0, 5);
    setLogs((prev) => [{ time, text, color }, ...prev].slice(0, 6));
  };

  const flash = (setter: (v: boolean) => void, ms = 1600) => {
    setter(true);
    setTimeout(() => setter(false), ms);
  };

  const confirmTwofa = () => {
    if (twofaVal.trim().length >= 4) {
      setAlfaOk(true);
      setTwofaOpen(false);
      addLog('alfa: 2FA ok, 4 новых операции', '#6b9b7c');
    }
  };

  const danger = (k: DangerKey) => {
    if (dangerArm === k) {
      setDangerArm(null);
      setDangerDone(k);
      setTimeout(() => setDangerDone(null), 2200);
    } else {
      setDangerArm(k);
    }
  };

  const dangerLabel = (k: DangerKey, base: string) =>
    dangerDone === k ? 'Готово ✓ (демо)' : dangerArm === k ? 'Точно? Нажми ещё раз' : base;

  return (
    <div className={styles.grid}>
      {/* LEFT */}
      <Stagger className={styles.col}>
        {/* Banks */}
        <motion.section variants={riseItem} className={`card ${styles.section}`}>
          <div className={styles.sectionHead}>
            <h2 className={styles.h2}>Банки и подключения</h2>
            <button className={styles.softBtn}>+ подключить</button>
          </div>
          <p className={styles.subtle}>Парсеры выписок · VPN-туннель homelab</p>
          <div className={styles.bankList}>
            {/* T-Bank */}
            <div className={styles.bankRow}>
              <BankBadge card={BANK_CARDS[0]} />
              <div className={styles.bankMeta}>
                <div className={styles.bankName}>Т-Банк</div>
                <div className={styles.bankStatus}>
                  <span className={styles.bankDot} style={{ background: 'var(--green)' }} />
                  <span>обновлён {tTime}</span>
                </div>
              </div>
              <span className={styles.bankMask}>{BANK_CARDS[0].mask}</span>
              <button
                onClick={() => {
                  setTTime('только что');
                  addLog('t-bank: ручное обновление ok', '#6b9b7c');
                }}
                className={styles.iconBtn}
                aria-label="Обновить"
              >
                <RefreshIcon />
              </button>
            </div>

            {/* Alfa + 2FA */}
            <div className={styles.bankBlock}>
              <div className={styles.bankRow} style={{ borderTop: 'none', paddingTop: 0 }}>
                <BankBadge card={BANK_CARDS[1]} />
                <div className={styles.bankMeta}>
                  <div className={styles.bankName}>Альфа-Банк</div>
                  <div className={styles.bankStatus}>
                    <span
                      className={styles.bankDot}
                      style={{ background: alfaOk ? 'var(--green)' : 'var(--amber)' }}
                    />
                    <span style={{ color: alfaOk ? 'var(--text-3)' : 'var(--amber-dark)' }}>
                      {alfaOk ? 'обновлён только что' : 'ждёт код 2FA из Telegram'}
                    </span>
                  </div>
                </div>
                <span className={styles.bankMask}>{BANK_CARDS[1].mask}</span>
                {!alfaOk ? (
                  <button onClick={() => setTwofaOpen((v) => !v)} className={styles.codeBtn}>
                    ввести код
                  </button>
                ) : (
                  <span className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--green)' }}>✓</span>
                )}
              </div>
              <AnimatePresence initial={false}>
                {twofaOpen && (
                  <motion.div
                    className={styles.twofaRow}
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                    style={{ overflow: 'hidden' }}
                  >
                    <input
                      value={twofaVal}
                      onChange={(e) => setTwofaVal(e.target.value)}
                      placeholder="код из Telegram"
                      className={styles.twofaInput}
                    />
                    <button onClick={confirmTwofa} className={styles.twofaConfirm}>
                      подтвердить
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Sber */}
            <div className={styles.bankRow}>
              <BankBadge card={BANK_CARDS[2]} />
              <div className={styles.bankMeta}>
                <div className={styles.bankName}>Сбербанк</div>
                <div className={styles.bankStatus}>
                  <span className={styles.bankDot} style={{ background: 'var(--green)' }} />
                  <span>обновлён {sTime}</span>
                </div>
              </div>
              <span className={styles.bankMask}>{BANK_CARDS[2].mask}</span>
              <button
                onClick={() => {
                  setSTime('только что');
                  addLog('sber: ручное обновление ok', '#6b9b7c');
                }}
                className={styles.iconBtn}
                aria-label="Обновить"
              >
                <RefreshIcon />
              </button>
            </div>
          </div>
        </motion.section>

        {/* Telegram */}
        <motion.section variants={riseItem} className={`card ${styles.section}`}>
          <div className={styles.tgHead}>
            <h2 className={styles.h2}>Telegram-бот</h2>
            <span className={styles.connected}>
              <span className={styles.connDot} />
              подключён
            </span>
          </div>
          <p className={styles.subtle}>Алерты по лимитам, аномалии и коды 2FA</p>
          <div className={styles.tgBody}>
            <div>
              <div className={styles.fieldLabel}>Bot token</div>
              <div className={styles.tokenRow}>
                <span className={styles.tokenText}>{tokenShown ? BOT_TOKEN : BOT_TOKEN_MASKED}</span>
                <button onClick={() => setTokenShown((v) => !v)} className={styles.tokenBtn}>
                  {tokenShown ? 'скрыть' : 'показать'}
                </button>
                <button
                  onClick={() => {
                    try {
                      navigator.clipboard.writeText(BOT_TOKEN);
                    } catch {
                      /* clipboard may be blocked in some contexts */
                    }
                    flash(setCopied);
                  }}
                  className={styles.copyBtn}
                  aria-label="Копировать"
                >
                  <CopyIcon />
                </button>
                {copied && <span className="mono" style={{ fontSize: 11, fontWeight: 600, color: 'var(--green)' }}>✓</span>}
              </div>
            </div>
            <div className={styles.tgTwoCol}>
              <div>
                <div className={styles.fieldLabel}>Chat ID</div>
                <div className={styles.readonly}>{CHAT_ID}</div>
              </div>
              <div>
                <div className={styles.fieldLabel}>Последний алерт</div>
                <div className={styles.readonly}>{LAST_ALERT}</div>
              </div>
            </div>
            <button
              onClick={() => {
                if (!testSent) {
                  addLog('tg: тестовое сообщение доставлено', '#6b9b7c');
                  flash(setTestSent, 2000);
                }
              }}
              className={styles.testBtn}
              style={{ background: testSent ? 'var(--green)' : 'var(--amber)' }}
            >
              {testSent ? 'отправлено ✓' : 'отправить тестовое сообщение'}
            </button>
          </div>
        </motion.section>

        {/* Notifications */}
        <motion.section variants={riseItem} className={`card ${styles.section}`}>
          <h2 className={styles.h2} style={{ marginBottom: 18 }}>Уведомления</h2>
          <div className={styles.notifList}>
            <div className={styles.notifBlock}>
              <div className={styles.rowBetween}>
                <span>
                  <span className={styles.notifName}>Алерты по лимитам</span>
                  <span className={styles.notifSub}>Порог срабатывания</span>
                </span>
                <Toggle on={tgAlerts} onToggle={() => setTgAlerts((v) => !v)} />
              </div>
              <div className={styles.thrRow}>
                {THRESHOLDS.map((k) => {
                  const on = thr[k];
                  const red = k === 100;
                  return (
                    <button
                      key={k}
                      onClick={() => setThr((s) => ({ ...s, [k]: !s[k] }))}
                      className={styles.thrBtn}
                      style={{
                        border: `1px solid ${on ? (red ? '#d66b5c' : '#e8a33d') : '#f0ede8'}`,
                        background: on ? (red ? 'rgba(214,107,92,0.12)' : 'rgba(245,217,168,0.35)') : '#fbf9f6',
                        color: on ? (red ? '#c0574a' : '#8a6a2e') : '#a8a196',
                      }}
                    >
                      {k}%
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.rowBetween} style={{ padding: '14px 0', borderTop: '1px solid var(--line)' }}>
              <span>
                <span className={styles.notifName}>Аномальные траты</span>
                <span className={styles.notifSub}>Сразу, как обнаружены</span>
              </span>
              <Toggle on={tgAnoms} onToggle={() => setTgAnoms((v) => !v)} />
            </div>

            <div className={styles.rowBetween} style={{ padding: '14px 0', borderTop: '1px solid var(--line)' }}>
              <span>
                <span className={styles.notifName}>Еженедельная сводка</span>
                <span className={styles.notifSub}>{WEEKLY_OPTIONS[weeklyIdx]}</span>
              </span>
              <span className={styles.weeklyCtrl}>
                <button
                  onClick={() => {
                    setWeeklyIdx((i) => (i + 1) % WEEKLY_OPTIONS.length);
                    setWeekly(true);
                  }}
                  className={styles.smallGhost}
                >
                  изменить
                </button>
                <Toggle on={weekly} onToggle={() => setWeekly((v) => !v)} />
              </span>
            </div>

            <div className={styles.rowBetween} style={{ padding: '14px 0 2px', borderTop: '1px solid var(--line)' }}>
              <span>
                <span className={styles.notifName}>Коды 2FA от банков</span>
                <span className={styles.notifSub}>Пересылать запросы в чат</span>
              </span>
              <Toggle on={fwd2fa} onToggle={() => setFwd2fa((v) => !v)} />
            </div>
          </div>
        </motion.section>
      </Stagger>

      {/* RIGHT */}
      <Stagger className={styles.col}>
        {/* Sync */}
        <motion.section variants={riseItem} className={`card ${styles.section}`}>
          <h2 className={styles.h2} style={{ marginBottom: 16 }}>Синхронизация</h2>
          <div className={styles.fieldLabel}>Интервал опроса</div>
          <SegGroup
            options={SYNC_INTERVALS.map((k) => ({ value: k, label: k }))}
            value={syncInt}
            onSelect={setSyncInt}
            className={styles.thrRow}
            itemClassName={styles.siBtn}
            gap={6}
            indicatorStyle={{ background: 'rgba(245, 217, 168, 0.9)', border: '1px solid var(--amber)', borderRadius: 'var(--r-pill)', boxShadow: '0 1px 4px rgba(232,163,61,0.25)' }}
            activeStyle={{ color: 'var(--amber-deep)' }}
          />
          <div style={{ height: 18 }} />
          <div className={styles.rowBetween} style={{ padding: '12px 0', borderTop: '1px solid var(--line)' }}>
            <span className={styles.vpnName}>VPN-туннель homelab</span>
            <span className={styles.vpnStatus}>
              <span className={styles.vpnDot} />
              активен · 34 мс
            </span>
          </div>
          <div style={{ padding: '12px 0 0', borderTop: '1px solid var(--line)' }}>
            <div className={styles.fieldLabel}>Журнал</div>
            <div className={styles.logBox}>
              {logs.map((l, i) => (
                <span key={i} className={styles.logLine}>
                  <span style={{ color: l.color }}>{l.time}</span> {l.text}
                </span>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Data */}
        <motion.section variants={riseItem} className={`card ${styles.section}`}>
          <h2 className={styles.h2} style={{ marginBottom: 4 }}>Данные</h2>
          <p className={styles.subtle} style={{ marginBottom: 16 }} dangerouslySetInnerHTML={{ __html: DATA_META.replace('24,6 МБ', '<span class="mono">24,6 МБ</span>') }} />
          <div className={styles.exportRow}>
            <button onClick={() => flash(setCsvDone)} className={styles.exportBtn}>
              <DownloadIcon />
              {csvDone ? 'готово ✓' : 'CSV'}
            </button>
            <button onClick={() => flash(setJsonDone)} className={styles.exportBtn}>
              <DownloadIcon />
              {jsonDone ? 'готово ✓' : 'JSON'}
            </button>
          </div>
          <div className={styles.rowBetween} style={{ padding: '12px 0 2px', borderTop: '1px solid var(--line)' }}>
            <span>
              <span className={styles.vpnName}>Автобэкап на NAS</span>
              <span className={styles.notifSub}>каждую ночь, 04:00</span>
            </span>
            <Toggle on={backup} onToggle={() => setBackup((v) => !v)} />
          </div>
        </motion.section>

        {/* Theme */}
        <motion.section variants={riseItem} className={`card ${styles.section}`}>
          <h2 className={styles.h2} style={{ marginBottom: 14 }}>Тема</h2>
          <div className={styles.themeRow}>
            <button className={`${styles.themeBtn} ${styles.themeActive}`}>
              Светлая
              <span className={styles.themeSub}>активна</span>
            </button>
            <button onClick={() => flash(setDarkNote, 1800)} className={styles.themeBtn}>
              Тёмная
              <span className={styles.themeSub} style={{ color: '#c9c3b8' }}>
                {darkNote ? 'в разработке' : 'скоро'}
              </span>
            </button>
          </div>
        </motion.section>

        {/* Danger */}
        <motion.section variants={riseItem} className={styles.danger}>
          <h2 className={styles.dangerTitle}>Опасная зона</h2>
          <div className={styles.dangerList}>
            <DangerBtn
              armed={dangerArm === 'banks'}
              label={dangerLabel('banks', 'Отвязать все банки')}
              onClick={() => danger('banks')}
            />
            <DangerBtn
              armed={dangerArm === 'history'}
              label={dangerLabel('history', 'Удалить историю операций')}
              onClick={() => danger('history')}
            />
          </div>
        </motion.section>
      </Stagger>
    </div>
  );
}

function BankBadge({ card }: { card: (typeof BANK_CARDS)[number] }) {
  return (
    <span className={styles.bankBadge} style={{ background: card.badgeBg, color: card.badgeColor }}>
      {card.badge}
    </span>
  );
}

function DangerBtn({ armed, label, onClick }: { armed: boolean; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={styles.dangerBtn}
      style={{
        border: `1px solid ${armed ? '#d66b5c' : '#f3e0d8'}`,
        background: armed ? 'rgba(214,107,92,0.12)' : 'none',
      }}
    >
      {label}
    </button>
  );
}

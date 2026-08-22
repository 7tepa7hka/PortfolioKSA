import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAdminAuth } from './AdminAuthContext';
import VisitorTimeline from './VisitorTimeline';
import styles from './Admin.module.css';

function startOf(unit) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  if (unit === 'week') d.setDate(d.getDate() - d.getDay());
  if (unit === 'month') d.setDate(1);
  return d;
}

export default function AdminDashboard() {
  const { signOut } = useAdminAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    const { data } = await supabase
      .from('sessions')
      .select('*, telegram_identities!sessions_telegram_identity_fk(telegram_id, username, first_name, last_name, photo_url)')
      .order('last_seen', { ascending: false })
      .limit(200);
    setSessions(data ?? []);
    setLoading(false);
  }

  const totalVisits = sessions.reduce((sum, s) => sum + s.visits_count, 0);
  const uniqueVisitors = sessions.length;
  const today = sessions.filter((s) => new Date(s.last_seen) >= startOf('day')).length;
  const thisWeek = sessions.filter((s) => new Date(s.last_seen) >= startOf('week')).length;
  const thisMonth = sessions.filter((s) => new Date(s.last_seen) >= startOf('month')).length;
  const telegramUsers = sessions.filter((s) => s.telegram_identity_id).length;

  const stats = [
    { label: 'Total visits', value: totalVisits },
    { label: 'Unique visitors', value: uniqueVisitors },
    { label: 'Today', value: today },
    { label: 'This week', value: thisWeek },
    { label: 'This month', value: thisMonth },
    { label: 'Telegram users', value: telegramUsers },
  ];

  return (
    <div className={styles.dashboard}>
      <header className={styles.dashHeader}>
        <span className={styles.authMark}>S. admin</span>
        <button type="button" className={styles.logoutBtn} onClick={signOut}>
          выйти
        </button>
      </header>

      <div className={styles.statsGrid}>
        {stats.map((s) => (
          <div key={s.label} className={styles.statCard}>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      <h2 className={styles.sectionTitle}>Последние посетители</h2>

      {loading ? (
        <p className={styles.dim}>загружаю…</p>
      ) : sessions.length === 0 ? (
        <p className={styles.dim}>Пока пусто — жди первых визитов.</p>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th></th>
                <th>Кто</th>
                <th>Страна</th>
                <th>Устройство</th>
                <th>Браузер</th>
                <th>Первый визит</th>
                <th>Последний визит</th>
                <th>Визитов</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((s) => {
                const tg = s.telegram_identities;
                return (
                  <tr key={s.id} className={styles.row} onClick={() => setSelected(s)}>
                    <td>
                      {tg?.photo_url ? (
                        <img src={tg.photo_url} alt="" className={styles.avatar} />
                      ) : (
                        <div className={styles.avatarPlaceholder} />
                      )}
                    </td>
                    <td>
                      {tg ? (
                        <span>
                          {tg.username ? `@${tg.username}` : `${tg.first_name ?? ''} ${tg.last_name ?? ''}`}
                        </span>
                      ) : (
                        <span className={styles.dim}>anonymous</span>
                      )}
                    </td>
                    <td>{s.country ?? '—'}</td>
                    <td>{s.device ?? '—'} / {s.os ?? '—'}</td>
                    <td>{s.browser ?? '—'}</td>
                    <td>{new Date(s.first_seen).toLocaleString('ru-RU')}</td>
                    <td>{new Date(s.last_seen).toLocaleString('ru-RU')}</td>
                    <td>{s.visits_count}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {selected && <VisitorTimeline session={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

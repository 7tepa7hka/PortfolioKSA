import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';
import styles from './Admin.module.css';

const EVENT_LABELS = {
  page_view: 'Открыл сайт',
  section_view: 'Смотрел секцию',
  scroll_25: 'Проскроллил 25%',
  scroll_50: 'Проскроллил 50%',
  scroll_75: 'Проскроллил 75%',
  scroll_100: 'Проскроллил до конца',
  project_click: 'Открыл проект',
  telegram_click: 'Нажал Telegram',
  github_click: 'Нажал GitHub',
  instagram_click: 'Нажал Instagram',
  phone_click: 'Нажал телефон',
  session_duration: 'Провёл на сайте',
};

export default function VisitorTimeline({ session, onClose }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const tg = session.telegram_identities;

  useEffect(() => {
    supabase
      .from('events')
      .select('*')
      .eq('session_id', session.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setEvents(data ?? []);
        setLoading(false);
      });
  }, [session.id]);

  return (
    <AnimatePresence>
      <motion.div
        className={styles.drawerBackdrop}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className={styles.drawer}
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 260 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button type="button" className={styles.drawerClose} onClick={onClose}>×</button>

          <div className={styles.drawerHead}>
            {tg?.photo_url ? (
              <img src={tg.photo_url} alt="" className={styles.avatarLg} />
            ) : (
              <div className={styles.avatarLgPlaceholder} />
            )}
            <div>
              <h3 className={styles.drawerName}>
                {tg ? (tg.username ? `@${tg.username}` : `${tg.first_name ?? ''} ${tg.last_name ?? ''}`) : 'Anonymous'}
              </h3>
              <p className={styles.dim}>{session.id}</p>
            </div>
          </div>

          <dl className={styles.metaGrid}>
            <div><dt>Страна</dt><dd>{session.country ?? '—'}</dd></div>
            <div><dt>Устройство</dt><dd>{session.device ?? '—'}</dd></div>
            <div><dt>ОС</dt><dd>{session.os ?? '—'}</dd></div>
            <div><dt>Браузер</dt><dd>{session.browser ?? '—'}</dd></div>
            <div><dt>Referrer</dt><dd>{session.referrer ?? 'direct'}</dd></div>
            <div><dt>UTM</dt><dd>{session.utm_source ?? '—'}</dd></div>
            <div><dt>Визитов</dt><dd>{session.visits_count}</dd></div>
            <div><dt>Первый визит</dt><dd>{new Date(session.first_seen).toLocaleString('ru-RU')}</dd></div>
          </dl>

          <h4 className={styles.timelineTitle}>Timeline</h4>
          {loading ? (
            <p className={styles.dim}>загружаю…</p>
          ) : events.length === 0 ? (
            <p className={styles.dim}>Событий пока нет.</p>
          ) : (
            <ul className={styles.timeline}>
              {events.map((e) => (
                <li key={e.id} className={styles.timelineItem}>
                  <span className={styles.timelineDot} />
                  <div>
                    <p className={styles.timelineLabel}>
                      {EVENT_LABELS[e.type] ?? e.type}
                      {e.type === 'section_view' && e.payload?.section ? ` · ${e.payload.section}` : ''}
                      {e.type === 'project_click' && e.payload?.project ? ` · ${e.payload.project}` : ''}
                      {e.type === 'session_duration' && typeof e.payload?.seconds === 'number' ? ` · ${e.payload.seconds}с` : ''}
                    </p>
                    <p className={styles.timelineTime}>{new Date(e.created_at).toLocaleString('ru-RU')}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

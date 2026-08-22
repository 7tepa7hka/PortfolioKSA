import { AdminAuthProvider, useAdminAuth } from './AdminAuthContext';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import styles from './Admin.module.css';

function Gate() {
  const { session, isAdmin, loading } = useAdminAuth();

  if (loading) {
    return (
      <div className={styles.authWrap}>
        <p className={styles.dim}>загружаю…</p>
      </div>
    );
  }

  if (!session) return <AdminLogin />;

  if (!isAdmin) {
    return (
      <div className={styles.authWrap}>
        <div className={styles.authCard}>
          <h1 className={styles.authTitle}>Доступ закрыт</h1>
          <p className={styles.authNote}>
            Этот аккаунт не в списке admins. Добавь его user_id в таблицу{' '}
            <code>admins</code> через Supabase SQL Editor.
          </p>
        </div>
      </div>
    );
  }

  return <AdminDashboard />;
}

export default function AdminApp() {
  return (
    <AdminAuthProvider>
      <div className={styles.root}>
        <Gate />
      </div>
    </AdminAuthProvider>
  );
}

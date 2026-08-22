import { useState } from 'react';
import { useAdminAuth } from './AdminAuthContext';
import { supabaseReady } from '../lib/supabase';
import styles from './Admin.module.css';

export default function AdminLogin() {
  const { signIn } = useAdminAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error } = await signIn(email, password);
    if (error) setError(error);
    setBusy(false);
  }

  if (!supabaseReady) {
    return (
      <div className={styles.authWrap}>
        <div className={styles.authCard}>
          <h1 className={styles.authTitle}>Supabase не настроен</h1>
          <p className={styles.authNote}>
            Добавь <code>VITE_SUPABASE_URL</code> и <code>VITE_SUPABASE_ANON_KEY</code> в{' '}
            <code>.env</code>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.authWrap}>
      <form className={styles.authCard} onSubmit={handleSubmit}>
        <span className={styles.authMark}>S.</span>
        <h1 className={styles.authTitle}>Вход</h1>
        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={styles.authInput}
          autoComplete="username"
          required
        />
        <input
          type="password"
          placeholder="пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={styles.authInput}
          autoComplete="current-password"
          required
        />
        {error && <p className={styles.authError}>{error}</p>}
        <button type="submit" className={styles.authSubmit} disabled={busy}>
          {busy ? 'входим…' : 'Войти'}
        </button>
      </form>
    </div>
  );
}

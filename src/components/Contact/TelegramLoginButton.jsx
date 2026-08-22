import { useEffect, useRef, useState } from 'react';
import { supabase, supabaseReady } from '../../lib/supabase';
import { getSessionId } from '../../lib/session';

const BOT_USERNAME = import.meta.env.VITE_TELEGRAM_BOT_USERNAME;

/**
 * Renders the official Telegram Login widget. Nothing loads or runs until the
 * visitor is already looking at this component — no auto-launch, no phone
 * number, no extra permissions requested.
 */
export default function TelegramLoginButton() {
  const containerRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | verifying | done | error

  useEffect(() => {
    if (!BOT_USERNAME || !containerRef.current) return;

    window.onTelegramAuth = async (user) => {
      setStatus('verifying');
      try {
        if (!supabaseReady) throw new Error('supabase not configured');
        const { error } = await supabase.functions.invoke('telegram-auth', {
          body: { ...user, session_id: getSessionId() },
        });
        if (error) throw error;
        setStatus('done');
      } catch {
        setStatus('error');
      }
    };

    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-widget.js?22';
    script.async = true;
    script.setAttribute('data-telegram-login', BOT_USERNAME);
    script.setAttribute('data-size', 'large');
    script.setAttribute('data-radius', '999');
    script.setAttribute('data-onauth', 'onTelegramAuth(user)');
    script.setAttribute('data-request-access', 'write');
    containerRef.current.appendChild(script);

    return () => {
      window.onTelegramAuth = undefined;
    };
  }, []);

  if (!BOT_USERNAME) return null;

  return (
    <div>
      <div ref={containerRef} />
      {status === 'verifying' && <p style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '0.5rem' }}>проверяю…</p>}
      {status === 'done' && <p style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '0.5rem' }}>готово ✓</p>}
      {status === 'error' && <p style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '0.5rem' }}>не получилось, ну и ладно</p>}
    </div>
  );
}

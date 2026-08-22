// Supabase Edge Function: telegram-auth
// Verifies the Telegram Login Widget payload using the official hash-check
// scheme (https://core.telegram.org/widgets/login#checking-authorization),
// then links the Telegram identity to the visitor's anonymous session.
//
// Deploy: supabase functions deploy telegram-auth
// Secrets needed (set once):
//   supabase secrets set TELEGRAM_BOT_TOKEN=123456:ABC-your-bot-token
// (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are injected automatically.)

import { createClient } from 'jsr:@supabase/supabase-js@2';

interface TelegramAuthPayload {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date: number;
  hash: string;
  session_id: string; // the visitor's anonymous session uuid, sent by the frontend
}

async function hmacSha256(key: ArrayBuffer, data: string) {
  const cryptoKey = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', cryptoKey, new TextEncoder().encode(data));
  return new Uint8Array(sig);
}

async function sha256(data: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data));
  return new Uint8Array(digest);
}

function toHex(bytes: Uint8Array) {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async (req) => {
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  };

  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });

  try {
    const payload = (await req.json()) as TelegramAuthPayload;
    const botToken = Deno.env.get('TELEGRAM_BOT_TOKEN');
    if (!botToken) throw new Error('TELEGRAM_BOT_TOKEN is not set');

    // 1. Rebuild the data-check-string per Telegram's spec.
    const { hash, session_id, ...rest } = payload;
    const checkString = Object.entries(rest)
      .filter(([, v]) => v !== undefined && v !== null)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}=${v}`)
      .join('\n');

    // 2. secret_key = SHA256(bot_token), then HMAC-SHA256(check_string, secret_key).
    const secretKey = await sha256(botToken);
    const expectedHash = toHex(await hmacSha256(secretKey.buffer as ArrayBuffer, checkString));

    if (expectedHash !== hash) {
      return new Response(JSON.stringify({ error: 'invalid hash' }), { status: 401, headers: cors });
    }

    // 3. auth_date freshness check (reject anything older than 24h).
    const ageSeconds = Math.floor(Date.now() / 1000) - payload.auth_date;
    if (ageSeconds > 60 * 60 * 24) {
      return new Response(JSON.stringify({ error: 'stale auth' }), { status: 401, headers: cors });
    }

    // 4. Upsert the identity and link it to the session, using the service role
    //    (bypasses RLS — this is the one place allowed to write here).
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const { data: identity, error: upsertError } = await supabase
      .from('telegram_identities')
      .upsert(
        {
          telegram_id: payload.id,
          username: payload.username ?? null,
          first_name: payload.first_name ?? null,
          last_name: payload.last_name ?? null,
          photo_url: payload.photo_url ?? null,
          session_id,
        },
        { onConflict: 'telegram_id' },
      )
      .select()
      .single();

    if (upsertError) throw upsertError;

    await supabase
      .from('sessions')
      .update({ telegram_identity_id: identity.id })
      .eq('id', session_id);

    return new Response(JSON.stringify({ ok: true }), {
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 400,
      headers: cors,
    });
  }
});

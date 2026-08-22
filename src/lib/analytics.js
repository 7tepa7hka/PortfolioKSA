import { supabase, supabaseReady } from './supabase';
import { getSessionId, isReturningVisitor, parseUserAgent, getUtmParams, getCountry } from './session';

let initialized = false;
let sessionStart = 0;

/**
 * Call once on app mount. Creates or updates the visitor's session row.
 * Never throws — analytics failures must never break the site itself.
 */
export async function initSession() {
  if (initialized || !supabaseReady) return;
  initialized = true;
  sessionStart = Date.now();

  // IMPORTANT: check "returning" BEFORE getSessionId() creates/touches localStorage.
  const returning = isReturningVisitor();
  const id = getSessionId();
  const { device, os, browser } = parseUserAgent(navigator.userAgent);
  const utm = getUtmParams();
  const referrer = document.referrer || null;

  try {
    if (returning) {
      const { data } = await supabase
        .from('sessions')
        .select('visits_count')
        .eq('id', id)
        .maybeSingle();

      await supabase
        .from('sessions')
        .update({
          last_seen: new Date().toISOString(),
          visits_count: (data?.visits_count ?? 1) + 1,
        })
        .eq('id', id);
    } else {
      await supabase.from('sessions').insert({
        id,
        device,
        os,
        browser,
        referrer,
        ...utm,
      });
    }

    getCountry().then((country) => {
      if (country) supabase.from('sessions').update({ country }).eq('id', id);
    });
  } catch {
    // swallow — analytics is best-effort
  }

  trackEvent('page_view');

  window.addEventListener('beforeunload', () => {
    const duration = Math.round((Date.now() - sessionStart) / 1000);
    trackEvent('session_duration', { seconds: duration });
  });
}

export async function trackEvent(type, payload = {}) {
  if (!supabaseReady) return;
  try {
    const session_id = getSessionId();
    await supabase.from('events').insert({ session_id, type, payload });
  } catch {
    // swallow — analytics is best-effort
  }
}

const seenSections = new Set();
export function trackSectionView(sectionId) {
  if (!sectionId || seenSections.has(sectionId)) return;
  seenSections.add(sectionId);
  trackEvent('section_view', { section: sectionId });
}

const seenDepths = new Set();
export function trackScrollDepth(depth) {
  if (seenDepths.has(depth)) return;
  seenDepths.add(depth);
  trackEvent(`scroll_${depth}`);
}

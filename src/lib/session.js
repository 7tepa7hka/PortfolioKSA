const SESSION_KEY = 'sultan_session_id';

/** Returns the visitor's persistent anonymous session id, creating one on first visit. */
export function getSessionId() {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export function isReturningVisitor() {
  return Boolean(localStorage.getItem(SESSION_KEY));
}

/** Minimal, dependency-free UA parsing — good enough for analytics, not a fingerprinting tool. */
export function parseUserAgent(ua) {
  const isMobile = /Mobi|Android/i.test(ua) && !/iPad/i.test(ua);
  const isTablet = /iPad|Tablet/i.test(ua);
  const device = isTablet ? 'tablet' : isMobile ? 'mobile' : 'desktop';

  let os = 'Unknown';
  if (/Windows/i.test(ua)) os = 'Windows';
  else if (/Mac OS X/i.test(ua)) os = 'macOS';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let browser = 'Unknown';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/OPR\//i.test(ua)) browser = 'Opera';
  else if (/Chrome\//i.test(ua)) browser = 'Chrome';
  else if (/Safari\//i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';

  return { device, os, browser };
}

export function getUtmParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') ?? null,
    utm_medium: params.get('utm_medium') ?? null,
    utm_campaign: params.get('utm_campaign') ?? null,
  };
}

/** Best-effort country lookup via a free IP geolocation API. Fails silently. */
export async function getCountry() {
  try {
    const res = await fetch('https://ipapi.co/json/');
    if (!res.ok) return null;
    const data = await res.json();
    return data.country_name ?? null;
  } catch {
    return null;
  }
}

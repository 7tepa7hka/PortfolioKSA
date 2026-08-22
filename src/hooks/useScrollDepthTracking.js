import { useEffect } from 'react';
import { trackScrollDepth } from '../lib/analytics';

/** Fires scroll_25/50/75/100 events once each, based on how far down the page the visitor has scrolled. */
export function useScrollDepthTracking() {
  useEffect(() => {
    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = (scrollTop / docHeight) * 100;

      if (pct >= 25) trackScrollDepth(25);
      if (pct >= 50) trackScrollDepth(50);
      if (pct >= 75) trackScrollDepth(75);
      if (pct >= 98) trackScrollDepth(100);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}

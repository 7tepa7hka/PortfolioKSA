/**
 * Custom rAF-driven smooth scroll. We deliberately don't rely on the browser's
 * native `scrollTo({ behavior: 'smooth' })`, because combined with CSS
 * `scroll-behavior: smooth` it can silently no-op or get interrupted when
 * triggered rapidly or from certain scroll positions (a well-documented
 * cross-browser inconsistency). This gives us full, reliable control in
 * both scroll directions every time.
 */

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

let activeFrame = null;

export function scrollToY(targetY, { duration = 700 } = {}) {
  if (activeFrame) cancelAnimationFrame(activeFrame);

  const clampedTarget = Math.max(0, targetY);

  if (prefersReducedMotion()) {
    window.scrollTo(0, clampedTarget);
    return;
  }

  const startY = window.scrollY;
  const distance = clampedTarget - startY;

  if (Math.abs(distance) < 1) return;

  const startTime = performance.now();

  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);
    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      activeFrame = requestAnimationFrame(step);
    } else {
      activeFrame = null;
    }
  }

  activeFrame = requestAnimationFrame(step);
}

export function scrollToSection(id, offset = 90) {
  const el = document.getElementById(id);
  if (!el) return;

  const targetY = el.getBoundingClientRect().top + window.scrollY - offset;
  scrollToY(targetY);
}

export function scrollToTop() {
  scrollToY(0);
}

import { useEffect, useState } from 'react';

/**
 * Lightweight alternative to useScrollProgress for consumers that only need
 * a boolean past-threshold flag (Navbar, BackToTop). Unlike useScrollProgress,
 * this never tracks a continuously-changing numeric value, so the consuming
 * component only re-renders on the rare frame where the boolean actually flips
 * — not on every scroll pixel.
 */
export function useIsScrolled(threshold = 40) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let frame = null;

    function handleScroll() {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > threshold);
      });
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [threshold]);

  return isScrolled;
}

import { useEffect, useState } from 'react';

/**
 * Tracks which section id is currently most visible in the viewport.
 * Used to highlight the active nav link.
 */
export function useActiveSection(sectionIds, options = {}) {
  const [activeId, setActiveId] = useState(sectionIds?.[0] ?? null);

  useEffect(() => {
    if (!sectionIds?.length) return undefined;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const visibility = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibility.set(entry.target.id, entry.intersectionRatio);
        });

        let bestId = null;
        let bestRatio = 0;
        visibility.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId && bestRatio > 0) {
          setActiveId(bestId);
        }
      },
      {
        threshold: [0.15, 0.3, 0.5, 0.7, 0.9],
        rootMargin: options.rootMargin ?? '-15% 0px -35% 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [sectionIds, options.rootMargin]);

  return activeId;
}

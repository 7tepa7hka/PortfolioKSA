import { useEffect } from 'react';
import { useActiveSection } from '../../hooks/useActiveSection';
import { trackSectionView } from '../../lib/analytics';

const SECTION_IDS = ['top', 'about', 'skills', 'projects', 'experience', 'contact'];

/** No visual output — just watches which section is active (same logic the navbar
 * already uses) and logs a section_view the first time each one is seen. */
export default function SectionTracker() {
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    if (activeId) trackSectionView(activeId);
  }, [activeId]);

  return null;
}

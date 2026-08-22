import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiBars3, HiXMark } from 'react-icons/hi2';
import { useLanguage } from '../../hooks/useLanguage';
import { useIsScrolled } from '../../hooks/useIsScrolled';
import { useActiveSection } from '../../hooks/useActiveSection';
import { sections } from '../../data/sections';
import { languageMeta } from '../../data/translations';
import { scrollToSection, scrollToTop } from '../../utils/scroll';
import MagneticButton from '../common/MagneticButton';
import FlagIcon from '../common/FlagIcon';
import logoMark from '../../assets/images/logo-mark.png';
import styles from './Navbar.module.css';

const SECTION_IDS = sections.map((s) => s.id);

export default function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const isScrolled = useIsScrolled(24);
  const activeId = useActiveSection(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const headerRef = useRef(null);
  const langRef = useRef(null);

  function handleNavClick(id) {
    setMenuOpen(false);
    scrollToSection(id, 90);
  }

  // Close the language dropdown on outside click or Escape.
  useEffect(() => {
    if (!langOpen) return undefined;

    function handleClickOutside(e) {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape') setLangOpen(false);
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [langOpen]);

  // Close the mobile menu on: outside click, Escape key, or resize past the breakpoint.
  // Also lock background scroll while it's open. We use `overflow: hidden` rather than
  // a `position: fixed` scroll-freeze trick — the latter has to restore scrollY on
  // cleanup, which raced with the immediate scrollToSection() call when closing the
  // menu via a nav link click, causing inconsistent/broken scrolling. overflow:hidden
  // never touches scroll position, so there's nothing to race.
  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleClickOutside(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape') setMenuOpen(false);
    }

    function handleResize() {
      if (window.innerWidth > 900) setMenuOpen(false);
    }

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';

      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a
          href="#top"
          className={styles.logo}
          onClick={(e) => {
            e.preventDefault();
            scrollToTop();
          }}
        >
          <span className={styles.logoMark}>
            <img src={logoMark} alt="Sultan logo" width="34" height="34" />
          </span>
          <span className={styles.logoText}>Sultan</span>
        </a>

        <nav className={styles.links} aria-label="Primary">
          {sections.map(({ id, key }) => (
            <button
              key={id}
              type="button"
              className={`${styles.link} ${activeId === id ? styles.active : ''}`}
              onClick={() => handleNavClick(id)}
            >
              {t.nav[key]}
              <span className={styles.underline} />
            </button>
          ))}
        </nav>

        <div className={styles.actions}>
          <div className={styles.langSwitch} ref={langRef}>
            <button
              type="button"
              className={styles.langButton}
              onClick={() => setLangOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
            >
              <FlagIcon code={language} className={styles.flag} />
              {language.toUpperCase()}
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.ul
                  className={styles.langMenu}
                  role="listbox"
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  {languageMeta.map((l) => (
                    <li key={l.code}>
                      <button
                        type="button"
                        className={`${styles.langOption} ${language === l.code ? styles.langOptionActive : ''}`}
                        onClick={() => {
                          setLanguage(l.code);
                          setLangOpen(false);
                        }}
                        role="option"
                        aria-selected={language === l.code}
                      >
                        <FlagIcon code={l.code} className={styles.flag} />
                        {l.label}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <div className={styles.desktopCta}>
            <MagneticButton variant="secondary" onClick={() => handleNavClick('contact')}>
              {t.hero.ctaSecondary}
            </MagneticButton>
          </div>

          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
          >
            {menuOpen ? <HiXMark /> : <HiBars3 />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-menu"
            className={styles.mobileMenu}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={`container ${styles.mobileMenuInner}`}>
              {sections.map(({ id, key }) => (
                <button
                  key={id}
                  type="button"
                  className={`${styles.mobileLink} ${activeId === id ? styles.active : ''}`}
                  onClick={() => handleNavClick(id)}
                >
                  {t.nav[key]}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import { HiArrowUp } from 'react-icons/hi2';
import { useIsScrolled } from '../../hooks/useIsScrolled';
import { useLanguage } from '../../hooks/useLanguage';
import { scrollToTop } from '../../utils/scroll';
import styles from './BackToTop.module.css';

export default function BackToTop() {
  const isScrolled = useIsScrolled(600);
  const { t } = useLanguage();
  const label = t.footer.backToTop;

  return (
    <AnimatePresence>
      {isScrolled && (
        <motion.button
          type="button"
          className={styles.button}
          aria-label={label}
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 16, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.8 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <HiArrowUp aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}


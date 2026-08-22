import { motion } from 'framer-motion';
import { HiArrowDown, HiArrowUpRight } from 'react-icons/hi2';
import { useLanguage } from '../../hooks/useLanguage';
import { scrollToSection } from '../../utils/scroll';
import ParallaxBlobs from '../common/ParallaxBlobs';
import MagneticButton from '../common/MagneticButton';
import RevealText from '../common/RevealText';
import styles from './Hero.module.css';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 + i * 0.1 },
  }),
};

export default function Hero() {
  const { t } = useLanguage();

  function scrollTo(id) {
    scrollToSection(id, 90);
  }

  return (
    <section id="top" className={styles.hero}>
      <ParallaxBlobs />

      <div className={`container ${styles.inner}`}>
        <motion.p
          className={styles.greeting}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {t.hero.greeting}
        </motion.p>

        <h1 className={styles.headline}>
          <RevealText text={t.hero.name} as="span" className={`${styles.name} gradient-text`} />
        </h1>

        <motion.h2
          className={styles.role}
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate="visible"
        >
          {t.hero.role}
        </motion.h2>

        <motion.p
          className={styles.subtitle}
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate="visible"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          className={styles.actions}
          variants={fadeUp}
          custom={2}
          initial="hidden"
          animate="visible"
        >
          <MagneticButton variant="primary" icon={HiArrowUpRight} onClick={() => scrollTo('projects')}>
            {t.hero.ctaPrimary}
          </MagneticButton>
          <MagneticButton variant="secondary" onClick={() => scrollTo('contact')}>
            {t.hero.ctaSecondary}
          </MagneticButton>
        </motion.div>
      </div>

      <motion.button
        type="button"
        className={styles.scrollHint}
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        aria-label={t.hero.scroll}
      >
        <span>{t.hero.scroll}</span>
        <motion.span
          className={styles.scrollIconWrap}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <HiArrowDown />
        </motion.span>
      </motion.button>
    </section>
  );
}

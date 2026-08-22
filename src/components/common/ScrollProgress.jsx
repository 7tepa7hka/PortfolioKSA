import { motion, useScroll, useSpring } from 'framer-motion';
import styles from './ScrollProgress.module.css';

/**
 * Thin gradient bar fixed to the top of the viewport, showing scroll progress.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return <motion.div className={styles.bar} style={{ scaleX }} aria-hidden="true" />;
}

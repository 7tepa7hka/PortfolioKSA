import { motion } from 'framer-motion';
import { useMousePosition } from '../../hooks/useMousePosition';
import styles from './ParallaxBlobs.module.css';

/**
 * Ambient animated gradient blobs used behind the hero section.
 * Responds subtly to mouse movement (parallax) and drifts on its own.
 */
export default function ParallaxBlobs() {
  const { x, y } = useMousePosition();

  return (
    <div className={styles.wrapper} aria-hidden="true">
      <motion.div
        className={`${styles.blob} ${styles.blobOne}`}
        animate={{
          x: x * 40,
          y: y * 40,
        }}
        transition={{ type: 'spring', stiffness: 40, damping: 20 }}
      />
      <motion.div
        className={`${styles.blob} ${styles.blobTwo}`}
        animate={{
          x: x * -50,
          y: y * -30,
        }}
        transition={{ type: 'spring', stiffness: 30, damping: 18 }}
      />
      <motion.div
        className={`${styles.blob} ${styles.blobThree}`}
        animate={{
          x: x * 25,
          y: y * -45,
        }}
        transition={{ type: 'spring', stiffness: 25, damping: 22 }}
      />
      <div className={styles.grid} />
      <div className={styles.noise} />
    </div>
  );
}

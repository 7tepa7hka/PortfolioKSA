import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import SectionHeading from '../common/SectionHeading';
import styles from './Experience.module.css';

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className={`section ${styles.experience}`}>
      <div className="container">
        <SectionHeading eyebrow={t.experience.eyebrow} title={t.experience.title} subtitle={t.experience.subtitle} />

        <div className={styles.timeline}>
          <motion.div
            className={styles.trackFill}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />

          {t.experience.items.map((item, i) => (
            <motion.div
              key={item.title}
              className={styles.item}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
            >
              <div className={styles.dot} />
              <div className={styles.card}>
                <span className={styles.year}>{item.year}</span>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.description}>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

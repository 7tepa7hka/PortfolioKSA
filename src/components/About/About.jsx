import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../hooks/useLanguage';
import { useCounter } from '../../hooks/useCounter';
import { aboutStack } from '../../data/skills';
import SectionHeading from '../common/SectionHeading';
import avatarPhoto from '../../assets/images/profile-photo.jpg';
import styles from './About.module.css';

function StatItem({ stat, start }) {
  const count = useCounter(stat.value, { start, duration: 1600 });
  return (
    <div className={styles.stat}>
      <span className={styles.statValue}>
        {count}
        {stat.suffix}
      </span>
      <span className={styles.statLabel}>{stat.label}</span>
    </div>
  );
}

export default function About() {
  const { t } = useLanguage();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <SectionHeading
          eyebrow={t.about.eyebrow}
          title={t.about.title}
        />

        <div className={styles.grid} ref={ref}>
          <motion.div
            className={styles.photoWrap}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className={`${styles.photoCard} glass`}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={avatarPhoto} alt="Sultan — Frontend Developer" loading="lazy" />
              <div className={styles.photoGlow} />
              <span className={`${styles.corner} ${styles.cornerTl}`} />
              <span className={`${styles.corner} ${styles.cornerBr}`} />
            </motion.div>
            <div className={styles.badge}>
              <span className={styles.badgeDot} />
              {t.about.badge}
            </div>
          </motion.div>

          <motion.div
            className={styles.content}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <p className={styles.description}>{t.about.description}</p>

            <div className={styles.stack}>
              <span className={styles.stackLabel}>{t.about.stackLabel}</span>
              <ul className={styles.stackList}>
                {aboutStack.map(({ id, name, icon: Icon, color }) => (
                  <li key={id} className={styles.stackItem}>
                    <Icon style={{ color }} aria-hidden="true" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.stats}>
              {t.about.stats.map((stat, i) => (
                <StatItem key={i} stat={stat} start={inView} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import { skills } from '../../data/skills';
import SectionHeading from '../common/SectionHeading';
import styles from './Skills.module.css';

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const card = {
  hidden: { opacity: 0, y: 30, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className={`section ${styles.skills}`}>
      <div className="container">
        <SectionHeading eyebrow={t.skills.eyebrow} title={t.skills.title} subtitle={t.skills.subtitle} />

        <motion.div
          className={styles.grid}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {skills.map(({ id, name, icon: Icon, color, level }) => (
            <motion.div key={id} className={styles.card} variants={card} whileHover={{ y: -8 }}>
              <div className={styles.cardGlow} style={{ '--glow': color }} />
              <Icon className={styles.icon} style={{ color }} aria-hidden="true" />
              <span className={styles.name}>{name}</span>
              <div className={styles.barTrack}>
                <motion.div
                  className={styles.barFill}
                  style={{ background: `linear-gradient(90deg, ${color}, var(--color-accent-2))` }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

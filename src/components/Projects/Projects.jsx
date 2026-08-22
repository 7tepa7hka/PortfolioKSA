import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { HiArrowUpRight } from 'react-icons/hi2';
import { SiGithub } from 'react-icons/si';
import { useLanguage } from '../../hooks/useLanguage';
import SectionHeading from '../common/SectionHeading';
import { trackEvent } from '../../lib/analytics';
import iconCrm from '../../assets/images/icons/icon-crm.png';
import iconAim from '../../assets/images/icons/icon-aim.png';
import iconOss from '../../assets/images/icons/icon-oss.svg';
import styles from './Projects.module.css';

const icons = [iconCrm, iconAim, iconOss];

function ProjectCard({ project, icon, index, labels }) {
  const cardRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  function handleMouseMove(e) {
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.article
      ref={cardRef}
      className={styles.card}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
    >
      <div className={styles.iconPanel}>
        <div className={styles.iconGlow} />
        <div className={styles.iconTile}>
          <img src={icon} alt={`${project.title} logo`} loading="lazy" />
        </div>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>

        <ul className={styles.tags}>
          {project.tags.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>

        <div className={styles.links}>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkPrimary}
            onClick={() => trackEvent('project_click', { project: project.title })}
          >
            {labels.liveDemo}
            <HiArrowUpRight />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkSecondary}
            onClick={() => trackEvent('project_click', { project: project.title, kind: 'github' })}
          >
            <SiGithub />
            {labels.viewCode}
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className={`section ${styles.projects}`}>
      <div className="container">
        <SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle} />

        <div className={styles.grid}>
          {t.projects.items.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              icon={icons[i % icons.length]}
              index={i}
              labels={{ liveDemo: t.projects.liveDemo, viewCode: t.projects.viewCode }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

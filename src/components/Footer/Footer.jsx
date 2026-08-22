import { motion } from 'framer-motion';
import { SiTelegram, SiInstagram, SiGithub } from 'react-icons/si';
import { useLanguage } from '../../hooks/useLanguage';
import styles from './Footer.module.css';

const socials = [
  { icon: SiTelegram, href: 'https://t.me/Ksa_038', label: 'Telegram' },
  { icon: SiInstagram, href: 'https://www.instagram.com/k_s_a_038/', label: 'Instagram' },
  { icon: SiGithub, href: 'https://github.com/7tepa7hka', label: 'GitHub' },
];

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <motion.footer
      className={styles.footer}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <span className={styles.logo}>Sultan</span>
          <span className={styles.tagline}>{t.footer.tagline}</span>
        </div>

        <div className={styles.socials}>
          {socials.map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={styles.socialLink}>
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>

        <p className={styles.copy}>
          © {year} Sultan. {t.footer.rights}
        </p>
      </div>
    </motion.footer>
  );
}

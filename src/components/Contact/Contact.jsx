import { motion } from 'framer-motion';
import { HiArrowUpRight, HiOutlinePhone } from 'react-icons/hi2';
import { SiTelegram, SiInstagram, SiGithub } from 'react-icons/si';
import { useLanguage } from '../../hooks/useLanguage';
import SectionHeading from '../common/SectionHeading';
import MagneticButton from '../common/MagneticButton';
import TelegramLoginButton from './TelegramLoginButton';
import { trackEvent } from '../../lib/analytics';
import styles from './Contact.module.css';

const iconMap = {
  Telegram: SiTelegram,
  Instagram: SiInstagram,
  GitHub: SiGithub,
  Phone: HiOutlinePhone,
  Телефон: HiOutlinePhone,
  Telefon: HiOutlinePhone,
};

const eventMap = {
  Telegram: 'telegram_click',
  Instagram: 'instagram_click',
  GitHub: 'github_click',
  Phone: 'phone_click',
  Телефон: 'phone_click',
  Telefon: 'phone_click',
};

// Slight, alternating "leaning books" tilt + offset per card — not perfectly aligned on purpose.
const TILTS = [-3, 2.5, -2, 3.5, -2.5, 2];
const OFFSETS = [0, 10, -6, 14, -4, 8];

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className="container">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
          align="center"
        />

        <motion.div
          className={`${styles.card} glass`}
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.glow} />

          <p className={styles.note}>{t.contact.formNote}</p>

          <div className={styles.grid}>
            {t.contact.items.map((item, index) => {
              const Icon = iconMap[item.label] ?? HiArrowUpRight;
              const tilt = TILTS[index % TILTS.length];
              const offset = OFFSETS[index % OFFSETS.length];
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={styles.item}
                  style={{ rotate: tilt, y: offset }}
                  onClick={() => {
                    const type = eventMap[item.label];
                    if (type) trackEvent(type);
                  }}
                  whileHover={{ y: offset - 8, rotate: 0, scale: 1.02 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className={styles.iconWrap}>
                    <Icon aria-hidden="true" />
                  </span>
                  <span className={styles.itemText}>
                    <span className={styles.itemLabel}>{item.label}</span>
                    <span className={styles.itemValue}>{item.value}</span>
                  </span>
                  <HiArrowUpRight className={styles.itemArrow} aria-hidden="true" />
                </motion.a>
              );
            })}
          </div>

          <div className={styles.tgRow}>
            <TelegramLoginButton />
          </div>

          <div className={styles.cta}>
            <MagneticButton
              variant="primary"
              icon={HiArrowUpRight}
              href="https://t.me/Ksa_038"
            >
              {t.hero.ctaSecondary}
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

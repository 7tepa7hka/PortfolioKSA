import { useRef } from 'react';
import { motion } from 'framer-motion';
import styles from './MagneticButton.module.css';

/**
 * A button that subtly follows the cursor within its bounds (magnetic effect)
 * and includes a ripple-on-click micro interaction.
 */
export default function MagneticButton({
  children,
  onClick,
  href,
  variant = 'primary',
  icon: Icon,
  className = '',
  type = 'button',
  ariaLabel,
}) {
  const ref = useRef(null);

  function handleMouseMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    el.style.setProperty('--mx', `${relX * 0.35}px`);
    el.style.setProperty('--my', `${relY * 0.35}px`);
  }

  function handleMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--mx', '0px');
    el.style.setProperty('--my', '0px');
  }

  function handleClick(e) {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = styles.ripple;
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      el.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    }
    onClick?.(e);
  }

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={href}
      type={href ? undefined : type}
      target={href ? '_blank' : undefined}
      rel={href ? 'noopener noreferrer' : undefined}
      aria-label={ariaLabel}
      className={`${styles.btn} ${styles[variant]} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      whileTap={{ scale: 0.96 }}
    >
      <span className={styles.content}>
        {children}
        {Icon && <Icon className={styles.icon} aria-hidden="true" />}
      </span>
    </Component>
  );
}

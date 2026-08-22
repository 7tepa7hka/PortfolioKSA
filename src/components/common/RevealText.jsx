import { motion } from 'framer-motion';

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const word = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Splits text into words and reveals them with a staggered upward motion.
 * Use `as` to control the rendered heading level.
 */
export default function RevealText({ text, as = 'span', className = '', once = true, delay = 0 }) {
  const Tag = motion[as] ?? motion.span;
  const words = text.split(' ');

  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.6 }}
      transition={{ delayChildren: delay }}
      style={{ display: 'inline-block' }}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top' }}
        >
          <motion.span variants={word} style={{ display: 'inline-block' }}>
            {w}
            {i !== words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

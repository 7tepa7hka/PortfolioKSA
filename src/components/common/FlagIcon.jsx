/**
 * Emoji regional-indicator flags (🇷🇺 🇺🇸 🇺🇿) don't render as flags on
 * Windows — most Windows fonts fall back to showing the plain two-letter
 * country code as text, which is why the language switcher showed duplicated
 * text like "RU RU" instead of a flag + label. Hand-drawn SVGs render
 * identically everywhere.
 */
function RuFlag(props) {
  return (
    <svg viewBox="0 0 20 14" width="20" height="14" {...props}>
      <rect width="20" height="14" rx="2" fill="#ffffff" />
      <rect y="4.67" width="20" height="4.67" fill="#0039A6" />
      <rect y="9.33" width="20" height="4.67" fill="#D52B1E" />
    </svg>
  );
}

function UsFlag(props) {
  return (
    <svg viewBox="0 0 20 14" width="20" height="14" {...props}>
      <rect width="20" height="14" rx="2" fill="#ffffff" />
      <g fill="#B22234">
        <rect y="0" width="20" height="1.08" />
        <rect y="2.15" width="20" height="1.08" />
        <rect y="4.31" width="20" height="1.08" />
        <rect y="6.46" width="20" height="1.08" />
        <rect y="8.62" width="20" height="1.08" />
        <rect y="10.77" width="20" height="1.08" />
        <rect y="12.92" width="20" height="1.08" />
      </g>
      <rect width="9" height="7.54" fill="#3C3B6E" />
      <g fill="#ffffff">
        <circle cx="1.5" cy="1.2" r="0.5" />
        <circle cx="3.5" cy="1.2" r="0.5" />
        <circle cx="5.5" cy="1.2" r="0.5" />
        <circle cx="7.5" cy="1.2" r="0.5" />
        <circle cx="2.5" cy="2.6" r="0.5" />
        <circle cx="4.5" cy="2.6" r="0.5" />
        <circle cx="6.5" cy="2.6" r="0.5" />
        <circle cx="1.5" cy="4" r="0.5" />
        <circle cx="3.5" cy="4" r="0.5" />
        <circle cx="5.5" cy="4" r="0.5" />
        <circle cx="7.5" cy="4" r="0.5" />
        <circle cx="2.5" cy="5.4" r="0.5" />
        <circle cx="4.5" cy="5.4" r="0.5" />
        <circle cx="6.5" cy="5.4" r="0.5" />
        <circle cx="1.5" cy="6.6" r="0.5" />
        <circle cx="3.5" cy="6.6" r="0.5" />
        <circle cx="5.5" cy="6.6" r="0.5" />
        <circle cx="7.5" cy="6.6" r="0.5" />
      </g>
    </svg>
  );
}

function UzFlag(props) {
  return (
    <svg viewBox="0 0 20 14" width="20" height="14" {...props}>
      <rect width="20" height="14" rx="2" fill="#ffffff" />
      <rect y="0" width="20" height="4" fill="#1EB53A" />
      <rect y="0" width="20" height="4" fill="#0099B5" />
      <rect y="0.55" width="20" height="0.55" fill="#ffffff" />
      <rect y="5.05" width="20" height="0.55" fill="#ffffff" />
      <rect y="4" width="20" height="1.05" fill="#CE1126" />
      <rect y="5.6" width="20" height="2.8" fill="#ffffff" />
      <rect y="8.4" width="20" height="1.05" fill="#CE1126" />
      <rect y="9.45" width="20" height="0.55" fill="#ffffff" />
      <rect y="10" width="20" height="4" fill="#1EB53A" />
      <circle cx="3.4" cy="2.4" r="1.35" fill="#ffffff" />
      <circle cx="3.9" cy="2.1" r="1.15" fill="#0099B5" />
    </svg>
  );
}

const FLAGS = {
  ru: RuFlag,
  en: UsFlag,
  uz: UzFlag,
};

export default function FlagIcon({ code, className }) {
  const Flag = FLAGS[code];
  if (!Flag) return null;
  return <Flag className={className} aria-hidden="true" />;
}

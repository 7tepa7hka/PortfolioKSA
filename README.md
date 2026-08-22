# Sultan — Frontend Developer Portfolio

A premium, single-page portfolio built with React 19, Vite, Framer Motion and hand-written CSS Modules. Glassmorphism, scroll-triggered animations, a 3-language switcher (EN / RU / UZ), a magnetic-button CTA system, animated skill bars, a tilt-on-hover project grid, and an animated timeline.

## Getting started

```bash
npm install
npm run dev
```

Open the local URL Vite prints (typically `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## Brand assets

Your real logo and photo are already wired in:

- **Favicon / logo** — generated from your uploaded logo at `public/favicon-32.png`, `public/favicon-512.png`, and `public/apple-touch-icon.png` (for iOS home-screen icons), referenced in `index.html`. The same logo is also used as the navbar mark (`src/assets/images/logo-mark.png`).
- **About-section photo** — your photo lives at `src/assets/images/profile-photo.jpg` (compressed from the original for fast loading, ~54KB) and is displayed inside the glass photo card in `src/components/About/About.jsx`, with a hover lift, corner-accent reveal, and ambient glow.
- **Project icons** — `src/assets/images/icons/icon-crm.png` (your KSA Sultan CRM System logo), `icon-aim.png` (your AIM English / Branch logo), and `icon-oss.svg` (a custom-made icon in the site's accent gradient for the "Open Source & Experiments" card, since no logo was provided for it — swap it out any time by replacing the import in `src/components/Projects/Projects.jsx`).

Everything else (copy, links, translations, layout, animations) is fully implemented and production-ready as-is.

## Project structure

```
src/
  assets/images/       placeholder logo, avatar, project thumbnails
  components/
    Navbar/             transparent → blurred navbar, language switcher, active-link tracking
    Hero/                headline, animated gradient blobs, mouse parallax
    About/               glass photo card, animated counters, stack chips
    Skills/              animated skill cards with progress bars
    Projects/            3D tilt project cards with live demo / GitHub links
    Experience/          animated vertical timeline
    Contact/              glass contact card with all channels
    Footer/               socials + back-to-top
    common/               MagneticButton, ScrollProgress, BackToTop,
                           ParallaxBlobs, RevealText, SectionHeading
  context/LanguageContext.jsx   language state (persisted to localStorage)
  hooks/                custom hooks: useActiveSection, useMousePosition,
                         useScrollProgress, useCounter, useLanguage
  data/                 translations.js (EN/RU/UZ), skills.js, sections.js
  styles/variables.css  full design-token system (color, type, spacing, shadow)
  index.css             global reset + base styles
  App.jsx / main.jsx
```

## Editing content

- **Text in every language**: `src/data/translations.js`. Each language is a self-contained object (`en`, `ru`, `uz`); every section pulls its copy from here via the `useLanguage()` hook, so you only ever edit copy in one place per language.
- **Skills list / icons**: `src/data/skills.js` — swap icons from `react-icons` and adjust the `level` (0–100) shown on the progress bar.
- **Nav sections**: `src/data/sections.js`.
- **Colors / spacing / typography**: `src/styles/variables.css` — every component consumes these CSS custom properties, so changing a token here updates the whole site.

## Notes

- Language preference is saved to `localStorage` and restored on next visit (falls back to browser language, then English).
- Respects `prefers-reduced-motion` (see the query at the bottom of `src/index.css`).
- All interactive elements have visible focus states for keyboard accessibility.
- No routing — this is intentionally a single smooth-scrolling page, as specified in the brief.
# PortfolioKSA

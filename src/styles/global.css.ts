import { globalStyle, globalKeyframes } from '@vanilla-extract/css';
import { colors, easing, fonts } from './theme';

// ─── Box Sizing Reset ───────────────────────────────────────────
globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
});

// ─── HTML ───────────────────────────────────────────────────────
globalStyle('html', {
  colorScheme: 'dark',
  scrollBehavior: 'smooth',
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
});

// ─── Body ───────────────────────────────────────────────────────
globalStyle('body', {
  backgroundColor: colors.background,
  color: colors.primary.DEFAULT,
  fontFamily: fonts.sans,
  overflowX: 'hidden',
  minHeight: '100vh',
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
});

// ─── Selection Highlight ────────────────────────────────────────
globalStyle('::selection', {
  backgroundColor: colors.accent.DEFAULT,
  color: colors.background,
});

// ─── Film Grain Texture Overlay ─────────────────────────────────
globalStyle('body::before', {
  content: '""',
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.025'/%3E%3C/svg%3E")`,
  pointerEvents: 'none',
  zIndex: 50,
});

// ─── Typography Defaults ────────────────────────────────────────
globalStyle('h1, h2, h3, h4, h5, h6', {
  fontFamily: `var(--font-serif), Playfair Display, Georgia, serif`,
  letterSpacing: '-0.02em',
  fontWeight: 400,
  color: colors.primary.DEFAULT,
  margin: 0,
});

globalStyle('p', {
  margin: 0,
});

globalStyle('a', {
  color: 'inherit',
});

// ─── Custom Scrollbar ───────────────────────────────────────────
globalStyle('::-webkit-scrollbar', {
  width: '6px',
  height: '6px',
});

globalStyle('::-webkit-scrollbar-track', {
  background: colors.background,
});

globalStyle('::-webkit-scrollbar-thumb', {
  background: colors.surface[200],
  borderRadius: '3px',
});

globalStyle('::-webkit-scrollbar-thumb:hover', {
  background: colors.surface[300],
});

// ─── Focus Ring ─────────────────────────────────────────────────
globalStyle('*:focus-visible', {
  outline: 'none',
  boxShadow: `0 0 0 2px ${colors.background}, 0 0 0 4px ${colors.accent.DEFAULT}`,
});

// ─── Reduced Motion ─────────────────────────────────────────────
globalStyle('@media (prefers-reduced-motion: reduce)', {
  // Vanilla-extract doesn't support this directly; handled via keyframes duration override.
});

// Note: prefers-reduced-motion is handled in global.css (kept as a minimal file)

// ─── Keyframes ──────────────────────────────────────────────────
globalKeyframes('fadeIn', {
  '0%': { opacity: '0', transform: 'translateY(8px)' },
  '100%': { opacity: '1', transform: 'translateY(0)' },
});

globalKeyframes('fadeOut', {
  '0%': { opacity: '1', transform: 'translateY(0)' },
  '100%': { opacity: '0', transform: 'translateY(8px)' },
});

globalKeyframes('scaleUp', {
  '0%': { opacity: '0', transform: 'scale(0.96)' },
  '100%': { opacity: '1', transform: 'scale(1)' },
});

globalKeyframes('slideUp', {
  '0%': { opacity: '0', transform: 'translateY(24px)' },
  '100%': { opacity: '1', transform: 'translateY(0)' },
});

globalKeyframes('pulseSubtle', {
  '0%, 100%': { opacity: '1' },
  '50%': { opacity: '0.5' },
});

// general

globalStyle('.page_categoryWrap__bnrulj3:last-child', {
  marginBottom: '0'
});

import { style, globalStyle } from '@vanilla-extract/css';
import { colors, bp, easing, duration, tracking, fonts } from '@/styles/theme';

// ─── Header ─────────────────────────────────────────────────────
export const header = style({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 50,
  transitionProperty: 'all',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  paddingTop: '0.75rem',
  paddingBottom: '0.5rem',
  backgroundColor: `rgba(9,9,11,0.85)`,
  // backdropFilter: 'blur(2px)',
  // WebkitBackdropFilter: 'blur(2px)',
  borderBottom: `1px solid rgba(26,26,30,0.5)`,
  boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
  '@media': {
    [bp.md]: { paddingTop: '0.75rem', paddingBottom: '0.75rem' },
    [bp.lg]: { paddingTop: '1rem', paddingBottom: '1rem' },
  }
});

export const headerScrolled = style({
  // paddingTop: '0.5rem',
  // paddingBottom: '0.5rem',
  backgroundColor: `rgba(9,9,11,0.85)`,
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  borderBottom: `1px solid rgba(26,26,30,0.5)`,
  boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
  '@media': {
    [bp.md]: { paddingTop: '0.875rem', paddingBottom: '0.875rem' },
  }
});

export const headerOpen = style({
  backgroundColor: `rgba(9,9,11,1) !important`,
  backdropFilter: 'none !important',
  WebkitBackdropFilter: 'none !important',
  borderBottomColor: 'transparent !important',
});

// ─── Inner layout ───────────────────────────────────────────────
export const inner = style({
  maxWidth: '80rem',
  margin: '0 auto',
  paddingLeft: '1rem',
  paddingRight: '1rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  '@media': {
    [bp.md]: { paddingLeft: '3rem', paddingRight: '3rem' },
    [bp.lg]: { paddingLeft: '4rem', paddingRight: '4rem' },
  }
});

// ─── Desktop Nav pill ───────────────────────────────────────────
export const nav = style({
  display: 'none',
  alignItems: 'center',
  gap: '1.5rem',
  '@media': {
    [bp.lg]: { display: 'flex' },
  }
});

// ─── Nav Link ───────────────────────────────────────────────────
export const navLink = style({
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  fontWeight: 500,
  color: colors.primary.muted,
  textDecoration: 'none',
  transitionProperty: 'color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  selectors: {
    '&:hover': { color: colors.primary.DEFAULT },
  }
});

export const navLinkActive = style({
  color: colors.primary.DEFAULT,
  fontWeight: 600,
});

// ─── Desktop Actions ────────────────────────────────────────────
export const actions = style({
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  marginLeft: 'auto',
  '@media': {
    [bp.md]: { gap: '1.5rem', },
    [bp.lg]: { marginLeft: 'unset', gap: '2rem', },
  }
});

export const iconLink = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transitionProperty: 'transform, opacity',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  opacity: 0.9,
  selectors: {
    '&:hover': {
      opacity: 1,
      transform: 'scale(1.05)',
    },
    '&:active': { transform: 'scale(0.95)' },
  }
});

export const igButton = style({
  padding: '0.625rem',
  borderRadius: '9999px',
  border: `1px solid rgba(26,26,30,0.8)`,
  color: colors.primary.muted,
  backgroundColor: `rgba(18,18,21,0.4)`,
  transitionProperty: 'color, background-color, border-color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: '44px',
  minHeight: '44px',
  selectors: {
    '&:hover': {
      color: colors.primary.DEFAULT,
      borderColor: colors.surface[200],
      backgroundColor: `rgba(26,26,30,0.6)`,
    },
    '&:active': { transform: 'scale(0.95)' },
  }
});



// ─── Mobile Hamburger ───────────────────────────────────────────
export const hamburger = style({
  padding: '0',
  color: colors.primary.DEFAULT,
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  transitionProperty: 'color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: '35px',
  minHeight: '35px',
  marginLeft: '0.6rem',
  '@media': {
    [bp.md]: { marginLeft: '1rem', },
    [bp.lg]: { display: 'none' },
  },
  selectors: {
    '&:hover': { color: colors.accent.DEFAULT },
    '&:active': { transform: 'scale(0.90)' },
  }
});

// ─── Mobile Drawer ──────────────────────────────────────────────
export const drawer = style({
  position: 'fixed',
  inset: 0,
  top: 'var(--header-height, 72px)',
  backgroundColor: `rgba(9,9,11,1)`,
  zIndex: 40,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  padding: '2rem',
  paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))',
  overflowY: 'auto',
  WebkitOverflowScrolling: 'touch',
  animation: 'fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
  '@media': {
    [bp.lg]: { display: 'none' },
  }
});

export const drawerClosing = style({
  animation: 'fadeOut 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
});

export const drawerNav = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
  paddingTop: '1rem',
});

export const drawerLink = style({
  fontSize: '1.5rem',
  fontFamily: fonts.serif,
  letterSpacing: '-0.02em',
  color: colors.primary.muted,
  textDecoration: 'none',
  paddingTop: '0.5rem',
  paddingBottom: '0.5rem',
  borderBottom: `1px solid rgba(26,26,30,0.3)`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  transitionProperty: 'color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  selectors: {
    '&:hover': { color: colors.primary.DEFAULT },
  }
});

export const drawerLinkActive = style({
  color: colors.accent.DEFAULT,
});

export const activeDot = style({
  width: '8px',
  height: '8px',
  borderRadius: '9999px',
  backgroundColor: colors.accent.DEFAULT,
  flexShrink: 0,
});

export const drawerActions = style({
  paddingBottom: '2rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

export const drawerIgButton = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  width: '100%',
  paddingTop: '0.75rem',
  paddingBottom: '0.75rem',
  backgroundColor: colors.surface[100],
  color: colors.primary.DEFAULT,
  fontWeight: 500,
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  borderRadius: '9999px',
  border: `1px solid ${colors.surface[200]}`,
  textDecoration: 'none',
  transitionProperty: 'color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  selectors: {
    '&:hover': { color: colors.accent.DEFAULT },
  }
});

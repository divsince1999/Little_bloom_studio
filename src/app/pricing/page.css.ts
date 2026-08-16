import { style, globalStyle } from '@vanilla-extract/css';
import { colors, bp, easing, duration, tracking, fonts } from '@/styles/theme';

export const pageWrap = style({ width: '100%' });

export const header = style({
  textAlign: 'center',
  maxWidth: '48rem',
  margin: '0 auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  marginBottom: '2rem',
  '@media': {
    [bp.sm]: { marginBottom: '4rem' },
  }
});

export const sectionTitle = style({
  fontSize: '2rem',
  fontFamily: fonts.serif,
  fontWeight: 400,
  color: colors.primary.DEFAULT,
  marginBottom: '1rem',
  textAlign: 'center',
  marginTop: '2rem',
  '@media': {
    [bp.lg]: { marginTop: '4rem', fontSize: '2.5rem', },
  }
});

export const categoryWrap = style({
  marginBottom: '2rem',
  '@media': {
    [bp.md]: { marginBottom: '4rem', },
  }
});

export const grid = style({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '2rem',
  '@media': {
    [bp.md]: { gridTemplateColumns: '1fr 1fr' },
    [bp.lg]: { gridTemplateColumns: '1fr 1fr 1fr' },
  }
});

export const gridTwo = style({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '2rem',
  maxWidth: '40rem',
  margin: '0 auto',
  '@media': {
    [bp.md]: { gridTemplateColumns: '1fr' },
  }
});

import { keyframes } from '@vanilla-extract/css';

const paparazziFlash = keyframes({
  '0%, 93%': { backgroundColor: 'rgba(255, 255, 255, 0)' },
  '94%': { backgroundColor: 'rgba(255, 255, 255, 0.1)' },
  '97%': { backgroundColor: 'rgba(255, 255, 255, 0)' },
  '100%': { backgroundColor: 'rgba(255, 255, 255, 0)' }
});

export const flashOverlay = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: 'rgba(255, 255, 255, 0)',
  pointerEvents: 'none',
  zIndex: 10,
  borderRadius: 'inherit',
  animation: `${paparazziFlash} 8s infinite ease-out`,
});

export const rotate = keyframes({
  '0%': { transform: 'rotate(0deg)' },
  '100%': { transform: 'rotate(360deg)' }
});

export const rotateReverse = keyframes({
  '0%': { transform: 'rotate(360deg)' },
  '100%': { transform: 'rotate(0deg)' }
});

export const card = style({
  position: 'relative',
  overflow: 'hidden',
  borderRadius: '1.5rem',
  padding: '1px', // Border width
  display: 'flex',
  flexDirection: 'column',
  transitionProperty: 'transform, box-shadow',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  backgroundColor: colors.surface[200], // Fallback/base border color
  selectors: {
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 20px 40px -10px rgba(0,0,0,0.3)',
    },
    '&::before': {
      content: '""',
      position: 'absolute',
      top: '-50%', left: '-50%', width: '200%', height: '200%',
      background: `conic-gradient(from 0deg, transparent 0%, transparent 60%, ${colors.accent.DEFAULT} 100%)`,
      animationName: `var(--border-anim, ${rotate})`,
      animationDuration: `var(--border-duration, 2000s)`,
      animationTimingFunction: 'linear',
      animationIterationCount: 'infinite',
      animationDelay: `var(--border-delay, 0s)`,
      zIndex: 0,
      opacity: 0.2,
      transition: 'opacity 0.5s ease',
    },
    '&:hover::before': {
      opacity: 1, // Brightens the rotating border on hover
    }
  }
});

export const cardInner = style({
  position: 'relative',
  zIndex: 1,
  backgroundColor: colors.surface[100],
  borderRadius: 'calc(1.5rem - 1px)',
  padding: '1.5rem',
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,
  '@media': {
    [bp.md]: { padding: '2rem', },
    [bp.xl]: { padding: '2.5rem', },
  }
});

export const tabsContainer = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1.5rem',
  marginBottom: '2rem',
  position: 'sticky',
  top: 'calc(var(--header-height, 5rem) + 1rem)',
  zIndex: 40,
  '@media': {
    [bp.md]: { marginBottom: '4rem', },
  }
});

export const tabGroup = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  backgroundColor: 'rgba(15, 15, 15, 0.75)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  padding: '0.5rem',
  borderRadius: '4rem',
  border: `1px solid rgba(226, 192, 141, 0.15)`, // Subtle gold border on container
  boxShadow: '0 20px 40px -10px rgba(0,0,0,0.8), 0 0 20px rgba(226, 192, 141, 0.05)',
  maxWidth: '100%',
  overflowX: 'auto',
  WebkitOverflowScrolling: 'touch',
  scrollbarWidth: 'none', // Firefox
  msOverflowStyle: 'none', // IE/Edge
  selectors: {
    '&::-webkit-scrollbar': {
      display: 'none', // Chrome/Safari
    }
  },
  '@media': {
    [bp.md]: { padding: '0.6rem', },
    [bp.lg]: { padding: '0.75rem', },
  }
});

export const tabButton = style({
  padding: '0.6rem 1.5rem',
  borderRadius: '3rem',
  fontSize: '0.6rem',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: colors.primary.muted,
  cursor: 'pointer',
  transition: `all ${duration.normal} ${easing.out}`,
  background: 'transparent',
  border: '1px solid transparent', // Prevent layout shift
  outline: 'none',
  position: 'relative',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  flexShrink: 0,
  selectors: {
    '&[data-active="true"]': {
      backgroundColor: 'rgba(226, 192, 141, 0.1)',
      color: colors.accent.DEFAULT,
      border: `1px solid rgba(226, 192, 141, 0.5)`,
      boxShadow: '0 0 20px rgba(226, 192, 141, 0.15), inset 0 0 10px rgba(226, 192, 141, 0.05)',
    },
    '&:hover:not([data-active="true"])': {
      color: colors.primary.DEFAULT,
      backgroundColor: 'rgba(255,255,255,0.05)',
    }
  },
  '@media': {
    [bp.md]: { fontSize: '0.75rem', padding: '0.75rem 1.75rem', },
    [bp.lg]: { padding: '0.875rem 2rem', fontSize: '0.875rem' },
  }
});

export const cardHeader = style({
  textAlign: 'center',
  marginBottom: '1.5rem',
  paddingBottom: '1.5rem',
  borderBottom: `1px solid rgba(255,255,255,0.05)`,
  '@media': {
    [bp.md]: {
      marginBottom: '2rem',
      paddingBottom: '2rem',
    }
  }
});

export const packageName = style({
  fontSize: '0.8rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: colors.primary.muted,
  marginBottom: '1rem',
  '@media': {
    [bp.md]: { fontSize: '1rem', },
  }
});

export const packagePrice = style({
  fontSize: '2.5rem',
  fontFamily: fonts.serif,
  color: colors.accent.DEFAULT,
  lineHeight: 1,
  '@media': {
    [bp.md]: { fontSize: '3rem', },
  }
});

export const packageFeatures = style({
  listStyle: 'none',
  padding: 0,
  margin: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  flexGrow: 1,
  marginBottom: '2rem',
  '@media': {
    [bp.md]: { marginBottom: '2.5rem', }
  }
});

export const featureItem = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '0.75rem',
  fontSize: '0.875rem',
  color: colors.primary.muted,
  lineHeight: 1.5,
});

export const extrasBox = style({
  marginTop: '2rem',
  padding: '1.5rem',
  backgroundColor: 'rgba(0,0,0,0.2)',
  borderRadius: '1rem',
  border: `1px solid rgba(255,255,255,0.03)`,
});

export const extrasTitle = style({
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: colors.primary.DEFAULT,
  marginBottom: '1rem',
  textAlign: 'center',
});

export const extrasList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
});

export const extraItem = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontSize: '0.875rem',
  color: colors.primary.muted,
});

export const extraPrice = style({
  fontFamily: fonts.mono,
  color: colors.accent.DEFAULT,
});

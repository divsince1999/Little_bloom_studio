import { style, globalStyle, keyframes } from '@vanilla-extract/css';
import { colors, bp, easing, duration, tracking, fonts } from '@/styles/theme';

const drawPath = keyframes({
  '0%, 100%': { strokeDashoffset: 120 },
  '45%, 55%': { strokeDashoffset: 0 },
});

export const footer = style({
  width: '100%',
  position: 'relative',
  backgroundColor: colors.surface[100],
  borderTop: `1px solid ${colors.surface[200]}`,
  color: colors.primary.muted,
  paddingTop: '5rem',
  paddingBottom: '2rem',
  overflow: 'hidden',
  zIndex: 1,
});

export const graphicsContainer = style({
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
  zIndex: 0,
});

export const graphicLeft = style({
  position: 'absolute',
  bottom: '0',
  left: '-22%',
  width: '200px',
  height: '200px',
  color: colors.accent.DEFAULT,
  opacity: 0.04,
  transform: 'rotate(-15deg)',
  strokeWidth: 1,
  '@media': {
    [bp.md]: {
      bottom: '-10%',
      left: '-5%',
      width: '350px',
      height: '350px',
    },
  }
});

globalStyle(`${graphicLeft} *`, {
  strokeDasharray: 120,
  strokeDashoffset: 120,
  animation: `${drawPath} 16s ease-in-out infinite`,
});

export const graphicRight = style({
  position: 'absolute',
  top: '0',
  right: '-10%',
  width: '150px',
  height: '150px',
  color: colors.accent.DEFAULT,
  opacity: 0.03,
  transform: 'rotate(15deg)',
  strokeWidth: 1,
  '@media': {
    [bp.md]: {
      width: '250px',
      height: '250px',
      top: '-5%',
      right: '-2%',
    },
  }
});

globalStyle(`${graphicRight} *`, {
  strokeDasharray: 120,
  strokeDashoffset: 120,
  animation: `${drawPath} 16s ease-in-out infinite`,
  animationDelay: '-8s',
});

export const inner = style({
  maxWidth: '80rem',
  margin: '0 auto',
  paddingLeft: '1rem',
  paddingRight: '1rem',
  position: 'relative',
  zIndex: 2,
  '@media': {
    [bp.md]: { paddingLeft: '3rem', paddingRight: '3rem' },
    [bp.lg]: { paddingLeft: '4rem', paddingRight: '4rem' },
  }
});

export const grid = style({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '3rem',
  paddingBottom: '4rem',
  borderBottom: `1px solid rgba(26,26,30,0.6)`,
  '@media': {
    [bp.sm]: { gridTemplateColumns: '1fr 1fr' },
    [bp.lg]: { gridTemplateColumns: '5fr 3fr 4fr' }
  }
});

// Brand column
export const brandCol = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
  '@media': {
    [bp.sm]: { gridColumn: '1 / -1' },
    [bp.lg]: { gridColumn: 'auto' }
  }
});

export const blurb = style({
  fontSize: '0.875rem',
  color: colors.primary.muted,
  lineHeight: 1.75,
  fontWeight: 300,
  fontFamily: fonts.sans,
  '@media': {
    [bp.lg]: { maxWidth: '24rem', },
  }
});

export const availability = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.625rem',
  backgroundColor: `rgba(26,26,30,0.6)`,
  paddingLeft: '0.875rem',
  paddingRight: '0.875rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  borderRadius: '9999px',
  border: `1px solid rgba(38,38,44,0.4)`,
  fontSize: '0.75rem',
  width: 'fit-content',
});

export const availDot = style({
  width: '8px',
  height: '8px',
  borderRadius: '9999px',
  backgroundColor: colors.emerald[500],
  flexShrink: 0,
  animation: 'pulseSubtle 3s infinite ease-in-out',
});

export const availText = style({ color: colors.primary.DEFAULT, fontWeight: 500 });

// Nav column
export const navCol = style({ display: 'flex', flexDirection: 'column', gap: '1rem' });

export const colHeading = style({
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: colors.primary.DEFAULT,
  fontWeight: 600,
});

export const colHeadingSm = style({
  fontSize: '11px',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: colors.primary.dark,
  fontWeight: 500,
});

export const navList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.625rem',
  fontSize: '0.875rem',
  fontFamily: fonts.sans,
  listStyle: 'none',
  margin: 0,
  padding: 0,
});

export const navLinkWrap = style({
  color: colors.primary.muted,
  textDecoration: 'none',
  display: 'flex',
  alignItems: 'center',
  gap: '0',
  width: 'fit-content',
  transitionProperty: 'color, transform',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  selectors: {
    '&:hover': { color: colors.primary.DEFAULT },
  }
});


// Contact column
export const contactCol = style({ display: 'flex', flexDirection: 'column', gap: '1.25rem' });
export const contactRow = style({ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' });

export const phoneRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  color: colors.primary.DEFAULT,
  fontFamily: fonts.serif,
  fontSize: '1rem',
});

export const phoneLink = style({
  color: 'inherit',
  textDecoration: 'none',
  transitionProperty: 'color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  selectors: { '&:hover': { color: colors.accent.DEFAULT } }
});



export const igRow = style({ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingTop: '0.5rem' });

export const igLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  color: colors.primary.muted,
  textDecoration: 'none',
  transitionProperty: 'color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  width: 'fit-content',
  selectors: { '&:hover': { color: colors.accent.DEFAULT } }
});

export const igIcon = style({
  color: colors.accent.DEFAULT,
  transitionProperty: 'transform',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
});
globalStyle(`${igLink}:hover ${igIcon}`, { transform: 'scale(1.05)' });



// Bottom bar
export const bottomBar = style({
  paddingTop: '2rem',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontSize: '0.75rem',
  color: colors.primary.dark,
  gap: '1rem',
  '@media': {
    [bp.md]: { flexDirection: 'row', gap: '0' }
  }
});

export const credits = style({ display: 'flex', gap: '1.5rem' });

export const creditLink = style({
  selectors: {
    '&:hover': { textDecoration: 'none' }
  }
});

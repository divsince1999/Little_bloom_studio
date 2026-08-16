import { style, globalStyle } from '@vanilla-extract/css';
import { colors, bp, easing, duration, tracking, fonts } from '@/styles/theme';

export const pageWrap = style({ width: '100%' });

// ─── Hero ────────────────────────────────────────────────────────
export const heroSection = style({
  position: 'relative',
  minHeight: '100vh',
  paddingTop: 'var(--header-height, 5rem)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
});

export const heroBg = style({
  position: 'absolute',
  inset: 0,
  zIndex: 0,
});

export const heroBgImage = style({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

export const heroBgOverlay = style({
  position: 'absolute',
  inset: 0,
  background: `linear-gradient(to top, ${colors.background}, rgba(9,9,11,0.6), rgba(9,9,11,0.3))`,
});

export const heroContainer = style({
  position: 'relative',
  zIndex: 10,
  paddingTop: '6rem',
  paddingBottom: '6rem',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  // minHeight: '85vh',
  '@media': {
    [bp.md]: { paddingTop: '8rem', paddingBottom: '8rem' },
  }
});

export const heroContent = style({
  maxWidth: '56rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
  animation: 'fadeIn 0.8s cubic-bezier(0.16,1,0.3,1) forwards',
});

export const taglineBadge = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.75rem',
  backgroundColor: `rgba(18,18,21,0.8)`,
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  paddingLeft: '1rem',
  paddingRight: '1rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  borderRadius: '9999px',
  border: `1px solid rgba(26,26,30,0.8)`,
  width: 'fit-content',
});

export const taglineDot = style({
  width: '8px',
  height: '8px',
  borderRadius: '9999px',
  backgroundColor: colors.accent.DEFAULT,
  animation: 'pulseSubtle 3s infinite ease-in-out',
  flexShrink: 0,
});

export const taglineText = style({
  fontSize: '11px',
  textTransform: 'uppercase',
  letterSpacing: '0.4em',
  color: colors.primary.DEFAULT,
  fontWeight: 500,
});

export const heroH1 = style({
  fontFamily: fonts.serif,
  fontSize: 'clamp(2.5rem, 6vw + 1rem, 5rem)',
  lineHeight: 0.98,
  letterSpacing: '-0.02em',
  color: colors.primary.DEFAULT,
  fontWeight: 500,
  margin: 0,
  textWrap: 'balance',
});

export const heroAccent = style({ fontStyle: 'italic', fontWeight: 400, color: colors.accent.DEFAULT });

export const heroP = style({
  fontSize: 'clamp(1rem, 2vw + 0.5rem, 1.25rem)',
  color: colors.primary.muted,
  maxWidth: '42rem',
  lineHeight: 1.75,
  fontFamily: fonts.sans,
  fontWeight: 300,
});

export const heroActions = style({
  paddingTop: '1rem',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '1rem',
});

// ─── Shared button patterns ───────────────────────────────────────
export const ghostBtn = style({
  paddingLeft: '2rem',
  paddingRight: '2rem',
  paddingTop: '1rem',
  paddingBottom: '1rem',
  backgroundColor: `rgba(18,18,21,0.8)`,
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  color: colors.primary.DEFAULT,
  fontWeight: 500,
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  borderRadius: '9999px',
  border: `1px solid rgba(26,26,30,0.8)`,
  textDecoration: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  transitionProperty: 'background-color, border-color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  selectors: {
    '&:hover': { backgroundColor: `rgba(26,26,30,0.8)`, borderColor: colors.accent.DEFAULT },
    '&:active': { transform: 'scale(0.95)' },
  }
});

export const ghostBtnArrow = style({
  width: '1rem',
  height: '1rem',
  color: colors.accent.DEFAULT,
  transitionProperty: 'transform',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  flexShrink: 0,
});
globalStyle(`${ghostBtn}:hover ${ghostBtnArrow}`, { transform: 'translateX(4px)' });

// ─── Section headings ─────────────────────────────────────────────
export const sectionHeader = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  '@media': { [bp.md]: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' } }
});

export const sectionLabel = style({
  fontSize: '11px',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: colors.accent.DEFAULT,
  fontWeight: 600,
});

export const sectionH2 = style({
  fontFamily: fonts.serif,
  fontSize: '1.875rem',
  fontWeight: 500,
  letterSpacing: '-0.02em',
  marginTop: '0.5rem',
  margin: 0,
  '@media': { [bp.sm]: { fontSize: '3rem' } }
});

export const sectionDivider = style({
  marginBottom: '4rem',
  paddingBottom: '1.5rem',
  borderBottom: `1px solid rgba(26,26,30,0.6)`,
});

export const exploreLink = style({
  marginTop: '1rem',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: colors.primary.muted,
  textDecoration: 'none',
  transitionProperty: 'color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  '@media': { [bp.md]: { marginTop: 0 } },
  selectors: { '&:hover': { color: colors.accent.DEFAULT } }
});

export const exploreLinkArrow = style({
  width: '1rem',
  height: '1rem',
  color: colors.accent.DEFAULT,
  transitionProperty: 'transform',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
});
globalStyle(`${exploreLink}:hover ${exploreLinkArrow}`, { transform: 'translateX(4px)' });

// ─── Services section ─────────────────────────────────────────────
export const servicesSection = style({
  position: 'relative',
  overflow: 'hidden',
  backgroundColor: colors.background,
  borderTop: `1px solid rgba(26,26,30,0.4)`,
});

export const servicesCentre = style({
  textAlign: 'center', maxWidth: '42rem', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem',
  '@media': {
    [bp.md]: {
      marginBottom: '4rem',
    }
  }
});

export const stackContainer = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
  // paddingBottom: '4rem',
  marginTop: '2rem',
  '@media': {
    [bp.md]: {
      gap: '4rem',
    }
  }
});

export const stackCard = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  height: 'auto',
  backgroundColor: colors.surface[100],
  borderRadius: '1.5rem',
  overflow: 'hidden',
  border: `1px solid rgba(255,255,255,0.08)`,
  // '@media': {
  //   [bp.md]: {
  //     position: 'sticky',
  //     top: 'calc(var(--header-height, 80px) + 2rem + (var(--index) * 1.5rem))',
  //     height: '70vh',
  //     minHeight: '600px',
  //     maxHeight: '800px',
  //   }
  // }
});

const baseInner = {
  display: 'flex',
  flexDirection: 'column' as const,
  height: '100%',
  '@media': {
    [bp.lg]: {
      flexDirection: 'row' as const,
    }
  }
};

export const stackCardInnerEven = style({
  ...baseInner,
  '@media': {
    [bp.lg]: { flexDirection: 'row-reverse' }
  }
});

export const stackCardInnerOdd = style({
  ...baseInner,
});

export const stackImageWrap = style({
  flex: '1',
  position: 'relative',
  minHeight: '240px',
  backgroundColor: colors.surface[200],
  '@media': {
    [bp.sm]: { minHeight: '300px' },
    [bp.lg]: { minHeight: 'auto' }
  }
});

export const stackImage = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

export const stackContent = style({
  flex: '1',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: '1.5rem 1.5rem',
  gap: '1.25rem',
  position: 'relative',
  backgroundColor: `rgba(18,18,21,0.9)`,
  '@media': {
    [bp.md]: {
      padding: '4rem',
      gap: '1.5rem',
    },
    [bp.lg]: {
      padding: '5rem',
    }
  }
});

export const stackNum = style({
  fontFamily: fonts.serif,
  fontSize: '4rem',
  fontWeight: 400,
  color: 'rgba(255,255,255,0.03)',
  lineHeight: 1,
  position: 'absolute',
  top: '2rem',
  left: '2rem',
  pointerEvents: 'none',
  '@media': {
    [bp.md]: {
      fontSize: '8rem',
      top: '0',
      left: '1rem',
    }
  }
});

export const stackTitle = style({
  fontFamily: fonts.serif,
  fontSize: '1.75rem',
  fontWeight: 500,
  color: colors.primary.DEFAULT,
  margin: 0,
  position: 'relative',
  zIndex: 10,
  '@media': { [bp.md]: { fontSize: '2.5rem' } }
});

export const stackSubtitle = style({
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: colors.accent.DEFAULT,
  fontWeight: 600,
  position: 'relative',
  zIndex: 10,
});

export const stackDesc = style({
  fontSize: '0.875rem',
  color: colors.primary.muted,
  lineHeight: 1.8,
  fontFamily: fonts.sans,
  fontWeight: 300,
  maxWidth: '28rem',
  position: 'relative',
  zIndex: 10,
});

export const stackLink = style({
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: colors.primary.DEFAULT,
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontWeight: 600,
  textDecoration: 'none',
  borderBottom: `1px solid ${colors.accent.DEFAULT}`,
  paddingBottom: '0.25rem',
  width: 'fit-content',
  position: 'relative',
  zIndex: 10,
  transitionProperty: 'color',
  transitionDuration: duration.slow,
  '@media': {
    '(hover: hover)': {
      ':hover': { color: colors.accent.DEFAULT }
    },
    [bp.md]: { marginTop: '1rem', }
  }
});

export const stackLinkArrow = style({
  width: '14px',
  height: '14px',
  color: colors.accent.DEFAULT,
  transitionProperty: 'transform',
  transitionDuration: duration.slow,
});
globalStyle(`${stackLink}:hover ${stackLinkArrow}`, {
  '@media': {
    '(hover: hover)': { transform: 'translate(4px,-4px)' }
  }
});

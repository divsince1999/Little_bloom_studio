import { style, globalStyle } from '@vanilla-extract/css';
import { colors, bp, easing, duration, fonts } from '@/styles/theme';
import * as u from '@/styles/utils.css';

// ─── Section Wrapper ────────────────────────────────────────────
export const wrapper = style({
  position: 'relative',
  overflow: 'hidden',
  paddingTop: '6rem',
  paddingBottom: '6rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '50vh',
  '@media': {
    [bp.md]: {
      paddingTop: '8rem',
      paddingBottom: '8rem',
    }
  }
});

export const parallaxBg = style({
  position: 'absolute',
  inset: 0,
  zIndex: 0,
  backgroundImage: `url('/images/Reserve_Your_Date.webp')`,
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  backgroundRepeat: 'no-repeat',
  // Instead of background-attachment: fixed (which breaks on iOS Safari)
  // We apply a subtle scale or just leave it absolute to scroll naturally on mobile
  // On desktop we could use sticky or just let it scroll. We'll let it scroll naturally.
});

export const overlay = style({
  position: 'absolute',
  inset: 0,
  zIndex: 1,
  backgroundColor: 'rgba(9, 9, 11, 0.65)', // Dark overlay for text readability
});

// ─── Container ──────────────────────────────────────────────────
export const container = style({
  position: 'relative',
  zIndex: 10,
  width: '100%',
  maxWidth: '52rem',
  margin: '0 auto',
  paddingLeft: '1.5rem',
  paddingRight: '1.5rem',
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  gap: '2.5rem',
  '@media': {
    [bp.md]: {
      paddingLeft: '3rem',
      paddingRight: '3rem',
    },
    [bp.lg]: { paddingLeft: '4rem', paddingRight: '4rem' },
  }
});

// ─── Text Group ─────────────────────────────────────────────────
export const textGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

export const subtitle = style({
  fontSize: '10px',
  textTransform: 'uppercase',
  letterSpacing: '0.3em',
  color: colors.accent.DEFAULT,
  fontWeight: 600,
});

export const title = style({
  fontFamily: fonts.serif,
  fontSize: '2rem',
  lineHeight: 1.2,
  fontWeight: 500,
  letterSpacing: '-0.02em',
  color: colors.primary.DEFAULT,
  margin: 0,
  '@media': {
    [bp.sm]: {
      fontSize: '2.5rem',
    },
    [bp.md]: {
      fontSize: '3rem',
      lineHeight: 1.1,
    }
  }
});

export const description = style({
  fontSize: '0.875rem',
  color: colors.primary.muted,
  maxWidth: '30rem',
  margin: '0 auto',
  lineHeight: 1.7,
});

// ─── Button Group ───────────────────────────────────────────────
export const buttonGroup = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  justifyContent: 'center',
  gap: '0.75rem',
  '@media': {
    [bp.sm]: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: '1rem',
    }
  }
});

// ─── Buttons ────────────────────────────────────────────────────
const baseButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '0.6875rem',
  textTransform: 'uppercase',
  letterSpacing: '0.2em',
  borderRadius: '9999px',
  padding: '0.875rem 1.5rem',
  transitionProperty: 'color, background-color, border-color, transform, box-shadow',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  textDecoration: 'none',
  cursor: 'pointer',
  fontWeight: 500,
  whiteSpace: 'nowrap',
  gap: '0.625rem',
  '@media': {
    [bp.sm]: {
      fontSize: '0.75rem',
      padding: '1rem 2rem',
    }
  },
  selectors: {
    '&:active': {
      transform: 'scale(0.97)',
    }
  }
});

// Secondary button: visible surface with defined border — no more floating text
export const secondaryButton = style([baseButton, {
  backgroundColor: 'transparent',
  color: colors.primary.DEFAULT,
  border: `1px solid ${colors.primary.DEFAULT}`,
  selectors: {
    '&:hover': {
      backgroundColor: colors.surface[200],
      borderColor: colors.surface[200],
      color: colors.primary.DEFAULT,
    }
  }
}]);

export const icon = style({
  width: '1rem',
  height: '1rem',
  fill: 'currentColor',
  flexShrink: 0,
  transitionProperty: 'transform',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
});

globalStyle(`${buttonGroup} .${u.btnWa}`, {
  width: 'max-content',
  margin: '0 auto',
});

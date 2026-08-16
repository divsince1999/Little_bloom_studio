import { style } from '@vanilla-extract/css';
import { bp, colors, easing, duration, tracking } from '@/styles/theme';

export const link = style({
  display: 'inline-block',
  outline: 'none',
  borderRadius: '2px',
  transitionProperty: 'opacity',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  selectors: {
    '&:focus-visible': {
      boxShadow: `0 0 0 2px ${colors.background}, 0 0 0 4px ${colors.accent.DEFAULT}`,
    }
  }
});

export const wrapper = style({
  display: 'inline-flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
});

export const imageWrap = style({
  position: 'relative',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const image = style({
  width: 'auto',
  height: '3.5rem',
  '@media': {
    [bp.md]: {
      height: '4rem',
    },
    [bp.lg]: {
      height: '5rem',
    }
  }
});

export const subtitle = style({
  fontSize: '9px',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: `rgba(226,192,141,0.9)`, // accent/90
  fontWeight: 500,
  marginTop: '2px',
  '@media': {
    [bp.md]: { fontSize: '10px' }
  }
});

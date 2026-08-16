import { style } from '@vanilla-extract/css';
import { colors, fonts, duration, easing } from '@/styles/theme';

export const nav = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  marginBottom: '4rem',
  fontSize: '0.75rem',
  fontFamily: fonts.sans,
  color: colors.primary.muted,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
});

export const link = style({
  color: colors.primary.muted,
  textDecoration: 'none',
  transitionProperty: 'color',
  transitionDuration: duration.fast,
  transitionTimingFunction: easing.out,
  ':hover': {
    color: colors.accent.DEFAULT,
  },
});

export const separator = style({
  color: colors.surface[300],
  userSelect: 'none',
});

export const current = style({
  color: colors.primary.DEFAULT,
  fontWeight: 500,
});

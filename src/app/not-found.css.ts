import { style } from '@vanilla-extract/css';
import { colors, fonts } from '@/styles/theme';

export const wrap = style({
  width: '100%',
  minHeight: '70vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const content = style({
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
  alignItems: 'center',
});

export const title = style({
  fontFamily: fonts.serif,
  fontSize: 'clamp(2rem, 5vw + 1rem, 3rem)',
  fontWeight: 500,
  color: colors.primary.DEFAULT,
  margin: 0,
});

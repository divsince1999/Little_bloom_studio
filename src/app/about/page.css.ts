import { style, globalStyle } from '@vanilla-extract/css';
import { colors, bp, fonts, easing, duration, tracking } from '@/styles/theme';

export const pageWrap = style({ width: '100%' });

// ─── Bio Section ────────────────────────────────────────────────
export const bioImageWrap = style({
  overflow: 'hidden',
  borderRadius: '1rem',
  boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
  border: `1px solid ${colors.surface[200]}`,
});

export const bioImage = style({
  width: '100%',
  height: '100%',
  maxHeight: '80vh',
  objectFit: 'cover',
  objectPosition: 'top',
  aspectRatio: '3/4',
  transitionProperty: 'transform',
  transitionDuration: duration.slower,
  transitionTimingFunction: easing.out,
});

export const bioTextWrap = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
});

export const bioHeader = style({ display: 'flex', flexDirection: 'column', gap: '0.5rem' });

export const bioName = style({
  fontFamily: fonts.serif,
  fontSize: '2.25rem',
  fontWeight: 500,
  letterSpacing: '-0.02em',
  color: colors.primary.DEFAULT,
  margin: 0,
  '@media': { [bp.sm]: { fontSize: '3rem' } }
});

export const bioTitle = style({
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: colors.accent.DEFAULT,
  fontWeight: 500,
});

export const bioActions = style({
  paddingTop: '1rem',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '1rem',
});

export const igBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  paddingLeft: '1.5rem',
  paddingRight: '1.5rem',
  paddingTop: '0.875rem',
  paddingBottom: '0.875rem',
  backgroundColor: colors.surface[100],
  border: `1px solid ${colors.surface[200]}`,
  color: colors.primary.DEFAULT,
  fontWeight: 500,
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  borderRadius: '9999px',
  textDecoration: 'none',
  transitionProperty: 'border-color, color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  selectors: {
    '&:hover': { borderColor: colors.accent.DEFAULT, color: colors.accent.DEFAULT },
    '&:active': { transform: 'scale(0.95)' },
  }
});

// ─── Specialties Section ────────────────────────────────────────
export const specWrap = style({
  maxWidth: '56rem',
  margin: '0 auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
});

export const specHeader = style({
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
});

export const specH2 = style({
  fontFamily: fonts.serif,
  fontSize: '1.875rem',
  fontWeight: 500,
  color: colors.primary.DEFAULT,
  margin: 0,
});

export const specGrid = style({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '1.5rem',
  '@media': { [bp.md]: { gridTemplateColumns: '1fr 1fr' } }
});

export const specCard = style({
  padding: '1.5rem',
  borderRadius: '0.75rem',
  backgroundColor: colors.surface[100],
  border: `1px solid rgba(26,26,30,0.8)`,
  display: 'flex',
  alignItems: 'flex-start',
  gap: '1rem',
});

export const specIcon = style({
  color: colors.accent.DEFAULT,
  flexShrink: 0,
  marginTop: '0.125rem',
});

export const specText = style({
  fontSize: '0.875rem',
  fontFamily: fonts.serif,
  color: colors.primary.DEFAULT,
});

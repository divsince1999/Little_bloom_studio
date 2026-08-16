/**
 * Shared utility styles used across multiple pages.
 * Reusable atomic classes to replace common Tailwind utilities.
 */
import { style } from '@vanilla-extract/css';
import { colors, bp, easing, duration, tracking, fonts } from '@/styles/theme';

// ─── Layout ─────────────────────────────────────────────────────
export const fullWidth = style({ width: '100%' });
export const centreText = style({ textAlign: 'center' });

export const flex = style({ display: 'flex' });
export const flexCol = style({ display: 'flex', flexDirection: 'column' });
export const flexWrap = style({ display: 'flex', flexWrap: 'wrap' });
export const itemsCenter = style({ alignItems: 'center' });
export const justifyBetween = style({ justifyContent: 'space-between' });
export const justifyCenter = style({ justifyContent: 'center' });

export const grid2 = style({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '1.5rem',
  '@media': { [bp.md]: { gridTemplateColumns: '1fr 1fr' } }
});

export const gridHero = style({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '3rem',
  alignItems: 'center',
  '@media': { [bp.lg]: { gridTemplateColumns: '5fr 7fr' } }
});

// ─── Typography ─────────────────────────────────────────────────
export const label = style({
  fontSize: '11px',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: colors.accent.DEFAULT,
  fontWeight: 600,
});

export const h1Serif = style({
  fontFamily: fonts.serif,
  fontSize: '2.25rem',
  fontWeight: 500,
  letterSpacing: '-0.02em',
  color: colors.primary.DEFAULT,
  margin: 0,
  '@media': { [bp.sm]: { fontSize: '3rem' } }
});

export const h2Serif = style({
  fontFamily: fonts.serif,
  fontSize: '1.875rem',
  fontWeight: 500,
  letterSpacing: '-0.02em',
  color: colors.primary.DEFAULT,
  margin: 0,
  '@media': { [bp.sm]: { fontSize: '2.25rem' } }
});

export const h3Serif = style({
  fontFamily: fonts.serif,
  fontSize: '1.5rem',
  fontWeight: 500,
  letterSpacing: '-0.02em',
  color: colors.primary.DEFAULT,
  margin: 0,
});

export const bodyMuted = style({
  fontSize: '0.875rem',
  color: colors.primary.muted,
  lineHeight: 1.75,
  fontFamily: fonts.sans,
  fontWeight: 300,
});

export const mono = style({ fontFamily: 'monospace', fontSize: '0.75rem', color: colors.accent.DEFAULT });

export const accentText = style({ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: tracking.widest, color: colors.accent.DEFAULT, fontWeight: 500 });

// ─── Buttons ────────────────────────────────────────────────────
export const btnPrimary = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  paddingLeft: '2rem',
  paddingRight: '2rem',
  paddingTop: '1rem',
  paddingBottom: '1rem',
  backgroundColor: colors.primary.DEFAULT,
  color: colors.background,
  fontWeight: 600,
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  borderRadius: '9999px',
  textDecoration: 'none',
  transitionProperty: 'background-color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  selectors: {
    '&:hover': { backgroundColor: colors.accent.DEFAULT },
    '&:active': { transform: 'scale(0.95)' },
  }
});

export const btnWa = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  paddingLeft: '1rem',
  paddingRight: '1rem',
  paddingTop: '0.5rem',
  paddingBottom: '0.5rem',
  backgroundColor: colors.emerald[600],
  color: colors.white,
  fontWeight: 600,
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  borderRadius: '9999px',
  textDecoration: 'none',
  transitionProperty: 'background-color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  selectors: {
    '&:hover': { backgroundColor: colors.emerald[500] },
    '&:active': { transform: 'scale(0.95)' },
  },
  '@media': {
    [bp.md]: {
      paddingLeft: '1.5rem',
      paddingRight: '1.5rem',
      paddingTop: '0.75rem',
      paddingBottom: '0.75rem',
      fontSize: '0.75rem',
    }
  }
});

export const btnOutline = style({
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

// ─── Cards ──────────────────────────────────────────────────────
export const card = style({
  padding: '1.5rem',
  borderRadius: '0.75rem',
  backgroundColor: colors.surface[100],
  border: `1px solid rgba(26,26,30,0.8)`,
  transitionProperty: 'border-color, box-shadow, transform',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  selectors: {
    '&:hover': {
      borderColor: `rgba(226,192,141,0.4)`,
      boxShadow: '0 20px 40px -8px rgba(0,0,0,0.4)',
      transform: 'translateY(-4px)',
    }
  }
});

export const cardFlat = style({
  padding: '1.5rem',
  borderRadius: '0.75rem',
  backgroundColor: colors.surface[100],
  border: `1px solid rgba(26,26,30,0.8)`,
  display: 'flex',
  alignItems: 'flex-start',
  gap: '1rem',
});

// ─── Dividers ───────────────────────────────────────────────────
export const borderBottom = style({ borderBottom: `1px solid rgba(26,26,30,0.6)` });
export const borderTop = style({ borderTop: `1px solid rgba(26,26,30,0.4)` });

// ─── Section variants ───────────────────────────────────────────
export const surfaceSection = style({
  backgroundColor: `rgba(18,18,21,0.4)`,
  borderTop: `1px solid rgba(26,26,30,0.6)`,
});

export const quoteBlock = style({
  fontFamily: fonts.serif,
  fontSize: '1.25rem',
  color: colors.primary.DEFAULT,
  fontStyle: 'italic',
  borderLeft: `2px solid ${colors.accent.DEFAULT}`,
  paddingLeft: '1.5rem',
  paddingTop: '0.5rem',
  paddingBottom: '0.5rem',
});

// ─── Image frame ────────────────────────────────────────────────
export const imageFrame = style({
  borderRadius: '1rem',
  overflow: 'hidden',
  boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
  border: `1px solid ${colors.surface[200]}`,
});

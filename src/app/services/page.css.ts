import { style, globalStyle } from '@vanilla-extract/css';
import { colors, bp, fonts, easing, duration, tracking } from '@/styles/theme';

export const pageWrap = style({ width: '100%' });

// ─── Header ─────────────────────────────────────────────────────
export const header = style({
  textAlign: 'center',
  maxWidth: '48rem',
  margin: '0 auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  marginBottom: '2rem',
  '@media': {
    [bp.sm]: { marginBottom: '4rem', },
  }
});

// ─── Service Cards ──────────────────────────────────────────────
export const cardList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
  '@media': {
    [bp.md]: { marginBottom: '4rem', },
  }
});

export const card = style({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '1.25rem',
  alignItems: 'center',
  padding: '1rem',
  borderRadius: '1rem',
  backgroundColor: `rgba(18,18,21,0.6)`,
  border: `1px solid rgba(26,26,30,0.8)`,
  transitionProperty: 'border-color, box-shadow',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  '@media': {
    [bp.md]: {
      padding: '2rem',
      gap: '2rem',
    },
    [bp.lg]: {
      gridTemplateColumns: '1fr 1fr',
      padding: '3rem',
    },
    '(hover: hover)': {
      ':hover': {
        borderColor: `rgba(226,192,141,0.4)`,
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
      }
    }
  }
});

export const cardImageCol = style({
  overflow: 'hidden',
  borderRadius: '0.75rem',
});

export const cardImage = style({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  aspectRatio: '4/3',
  transitionProperty: 'transform',
  transitionDuration: duration.slower,
  transitionTimingFunction: easing.out,
});
globalStyle(`${card}:hover ${cardImage}`, {
  '@media': {
    '(hover: hover)': { transform: 'scale(1.05)' }
  }
});

export const order1 = style({ '@media': { [bp.lg]: { order: 1 } } });
export const order2 = style({ '@media': { [bp.lg]: { order: 2 } } });

export const cardContent = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem',
  '@media': {
    [bp.sm]: { gap: '1.5rem', },
  }
});

export const cardTitle = style({
  fontFamily: fonts.serif,
  fontSize: '1.875rem',
  fontWeight: 500,
  color: colors.primary.DEFAULT,
  transitionProperty: 'color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  margin: 0,
});
globalStyle(`${card}:hover ${cardTitle}`, {
  '@media': {
    '(hover: hover)': { color: colors.accent.DEFAULT }
  }
});

export const listWrap = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  paddingTop: '0.5rem',
});

export const listLabel = style({
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: colors.primary.DEFAULT,
  fontWeight: 600,
});

export const listUl = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  listStyle: 'none',
  padding: 0,
  margin: 0,
});

export const listLi = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '0.625rem',
  fontSize: '0.75rem',
  color: colors.primary.muted,
  fontFamily: fonts.sans,
});

export const linkBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: tracking.widest,
  color: colors.primary.DEFAULT,
  fontWeight: 600,
  textDecoration: 'none',
  transitionProperty: 'color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  '@media': {
    '(hover: hover)': {
      ':hover': { color: colors.accent.DEFAULT }
    }
  }
});

export const linkArrow = style({
  width: '1rem',
  height: '1rem',
  color: colors.accent.DEFAULT,
  transitionProperty: 'transform',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
});
globalStyle(`${linkBtn}:hover ${linkArrow}`, {
  '@media': {
    '(hover: hover)': { transform: 'translateX(4px)' }
  }
});

// ─── Workflow Section ───────────────────────────────────────────
export const workflowGrid = style({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '1.5rem',
  '@media': {
    [bp.sm]: { gridTemplateColumns: '1fr 1fr' },
    [bp.lg]: { gridTemplateColumns: '1fr 1fr 1fr 1fr' },
  }
});

export const workflowCard = style({
  padding: '1.5rem',
  borderRadius: '0.75rem',
  backgroundColor: colors.surface[100],
  border: `1px solid rgba(26,26,30,0.8)`,
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  transitionProperty: 'border-color, box-shadow, transform',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  '@media': {
    '(hover: hover)': {
      ':hover': {
        borderColor: `rgba(226,192,141,0.4)`,
        boxShadow: '0 20px 25px -5px rgba(0,0,0,0.4)',
        transform: 'translateY(-4px)',
      }
    }
  }
});

export const stepNum = style({
  fontFamily: fonts.serif,
  fontSize: '1.5rem',
  color: colors.accent.DEFAULT,
  fontWeight: 500,
  transitionProperty: 'transform',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
});
globalStyle(`${workflowCard}:hover ${stepNum}`, {
  '@media': {
    '(hover: hover)': { transform: 'scale(1.1)', transformOrigin: 'left center' }
  }
});

export const stepTitle = style({
  fontFamily: fonts.serif,
  fontSize: '1.125rem',
  color: colors.primary.DEFAULT,
  margin: 0,
  transitionProperty: 'color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
});
globalStyle(`${workflowCard}:hover ${stepTitle}`, {
  '@media': {
    '(hover: hover)': { color: colors.accent.DEFAULT }
  }
});

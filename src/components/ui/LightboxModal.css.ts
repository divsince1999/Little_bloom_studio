import { style } from '@vanilla-extract/css';
import { colors, bp, easing, duration, tracking, fonts } from '@/styles/theme';

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 100,
  backgroundColor: `rgba(9,9,11,0.95)`,
  backdropFilter: 'blur(24px)',
  WebkitBackdropFilter: 'blur(24px)',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  paddingTop: 'calc(1rem + env(safe-area-inset-top, 0px))',
  paddingBottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))',
  paddingLeft: 'calc(1rem + env(safe-area-inset-left, 0px))',
  paddingRight: 'calc(1rem + env(safe-area-inset-right, 0px))',
  animation: 'fadeIn 0.35s cubic-bezier(0.16,1,0.3,1) forwards',
  '@media': { [bp.md]: { 
    paddingTop: 'calc(2rem + env(safe-area-inset-top, 0px))',
    paddingBottom: 'calc(2rem + env(safe-area-inset-bottom, 0px))',
    paddingLeft: 'calc(2rem + env(safe-area-inset-left, 0px))',
    paddingRight: 'calc(2rem + env(safe-area-inset-right, 0px))',
  } }
});

export const topBar = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  zIndex: 10,
});

export const counter = style({
  fontSize: '0.75rem',
  fontFamily: 'monospace',
  color: colors.primary.muted,
  letterSpacing: tracking.widest,
});

export const closeBtn = style({
  padding: '0.625rem',
  borderRadius: '9999px',
  backgroundColor: colors.surface[100],
  color: colors.primary.DEFAULT,
  border: `1px solid ${colors.surface[200]}`,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: '44px',
  minHeight: '44px',
  transitionProperty: 'background-color, color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  selectors: {
    '&:hover': { backgroundColor: colors.surface[200], color: colors.accent.DEFAULT },
  }
});

export const imageArea = style({
  position: 'relative',
  flexGrow: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '1rem 0.5rem',
  overflow: 'hidden',
});

export const navBtn = style({
  position: 'absolute',
  zIndex: 20,
  padding: '0.75rem',
  borderRadius: '9999px',
  backgroundColor: `rgba(18,18,21,0.8)`,
  color: colors.primary.DEFAULT,
  border: `1px solid ${colors.surface[200]}`,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: '44px',
  minHeight: '44px',
  boxShadow: '0 20px 25px -5px rgba(0,0,0,0.4)',
  transitionProperty: 'background-color, color',
  transitionDuration: duration.slow,
  transitionTimingFunction: easing.out,
  selectors: {
    '&:hover': { backgroundColor: colors.surface[200], color: colors.accent.DEFAULT },
  }
});

export const navBtnLeft  = style([navBtn, { left: '0.5rem', '@media': { [bp.md]: { left: '1.5rem' } } }]);
export const navBtnRight = style([navBtn, { right: '0.5rem', '@media': { [bp.md]: { right: '1.5rem' } } }]);

export const imageFrame = style({
  position: 'relative',
  maxWidth: '72rem',
  maxHeight: '80vh',
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const caption = style({
  textAlign: 'center',
  paddingTop: '0.5rem',
  paddingBottom: '0.5rem',
  zIndex: 10,
});

export const captionText = style({
  fontSize: '0.75rem',
  color: colors.primary.DEFAULT,
  fontFamily: fonts.sans,
  fontWeight: 300,
  maxWidth: '36rem',
  margin: '0 auto',
});

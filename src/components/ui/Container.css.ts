import { style } from '@vanilla-extract/css';
import { bp } from '@/styles/theme';

// ─── Base Container ─────────────────────────────────────────────
const base = style({
  marginLeft: 'auto',
  marginRight: 'auto',
  width: '100%',
  paddingLeft: '1rem',   // px-6
  paddingRight: '1rem',
  '@media': {
    [bp.md]: {
      paddingLeft: '3rem',   // md:px-12
      paddingRight: '3rem',
    },
    [bp.lg]: {
      paddingLeft: '4rem',   // lg:px-16
      paddingRight: '4rem',
    },
  },
});

export const sizeDefault = style([base, { maxWidth: '80rem' }]);  // max-w-[1440px]
export const sizeNarrow = style([base, { maxWidth: '64rem' }]);  // max-w-5xl
export const sizeWide = style([base, { maxWidth: '96rem' }]);  // max-w-[1536px]
export const sizeFull = style([base, { maxWidth: '100%' }]);

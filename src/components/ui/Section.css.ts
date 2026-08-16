import { style } from '@vanilla-extract/css';
import { fluidSpace } from '@/styles/theme';

// ─── Section Base ───────────────────────────────────────────────
const base = style({
  position: 'relative',
  width: '100%',
});

export const paddingNone = style([base]);
export const paddingSm   = style([base, { paddingTop: fluidSpace.sectionSm, paddingBottom: fluidSpace.sectionSm }]);
export const paddingMd   = style([base, { paddingTop: fluidSpace.sectionMd, paddingBottom: fluidSpace.sectionMd }]);
export const paddingLg   = style([base, { paddingTop: fluidSpace.sectionLg, paddingBottom: fluidSpace.sectionLg }]);
export const paddingXl   = style([base, { paddingTop: fluidSpace.sectionXl, paddingBottom: fluidSpace.sectionXl }]);

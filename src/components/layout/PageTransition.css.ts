import { style, keyframes } from '@vanilla-extract/css';
import { easing } from '@/styles/theme';

const fadeIn = keyframes({
  '0%': { opacity: 0, transform: 'translateY(4px)' },
  '100%': { opacity: 1, transform: 'translateY(0)' }
});

export const pageTransition = style({
  width: '100%',
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  animation: `${fadeIn} 0.4s ${easing.out} forwards`,
});

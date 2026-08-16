/**
 * Central design token system — single source of truth for all styles.
 * All .css.ts files import from here.
 */

// ─── Color Palette ─────────────────────────────────────────────
export const colors = {
  background: '#09090b',
  surface: {
    100: '#121215',
    200: '#1a1a1e',
    300: '#26262c',
  },
  primary: {
    DEFAULT: '#f4f4f0',
    muted: '#a1a1aa',
    dark: '#71717a',
  },
  accent: {
    DEFAULT: '#e2c08d',
    muted: '#b89762',
    dark: '#7c6239',
  },
  white: '#ffffff',
  emerald: {
    500: '#10b981',
    600: '#059669',
  },
  transparent: 'transparent',
} as const;

// ─── Breakpoints (matching Tailwind defaults) ───────────────────
export const bp = {
  sm: 'screen and (min-width: 640px)',
  md: 'screen and (min-width: 768px)',
  lg: 'screen and (min-width: 1024px)',
  xl: 'screen and (min-width: 1280px)',
  '2xl': 'screen and (min-width: 1536px)',
} as const;

// ─── Typography ─────────────────────────────────────────────────
export const fonts = {
  sans: 'var(--font-sans), Inter, -apple-system, BlinkMacSystemFont, sans-serif',
  serif: 'var(--font-serif), Playfair Display, Georgia, serif',
  mono: 'var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
} as const;

export const fluidText = {
  h1: 'clamp(2.5rem, 5vw + 1rem, 5rem)',
  h2: 'clamp(1.875rem, 4vw + 1rem, 3rem)',
  h3: 'clamp(1.5rem, 3vw + 0.5rem, 2.25rem)',
  body: 'clamp(1rem, 2vw + 0.5rem, 1.25rem)',
  bodyLg: 'clamp(1.125rem, 2.5vw + 0.5rem, 1.5rem)',
} as const;

// ─── Spacing ────────────────────────────────────────────────────
export const fluidSpace = {
  sectionSm: 'clamp(3rem, 5vw + 1rem, 4rem)',
  sectionMd: 'clamp(4rem, 6vw + 1rem, 6rem)',
  sectionLg: 'clamp(5rem, 8vw + 2rem, 9rem)',
  sectionXl: 'clamp(8rem, 10vw + 2rem, 12rem)',
} as const;

// ─── Letter Spacing ─────────────────────────────────────────────
export const tracking = {
  tighter: '-0.04em',
  tight: '-0.02em',
  normal: '0em',
  widest: '0.25em',
  mega: '0.4em',
} as const;

// ─── Easing ─────────────────────────────────────────────────────
export const easing = {
  out: 'cubic-bezier(0.16, 1, 0.3, 1)',
  standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
} as const;

// ─── Transitions ────────────────────────────────────────────────
export const duration = {
  fast: '0.15s',
  normal: '0.3s',
  slow: '0.5s',
  slower: '0.7s',
  slowest: '1s',
} as const;

// ─── Z-Index ────────────────────────────────────────────────────
export const zIndex = {
  base: 0,
  above: 10,
  nav: 50,
  modal: 100,
} as const;

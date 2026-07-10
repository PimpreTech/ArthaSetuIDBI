// ─────────────────────────────────────────────────────────────
// ArthaSetu – Design Tokens
// Quiet-premium visual language: deep teal, navy, warm amber.
// ─────────────────────────────────────────────────────────────

export const colors = {
  // Primary palette – deep teal (trustworthy, premium)
  primary: {
    50: '#E6F7F7',
    100: '#B3E8E8',
    200: '#80D9D9',
    300: '#4DCACA',
    400: '#26BFBF',
    500: '#0D9488', // main primary
    600: '#0B7A70',
    700: '#096058',
    800: '#074740',
    900: '#042F2A',
    950: '#021A17',
  },
  // Navy for dark backgrounds
  navy: {
    50: '#E8EDF5',
    100: '#C5D0E6',
    200: '#9FB3D6',
    300: '#7896C6',
    400: '#5A80BA',
    500: '#1E3A5F',
    600: '#19305A',
    700: '#132750',
    800: '#0E1D3D',
    900: '#0A1628',
    950: '#060E1A',
  },
  // Accent
  accent: {
    500: '#F59E0B', // warm amber for CTAs
    600: '#D97706',
    700: '#B45309',
  },
  // Semantic
  success: '#10B981', // gains – green
  error: '#DC6B6B',   // losses – muted red (not alarmist)
  warning: '#F59E0B',
  info: '#3B82F6',
  // Neutrals
  neutral: {
    0: '#FFFFFF',
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
    950: '#020617',
  },
  // Background
  background: {
    primary: '#F8FAFC',
    secondary: '#FFFFFF',
    dark: '#0A1628',
    card: '#FFFFFF',
    elevated: '#FFFFFF',
  },
} as const;

export const typography = {
  fontFamily: {
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: '"JetBrains Mono", "Fira Code", monospace',
  },
  fontSize: {
    xs: '0.75rem',      // 12px
    sm: '0.875rem',     // 14px
    base: '1rem',       // 16px
    lg: '1.125rem',     // 18px
    xl: '1.25rem',      // 20px
    '2xl': '1.5rem',    // 24px
    '3xl': '1.875rem',  // 30px
    '4xl': '2.25rem',   // 36px
    '5xl': '3rem',      // 48px
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

export const spacing = {
  0: '0',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  5: '1.25rem',   // 20px
  6: '1.5rem',    // 24px
  8: '2rem',      // 32px
  10: '2.5rem',   // 40px
  12: '3rem',     // 48px
  16: '4rem',     // 64px
  20: '5rem',     // 80px
} as const;

export const borderRadius = {
  sm: '0.375rem',   // 6px
  md: '0.5rem',     // 8px
  lg: '0.75rem',    // 12px
  xl: '1rem',       // 16px
  '2xl': '1.5rem',  // 24px
  full: '9999px',
} as const;

export const shadows = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',
  glow: '0 0 20px rgba(13, 148, 136, 0.15)',
  card: '0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)',
  elevated: '0 10px 40px rgba(0, 0, 0, 0.08)',
} as const;

export const transitions = {
  fast: '150ms ease',
  normal: '250ms ease',
  slow: '350ms ease',
  spring: { type: 'spring' as const, stiffness: 300, damping: 30 },
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
} as const;

export const zIndex = {
  dropdown: 1000,
  sticky: 1020,
  modal: 1040,
  tooltip: 1060,
  toast: 1080,
  avatar: 1100,
} as const;

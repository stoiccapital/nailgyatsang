/**
 * Design Token System - Nailgyatsang Premium Nail Salon Brand
 * 
 * Light-mode only, girly premium aesthetic
 * All tokens must be used consistently across components
 */

// Brand Colors
export const colors = {
  bg: '#FFFFFF',
  surface: '#F8DDE8', // soft blush
  surfaceAlt: '#F3E9D7', // champagne beige
  text: '#6E6E6E', // warm grey
  heading: '#A97D95', // mauve neutral
  primary: '#E86BA7', // rose pink CTA
  primaryHover: '#C43A7A', // deep berry
} as const;

// Spacing Scale (consistent 4px base unit)
export const spacing = {
  0: '0',
  4: '4px',
  8: '8px',
  12: '12px',
  16: '16px',
  20: '20px',
  24: '24px',
  32: '32px',
  40: '40px',
  48: '48px',
  64: '64px',
} as const;

// Typography Sizes
export const fontSize = {
  xs: '0.75rem', // 12px
  sm: '0.875rem', // 14px
  base: '1rem', // 16px
  lg: '1.125rem', // 18px
  xl: '1.25rem', // 20px
  '2xl': '1.5rem', // 24px
  '3xl': '1.875rem', // 30px
  '4xl': '2.25rem', // 36px
  '5xl': '3rem', // 48px
  '6xl': '3.75rem', // 60px
} as const;

// Line Heights
export const lineHeight = {
  compact: '1.2',
  normal: '1.5',
  relaxed: '1.75',
} as const;

// Font Families
export const fontFamily = {
  heading: ['"Playfair Display"', 'Georgia', 'serif'], // modern, soft, feminine
  body: ['"Inter"', '"Helvetica Neue"', 'Arial', 'sans-serif'], // clean beauty-industry style
} as const;

// Border Radius
export const borderRadius = {
  sm: '6px',
  md: '8px',
  lg: '10px',
} as const;

// Shadows (soft spa-like)
export const shadows = {
  sm: '0 1px 2px 0 rgba(169, 125, 149, 0.05)',
  md: '0 4px 6px -1px rgba(169, 125, 149, 0.1), 0 2px 4px -1px rgba(169, 125, 149, 0.06)',
  lg: '0 10px 15px -3px rgba(169, 125, 149, 0.1), 0 4px 6px -2px rgba(169, 125, 149, 0.05)',
} as const;

// Font Weights
export const fontWeight = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

// Component-specific tokens
export const tokens = {
  colors,
  spacing,
  fontSize,
  lineHeight,
  fontFamily,
  borderRadius,
  shadows,
  fontWeight,
} as const;

export type ColorToken = keyof typeof colors;
export type SpacingToken = keyof typeof spacing;
export type FontSizeToken = keyof typeof fontSize;
export type LineHeightToken = keyof typeof lineHeight;
export type BorderRadiusToken = keyof typeof borderRadius;
export type ShadowToken = keyof typeof shadows;
export type FontWeightToken = keyof typeof fontWeight;


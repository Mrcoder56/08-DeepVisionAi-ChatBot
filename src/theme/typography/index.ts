import type { TextStyle } from 'react-native';

/**
 * Typography tokens aligned with the Deep Vision AI Figma design system.
 * Uses clean geometric/system sans-serif metrics; custom font family names can
 * be plugged into `fontFamilies` once `.ttf`/`.otf` files are placed in
 * `src/assets/fonts/`.
 */
export interface FontFamilies {
  regular?: string;
  medium?: string;
  semiBold?: string;
  bold?: string;
}

export interface TypographyScale {
  heroTitle: TextStyle;
  brandTitle: TextStyle;
  screenTitle: TextStyle;
  sectionTitle: TextStyle;
  headerTitle: TextStyle;
  bodyLarge: TextStyle;
  bodyMedium: TextStyle;
  bodySmall: TextStyle;
  buttonLabel: TextStyle;
  eyebrow: TextStyle;
  caption: TextStyle;
}

export const fontFamilies: FontFamilies = {
  regular: undefined,
  medium: undefined,
  semiBold: undefined,
  bold: undefined,
};

export const typography: TypographyScale = {
  heroTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 38,
    lineHeight: 44,
    fontWeight: '700',
    letterSpacing: -0.7,
  },
  brandTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  screenTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  sectionTitle: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  headerTitle: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  bodyLarge: {
    fontFamily: fontFamilies.regular,
    fontSize: 16,
    lineHeight: 23,
    fontWeight: '400',
  },
  bodyMedium: {
    fontFamily: fontFamilies.regular,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400',
  },
  bodySmall: {
    fontFamily: fontFamilies.regular,
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: '400',
  },
  buttonLabel: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  eyebrow: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 11.5,
    lineHeight: 16,
    fontWeight: '600',
    letterSpacing: 2.2,
    textTransform: 'uppercase',
  },
  caption: {
    fontFamily: fontFamilies.regular,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400',
  },
};

import React, { createContext, useContext } from 'react';
import { colors, type ColorPalette } from './colors';
import { dimensions, type DimensionTokens } from './dimensions';
import {
  radii,
  spacing,
  type RadiusTokens,
  type SpacingTokens,
} from './spacing';
import {
  fontFamilies,
  typography,
  type FontFamilies,
  type TypographyScale,
} from './typography';

export interface AppTheme {
  colors: ColorPalette;
  fontFamilies: FontFamilies;
  typography: TypographyScale;
  spacing: SpacingTokens;
  radii: RadiusTokens;
  dimensions: DimensionTokens;
}

export const defaultTheme: AppTheme = {
  colors,
  fontFamilies,
  typography,
  spacing,
  radii,
  dimensions,
};

const ThemeContext = createContext<AppTheme>(defaultTheme);

export interface ThemeProviderProps {
  theme?: AppTheme;
  children: React.ReactNode;
}

export function ThemeProvider({
  theme = defaultTheme,
  children,
}: ThemeProviderProps): React.JSX.Element {
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): AppTheme {
  return useContext(ThemeContext);
}

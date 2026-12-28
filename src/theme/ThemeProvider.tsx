import React, { createContext, ReactNode, useContext } from 'react';
import { useColorScheme } from 'react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

export type ColorScheme = keyof typeof themes;
export type Theme = (typeof themes)[ColorScheme];

const ColorSchemeContext = createContext<ColorScheme | undefined>(undefined);

export interface ThemeProviderProps {
  children: ReactNode;
  /** Forces a theme. Without it, components follow the system setting. */
  colorScheme?: ColorScheme;
}

/**
 * Selects the light or dark theme for the components inside it.
 */
export function ThemeProvider({ children, colorScheme }: ThemeProviderProps) {
  return <ColorSchemeContext.Provider value={colorScheme}>{children}</ColorSchemeContext.Provider>;
}

/**
 * Returns the semantic colors of the current theme.
 */
export function useTheme(): Theme {
  const forced = useContext(ColorSchemeContext);
  const system = useColorScheme();

  return themes[forced ?? (system === 'dark' ? 'dark' : 'light')];
}

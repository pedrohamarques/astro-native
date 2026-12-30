import React, { createContext, ReactNode, useContext, useSyncExternalStore } from 'react';
import { Appearance, useColorScheme } from 'react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

export type ColorScheme = keyof typeof themes;
export type Theme = (typeof themes)[ColorScheme];

const ThemeContext = createContext<Theme | undefined>(undefined);

function getTheme(scheme: string | null | undefined): Theme {
  return themes[scheme === 'dark' ? 'dark' : 'light'];
}

function subscribeToSystem(listener: () => void) {
  const subscription = Appearance.addChangeListener(listener);

  return () => subscription.remove();
}

function subscribeToNothing() {
  return () => {};
}

export interface ThemeProviderProps {
  children: ReactNode;
  /** Forces a theme. Without it, components follow the system setting. */
  colorScheme?: ColorScheme;
}

/**
 * Selects the light or dark theme for the components inside it.
 */
export function ThemeProvider({ children, colorScheme }: ThemeProviderProps) {
  const system = useColorScheme();

  return <ThemeContext.Provider value={getTheme(colorScheme ?? system)}>{children}</ThemeContext.Provider>;
}

/**
 * Returns the semantic colors of the current theme.
 */
export function useTheme(): Theme {
  const provided = useContext(ThemeContext);
  // Only a component outside a provider listens to the system. A hook cannot be skipped, so inside one it gets a
  // subscription that does nothing.
  const system = useSyncExternalStore(
    provided ? subscribeToNothing : subscribeToSystem,
    () => (provided ? null : Appearance.getColorScheme()),
    () => null
  );

  return provided ?? getTheme(system);
}

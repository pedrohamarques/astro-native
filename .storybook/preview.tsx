import type { Decorator, Preview } from '@storybook/react-native-web-vite';
import React, { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { ColorScheme, ThemeProvider, useTheme } from '../src/theme';

function Canvas({ children }: { children: ReactNode }) {
  const theme = useTheme();

  return <View style={[styles.canvas, { backgroundColor: theme.background.default }]}>{children}</View>;
}

const withTheme: Decorator = (Story, context) => (
  <ThemeProvider colorScheme={context.globals.theme as ColorScheme}>
    <Canvas>
      <Story />
    </Canvas>
  </ThemeProvider>
);

const preview: Preview = {
  decorators: [withTheme],
  globalTypes: {
    theme: {
      description: 'Color scheme of the components',
      toolbar: { title: 'Theme', icon: 'contrast', items: ['light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light' },
  parameters: { layout: 'fullscreen', options: { storySort: { order: ['Foundations'] } } },
};

const styles = StyleSheet.create({
  canvas: { flexGrow: 1, padding: 16 },
});

export default preview;

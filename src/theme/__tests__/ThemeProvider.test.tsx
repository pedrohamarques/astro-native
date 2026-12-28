import React from 'react';
import * as ReactNative from 'react-native';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import { ColorScheme, ThemeProvider, useTheme } from '../ThemeProvider';

function Probe() {
  return <Text testID="probe">{useTheme().background.default}</Text>;
}

async function renderedBackground(systemScheme: 'light' | 'dark' | null, forced?: ColorScheme) {
  jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue(systemScheme as ColorScheme);
  const probe = <Probe />;
  const { getByTestId } = await render(forced ? <ThemeProvider colorScheme={forced}>{probe}</ThemeProvider> : probe);

  return getByTestId('probe').props.children;
}

afterEach(() => jest.restoreAllMocks());

describe('useTheme', () => {
  it('follows the system setting', async () => {
    expect(await renderedBackground('dark')).toBe(themes.dark.background.default);
  });

  it('uses the light theme when the system has no preference', async () => {
    expect(await renderedBackground(null)).toBe(themes.light.background.default);
  });

  it('lets ThemeProvider force a theme', async () => {
    expect(await renderedBackground('dark', 'light')).toBe(themes.light.background.default);
    expect(await renderedBackground('light', 'dark')).toBe(themes.dark.background.default);
  });
});

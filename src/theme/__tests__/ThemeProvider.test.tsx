import React from 'react';
import * as ReactNative from 'react-native';
import { Appearance, Text } from 'react-native';
import { act, render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import { ColorScheme, ThemeProvider, useTheme } from '../ThemeProvider';

function Probe() {
  return <Text testID="probe">{useTheme().background.default}</Text>;
}

async function renderedBackground(systemScheme: 'light' | 'dark' | null, forced?: ColorScheme) {
  // The provider reads the hook, and a component outside one reads `Appearance`.
  jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue(systemScheme as ColorScheme);
  jest.spyOn(Appearance, 'getColorScheme').mockReturnValue(systemScheme as ColorScheme);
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

  it('follows the system setting inside a provider that forces nothing', async () => {
    jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue('dark');
    const { getByTestId } = await render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    );

    expect(getByTestId('probe').props.children).toBe(themes.dark.background.default);
  });

  it('follows a change of the system setting outside a provider, until it unmounts', async () => {
    const remove = jest.fn();
    let change = () => {};
    jest.spyOn(Appearance, 'addChangeListener').mockImplementation((listener) => {
      change = () => listener({ colorScheme: 'dark' });
      return { remove } as unknown as ReturnType<typeof Appearance.addChangeListener>;
    });
    const scheme = jest.spyOn(Appearance, 'getColorScheme').mockReturnValue('light');
    const { getByTestId, unmount } = await render(<Probe />);

    scheme.mockReturnValue('dark');
    await act(() => change());
    expect(getByTestId('probe').props.children).toBe(themes.dark.background.default);

    await unmount();
    expect(remove).toHaveBeenCalled();
  });

  it('does not listen to the system inside a provider', async () => {
    const listen = jest.spyOn(Appearance, 'addChangeListener');
    await render(
      <ThemeProvider colorScheme="dark">
        <Probe />
      </ThemeProvider>
    );

    expect(listen).not.toHaveBeenCalled();
  });
});

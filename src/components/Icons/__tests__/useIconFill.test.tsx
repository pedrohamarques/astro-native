import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import { ThemeProvider } from '../../../theme';
import useIconFill from '../useIconFill';

function Fill({ color }: { color?: string }) {
  return <Text testID="fill">{String(useIconFill({ color, id: 'id' }))}</Text>;
}

describe('useIconFill', () => {
  it.each(['light', 'dark'] as const)("defaults to the %s theme's primary text color", async (scheme) => {
    const { getByTestId } = await render(
      <ThemeProvider colorScheme={scheme}>
        <Fill />
      </ThemeProvider>
    );

    expect(getByTestId('fill').props.children).toBe(themes[scheme].text.primary);
  });

  it('keeps a given color', async () => {
    const { getByTestId } = await render(<Fill color="red" />);

    expect(getByTestId('fill').props.children).toBe('red');
  });
});

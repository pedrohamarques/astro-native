import React, { ComponentRef, createRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import { ThemeProvider } from '../../../theme';
import CakeIcon from '../../../icons/CakeIcon';
import Tag from '../Tag';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

const { action, feedback } = themes.dark;

describe('Tag', () => {
  it.each([
    ['neutral', 'subtle', action.neutral.backgroundSubtle, action.neutral.foreground],
    ['neutral', 'solid', action.neutral.background, action.neutral.text],
    ['inverse', 'subtle', action.inverse.backgroundSubtle, action.inverse.foreground],
    ['success', 'subtle', feedback.success.background, feedback.success.text],
    ['warning', 'solid', feedback.warning.solid, feedback.warning.onSolid],
  ] as const)('has the colors of the %s intent, %s', async (intent, variant, backgroundColor, color) => {
    const { getByTestId, getByText } = await render(
      <ThemeProvider colorScheme="dark">
        <Tag testID="tag" intent={intent} variant={variant}>
          Paid
        </Tag>
      </ThemeProvider>
    );

    expect(style(getByTestId('tag'))).toMatchObject({ backgroundColor });
    expect(style(getByText('Paid'))).toMatchObject({ color });
  });

  it('is neutral and subtle by default, on one line, with an optional icon', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByTestId, getByText } = await render(
      <Tag ref={ref} testID="tag" icon={CakeIcon} style={{ marginTop: 7 }}>
        Birthday
      </Tag>
    );

    expect(ref.current).not.toBeNull();
    expect(style(getByTestId('tag'))).toMatchObject({
      backgroundColor: themes.light.action.neutral.backgroundSubtle,
      marginTop: 7,
    });
    expect(getByText('Birthday').props.numberOfLines).toBe(1);
    expect(getByTestId('Tag.Icon')).toBeTruthy();
  });
});

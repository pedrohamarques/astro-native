import React, { ComponentRef, createRef } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { render } from '@testing-library/react-native';
import { radius, shadows, themes } from '@pedrohalmeida/astro-tokens/native';

import { ThemeProvider } from '../../../theme';
import Card from '../Card';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

describe('Card', () => {
  afterEach(() => jest.restoreAllMocks());

  it('is an elevated surface with a shadow and padding', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByTestId, getByText } = await render(
      <ThemeProvider colorScheme="dark">
        <Card ref={ref} testID="card">
          <Text>Content</Text>
        </Card>
      </ThemeProvider>
    );

    expect(ref.current).not.toBeNull();
    expect(getByText('Content')).toBeTruthy();
    expect(style(getByTestId('card'))).toMatchObject({
      backgroundColor: themes.dark.background.elevated,
      borderRadius: radius[16],
      boxShadow: shadows[1].boxShadow,
      padding: 16,
    });
  });

  it('takes another shadow, spacing and style', async () => {
    const { getByTestId } = await render(
      <Card testID="card" elevation={3} padding={0} marginTop={8} style={{ width: 100 }} />
    );

    expect(style(getByTestId('card'))).toMatchObject({
      boxShadow: shadows[3].boxShadow,
      padding: 0,
      marginTop: 8,
      width: 100,
    });
  });

  it('can have no shadow', async () => {
    const { getByTestId } = await render(<Card testID="card" elevation={0} />);

    expect(style(getByTestId('card'))).not.toHaveProperty('boxShadow');
  });

  it('uses elevation on Android before version 9, which does not draw box shadows', async () => {
    jest.replaceProperty(Platform, 'OS', 'android');
    jest.spyOn(Platform, 'Version', 'get').mockReturnValue(27);
    const { getByTestId } = await render(<Card testID="card" elevation={2} />);

    expect(style(getByTestId('card'))).toMatchObject({ elevation: shadows[2].elevation });
    expect(style(getByTestId('card'))).not.toHaveProperty('boxShadow');
  });
});

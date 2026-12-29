import React, { ComponentRef, createRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { render } from '@testing-library/react-native';
import { themes } from '@pedrohalmeida/astro-tokens/native';

import Divider from '../Divider';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

describe('Divider', () => {
  it('is a thin horizontal line by default', async () => {
    const { getByRole } = await render(<Divider accessible />);

    expect(style(getByRole('separator'))).toEqual({
      alignSelf: 'stretch',
      backgroundColor: themes.light.border.subtle,
      height: 1,
    });
  });

  it('can be vertical, thicker and for inverse backgrounds', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByTestId } = await render(
      <Divider ref={ref} testID="divider" orientation="vertical" thickness={4} inverse style={{ marginTop: 7 }} />
    );

    expect(ref.current).not.toBeNull();
    expect(style(getByTestId('divider'))).toEqual({
      alignSelf: 'stretch',
      backgroundColor: themes.light.action.inverse.backgroundSubtle,
      width: 4,
      marginTop: 7,
    });
  });
});

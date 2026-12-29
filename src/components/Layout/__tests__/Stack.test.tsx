import React, { ComponentRef, createRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { render } from '@testing-library/react-native';

import Stack from '../Stack';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

describe('Stack', () => {
  it('is a column without space by default', async () => {
    const { getByTestId } = await render(<Stack testID="stack" />);

    expect(style(getByTestId('stack'))).toMatchObject({ flexDirection: 'column', gap: 0, flexWrap: 'nowrap' });
  });

  it('places its children as asked', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByTestId } = await render(
      <Stack
        ref={ref}
        testID="stack"
        direction="row"
        gap={12}
        align="center"
        justify="space-between"
        wrap
        padding={8}
        style={{ marginTop: 7 }}
      />
    );

    expect(ref.current).not.toBeNull();
    expect(style(getByTestId('stack'))).toEqual({
      flexDirection: 'row',
      gap: 12,
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      padding: 8,
      marginTop: 7,
    });
  });
});

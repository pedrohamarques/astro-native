import React, { ComponentRef, createRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { render } from '@testing-library/react-native';

import Box from '../Box';

const style = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object);

describe('Box', () => {
  it('takes padding and margin from the sizes tokens', async () => {
    const { getByTestId } = await render(
      <Box testID="box" padding={16} paddingTop={0} marginHorizontal={8}>
        <Text>Content</Text>
      </Box>
    );

    expect(style(getByTestId('box'))).toEqual({ padding: 16, paddingTop: 0, marginHorizontal: 8 });
  });

  it('forwards ref and lets style override its spacing', async () => {
    const ref = createRef<ComponentRef<typeof View>>();
    const { getByTestId } = await render(<Box ref={ref} testID="box" padding={16} style={{ padding: 3 }} />);

    expect(ref.current).not.toBeNull();
    expect(style(getByTestId('box'))).toEqual({ padding: 3 });
  });
});

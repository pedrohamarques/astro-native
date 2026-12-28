import React from 'react';
import { render } from '@testing-library/react-native';

import BaseButtonText from '../BaseButtonText';
import { colors as palette } from '@pedrohalmeida/astro-tokens/native';

describe('BaseButtonText', () => {
  it('renders correctly with default props', async () => {
    const { getByText } = await render(<BaseButtonText color={palette.blue600}>text</BaseButtonText>);

    expect(getByText('text').props.style[0]).toEqual(
      expect.objectContaining({
        alignItems: 'center',
      })
    );

    expect(getByText('text').props.style[1]).toEqual(
      expect.objectContaining({
        fontSize: 16,
        lineHeight: 16 * 1.5,
        color: palette.blue600,
      })
    );
  });
});

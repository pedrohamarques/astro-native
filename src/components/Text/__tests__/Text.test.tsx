import React, { ComponentRef, createRef } from 'react';
import { StyleSheet, Text as RNText } from 'react-native';
import { render } from '@testing-library/react-native';
import { textStyles, themes } from '@pedrohalmeida/astro-tokens/native';

import { ThemeProvider } from '../../../theme';
import Text, { TextVariant } from '../Text';

const variants = Object.keys(textStyles) as TextVariant[];
const flat = (node: { props: Record<string, unknown> }) =>
  StyleSheet.flatten(node.props.style as object) as Record<string, unknown>;

describe('Text', () => {
  it.each(variants)('applies the %s text style', async (variant) => {
    const { getByText } = await render(<Text variant={variant}>Text</Text>);

    expect(flat(getByText('Text'))).toMatchObject(textStyles[variant]);
  });

  it('defaults to bodyMedium in the primary color, without an alignment', async () => {
    const { getByText } = await render(<Text>Text</Text>);
    const style = flat(getByText('Text'));

    expect(style).toMatchObject({ ...textStyles.bodyMedium, color: themes.light.text.primary });
    expect(style.textAlign).toBeUndefined();
  });

  it('follows the theme', async () => {
    const { getByText } = await render(
      <ThemeProvider colorScheme="dark">
        <Text>Text</Text>
      </ThemeProvider>
    );

    expect(flat(getByText('Text')).color).toBe(themes.dark.text.primary);
  });

  it('takes a color, an alignment and a style', async () => {
    const { getByText } = await render(
      <Text color="#123456" align="center" style={[{ marginTop: 7 }]}>
        Text
      </Text>
    );

    expect(flat(getByText('Text'))).toMatchObject({ color: '#123456', textAlign: 'center', marginTop: 7 });
  });

  it('forwards ref', async () => {
    const ref = createRef<ComponentRef<typeof RNText>>();
    await render(<Text ref={ref}>Text</Text>);

    expect(ref.current).not.toBeNull();
  });

  it.each([
    ['display', 1],
    ['headingExtraLarge', 2],
    ['headingLarge', 3],
    ['headingMedium', 4],
    ['headingSmall', 5],
  ] as const)('makes %s a heading of level %i', async (variant, level) => {
    const { getByRole } = await render(<Text variant={variant}>Text</Text>);

    expect(getByRole('heading').props['aria-level']).toBe(level);
  });

  it('leaves the other variants as plain text', async () => {
    const { queryByRole } = await render(<Text variant="bodyLargeStrong">Text</Text>);

    expect(queryByRole('heading')).toBeNull();
  });

  it('lets the role and level of a heading variant be changed', async () => {
    const { getByText, queryByRole, rerender } = await render(
      <Text variant="display" aria-level={2}>
        Text
      </Text>
    );
    expect(getByText('Text').props['aria-level']).toBe(2);

    await rerender(
      <Text variant="display" role="none">
        Text
      </Text>
    );
    expect(queryByRole('heading')).toBeNull();
  });
});

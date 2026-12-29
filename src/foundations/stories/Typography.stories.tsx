import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';
import { textStyles } from '@pedrohalmeida/astro-tokens/native';

import Divider from '../../components/Layout/Divider';
import Stack from '../../components/Layout/Stack';
import Text, { TextVariant } from '../../components/Text/Text';
import { useTheme } from '../../theme';

// Largest first, each regular style before its strong one.
const variants = (Object.keys(textStyles) as TextVariant[]).sort(
  (a, b) =>
    textStyles[b].fontSize - textStyles[a].fontSize || Number(a.endsWith('Strong')) - Number(b.endsWith('Strong'))
);

function Typography() {
  const theme = useTheme();

  return (
    <Stack gap={16}>
      <Text>
        The text styles of the tokens, all in Poppins. Pick one with the `variant` of `Text`. Use a `Strong` style for
        emphasis, and never set `fontWeight`.
      </Text>
      {variants.map((variant) => {
        const { fontFamily, fontSize, lineHeight, letterSpacing } = textStyles[variant];

        return (
          <Stack key={variant} gap={4}>
            <Divider />
            <Text variant={variant} role="none">
              {variant}
            </Text>
            <Text variant="caption" color={theme.text.secondary}>
              {`${fontFamily}, size ${fontSize}, line height ${lineHeight}, letter spacing ${letterSpacing}`}
            </Text>
          </Stack>
        );
      })}
    </Stack>
  );
}

const meta = {
  title: 'Foundations/Typography',
  component: Typography,
} satisfies Meta<typeof Typography>;

export default meta;

export const TextStyles: StoryObj<typeof meta> = {};

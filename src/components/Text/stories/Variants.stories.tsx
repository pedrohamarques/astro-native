import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import Text, { TextVariant } from '../Text';

const variants = Object.keys(textStyles) as TextVariant[];

function Gallery({ children, align }: { children: string; align?: 'left' | 'center' | 'right' }) {
  return (
    <View style={styles.gallery}>
      {variants.map((variant) => (
        <Text key={variant} variant={variant} align={align}>
          {`${variant}: ${children}`}
        </Text>
      ))}
    </View>
  );
}

const meta = {
  title: 'Text/Text',
  component: Gallery,
  args: { children: 'The quick brown fox' },
  argTypes: { align: { control: 'inline-radio', options: ['left', 'center', 'right'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Pick a variant for how the text looks. The heading variants are also headings for screen readers, so ' +
          'keep their levels in order, or set `aria-level` or `role="none"`.',
      },
    },
  },
} satisfies Meta<typeof Gallery>;

export default meta;

export const Variants: StoryObj<typeof meta> = {};

const styles = StyleSheet.create({
  gallery: { gap: sizes[8] },
});

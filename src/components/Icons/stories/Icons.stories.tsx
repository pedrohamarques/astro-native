import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React, { ComponentType } from 'react';
import { StyleSheet, View } from 'react-native';
import { gradients } from '@pedrohalmeida/astro-tokens/native';

import * as icons from '../../../icons';
import type { GradientID, IconProps } from '..';
import { PrimaryTextVerySmall } from '../../Text';

const entries = Object.entries(icons) as unknown as [string, ComponentType<IconProps>][];
const gradientIds = Object.keys(gradients) as GradientID[];

function Gallery({ size, gradient }: { size: number; gradient?: GradientID }) {
  return (
    <View style={styles.row}>
      {entries.map(([name, Icon]) => (
        <Icon key={name} id={name} size={size} gradient={gradient} />
      ))}
    </View>
  );
}

function Gradients({ size }: { size: number }) {
  return (
    <View style={styles.row}>
      {gradientIds.map((gradient) => (
        <View key={gradient} style={styles.sample}>
          <icons.HeartIcon id={`sample-${gradient}`} gradient={gradient} size={size} />
          <PrimaryTextVerySmall>{gradient}</PrimaryTextVerySmall>
        </View>
      ))}
    </View>
  );
}

const meta = {
  title: 'Icons/Gallery',
  component: Gallery,
  args: { size: 32 },
  argTypes: { gradient: { control: 'select', options: gradientIds } },
} satisfies Meta<typeof Gallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllIcons: Story = {};

export const AllGradients: Story = {
  args: { size: 64 },
  render: ({ size }) => <Gradients size={size} />,
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  sample: { alignItems: 'center', gap: 4 },
});

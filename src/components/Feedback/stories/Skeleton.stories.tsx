import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';

import Stack from '../../Layout/Stack';
import Skeleton from '../Skeleton';

const meta = {
  title: 'Feedback/Skeleton',
  component: Skeleton,
  args: { accessibilityLabel: 'Loading' },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Circle: Story = { args: { circle: true } };
export const ListItem: Story = {
  render: (args) => (
    <Stack direction="row" gap={12} align="center">
      <Skeleton circle />
      <Stack gap={8} style={{ flex: 1 }}>
        <Skeleton {...args} width="60%" />
        <Skeleton height={12} width="90%" />
      </Stack>
    </Stack>
  ),
};

import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';

import HeartIcon from '../../../icons/HeartIcon';
import Stack from '../../Layout/Stack';
import type { Size } from '../../sizes';
import Avatar, { AvatarProps } from '../Avatar';

const sizes: Size[] = ['very-small', 'small', 'medium', 'large'];

// A picture that needs no network, so the screenshots do not change. `react-native-web` encodes the SVG itself.
const picture = {
  uri: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#7a4fd0"/><circle cx="32" cy="24" r="12" fill="#fff"/><circle cx="32" cy="60" r="20" fill="#fff"/></svg>`,
};

function AllSizes(props: AvatarProps) {
  return (
    <Stack direction="row" gap={8} align="center">
      {sizes.map((size) => (
        <Avatar {...props} key={size} size={size} />
      ))}
    </Stack>
  );
}

const meta = {
  title: 'Content/Avatar',
  component: Avatar,
  args: { name: 'Ana Silva' },
  argTypes: {
    size: { control: 'select', options: sizes },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Sizes: Story = { render: (args) => <AllSizes {...args} /> };
export const Picture: Story = { args: { source: picture }, render: (args) => <AllSizes {...args} /> };
export const Icon: Story = { args: { icon: HeartIcon }, render: (args) => <AllSizes {...args} /> };

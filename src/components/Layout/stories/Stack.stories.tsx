import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';

import Button from '../../Buttons/Button';
import Stack from '../Stack';

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  args: {
    gap: 12,
    children: [<Button key="save">Save</Button>, <Button key="cancel">Cancel</Button>],
  },
  argTypes: {
    direction: { control: 'select', options: ['column', 'row'] },
    gap: { control: 'select', options: [0, 4, 8, 12, 16, 24, 32, 48] },
  },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Column: Story = {};
export const Row: Story = { args: { direction: 'row' } };

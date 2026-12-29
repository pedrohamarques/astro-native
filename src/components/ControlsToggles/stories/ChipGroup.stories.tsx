import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import HeartIcon from '../../../icons/HeartIcon';
import ChipGroup from '../ChipGroup';

const meta = {
  title: 'Controls/ChipGroup',
  component: ChipGroup,
  args: {
    accessibilityLabel: 'Status',
    items: [
      { label: 'All', value: 'all' },
      { label: 'Favorites', value: 'favorites', icon: HeartIcon },
      { label: 'Disabled', value: 'disabled', disabled: true },
    ],
    onValueChange: fn(),
  },
  argTypes: {
    size: { control: 'select', options: ['very-small', 'small', 'medium', 'large'] },
  },
} satisfies Meta<typeof ChipGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };

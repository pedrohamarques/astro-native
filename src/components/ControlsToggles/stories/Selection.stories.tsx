import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import HouseIcon from '../../../icons/HouseIcon';
import Selection from '../Selection';

const meta = {
  title: 'Controls/Selection',
  component: Selection,
  args: {
    items: [
      { label: 'First', value: 'first', icon: HouseIcon },
      { label: 'Second', value: 'second' },
      { label: 'Disabled', value: 'disabled', disabled: true },
    ],
    accessibilityLabel: 'Selection',
    onValueChange: fn(),
  },
  argTypes: { size: { control: 'select', options: ['very-small', 'small', 'medium', 'large'] } },
} satisfies Meta<typeof Selection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };

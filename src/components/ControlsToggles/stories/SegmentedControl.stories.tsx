import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import SegmentedControl from '../SegmentedControl';

const meta = {
  title: 'Controls/SegmentedControl',
  component: SegmentedControl,
  args: {
    accessibilityLabel: 'Period',
    items: [
      { label: 'Day', value: 'day' },
      { label: 'Week', value: 'week' },
      { label: 'A very long month', value: 'month' },
    ],
    onValueChange: fn(),
  },
  argTypes: {
    size: { control: 'select', options: ['very-small', 'small', 'medium', 'large'] },
  },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };

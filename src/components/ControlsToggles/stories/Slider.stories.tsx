import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import Slider from '../Slider';

const meta = {
  title: 'Controls/Slider',
  component: Slider,
  args: {
    label: 'Duration',
    unit: { singular: 'day', plural: 'days' },
    minimumValue: 0,
    maximumValue: 30,
    onValueChange: fn(),
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };

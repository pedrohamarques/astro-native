import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import ControlInput from '../ControlInput';

const meta = {
  title: 'Inputs/ControlInput',
  component: ControlInput,
  args: { label: 'Amount', step: 10, defaultValue: 100, onValueChange: fn() },
} satisfies Meta<typeof ControlInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithError: Story = { args: { error: 'This field is required', touched: true } };
export const Validated: Story = { args: { validated: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Large: Story = { args: { size: 'large' } };

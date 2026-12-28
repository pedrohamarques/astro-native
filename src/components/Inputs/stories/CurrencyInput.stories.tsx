import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import CurrencyInput from '../CurrencyInput';

const meta = {
  title: 'Inputs/CurrencyInput',
  component: CurrencyInput,
  args: { label: 'Amount', placeholder: '0,00', defaultValue: 1234, onValueChange: fn() },
} satisfies Meta<typeof CurrencyInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithError: Story = { args: { error: 'This field is required', touched: true } };
export const Disabled: Story = { args: { disabled: true } };

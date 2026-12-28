import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import MaskedInput from '../MaskedInput';

const meta = {
  title: 'Inputs/MaskedInput',
  component: MaskedInput,
  args: { label: 'Document', placeholder: '000.000.000-00', onChangeText: fn() },
} satisfies Meta<typeof MaskedInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithError: Story = { args: { error: 'This field is required', touched: true } };
export const Validated: Story = { args: { validated: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Large: Story = { args: { size: 'large' } };

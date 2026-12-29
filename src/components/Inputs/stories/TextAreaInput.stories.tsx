import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import TextAreaInput from '../TextAreaInput';

const meta = {
  title: 'Inputs/TextAreaInput',
  component: TextAreaInput,
  args: { label: 'Notes', onChangeText: fn() },
} satisfies Meta<typeof TextAreaInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithError: Story = { args: { error: 'This field is required', touched: true } };
export const Validated: Story = { args: { validated: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Large: Story = { args: { size: 'large' } };
export const Count: Story = { args: { showCount: true, maxLength: 140, helperText: 'Tell us what happened' } };

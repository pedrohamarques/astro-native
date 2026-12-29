import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import TextInput from '../TextInput';
import InfoIcon from '../../../icons/InfoIcon';
import ProfileIcon from '../../../icons/ProfileIcon';

const meta = {
  title: 'Inputs/TextInput',
  component: TextInput,
  args: { label: 'Name', onChangeText: fn() },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithError: Story = { args: { error: 'This field is required', touched: true } };
export const Validated: Story = { args: { validated: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Large: Story = { args: { size: 'large' } };
export const Password: Story = { args: { password: true } };
export const HelperText: Story = { args: { helperText: 'As written on your document' } };
export const Icons: Story = { args: { startIcon: ProfileIcon, endIcon: InfoIcon, validated: true } };

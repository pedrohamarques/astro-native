import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import SearchInput from '../SearchInput';

const meta = {
  title: 'Inputs/SearchInput',
  component: SearchInput,
  args: { label: 'Search', onChangeText: fn(), onClear: fn() },
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: 'Coffee' } };
export const Disabled: Story = { args: { disabled: true } };
export const Large: Story = { args: { size: 'large', defaultValue: 'Coffee' } };

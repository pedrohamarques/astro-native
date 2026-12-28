import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import Checkbox from '../Checkbox';

const meta = {
  title: 'Controls/Checkbox',
  component: Checkbox,
  args: { label: 'Checkbox', onValueChange: fn() },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultValue: true } };
export const Indeterminate: Story = { args: { defaultValue: true, indeterminate: true } };
export const Disabled: Story = { args: { disabled: true } };
export const DisabledChecked: Story = { args: { disabled: true, defaultValue: true } };

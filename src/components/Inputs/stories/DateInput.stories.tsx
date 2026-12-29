import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import DateInput from '../DateInput';
import CalendarIcon from '../../../icons/CalendarIcon';

const meta = {
  title: 'Inputs/DateInput',
  component: DateInput,
  args: { label: 'Date of birth', onValueChange: fn() },
} satisfies Meta<typeof DateInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: new Date(2026, 11, 29), startIcon: CalendarIcon } };
export const OutOfRange: Story = { args: { defaultValue: new Date(2026, 0, 1), minDate: new Date(2026, 5, 1) } };

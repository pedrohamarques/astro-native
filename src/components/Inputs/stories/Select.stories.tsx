import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import Select from '../Select';

const meta = {
  title: 'Inputs/Select',
  component: Select,
  args: {
    label: 'Country',
    options: [
      { label: 'Brazil', value: 'br' },
      { label: 'Chile', value: 'cl', description: 'South America' },
      { label: 'Peru', value: 'pe', disabled: true },
    ],
    onValueChange: fn(),
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: 'br' } };
export const Placeholder: Story = { args: { placeholder: 'Choose a country' } };
export const WithError: Story = { args: { error: 'Choose a country', touched: true } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'br' } };

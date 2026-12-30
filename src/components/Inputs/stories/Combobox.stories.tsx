import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { userEvent, within } from 'storybook/test';

import Combobox from '../Combobox';

const countries = [
  'Argentina',
  'Austria',
  'Belgium',
  'Brazil',
  'Canada',
  'Chile',
  'Colombia',
  'Denmark',
  'Finland',
  'France',
  'Germany',
  'Ireland',
  'Italy',
  'Mexico',
  'Portugal',
  'São Tomé and Príncipe',
  'Spain',
  'Uruguay',
].map((label) => ({ label, value: label }));

const meta = {
  title: 'Inputs/Combobox',
  component: Combobox,
  args: { label: 'Country', options: countries, size: 'medium', disabled: false },
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { defaultValue: 'Portugal' } };
export const WithError: Story = { args: { error: 'Choose a country', touched: true } };
/** On a narrow screen */
export const Sheet: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('combobox'));
  },
};
/** On a wide screen */
export const Popover: Story = {
  args: { defaultValue: 'Brazil' },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('combobox'));
  },
};

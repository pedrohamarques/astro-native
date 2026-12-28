import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import Toggle from '../Toggle';

const meta = {
  title: 'Controls/Toggle',
  component: Toggle,
  args: { onValueChange: fn() },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const On: Story = { args: { startEnabled: true } };
export const Disabled: Story = { args: { disabled: true } };

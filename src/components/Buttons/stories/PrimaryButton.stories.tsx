import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import PrimaryButton from '../PrimaryButton';

const meta = {
  title: 'Buttons/PrimaryButton',
  component: PrimaryButton,
  args: { text: 'Button', onPress: fn() },
  argTypes: {
    intent: { control: 'select', options: ['primary', 'success', 'danger', 'neutral', 'inverse'] },
    size: { control: 'select', options: ['very-small', 'small', 'medium', 'large'] },
  },
} satisfies Meta<typeof PrimaryButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = { args: { loading: true } };

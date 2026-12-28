import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import IconLabelButton from '../IconLabelButton';

const meta = {
  title: 'Buttons/IconLabelButton',
  component: IconLabelButton,
  args: { text: 'Button', icon: 'Heart', onPress: fn() },
  argTypes: {
    intent: { control: 'select', options: ['primary', 'success', 'danger', 'neutral', 'inverse'] },
    size: { control: 'select', options: ['very-small', 'small', 'medium', 'large'] },
    icon: { control: 'text' },
  },
} satisfies Meta<typeof IconLabelButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = { args: { loading: true } };

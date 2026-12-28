import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import IconLinkButton from '../IconLinkButton';

const meta = {
  title: 'Buttons/IconLinkButton',
  component: IconLinkButton,
  args: { text: 'Icon link', icon: 'Link', onPress: fn() },
  argTypes: { size: { control: 'select', options: ['very-small', 'small', 'medium', 'large'] } },
} satisfies Meta<typeof IconLinkButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };

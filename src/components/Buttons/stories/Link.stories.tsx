import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';
import { fn } from 'storybook/test';

import { Text } from '../../Text';
import Link from '../Link';

const meta = {
  title: 'Buttons/Link',
  component: Link,
  args: { children: <Text>Link</Text>, onPress: fn() },
  argTypes: {
    intent: { control: 'select', options: ['primary', 'success', 'danger', 'neutral', 'inverse'] },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

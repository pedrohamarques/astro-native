import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';
import { View } from 'react-native';

import * as Text from '..';

interface TextGalleryProps {
  children: string;
  bold?: boolean;
  align?: 'left' | 'center' | 'right';
}

function TextGallery(props: TextGalleryProps) {
  return (
    <View>
      {Object.entries(Text).map(([name, Component]) => (
        <Component key={name} {...props}>
          {`${name}: ${props.children}`}
        </Component>
      ))}
    </View>
  );
}

const meta = {
  title: 'Text/All sizes',
  component: TextGallery,
  args: { children: 'The quick brown fox', bold: false, align: 'left' },
  argTypes: { align: { control: 'inline-radio', options: ['left', 'center', 'right'] } },
} satisfies Meta<typeof TextGallery>;

export default meta;

export const Default: StoryObj<typeof meta> = {};

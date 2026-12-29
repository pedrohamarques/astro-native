import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { borders, radius, sizes } from '@pedrohalmeida/astro-tokens/native';

import Stack from '../../components/Layout/Stack';
import Text from '../../components/Text/Text';
import { useTheme } from '../../theme';

/** Turns the theme into rows such as `action.danger.text`. */
function flatten(group: object, prefix = ''): [string, string][] {
  return Object.entries(group).flatMap(([key, value]) =>
    typeof value === 'string' ? [[`${prefix}${key}`, value]] : flatten(value, `${prefix}${key}.`)
  );
}

function Colors() {
  const theme = useTheme();

  return (
    <Stack gap={24}>
      <Text>
        The semantic colors that `useTheme()` returns. Choose a color by what it is for, not by how it looks, so that it
        follows the light and dark themes.
      </Text>
      {Object.entries(theme).map(([group, value]) => (
        <Stack key={group} gap={8}>
          <Text variant="headingSmall">{group}</Text>
          {flatten(typeof value === 'string' ? { [group]: value } : value, typeof value === 'string' ? '' : `${group}.`)
            // The overlay is a single color, so its row carries the name of the group.
            .map(([name, color]) => (
              <Stack key={name} direction="row" align="center" gap={12}>
                <View style={[styles.swatch, { backgroundColor: color, borderColor: theme.border.strong }]} />
                <View style={styles.text}>
                  <Text variant="bodySmallStrong">{name}</Text>
                  <Text variant="caption" color={theme.text.secondary}>
                    {color}
                  </Text>
                </View>
              </Stack>
            ))}
        </Stack>
      ))}
    </Stack>
  );
}

const meta = {
  title: 'Foundations/Colors',
  component: Colors,
} satisfies Meta<typeof Colors>;

export default meta;

export const Semantic: StoryObj<typeof meta> = {};

const styles = StyleSheet.create({
  swatch: { width: sizes[40], height: sizes[40], borderRadius: radius[8], borderWidth: borders[1] },
  text: { flexShrink: 1 },
});

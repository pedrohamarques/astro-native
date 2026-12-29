import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import React, { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { borders, radius, shadows, sizes } from '@pedrohalmeida/astro-tokens/native';

import Stack from '../../components/Layout/Stack';
import Text from '../../components/Text/Text';
import { useTheme } from '../../theme';

function Section({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <Stack gap={12}>
      <Text variant="headingSmall">{title}</Text>
      <Text variant="bodySmall">{description}</Text>
      {children}
    </Stack>
  );
}

function Sample({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack align="center" gap={8}>
      {children}
      <Text variant="caption">{label}</Text>
    </Stack>
  );
}

function Spacing() {
  const theme = useTheme();
  const box = [styles.box, { backgroundColor: theme.background.subtle, borderColor: theme.border.strong }];

  return (
    <Stack gap={32}>
      <Section
        title="sizes"
        description="Space inside and between elements. `Box` and `Stack` take these steps as their padding, margin and gap."
      >
        {Object.entries(sizes).map(([step, value]) => (
          <Stack key={step} direction="row" align="center" gap={12}>
            <View style={styles.step}>
              <Text variant="caption">{step}</Text>
            </View>
            <View style={[styles.bar, { width: value, backgroundColor: theme.action.background }]} />
          </Stack>
        ))}
      </Section>
      <Section title="radius" description="Corners. `full` makes pills and circles.">
        <Stack direction="row" wrap gap={16}>
          {Object.entries(radius).map(([name, value]) => (
            <Sample key={name} label={name}>
              <View style={[box, { borderRadius: value, borderWidth: borders[1] }]} />
            </Sample>
          ))}
        </Stack>
      </Section>
      <Section title="borders" description="Widths of borders and dividers.">
        <Stack direction="row" wrap gap={16}>
          {Object.entries(borders).map(([name, value]) => (
            <Sample key={name} label={name}>
              <View style={[box, { borderWidth: value }]} />
            </Sample>
          ))}
        </Stack>
      </Section>
      <Section title="shadows" description="Elevation. `Card` takes these steps as its `elevation`.">
        <Stack direction="row" wrap gap={32} padding={8}>
          {Object.entries(shadows).map(([name, shadow]) => (
            <Sample key={name} label={name}>
              <View style={[styles.box, { backgroundColor: theme.background.elevated, boxShadow: shadow.boxShadow }]} />
            </Sample>
          ))}
        </Stack>
      </Section>
    </Stack>
  );
}

const meta = {
  title: 'Foundations/Spacing',
  component: Spacing,
} satisfies Meta<typeof Spacing>;

export default meta;

export const SizesAndShapes: StoryObj<typeof meta> = {};

const styles = StyleSheet.create({
  step: { width: sizes[32] },
  bar: { height: sizes[16] },
  box: { width: sizes[64], height: sizes[64] },
});

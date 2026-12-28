import * as Astro from '@pedrohalmeida/astro-native';
import type { ColorScheme, IconProps, TabItem } from '@pedrohalmeida/astro-native';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { ComponentType, ReactNode, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const fonts = {
  'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
  'Poppins-SemiBold': require('./assets/fonts/Poppins-SemiBold.ttf'),
  'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
};

const schemes = [undefined, 'light', 'dark'] as const;

const texts = [
  'TitleLarge',
  'TitleMedium',
  'TitleSmall',
  'PrimaryTextLarge',
  'PrimaryTextMedium',
  'PrimaryTextSmall',
  'PrimaryTextVerySmall',
  'SecondaryTextLarge',
  'SecondaryTextMedium',
  'SecondaryTextSmall',
  'SecondaryTextVerySmall',
] as const;

const icons = Object.entries(Astro).filter(([name]) => name.endsWith('Icon')) as unknown as [
  string,
  ComponentType<IconProps>,
][];

const tabs: TabItem[] = [
  { label: 'First', value: 'first', icon: 'House' },
  { label: 'Second', value: 'second' },
  { label: 'Disabled', value: 'disabled', disabled: true },
];

const noop = () => {};

function Section({ title, children }: { title: string; children: ReactNode }) {
  const theme = Astro.useTheme();

  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={[styles.heading, { color: theme.text.primary }]}>
        {title}
      </Text>
      {children}
    </View>
  );
}

function Buttons() {
  const [presses, setPresses] = useState(0);
  const press = () => setPresses((count) => count + 1);
  const theme = Astro.useTheme();

  return (
    <Section title="Buttons">
      <Text testID="presses" style={{ color: theme.text.primary }}>
        Pressed {presses} times
      </Text>
      <Astro.PrimaryButton text="Primary" onPress={press} />
      <Astro.PrimaryButton text="Loading" loading onPress={press} />
      <Astro.PrimaryButton text="Disabled" disabled onPress={press} />
      <Astro.OutlineButton text="Outline" intent="danger" onPress={press} />
      <Astro.IconLabelButton text="Icon and label" icon="Heart" onPress={press} />
      <Astro.GhostIconLabelButton text="Ghost icon and label" icon="Heart" onPress={press} />
      <Astro.OutlineIconLabelButton text="Outline icon and label" icon="Heart" onPress={press} />
      <View style={styles.row}>
        <Astro.IconButton icon="Trash" accessibilityLabel="Delete" onPress={press} />
        <Astro.GhostIconButton icon="Trash" accessibilityLabel="Delete" onPress={press} />
        <Astro.OutlineIconButton icon="Trash" accessibilityLabel="Delete" onPress={press} />
      </View>
      <Astro.IconLinkButton text="Icon link" icon="Link" onPress={press} />
      <View style={[styles.row, styles.inverse, { backgroundColor: theme.background.inverse }]}>
        <Astro.OutlineButton text="Inverse" intent="inverse" onPress={press} />
      </View>
      <Astro.Link onPress={press}>
        <Astro.PrimaryTextMedium>Link</Astro.PrimaryTextMedium>
      </Astro.Link>
    </Section>
  );
}

function Controls() {
  const [sliderValue, setSliderValue] = useState(0);
  const theme = Astro.useTheme();

  return (
    <Section title="Controls and toggles">
      <Astro.Toggle onValueChange={noop} />
      <Astro.Checkbox label="Checkbox" onPress={noop} />
      <Astro.RadioGroup
        options={[
          { label: 'Option one', value: 'one' },
          { label: 'Option two', value: 'two' },
        ]}
        defaultOption="one"
        onOptionChange={noop}
      />
      <Astro.Slider
        label="Duration"
        unit={{ singular: 'day', plural: 'days' }}
        minimumValue={0}
        maximumValue={30}
        onValueChange={setSliderValue}
      />
      <Text testID="slider" style={{ color: theme.text.primary }}>
        Slider value: {sliderValue}
      </Text>
      <Astro.Tabs items={tabs} onChange={noop} />
      <Astro.Selection items={tabs} onChange={noop} />
    </Section>
  );
}

function Inputs() {
  const [text, setText] = useState('');
  const [masked, setMasked] = useState('');

  return (
    <Section title="Inputs">
      <Astro.TextInput label="Name" value={text} onChangeText={setText} />
      <Astro.TextInput label="Password" password value={text} onChangeText={setText} />
      <Astro.TextInput label="With error" error="This field is required" touched value="" onChangeText={noop} />
      <Astro.TextAreaInput label="Notes" value={text} onChangeText={setText} />
      <Astro.MaskedInput label="Masked" placeholder="000.000.000-00" value={masked} onChangeText={setMasked} />
      <Astro.CurrencyInput label="Currency" placeholder="0,00" initialValue={1234} onValueChange={noop} />
      <Astro.ControlInput label="Amount" step={10} initialValue={100} onValueChange={noop} />
    </Section>
  );
}

function Screen({ scheme, onSchemeChange }: { scheme?: ColorScheme; onSchemeChange: () => void }) {
  const [showIcons, setShowIcons] = useState(true);
  const theme = Astro.useTheme();
  const textStyle = { color: theme.text.primary };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.background.default }]}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Pressable accessibilityRole="button" onPress={onSchemeChange}>
          <Text style={textStyle}>Theme: {scheme ?? 'system'}</Text>
        </Pressable>
        <Section title="Text">
          {texts.map((name) => {
            const Component = Astro[name];
            return <Component key={name}>{name}</Component>;
          })}
        </Section>
        <Buttons />
        <Controls />
        <Inputs />
        <Section title={`Icons (${icons.length})`}>
          <Pressable accessibilityRole="button" onPress={() => setShowIcons(!showIcons)}>
            <Text style={textStyle}>{showIcons ? 'Hide' : 'Show'} icons</Text>
          </Pressable>
          {showIcons && (
            <View style={styles.row}>
              {icons.map(([name, Icon]) => (
                <Icon key={name} id={name} />
              ))}
              <Astro.HeartIcon id="gradient" gradient="milkyWay" size={48} />
            </View>
          )}
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts(fonts);
  const [scheme, setScheme] = useState<ColorScheme>();

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <Astro.ThemeProvider colorScheme={scheme}>
        <StatusBar style={scheme === 'light' ? 'dark' : scheme === 'dark' ? 'light' : 'auto'} />
        <Screen scheme={scheme} onSchemeChange={() => setScheme(schemes[(schemes.indexOf(scheme) + 1) % 3])} />
      </Astro.ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 16, width: '100%', maxWidth: 480, alignSelf: 'center' },
  section: { marginBottom: 32, gap: 8 },
  heading: { fontSize: 20, fontWeight: 'bold' },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  inverse: { padding: 8, borderRadius: 8 },
});

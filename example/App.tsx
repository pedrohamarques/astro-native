import { colors } from '@magnetis/astro-galaxy-tokens';
import * as Astro from '@pedrohalmeida/astro-native';
import type { IconProps, TabItem } from '@pedrohalmeida/astro-native';
import { useFonts } from 'expo-font';
import { ComponentType, ReactNode, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const fonts = {
  'Lato-Regular': require('../src/assets/fonts/Lato-Regular.ttf'),
  'Lato-Bold': require('../src/assets/fonts/Lato-Bold.ttf'),
  'Poppins-Regular': require('../src/assets/fonts/Poppins-Regular.ttf'),
  'Poppins-Medium': require('../src/assets/fonts/Poppins-Medium.ttf'),
  'Poppins-SemiBold': require('../src/assets/fonts/Poppins-SemiBold.ttf'),
  'Poppins-Bold': require('../src/assets/fonts/Poppins-Bold.ttf'),
  'Poppins-Black': require('../src/assets/fonts/Poppins-Black.ttf'),
};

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
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.heading}>
        {title}
      </Text>
      {children}
    </View>
  );
}

function Buttons() {
  const [presses, setPresses] = useState(0);
  const press = () => setPresses((count) => count + 1);

  return (
    <Section title="Buttons">
      <Text testID="presses">Pressed {presses} times</Text>
      <Astro.PrimaryButton text="Primary" onPress={press} />
      <Astro.PrimaryButton text="Loading" loading onPress={press} />
      <Astro.PrimaryButton text="Disabled" disabled onPress={press} />
      <Astro.OutlineButton text="Outline" color="mars" onPress={press} />
      <Astro.IconLabelButton text="Icon and label" icon="Heart" onPress={press} />
      <Astro.GhostIconLabelButton text="Ghost icon and label" icon="Heart" onPress={press} />
      <Astro.OutlineIconLabelButton text="Outline icon and label" icon="Heart" onPress={press} />
      <View style={styles.row}>
        <Astro.IconButton icon="Trash" accessibilityLabel="Delete" onPress={press} />
        <Astro.GhostIconButton icon="Trash" accessibilityLabel="Delete" onPress={press} />
        <Astro.OutlineIconButton icon="Trash" accessibilityLabel="Delete" onPress={press} />
      </View>
      <View style={[styles.row, styles.dark]}>
        <Astro.IconLinkButton text="Icon link" icon="Link" onPress={press} />
      </View>
      <Astro.Link onPress={press}>
        <Astro.PrimaryTextMedium>Link</Astro.PrimaryTextMedium>
      </Astro.Link>
    </Section>
  );
}

function Controls() {
  const [sliderValue, setSliderValue] = useState(0);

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
      <Text testID="slider">Slider value: {sliderValue}</Text>
      <Astro.Tabs
        items={tabs}
        textColor={colors.moon900}
        activeTextColor={colors.uranus500}
        disabledColor={colors.moon300}
        onChange={noop}
      />
      <Astro.Selection
        items={tabs}
        textColor={colors.moon900}
        activeTextColor={colors.space100}
        activeItemColor={colors.uranus500}
        disabledColor={colors.moon300}
        onChange={noop}
      />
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

export default function App() {
  const [fontsLoaded, fontError] = useFonts(fonts);
  const [showIcons, setShowIcons] = useState(true);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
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
              <Text>{showIcons ? 'Hide' : 'Show'} icons</Text>
            </Pressable>
            {showIcons && (
              <View style={styles.row}>
                {icons.map(([name, Icon]) => (
                  <Icon key={name} id={name} color={colors.moon900} />
                ))}
                <Astro.HeartIcon id="gradient" gradient="milkyWay" size={48} />
              </View>
            )}
          </Section>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#ffffff' },
  content: { padding: 16, width: '100%', maxWidth: 480, alignSelf: 'center' },
  section: { marginBottom: 32, gap: 8 },
  heading: { fontSize: 20, fontWeight: 'bold' },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  dark: { backgroundColor: '#22344a', padding: 8 },
});

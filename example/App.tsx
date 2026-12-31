import * as Astro from '@pedrohalmeida/astro-native';
import * as Icons from '@pedrohalmeida/astro-native/icons';
import type { ColorScheme, IconProps, TabItem, TextVariant } from '@pedrohalmeida/astro-native';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { ComponentType, ReactNode, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const fonts = {
  'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
  'Poppins-SemiBold': require('./assets/fonts/Poppins-SemiBold.ttf'),
  'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
};

const schemes = [undefined, 'light', 'dark'] as const;

const textVariants: TextVariant[] = [
  'display',
  'headingExtraLarge',
  'headingLarge',
  'headingMedium',
  'headingSmall',
  'bodyExtraLarge',
  'bodyLarge',
  'bodyLargeStrong',
  'bodyMedium',
  'bodyMediumStrong',
  'bodySmall',
  'bodySmallStrong',
  'label',
  'caption',
  'captionStrong',
];

const icons = Object.entries(Icons) as [string, ComponentType<IconProps>][];
const { ArchiveIcon, HeartIcon, HouseIcon, LinkIcon, TrashIcon } = Icons;

const tabs: TabItem[] = [
  { label: 'First', value: 'first', icon: HouseIcon },
  { label: 'Second', value: 'second' },
  { label: 'Disabled', value: 'disabled', disabled: true },
];

const countries = [
  { label: 'Brazil', value: 'br' },
  { label: 'Chile', value: 'cl' },
  { label: 'Portugal', value: 'pt' },
];

// Enough to scroll through, to try the virtualized list.
const numbers = Array.from({ length: 500 }, (_, index) => ({ label: `Number ${index + 1}`, value: index + 1 }));

const contacts = [
  { label: 'Email', value: 'email' },
  { label: 'Phone', value: 'phone' },
];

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

function Overlays() {
  const [open, setOpen] = useState<'modal' | 'sheet' | 'alert'>();
  const toast = Astro.useToast();
  const { bottom } = useSafeAreaInsets();
  const close = () => setOpen(undefined);
  const undo = () => toast.show({ message: 'Conversation archived', action: { label: 'Undo', onPress: () => {} } });

  return (
    <Section title="Overlays">
      <Astro.Banner
        intent="warning"
        title="Payment due"
        action={{ label: 'Pay now', onPress: () => toast.show({ message: 'Paid', intent: 'success' }) }}
      >
        Your bill is due tomorrow.
      </Astro.Banner>
      <Astro.Button onPress={() => setOpen('modal')}>Open modal</Astro.Button>
      <Astro.Button variant="outline" onPress={() => setOpen('sheet')}>
        Open bottom sheet
      </Astro.Button>
      <Astro.Button variant="subtle" onPress={undo}>
        Show toast
      </Astro.Button>
      <Astro.Tooltip label="Move to archive">
        <Astro.IconButton icon={ArchiveIcon} accessibilityLabel="Archive" onPress={undo} />
      </Astro.Tooltip>
      <Astro.Modal
        visible={open === 'modal'}
        title="Delete file?"
        onClose={close}
        footer={
          <Astro.Button intent="danger" onPress={close}>
            Delete
          </Astro.Button>
        }
      >
        <Astro.Text>This cannot be undone.</Astro.Text>
        <Astro.TextInput label="Reason" />
        <Astro.Button variant="ghost" onPress={undo}>
          Show toast over the modal
        </Astro.Button>
      </Astro.Modal>
      <Astro.Button variant="outline" intent="danger" onPress={() => setOpen('alert')}>
        Open alert dialog
      </Astro.Button>
      <Astro.AlertDialog
        visible={open === 'alert'}
        title="Discard draft?"
        confirmLabel="Discard"
        onConfirm={close}
        onCancel={close}
      >
        The draft is removed from this device.
      </Astro.AlertDialog>
      <Astro.Menu trigger={<Astro.Button variant="outline">Open menu</Astro.Button>} bottomInset={bottom}>
        <Astro.Menu.Item onPress={undo}>Rename</Astro.Menu.Item>
        <Astro.Menu.Item disabled>Duplicate</Astro.Menu.Item>
        <Astro.Menu.Item icon={TrashIcon} intent="danger" onPress={() => setOpen('alert')}>
          Delete draft
        </Astro.Menu.Item>
      </Astro.Menu>
      <Astro.BottomSheet visible={open === 'sheet'} title="Share" bottomInset={bottom} onClose={close}>
        <Astro.ListItem title="Copy link" onPress={close} />
        <Astro.ListItem title="Send by email" onPress={close} />
      </Astro.BottomSheet>
    </Section>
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
      <Astro.Button onPress={press}>Primary</Astro.Button>
      <Astro.Button loading onPress={press}>
        Loading
      </Astro.Button>
      <Astro.Button disabled onPress={press}>
        Disabled
      </Astro.Button>
      <Astro.Button variant="outline" intent="danger" onPress={press}>
        Outline
      </Astro.Button>
      <Astro.Button variant="subtle" onPress={press}>
        Subtle
      </Astro.Button>
      <Astro.Button startIcon={HeartIcon} onPress={press}>
        Icon and label
      </Astro.Button>
      <Astro.Button variant="ghost" endIcon={HeartIcon} onPress={press}>
        Ghost with end icon
      </Astro.Button>
      <Astro.Button fill onPress={press}>
        Filled
      </Astro.Button>
      <Astro.Button fill startIcon={HeartIcon} endIcon={HeartIcon} onPress={press}>
        Filled, with icons and a label too long to fit on a single line
      </Astro.Button>
      <View style={styles.row}>
        <Astro.IconButton icon={TrashIcon} accessibilityLabel="Delete" onPress={press} />
        <Astro.IconButton variant="ghost" icon={TrashIcon} accessibilityLabel="Delete" onPress={press} />
        <Astro.IconButton variant="outline" icon={TrashIcon} accessibilityLabel="Delete" onPress={press} />
      </View>
      <Astro.Button variant="link" startIcon={LinkIcon} onPress={press}>
        Link button
      </Astro.Button>
      <View style={[styles.row, styles.inverse, { backgroundColor: theme.background.inverse }]}>
        <Astro.Button variant="outline" intent="inverse" onPress={press}>
          Inverse
        </Astro.Button>
      </View>
      <Astro.Link onPress={press}>
        <Astro.Text>Link</Astro.Text>
      </Astro.Link>
    </Section>
  );
}

function Controls() {
  const [sliderValue, setSliderValue] = useState(0);
  const theme = Astro.useTheme();

  return (
    <Section title="Controls and toggles">
      <Astro.Toggle accessibilityLabel="Notifications" />
      <Astro.Chip icon={HeartIcon}>Favorites</Astro.Chip>
      <Astro.ChipGroup accessibilityLabel="Chips" items={tabs} />
      <Astro.Checkbox label="Checkbox" />
      <Astro.RadioGroup
        accessibilityLabel="Options"
        options={[
          { label: 'Option one', value: 'one' },
          { label: 'Option two', value: 'two' },
        ]}
        defaultValue="one"
      />
      <Astro.Slider
        label="Duration"
        unit={{ singular: 'day', plural: 'days' }}
        minimumValue={0}
        maximumValue={30}
        onSlidingComplete={setSliderValue}
      />
      <Text testID="slider" style={{ color: theme.text.primary }}>
        Slider value: {sliderValue}
      </Text>
      <Astro.Tabs accessibilityLabel="Tabs" items={tabs} />
      <Astro.SegmentedControl accessibilityLabel="Segments" items={tabs} />
      <Astro.Selection accessibilityLabel="Selection" items={tabs} />
    </Section>
  );
}

function Inputs() {
  const [text, setText] = useState('');
  const [masked, setMasked] = useState('');
  const { bottom } = useSafeAreaInsets();

  return (
    <Section title="Inputs">
      <Astro.TextInput label="Name" value={text} onChangeText={setText} />
      <Astro.Field label="Custom field" helperText="Built with Field">
        {(props) => <TextInput {...props} />}
      </Astro.Field>
      <Astro.TextInput label="Password" password value={text} onChangeText={setText} />
      <Astro.TextInput label="With error" error="This field is required" touched />
      <Astro.TextInput label="With help" helperText="As written on your document" startIcon={HeartIcon} />
      <Astro.SearchInput label="Search" />
      <Astro.Select label="Country" options={countries} bottomInset={bottom} />
      <Astro.Select label="Long list" options={numbers} defaultValue={400} bottomInset={bottom} />
      <Astro.Combobox label="Find a number" options={numbers} bottomInset={bottom} />
      <Astro.DateInput label="Date of birth" maxDate={new Date()} />
      <Astro.CheckboxGroup accessibilityLabel="Contact me by" options={contacts} inline />
      <Astro.TextAreaInput label="Notes" value={text} onChangeText={setText} showCount maxLength={140} />
      <Astro.MaskedInput label="Masked" placeholder="000.000.000-00" value={masked} onChangeText={setMasked} />
      <Astro.CurrencyInput label="Currency" placeholder="0,00" defaultValue={1234} />
      <Astro.ControlInput label="Amount" step={10} defaultValue={100} />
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
          {textVariants.map((variant) => (
            <Astro.Text key={variant} variant={variant}>
              {variant}
            </Astro.Text>
          ))}
        </Section>
        <Section title="Layout">
          <Astro.Stack direction="row" gap={8} wrap>
            {[8, 16, 24].map((space) => (
              <Astro.Box
                key={space}
                padding={space as Astro.Space}
                style={{ backgroundColor: theme.background.subtle }}
              >
                <Astro.Text>{space}</Astro.Text>
              </Astro.Box>
            ))}
          </Astro.Stack>
          <Astro.Divider />
          <Astro.Stack direction="row" gap={16}>
            <Astro.Spinner />
            <Astro.Divider orientation="vertical" thickness={2} />
            <Astro.Spinner size="large" />
          </Astro.Stack>
        </Section>
        <Section title="Content">
          <Astro.Card>
            <Astro.Stack direction="row" gap={8}>
              <Astro.Avatar name="Ana Silva" />
              <Astro.Avatar name="Favorites" icon={HeartIcon} />
            </Astro.Stack>
            <Astro.Text variant="bodyMediumStrong">Card</Astro.Text>
          </Astro.Card>
          <Astro.Card padding={0}>
            <Astro.ListItem
              title="Ana Silva"
              description="Pressable"
              leading={<Astro.Avatar name="Ana Silva" aria-hidden />}
              onPress={() => {}}
            />
            <Astro.Divider />
            <Astro.ListItem title="Notifications" trailing={<Astro.Toggle accessibilityLabel="Email" />} />
          </Astro.Card>
        </Section>
        <Section title="Feedback">
          <Astro.Stack direction="row" gap={8} align="center" wrap>
            {(['neutral', 'info', 'success', 'warning', 'danger'] as const).map((intent) => (
              <Astro.Tag key={intent} intent={intent}>
                {intent}
              </Astro.Tag>
            ))}
            <Astro.Tag intent="success" variant="solid" icon={HeartIcon}>
              Solid
            </Astro.Tag>
            <Astro.Badge count={3} accessibilityLabel="3 unread messages" />
            <Astro.Badge accessibilityLabel="Online" intent="success" />
          </Astro.Stack>
          <Astro.ProgressBar label="Uploading photos" value={3} maxValue={8} showValue />
          <Astro.Stack direction="row" gap={12} align="center">
            <Astro.Skeleton circle />
            <Astro.Stack gap={8} style={styles.fill}>
              <Astro.Skeleton accessibilityLabel="Loading messages" width="60%" />
              <Astro.Skeleton height={12} width="90%" />
            </Astro.Stack>
          </Astro.Stack>
        </Section>
        <Section title="Navigation">
          <Astro.Header
            title="Messages"
            subtitle="3 unread"
            onBack={() => {}}
            trailing={
              <Astro.IconButton
                icon={ArchiveIcon}
                variant="ghost"
                intent="neutral"
                size="small"
                accessibilityLabel="Archive all"
              />
            }
          />
        </Section>
        <Overlays />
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
              <HeartIcon id="gradient" gradient="milkyWay" size={48} />
            </View>
          )}
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

// Keeps the toasts above the system's navigation, which the app draws behind.
function Toasts({ children }: { children: ReactNode }) {
  const { bottom } = useSafeAreaInsets();

  return <Astro.ToastProvider offset={bottom + 16}>{children}</Astro.ToastProvider>;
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
        <Toasts>
          <Screen scheme={scheme} onSchemeChange={() => setScheme(schemes[(schemes.indexOf(scheme) + 1) % 3])} />
        </Toasts>
      </Astro.ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  fill: { flex: 1 },
  content: { padding: 16, width: '100%', maxWidth: 480, alignSelf: 'center' },
  section: { marginBottom: 32, gap: 16 },
  heading: { fontSize: 20, fontWeight: 'bold' },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  inverse: { padding: 8, borderRadius: 8 },
});

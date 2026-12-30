# Astro Native

Components for building mobile apps with React Native, based on the Astro design system.

This is an independently maintained fork of Magnetis Astro Native. The original repository is no
longer public.

## Status

The library follows [Semantic Versioning](https://semver.org/): a breaking change to component names, props or import
paths comes with a new major version.

[Storybook](https://pedrohamarques.github.io/astro-native/) shows the components on the web.

Coming from 0.2.0? Read the [migration guide](MIGRATION.md).

## Installation

In an Expo app:

```bash
npx expo install @pedrohalmeida/astro-native react-native-svg @react-native-community/slider
```

In other React Native apps, install the same packages with your package manager and follow their
native setup. Then load the [fonts](#fonts).

## Requirements

- React Native 0.85 or later (New Architecture) and React 19.2.3 or later
- `react-native-svg` 15.15.4 or later and `@react-native-community/slider` 5.2.0 or later
- For the web, `react-dom` and `react-native-web` 0.21 or later
- Node.js 22.13 or later

## Theming

Components take every color, text style and duration from
[`@pedrohalmeida/astro-tokens`](https://github.com/pedrohamarques/astro-tokens), and follow the
system's light or dark setting. Wrap them in a `ThemeProvider` to force one:

```tsx
import { Button, ThemeProvider } from '@pedrohalmeida/astro-native';

<ThemeProvider colorScheme="dark">
  <Button intent="danger" onPress={remove}>
    Delete
  </Button>
</ThemeProvider>;
```

`useTheme()` returns the semantic colors of the current theme, for your own views. `Button`,
`IconButton` and `Link` take an `intent`: `primary` (default), `success`, `danger`, `neutral`, or
`inverse` for use on inverse backgrounds.

In an Expo app, set `"userInterfaceStyle": "automatic"` in `app.json`, so the app receives the
system setting.

## Components

Everything can be imported from `@pedrohalmeida/astro-native`. Each component also has an entry point of its own, such
as `@pedrohalmeida/astro-native/Button`, which loads only what that component needs. Without a bundler that removes
unused code, such as Metro by default, this keeps the others out of your app, `Slider` and its native dependency among
them. `useTheme` is in `/ThemeProvider`, and `useToast` in `/Toast`.

| Kind     | Components                                                                                |
| -------- | ----------------------------------------------------------------------------------------- |
| Layout   | `Box`, `Divider`, `Stack`                                                                 |
| Content  | `Avatar`, `Card`, `ListItem`                                                                                  |
| Feedback | `Badge`, `Banner`, `ProgressBar`, `Skeleton`, `Spinner`, `Tag`, `Toast`, `ToastProvider`  |
| Navigation | `Header`                                                                               |
| Overlays | `AlertDialog`, `BottomSheet`, `Menu`, `Modal`, `Tooltip`                                                         |
| Buttons  | `Button`, `IconButton`, `Link`                                                          |
| Controls | `Checkbox`, `CheckboxGroup`, `Chip`, `ChipGroup`, `Radio`, `RadioGroup`, `SegmentedControl`, `Selection`, `Slider`, `Tabs`, `Toggle` |
| Inputs   | `TextInput`, `TextAreaInput`, `MaskedInput`, `CurrencyInput`, `ControlInput`, `SearchInput`, `Select`, `Combobox`, `DateInput` |
| Text     | `Text`, with a `variant` for every text style of the tokens                              |

[Storybook](https://pedrohamarques.github.io/astro-native/) also has pages for the colors, text styles and spacing.

### Layout

`Box` is a view whose padding and margin props take a step of the `sizes` tokens. `Stack` is a `Box`
that places its children in a column or a row, with the same `gap` between them. Prefer it to margins on
each child:

```tsx
<Stack gap={12} padding={16}>
  <TextInput label="Name" />
  <Button onPress={save}>Save</Button>
</Stack>
```

`Divider` is a horizontal or vertical line, with the `thickness` of a `borders` token and an `inverse`
style. `Spinner` shows that something is loading, and is named "Loading" unless given another
`accessibilityLabel`.

### Text

`Text` uses `bodyMedium` unless given another `variant`, in the primary text color of the theme.
`display` and the `heading…` variants are headings for screen readers, from level 1 to 5. Keep those
levels in order, or set `aria-level`, or `role="none"` for text that is not a heading:

```tsx
<Text variant="headingLarge">Settings</Text>
<Text variant="bodySmall" color={theme.text.secondary}>
  Changes are saved as you go.
</Text>
```

### Buttons and links

`Button` has the variants `solid` (default), `subtle`, `outline`, `ghost` and `link`. `IconButton` has the
first four, and needs an `accessibilityLabel`. Use one `solid` button for the main action of a screen or section,
`subtle` or `outline` for secondary actions, `ghost` for minor commands and `link` for simple ones, such as in a menu.
Name the action with a verb, such as "Save" or "Delete file". While `loading`, a button shows a `Spinner` and cannot be
pressed. `fill` makes a `Button` as wide as its parent.

```tsx
<Button loading={saving} onPress={save}>
  Save
</Button>
<Button variant="ghost" intent="neutral" onPress={cancel}>
  Cancel
</Button>
```

`Link` styles a `Text` inside a paragraph, to go to another screen or open external content. It takes exactly one
child, and `onPress`. Use a `Button` for anything that changes data.

```tsx
<Link onPress={openTerms}>
  <Text>Terms of use</Text>
</Link>
```

### Choosing and switching

Choose a control by what the user does with it:

| To                                                | Use                         |
| ------------------------------------------------- | --------------------------- |
| Turn a setting on or off, with effect at once     | `Toggle`                    |
| Accept something, or choose any number of options | `Checkbox`, `CheckboxGroup` |
| Choose one of a few options in a form             | `RadioGroup`                |
| Choose one of a few options, as large buttons     | `Selection`                 |
| Choose one of many options                        | `Select`, `Combobox`        |
| Filter content                                    | `Chip`, `ChipGroup`         |
| Switch between views of the same content          | `SegmentedControl`, `Tabs`  |
| Choose a number by feel rather than exactly       | `Slider`                    |

`Checkbox` has a `label` that says what checking it means. With `indeterminate`, a checked box shows that only part of a
group is chosen. `Radio` is one option of a set, and pressing it again does not clear it, so prefer `RadioGroup`, which
also moves between its `options` with the arrow keys. Give the group an `accessibilityLabel`, and set `inline` to place
two or three short options in a row.

`Toggle` shows no text, so it needs an `accessibilityLabel`. Name the setting, not the action: "Notifications", not
"Turn notifications on".

```tsx
<Checkbox label="I accept the terms of use" onValueChange={setAccepted} />
<RadioGroup accessibilityLabel="Delivery" options={deliveries} value={delivery} onValueChange={setDelivery} />
<Toggle accessibilityLabel="Notifications" defaultValue />
```

`Selection` stacks its `items` as buttons, one of which is chosen. Use it for a few options that deserve room, each with
a short label and an optional icon. Without `value` or `defaultValue`, the first item is chosen.

`Chip` is turned on or off on its own, such as a filter, and `ChipGroup` chooses one of a few `items`,
scrolling sideways when they do not fit:

```tsx
<Chip onValueChange={setVegan}>Vegan</Chip>
<ChipGroup accessibilityLabel="Status" items={statuses} onValueChange={setStatus} />
```

`SegmentedControl` switches between a few views of the same content, such as "Day", "Week" and
"Month", in segments of equal width. Use `Tabs` for more items or longer labels.

`Tabs` switches between views, and scrolls sideways when its `items` do not fit. `borderBottom` underlines the items,
and `alignment` places them `left` (default), `center` or `right`. It only reports the choice, so render the chosen view
yourself. Without `value` or `defaultValue`, the first item is chosen.

```tsx
<Tabs accessibilityLabel="Account" items={sections} value={section} onValueChange={setSection} borderBottom />
```

`Slider` chooses a number from `minimumValue` to `maximumValue`, in steps of `step` (`1` by default). Above the track it
shows the value with its `unit`, and its `label`, which also names it for screen readers. Without a `label`, give it an
`accessibilityLabel`. `onValueChange` fires while it moves, and `onSlidingComplete` on release, so do costly work in the
second. For an exact amount, use an input.

```tsx
<Slider label="Term" minimumValue={1} maximumValue={24} unit={{ singular: 'month', plural: 'months' }} />
```

### Inputs

Every input has a `label`, and takes a `helperText` under it, which an `error` replaces once `touched` is set.
`startIcon` and `endIcon` decorate it. `ControlInput`, `Select` and `Combobox` have no `endIcon`, because
their buttons and arrow are there. With `showCount`, `TextAreaInput` counts the characters, out of `maxLength` when
it is set.

`TextInput` is for one line of text. Its label rests inside the field and moves up when the field has focus or a value.
With `password`, it hides the text and has a button to show it. Set `keyboardType`, `autoComplete` and the other props
of React Native's `TextInput` to match what you ask for.

`TextAreaInput` is for longer text. It has a fixed height, or grows with the text when `elastic` is set.

```tsx
<TextInput label="Email" keyboardType="email-address" autoComplete="email" onChangeText={setEmail} />
<TextInput label="Password" password error={error} touched={submitted} />
<TextAreaInput label="Message" maxLength={280} showCount elastic />
```

`MaskedInput` shows text in a format that you apply, such as a phone number. Keep it controlled: format what
`onChangeText` receives and pass it back as `value`. It requires a `placeholder` that shows the format.

`CurrencyInput` formats an amount as it is typed. Its value is a number, or `null` when empty, and `onValueChange` also
gives the formatted text. Set `enableCents` for two decimal places, and `decimalSeparator` and `milesimalSeparator` for
the locale, which are `,` and `.` by default. It adds no currency symbol, so name the currency in the `label`.

`ControlInput` takes an amount too, with buttons that change it by `step`, for amounts that are more often adjusted than
typed. It applies `maxValue` while typing, and `minValue` when the input loses focus.

```tsx
<CurrencyInput label="Price (R$)" enableCents value={price} onValueChange={setPrice} />
<ControlInput label="Loan (R$)" step={500} minValue={1000} maxValue={20000} onValueChange={setLoan} />
```

`SearchInput` has a search icon and a button that clears it. `CheckboxGroup` chooses any number of `options`, as
`RadioGroup` chooses one.

`Select` shows one choice out of many in a `BottomSheet`. It is controlled with `value`, or uncontrolled with
`defaultValue`, and reports a choice with `onValueChange`. Give it the bottom safe area as `bottomInset`.

`Combobox` is a `Select` for a list too long to scan, which the user narrows by typing. It takes the same props. Typing
ignores case and accents and matches any part of a `label`. Set `filter` to match in another way, or to `false` when you
search yourself, with `onInputChange`. Text that is not an option is dropped on leaving, so add an option for "none" if
the choice is optional. On the web, screens at least 600 wide type in the field, with the options under it. Narrower ones,
and iOS and Android, search in a `BottomSheet`.

```tsx
<Combobox label="Country" options={countries} value={country} onValueChange={setCountry} />
<Combobox label="City" options={results} filter={false} onInputChange={search} />
```

`DateInput` takes a date typed with digits, as `DD/MM/YYYY` (default), `MM/DD/YYYY` or `YYYY-MM-DD`. Its value is a
`Date` in local time, and `null` while the text is not a date between `minDate` and `maxDate`. It shows
`invalidDateMessage` for one that is not:

```tsx
<Select label="Country" options={countries} value={country} onValueChange={setCountry} />
<DateInput label="Date of birth" maxDate={new Date()} onValueChange={setBirthday} />
```

To build an input that looks like these, wrap it in `Field`. It draws the box, label, icons and messages, and hands
the input the props that style and name it:

```tsx
<Field label="Card number" error={error} touched={submitted} isEmpty={!number} onPress={() => input.current?.focus()}>
  {(props) => <TextInput {...props} ref={input} value={number} onChangeText={setNumber} />}
</Field>
```

### Content

`Card` is a surface that groups related content, on the elevated background of the theme. It takes the
spacing props of `Box`, with a `padding` of `16` by default, and an `elevation` from `0` (no shadow) to
`4`, which follows the `shadows` tokens and is `1` by default.

`Avatar` is a round picture from `source`. Without one, or when it does not load, it shows an `icon` or
the initials of its `name`, which screen readers read. Add `aria-hidden` when the name is written next to
it.

`ListItem` is a row with a `title`, an optional `description`, and any content as `leading` and
`trailing`. With `onPress`, the whole row is a button, so put no other control in it. It has its own
padding, so give a `Card` around a list `padding={0}`:

```tsx
<Card padding={0}>
  <ListItem title="Ana Silva" leading={<Avatar name="Ana Silva" aria-hidden />} onPress={open} />
  <Divider />
  <ListItem title="Notifications" trailing={<Toggle accessibilityLabel="Notifications" />} />
</Card>
```

### Feedback

`Tag` is a short label, such as the status of an order, and cannot be pressed. `Badge` is a count, or a dot
without `count`; give a dot an `accessibilityLabel` when it means something. Both take an `intent`:
`neutral`, `info`, `success`, `warning`, `danger` or `inverse`. `Tag` is `subtle` unless its `variant` is
`solid`. Do not rely on the color alone to tell the meaning.

```tsx
<Tag intent="success">Paid</Tag>
<Badge count={3} accessibilityLabel="3 unread messages" />
```

`Banner` is a message that stays in the layout, with an `intent`, an optional `title`, one `action` and, with
`onDismiss`, a close button.

`ProgressBar` shows how much of a task is done, from `0` to `maxValue` (`100` by default), with an optional
`label` and, with `showValue`, the percentage. Use a `Spinner` when the progress is not known.

`Skeleton` holds the place of content that is loading, so the layout does not move when it arrives. Give it the
`width` and `height` of that content, or make it a `circle`. Screen readers skip it, so give one of a group an
`accessibilityLabel`:

```tsx
<ProgressBar label="Uploading photos" value={3} maxValue={8} showValue />
<Stack gap={8}>
  <Skeleton accessibilityLabel="Loading messages" width="60%" />
  <Skeleton width="90%" />
</Stack>
```

A toast reports the result of an action over the screen. Put one `ToastProvider` around the app, inside the
`ThemeProvider`, and call `useToast`:

```tsx
const toast = useToast();

toast.show({ message: 'Conversation archived', action: { label: 'Undo', onPress: restore } });
```

A toast leaves after 5 seconds, or stays until closed when it has an `action` or a `duration` of `0`. Three show at
once, and the others wait. Set the `offset` of the provider to keep them above a safe area or a tab bar. While a
`Modal` or `BottomSheet` is open, they show over it.

### Navigation and overlays

`Header` is the bar at the top of a screen, with a `title`, an optional `subtitle` and actions as `trailing`. With
`onBack` it has a back button, which `leading` replaces. The title is the level 1 heading of the screen. Give it the
top safe area as `topInset`:

```tsx
<Header title="Messages" onBack={goBack} trailing={<IconButton icon={TrashIcon} accessibilityLabel="Delete" />} />
```

`Modal` is a dialog in the middle of the screen, and `BottomSheet` one that slides up from the bottom, without drag
gestures. Both are controlled with `visible` and `onClose`, take a `title` and a `footer` for the actions, and close
with their button, their scrim, Escape and the back button of Android. With `dismissible={false}`, only your actions
close them. Give a `BottomSheet` the bottom safe area as `bottomInset`.

```tsx
<Modal
  visible={visible}
  title="Delete file?"
  onClose={close}
  footer={
    <Button intent="danger" onPress={remove}>
      Delete
    </Button>
  }
>
  <Text>This cannot be undone.</Text>
</Modal>
```

`AlertDialog` asks to confirm or cancel a risky action, such as a deletion. Name `confirmLabel` after the action, and
say in the `title` or the text what is lost. It is controlled with `visible`: close it from `onConfirm` and `onCancel`,
or keep it open with `loading` while the action runs. Escape and the back button of Android cancel, but a touch on the
scrim does nothing. Set `intent="primary"` for an action that loses nothing. For anything else, use a `Modal`.

```tsx
<AlertDialog
  visible={visible}
  title="Delete file?"
  confirmLabel="Delete"
  onConfirm={remove}
  onCancel={close}
>
  This cannot be undone.
</AlertDialog>
```

`Menu` holds the actions of one control, such as the "More" button of a row. It opens next to its `trigger`, or in a
`BottomSheet` on screens narrower than 600, and closes when an action is chosen. The trigger has to accept `onPress`,
and its `accessibilityLabel` names the menu. Keep the actions few and name each with a verb. Mark one that destroys
something with `intent="danger"`, and confirm it with an `AlertDialog`. Give it the bottom safe area as `bottomInset`.
To choose a value rather than an action, use a `Select`.

```tsx
<Menu trigger={<IconButton icon={AdditionalIcon} accessibilityLabel="More" />}>
  <Menu.Item onPress={rename}>Rename</Menu.Item>
  <Menu.Item intent="danger" onPress={askToDelete}>
    Delete
  </Menu.Item>
</Menu>
```

`Tooltip` explains a control in a few words, when the pointer is over it or it has the keyboard focus, and after a long
press on a touch screen. Its child has to accept `onLongPress`, as every button here does. Never put in it what the user
needs to do the task.

```tsx
<Tooltip label="Move to archive">
  <IconButton icon={ArchiveIcon} accessibilityLabel="Archive" onPress={archive} />
</Tooltip>
```

### Common behavior

`Avatar`, `Button`, `IconButton`, `Chip`, `ChipGroup`, `SegmentedControl`, `Selection` and `Tabs` take a `size` of `very-small`, `small`, `medium`
(default) or `large`, and inputs take `medium` or `large`. No component adds space around itself, so
set it in your layout, with the `sizes` tokens for example.

Every component accepts `ref` and `style`. Components that hold a value work controlled, with
`value`, or uncontrolled, with `defaultValue`, and report changes made by the user through
`onValueChange` (`onChangeText` for text inputs). On inputs, `ref` is the native text input and
`style` applies to the container.

When the system asks for reduced motion, `Spinner` and `Skeleton` stand still, and `Toggle`, `Modal`, `AlertDialog`, `BottomSheet` and the input
labels move at once.

The library writes some texts itself, in English, such as the name of a close button. `StringsProvider` translates
them for the whole app. Put it around the `ToastProvider` too:

```tsx
<StringsProvider strings={{ close: 'Fechar', dismiss: 'Dispensar', back: 'Voltar' }}>
  <App />
</StringsProvider>
```

The strings are `showPassword`, `hidePassword`, `clearSearch`, `increase`, `decrease`, `invalidDate`, `close`,
`dismiss`, `cancel`, `noResults`, `loading`, `progress` and `back`. To change one in a single place, use the label prop of the component, such
as `closeLabel` or `backLabel`, which takes priority.

## Icons

Icons have their own entry point, so that the root import does not bring all 273 of them. Metro does
not remove unused exports by default, so import each icon from its own module to bundle only the ones
you use:

```tsx
import { IconButton } from '@pedrohalmeida/astro-native';
import TrashIcon from '@pedrohalmeida/astro-native/icons/TrashIcon';

<IconButton icon={TrashIcon} accessibilityLabel="Delete" onPress={remove} />;
```

Components take icons as components: `startIcon` and `endIcon` on `Button`, `icon` on `IconButton`
and on the items of `Tabs` and `Selection`. An icon on its own is hidden from screen readers unless
it has an `accessibilityLabel` or an `onPress`.

An icon is 32 px unless given a `size`, in the primary text color of the theme unless given a `color`, and can take one
of the token `gradient`s instead. Gradients are the same in both themes, so check them on a dark background. Give an
icon that carries meaning an `accessibilityLabel`. For an icon that does something, prefer `IconButton`.

## Fonts

The library does not ship font files. Load these [Poppins](https://fonts.google.com/specimen/Poppins)
fonts under these names, with `expo-font` or, on the web, with `@font-face` rules:

- `Poppins-Regular`
- `Poppins-SemiBold`
- `Poppins-Bold`

Do not set `fontWeight` together with these families. [The example app](example/App.tsx) shows how to
load them.

## Web

The components run on the web through `react-native-web`. The example app is built with Metro. With
Vite, set `legacy.inconsistentCjsInterop` to `true` so `Slider` can read the default export of
`@react-native-community/slider`, as [the Storybook config](.storybook/main.ts) does.

On the web, buttons, controls and sliders are at least 48 px tall, because `react-native-web`
ignores `hitSlop`. They work with the keyboard: Space and Enter press them, and the arrow keys move
through radio groups, tabs, menus and sliders.

## Development

You need Node.js 24 (see [.nvmrc](.nvmrc)).

```bash
npm install
npm test
npm run lint
npm run typecheck
```

The [example](example) folder holds an Expo app that shows every component, built from the
library's source:

```bash
npm run example start   # then open it on a device with Expo Go, or press w for the web
npm run example web
```

Storybook shows each component on the web, with controls for its props and a theme switch in the
toolbar:

```bash
npm run storybook
```

The icons in [src/icons](src/icons) are generated from the SVG files in [icons](icons). After
changing an SVG, run `npm run icons`.

See the [contributing guide](.github/CONTRIBUTING.md) before opening a pull request.

## Issues

Search the [existing issues](https://github.com/pedrohamarques/astro-native/issues) before
[opening a new one](https://github.com/pedrohamarques/astro-native/issues/new).

## License and credits

[Apache License 2.0](LICENSE). The original Astro Native was created by Magnetis and its
contributors. See [NOTICE](NOTICE).

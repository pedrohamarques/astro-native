# @pedrohalmeida/astro-native

## 1.1.1

### Patch Changes

- f0509ac: Fix `<Button fill>` showing no label on iOS and Android. A long label now wraps inside a filled button.

## 1.1.0

### Minor Changes

- b37135d: Foundations for new components.
  
  - `Field` builds inputs that look like the library's.
  - `StringsProvider` translates the texts that the components write themselves. Label props still take priority.
  - Each component has an entry point, such as `@pedrohalmeida/astro-native/Button`, which does not load the others.
- 926bfc3: Add `Combobox`, to choose from a long list by typing. `StringsProvider` has a new `noResults` string.
- 4299e52: Add `Menu`, with `Menu.Item`, for the actions of one control. It is a popover on wide screens and a `BottomSheet` on narrow ones.
- c093196: Add `AlertDialog`, to confirm or cancel a risky action. `StringsProvider` has a new `cancel` string.

### Patch Changes

- 802d65f: Re-render less.
  
  - The published code is compiled with the React Compiler, so components skip the work that did not change.
  - `ThemeProvider` resolves the color scheme once, instead of each component asking the system.
  - `TextInput` re-renders when it becomes empty or stops being empty, not on every keystroke.
  - `Select` only renders the options near the visible ones, and opens on the selected one.
  - `Avatar` no longer serializes its `source` on every render.
  - `Skeleton` no longer keeps the virtualized lists around it from rendering more rows while it pulses.
- eb9d17d: Fix input, slider, radio group, toast and keyboard bugs.
  
  - Disabled `ControlInput`, `CurrencyInput` and `DateInput` now show their value, in the disabled color.
  - `ControlInput` disables + and − at `maxValue` and `minValue`, no longer looks focused after they are pressed, and drops what was being typed when `value` changes.
  - `Slider` uses the singular unit only for 1, and arrow keys no longer produce long decimals.
  - `Tabs` and `ChipGroup` scroll to a selected item that is out of view, in left-to-right layouts.
  - On the web, the arrow keys follow right-to-left layouts, and Home and End select the first and last items.
  - A toast resumes its timer after a pause, or after an overlay opens, instead of starting over.
  - The label of a field follows a change of `size`, and drops back after `ref.current.clear()`.
  - `RadioGroup` no longer duplicates keys for labels that differ only in spaces, and small buttons no longer re-render on every layout.

## 1.0.0

### Major Changes

- b271671: Add 176 icons from `astro-native@next`, for 273 in total. Remove `AppleIcon`, `GoogleIcon` and `PlayStoreIcon`,
  which are trademarks of other companies. 33 icons that already existed, such as `HeartIcon` and
  `CalendarIcon`, have a new drawing. The
  [migration guide](https://github.com/pedrohamarques/astro-native/blob/main/MIGRATION.md) lists them.
- adb63ef: Inputs take `size="large"` in place of `large`. `Tabs` and `Selection` no longer take color props, neither on the
  component nor on its items. The
  [migration guide](https://github.com/pedrohamarques/astro-native/blob/main/MIGRATION.md) lists them.
- bffe977: Remove `TitleLarge`, `TitleMedium`, `TitleSmall` and the `PrimaryText…` and `SecondaryText…` components. Use `Text`
  with a `variant`. The [migration guide](https://github.com/pedrohamarques/astro-native/blob/main/MIGRATION.md) has the
  replacement of each one.
- 10cbac5: Buttons, inputs, `RadioGroup`, `Selection` and `Tabs` no longer add space around themselves. The
  [migration guide](https://github.com/pedrohamarques/astro-native/blob/main/MIGRATION.md) shows how to restore it.

### Minor Changes

- 837a19f: Add `Avatar`, a round picture of a person or thing, with initials or an icon when there is no picture.
- e3d279a: Add `Badge` and `Tag`, and the `subtle` variant of `Button` and `IconButton`.
- 0eb9112: Add `Banner`, a message that stays in the layout, and `Toast`, with `ToastProvider` and `useToast` to show toasts over the screen.
- 2fb2eec: Add `BottomSheet`, a dialog that slides up from the bottom of the screen.
- 9501bdd: Add `Box` and `Stack`, whose padding, margin and gap are limited to the `sizes` tokens.
- 560a66a: Add `Card`, a surface that groups related content, with a shadow from the tokens.
- 2911445: Add `Chip`, an option that is turned on or off, and `ChipGroup`, which chooses one option of a few.
- 9d5ffb3: Add `DateInput`, for dates typed with a mask.
- 5b557e4: Add `Divider` and `Spinner`. `Spinner`, `Toggle`, the input labels and loading buttons now stand still or move at once
  when the system asks for reduced motion.
- a954bc1: Inputs take `helperText`, `startIcon` and `endIcon`. `ControlInput` has no `endIcon`, because its buttons are there.
- 4d0d902: Add `Header`, the bar at the top of a screen, with a title, a back button and actions.
- 09ba273: Add `ListItem`, a row of a list with a title, an optional description and content at both ends. It is a button when it has `onPress`.
- 3b106e7: Add `Modal`, a dialog over the screen that traps the focus and closes with Escape on the web and with the back button on Android.
- 02d77dc: Add `ProgressBar`, for a task whose progress is known, and `Skeleton`, the shape of content that is still loading.
- 69c3324: Add `SearchInput` and `CheckboxGroup`, and `showCount` to `TextAreaInput`.
- f381e37: Add `SegmentedControl`, with segments of equal width.
- ae20bf0: Add `Select`, a field that opens its options in a `BottomSheet`.
- d849922: Add `Text`, with a `variant` for every token text style. The library's own components use it.
- 65bfed1: Add `Tooltip`, which explains a control on hover, keyboard focus or long press.

### Patch Changes

- d8bb5e3: Document how to use each component in the README.
- de3c4cb: Complete the migration guide from 0.2.0.
- 296baaf: Take spacing and corners from the `sizes` and `radius` tokens. A few values move to the nearest step of the scale, such
  as the horizontal padding of buttons and the corners of the checkbox.

# @pedrohalmeida/astro-native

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

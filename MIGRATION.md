# Migrating from 0.2.0 to 1.0.0

Changes that can break your code:

- [eleven text components](#text) are replaced by `Text`;
- [components add no space](#spacing-around-components) around themselves;
- [three logo icons](#icons) are removed;
- [some props](#component-props) of inputs, `Tabs` and `Selection` are renamed or removed.

Then check [how your screens look](#other-changes-you-may-notice). The minimum versions of React, React Native,
`react-native-svg` and the slider are the same as in 0.2.0. The library now uses `@pedrohalmeida/astro-tokens` 0.4.0,
so if your app depends on that package too, update it to the same version.

## Text

The eleven text components are replaced by one `Text` with a `variant`. `PrimaryText…` and
`SecondaryText…` rendered the same, so both map to the same variant.

| 0.2.0                                             | Regular          | With `bold` or `semiBold` |
| ------------------------------------------------- | ---------------- | ------------------------- |
| `PrimaryTextVerySmall`, `SecondaryTextVerySmall`  | `caption`        | `captionStrong`           |
| `PrimaryTextSmall`, `SecondaryTextSmall`          | `bodySmall`      | `bodySmallStrong`         |
| `PrimaryTextMedium`, `SecondaryTextMedium`        | `bodyMedium`     | `bodyMediumStrong`        |
| `PrimaryTextLarge`, `SecondaryTextLarge`          | `bodyExtraLarge` | `headingMedium`           |

| 0.2.0         | `Text` variant      | Heading level |
| ------------- | ------------------- | ------------- |
| `TitleSmall`  | `headingLarge`      | 3             |
| `TitleMedium` | `headingExtraLarge` | 2             |
| `TitleLarge`  | `display`           | 1             |

`bodyMedium` is the default, so it can be left out.

```tsx
// 0.2.0
<TitleMedium>Settings</TitleMedium>
<PrimaryTextSmall bold>Notifications</PrimaryTextSmall>

// 1.0.0
<Text variant="headingExtraLarge" align="center">Settings</Text>
<Text variant="bodySmallStrong" align="center">Notifications</Text>
```

What changes besides the name:

- **Alignment.** The old components centered their text. `Text` starts it where the layout direction
  does, so add `align="center"` to keep it centered.
- **`bold` and `semiBold`** are removed. Pick the strong variant from the table.
- **Headings.** `headingMedium`, the replacement for large bold text, is a heading of level 4. Add
  `role="none"` where that text is not a heading.
- **Types.** `PrimaryTextProps` and `SecondaryTextProps` are replaced by `TextProps`.

`color`, `style`, `ref` and the other props of React Native's `Text` work as before. `Text` has the
same name as the React Native component, so import one of them under another name if a file needs
both.

## Spacing around components

Buttons, inputs, `RadioGroup`, `Selection` and `Tabs` no longer add space around themselves. Put it
in the layout, preferably with `gap` on the parent:

```tsx
<View style={{ gap: sizes[12] }}>
  <TextInput label="Name" />
  <TextInput label="Email" />
  <Button onPress={save}>Save</Button>
</View>
```

To keep the spacing of 0.2.0 on one component, pass it as `style`:

| Component | `style` that restores it |
| --- | --- |
| `Button` (except the `link` variant) and `IconButton` | `{ marginBottom: 10 }` |
| `TextInput`, `TextAreaInput`, `MaskedInput` and `CurrencyInput` | `{ marginBottom: 12 }` |
| `ControlInput` | `{ marginBottom: 32 }` |
| `RadioGroup` | `{ paddingVertical: 12 }` |
| `RadioGroup` with `inline` | `{ paddingHorizontal: 12 }` |
| `Selection` | `{ paddingVertical: 14, paddingHorizontal: 4 }` |
| `Tabs` | `{ padding: 5 }` |

`ControlInput` also no longer keeps room for its error message, so what follows it moves down when an
error appears, as it does after the other inputs.

## Icons

`AppleIcon`, `GoogleIcon` and `PlayStoreIcon` are removed, because they are trademarks of other companies. Use the
official assets of their owners instead.

176 icons are added. These 33 have a new drawing, with a heavier line, so check
the places that use them:

`Airplane`, `ArrowDown`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `Award`, `Bank`, `Cake`, `Calendar`,
`CalendarCheck`, `Camera`, `Car`, `Clock`, `Copy`, `Cup`, `Document`, `Download`, `Education`, `FaceId`, `Flag`,
`Gift`, `Heart`, `Key`, `Laptop`, `Link`, `Locker`, `Logout`, `Menu`, `MoneyBag`, `Share`, `Star`, `StarFilled`
and `Tax` (each followed by `Icon` in the import).

`Airplane`, `Cake`, `Calendar` and `Education` are now drawn with strokes, so `color` sets their `stroke` and their
`fill` is `none`.

## Component props

- **Inputs.** `large` is replaced by `size`, as on buttons, `Tabs` and `Selection`. Change `large` to
  `size="large"`. The default is `"medium"`.
- **`Tabs` and `Selection`.** Both take every color from the theme, so these props are removed:
  `textColor`, `activeTextColor`, `disabledColor`, `activeItemColor`, `backgroundColor` and
  `borderColor`, and `activeColor` and `activeTextColor` on their items. To force the light or dark
  colors, use a `ThemeProvider`.
- **`Tabs` container.** It no longer has a transparent border with rounded corners. If you give it a
  border or a background through `style`, set `borderRadius` too.

## Other changes you may notice

These need no change to your code, unless your layout or tests depend on them.

- **Padding.** `Button`, `Tabs` and `Selection` use steps of the `sizes` tokens, so their horizontal padding differs by
  a few pixels, mostly on buttons with icons. `Tabs` items are 2 px taller, and `Checkbox` has rounder corners.
- **Loading buttons** show the library's `Spinner` instead of React Native's `ActivityIndicator`.
- **Reduced motion.** When the system asks for it, `Toggle` and the input labels move at once, and the spinner of a
  loading button stands still.
- **Input messages.** The error under an input is closer to it.


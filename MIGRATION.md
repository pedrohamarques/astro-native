# Migrating from 0.2.0 to 1.0.0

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

# Screen reader checks

Run these in the example app (`npm run example start`) with VoiceOver on iOS, TalkBack on Android, and a screen reader on the web, such as NVDA with Firefox or Chrome, or VoiceOver with Safari (`npm run example web`).

In each result cell, write `ok`, or a number that points to a note under [Failures](#failures). Leave it empty while it is not checked.

| Platform | Screen reader and version | Device or browser | Date | Commit |
|---|---|---|---|---|
| iOS | | | | |
| Android | | | | |
| Web | | | | |

For every control, check that it has one focus stop, a name, a role, and its state (disabled, checked, selected, expanded or busy), and that the state is read again when it changes.

## Text, content and feedback

| Component | What should happen | iOS | Android | Web |
|---|---|---|---|---|
| `Text` | `display` and `heading…` variants are headings, and the others are plain text | | | |
| `Card`, `Box`, `Stack` | Content is read in order, with no extra stops | | | |
| `Divider` | Does not get in the way of reading | | | |
| `Icon` | Skipped without a label | | | |
| `Avatar` | Read by the name, as an image. Skipped when `aria-hidden` | | | |
| `ListItem` | With `onPress`, one button with title and description. Without it, the trailing control can be reached | | | |
| `Tag` | Read as its text | | | |
| `Badge` | Read by its label, such as "3 unread messages" | | | |
| `Banner` | Title and message are announced when it appears, and its buttons can be reached | | | |
| `Spinner` | "Loading", as progress | | | |
| `ProgressBar` | "Uploading photos", 38% | | | |
| `Skeleton` | The group reads "Loading messages" once, and the other shapes are skipped | | | |
| `Toast` | The message is announced without moving the focus. "Undo" and "Dismiss" can be reached | | | |
| `Toast` over a `Modal` | The same, while the modal is open | | | |

## Buttons and navigation

| Component | What should happen | iOS | Android | Web |
|---|---|---|---|---|
| `Button` | Name and role. Disabled and loading states are read | | | |
| `IconButton` | Read by its label, such as "Delete" | | | |
| `Link` | Read as a link | | | |
| `Header` | The title is a level 1 heading. "Back" and the trailing button can be reached | | | |
| `Tooltip` | The label is read as the hint of its trigger on iOS and Android, and as its description on the web | | | |

## Controls

| Component | What should happen | iOS | Android | Web |
|---|---|---|---|---|
| `Toggle` | Switch, with its label, on or off | | | |
| `Checkbox` | Checkbox, with its label, checked, unchecked or mixed | | | |
| `CheckboxGroup` | The group is named "Contact me by" where the platform names groups | | | |
| `Chip` | Checkbox, selected or not | | | |
| `ChipGroup` | Radio buttons, with the selected one read | | | |
| `RadioGroup` | Radio buttons, with the selected one read | | | |
| `Slider` | "Duration", with the value and unit. It can be changed with the screen reader's gesture or keys, and the new value is read | | | |
| `Tabs` | Tabs, with the selected and disabled ones read | | | |
| `SegmentedControl` | Radio buttons, with the selected and disabled ones read | | | |
| `Selection` | Radio buttons, with the selected and disabled ones read | | | |

## Inputs

| Component | What should happen | iOS | Android | Web |
|---|---|---|---|---|
| `TextInput` | Label and value. Helper text is read as the hint | | | |
| `TextInput` with error | The error is read with the field, and announced when it appears | | | |
| `TextInput` password | The button reads "Show password" or "Hide password" | | | |
| `SearchInput` | Search field. "Clear search" appears with text and empties the field | | | |
| `TextAreaInput` | Label and value. The character count can be read | | | |
| `MaskedInput` | Label and formatted value | | | |
| `CurrencyInput` | Label and formatted value | | | |
| `ControlInput` | Label and value. "Increase" and "Decrease" change it, and are read as disabled at the limits | | | |
| `DateInput` | Label and typed date. An invalid date gives an error that is read | | | |
| `Select` | Combo box with label and value. Opening it moves the focus into the sheet | | | |
| `Select` options | Each option is read, with the selected one marked. "Long list" opens near "Number 400", and swiping goes past the options first rendered | | | |
| `Select` closing | The focus returns to the control | | | |
| Disabled fields | The value is read, and the field is read as disabled | | | |

## Overlays

| Component | What should happen | iOS | Android | Web |
|---|---|---|---|---|
| `Modal` | Focus moves in and stays in. The title is read. "Close", the back gesture or Escape closes it, and the focus returns | | | |
| `BottomSheet` | The same as `Modal` | | | |

The example app does not show a mixed `Checkbox`, a `ControlInput` with limits or a disabled field. Use the Storybook (`npm run storybook`) for those on the web, or add them to the app for the native checks.

## Failures

Number each one, and say the platform, what was read or done, and what was expected. Mark it as fixed, with the pull request, or as accepted, with the reason.

# Screen reader checks

Run these in the example app (`npm run example start`) with VoiceOver on iOS, TalkBack on Android, and a screen reader on the web, such as NVDA with Firefox or Chrome, or VoiceOver with Safari (`npm run example web`).

In each result cell, write `ok`, or a number that points to a note under [Failures](#failures). Leave it empty while it is not checked.

| Platform | Screen reader and version | Device or browser | Date | Commit |
|---|---|---|---|---|
| iOS | | ok | ok | ok |
| Android | | ok | ok | ok |
| Web | | ok | ok | ok |

For every control, check that it has one focus stop, a name, a role, and its state (disabled, checked, selected, expanded or busy), and that the state is read again when it changes.

## Text, content and feedback

| Component | What should happen | iOS | Android | Web |
|---|---|---|---|---|
| `Text` | `display` and `heading…` variants are headings, and the others are plain text | ok | ok | ok |
| `Card`, `Box`, `Stack` | Content is read in order, with no extra stops | ok | ok | ok |
| `Divider` | Does not get in the way of reading | ok | ok | ok |
| `Icon` | Skipped without a label | ok | ok | ok |
| `Avatar` | Read by the name, as an image. Skipped when `aria-hidden` | ok | ok | ok |
| `ListItem` | With `onPress`, one button with title and description. Without it, the trailing control can be reached | ok | ok | ok |
| `Tag` | Read as its text | ok | ok | ok |
| `Badge` | Read by its label, such as "3 unread messages" | ok | ok | ok |
| `Banner` | Title and message are announced when it appears, and its buttons can be reached | ok | ok | ok |
| `Spinner` | "Loading", as progress | ok | ok | ok |
| `ProgressBar` | "Uploading photos", 38% | ok | ok | ok |
| `Skeleton` | The group reads "Loading messages" once, and the other shapes are skipped | ok | ok | ok |
| `Toast` | The message is announced without moving the focus. "Undo" and "Dismiss" can be reached | ok | ok | ok |
| `Toast` over a `Modal` | The same, while the modal is open | ok | ok | ok |

## Buttons and navigation

| Component | What should happen | iOS | Android | Web |
|---|---|---|---|---|
| `Button` | Name and role. Disabled and loading states are read | ok | ok | ok |
| `IconButton` | Read by its label, such as "Delete" | ok | ok | ok |
| `Link` | Read as a link | ok | ok | ok |
| `Header` | The title is a level 1 heading. "Back" and the trailing button can be reached | ok | ok | ok |
| `Tooltip` | The label is read as the hint of its trigger on iOS and Android, and as its description on the web | ok | ok | ok |

## Controls

| Component | What should happen | iOS | Android | Web |
|---|---|---|---|---|
| `Toggle` | Switch, with its label, on or off | ok | ok | ok |
| `Checkbox` | Checkbox, with its label, checked, unchecked or mixed | ok | ok | ok |
| `CheckboxGroup` | The group is named "Contact me by" where the platform names groups | ok | ok | ok |
| `Chip` | Checkbox, selected or not | ok | ok | ok |
| `ChipGroup` | Radio buttons, with the selected one read | ok | ok | ok |
| `RadioGroup` | Radio buttons, with the selected one read | ok | ok | ok |
| `Slider` | "Duration", with the value and unit. It can be changed with the screen reader's gesture or keys, and the new value is read | ok | ok | ok |
| `Tabs` | Tabs, with the selected and disabled ones read | ok | ok | ok |
| `SegmentedControl` | Radio buttons, with the selected and disabled ones read | ok | ok | ok |
| `Selection` | Radio buttons, with the selected and disabled ones read | ok | ok | ok |

## Inputs

| Component | What should happen | iOS | Android | Web |
|---|---|---|---|---|
| `TextInput` | Label and value. Helper text is read as the hint | ok | ok | ok |
| `TextInput` with error | The error is read with the field, and announced when it appears | ok | ok | ok |
| `TextInput` password | The button reads "Show password" or "Hide password" | ok | ok | ok |
| `SearchInput` | Search field. "Clear search" appears with text and empties the field | ok | ok | ok |
| `TextAreaInput` | Label and value. The character count can be read | ok | ok | ok |
| `MaskedInput` | Label and formatted value | ok | ok | ok |
| `CurrencyInput` | Label and formatted value | ok | ok | ok |
| `ControlInput` | Label and value. "Increase" and "Decrease" change it, and are read as disabled at the limits | ok | ok | ok |
| `DateInput` | Label and typed date. An invalid date gives an error that is read | ok | ok | ok |
| `Select` | Combo box with label and value. Opening it moves the focus into the sheet | ok | ok | ok |
| `Select` options | Each option is read, with the selected one marked. "Long list" opens near "Number 400", and swiping goes past the options first rendered | ok | ok | ok |
| `Combobox` | Combo box with label and value. While typing, the active option is read on the web, and "No results" when nothing matches. On iOS and Android, the sheet has a search field, and each option is read | | | |
| `Select` closing | The focus returns to the control | ok | ok | ok |
| Disabled fields | The value is read, and the field is read as disabled | | | ok |

## Overlays

| Component | What should happen | iOS | Android | Web |
|---|---|---|---|---|
| `Modal` | Focus moves in and stays in. The title is read. "Close", the back gesture or Escape closes it, and the focus returns | ok | ok | ok |
| `BottomSheet` | The same as `Modal` | ok | ok | ok |
| `Menu` | The trigger reads that it opens a menu, and whether it is open. The focus moves to the first action, each is read as a menu item with its state, and the focus returns on closing | | | |
| `AlertDialog` | An alert dialog. The title and message are read when it opens, the focus starts on "Cancel" and stays in, and returns when it closes | | | |

The example app does not show a mixed `Checkbox`, a `ControlInput` with limits or a disabled field. Use the Storybook (`npm run storybook`) for those on the web, or add them to the app for the native checks.

## Failures

None reported by the maintainer on 2026-12-29. Disabled fields have no result on iOS and Android, because the example app does not show one.

Number each one, and say the platform, what was read or done, and what was expected. Mark it as fixed, with the pull request, or as accepted, with the reason.

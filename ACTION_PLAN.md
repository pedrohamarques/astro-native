# Action plan: modernize the component library for React Native and Web

Written on 2026-12-28. Version numbers are the latest at that date. Updated after `@pedrohalmeida/astro-tokens` 0.3.0 was released.

## Goal

Publish one component library that:

- works in React Native (iOS and Android) and on the web, from one source;
- takes every design value from [`@pedrohalmeida/astro-tokens`](https://github.com/pedrohamarques/astro-tokens);
- supports light and dark themes;
- is accessible, tested and released automatically.

The package is not on npm under its new name, so component names, props and import paths can still change freely.

## Decisions

| Topic | Decision |
|---|---|
| Package name | `@pedrohalmeida/astro-native` (proposed). The README credits the original Magnetis Astro Native |
| Tokens | Only `@pedrohalmeida/astro-tokens`, 0.3.0 or later. Remove `@magnetis/astro-galaxy-tokens`, `typings/astro-galaxy-tokens.d.ts` and `src/tokens/` |
| Platforms | iOS, Android and web (through `react-native-web`) |
| React Native | 0.85 or later, New Architecture only |
| React | 19.2.3 or later |
| Node.js | 22.13 or later to consume, 24 to develop and release |
| Repository and CI | GitHub and GitHub Actions, as in astro-tokens |
| Releases | Changesets and npm trusted publishing |
| First version | 0.2.0. Upstream already used `v0.1.0` |

### Why React Native 0.85

| Expo SDK | React Native | React | Status in React Native |
|---|---|---|---|
| 56 | 0.85 | 19.2.3 | Unsupported |
| 57 | 0.86 | 19.2.3 | Unsupported |
| 58 | 0.88 | 19.3.0 | Active |

- [Expo's version table](https://docs.expo.dev/versions/latest/) lists SDK 56, 57 and 58, so 0.85 is the oldest version in current Expo apps. The page does not state how long each SDK is supported.
- [React Native's release page](https://reactnative.dev/docs/releases) is stricter: 0.89 and 0.88 are active, 0.87 is at the end of its cycle, and older versions are unsupported.

This plan follows Expo, so that apps on recent SDKs can use the library. Raise the floor when Expo drops SDK 56.

Test in CI against 0.85 (the floor), 0.88 (Expo SDK 58, used for development) and 0.89 (latest).

## Current state

This section describes the code before phase 0, and is kept as the reason for this plan. The components are small and well tested: 319 tests pass, with about 99–100% coverage. Type check and lint pass on LF line endings. The problems are in packaging, dependencies and behavior the tests do not cover.

### Release blockers

- [x] Peer dependencies are exact (`react` 17.0.2, `react-native` 0.68.7), so current apps cannot install the package
- [x] `react-native-svg` and `@react-native-community/slider` are regular dependencies; native modules must be peer dependencies
- [x] Published types are broken: the old tokens package points to type files it does not ship, so color props become `any`
- [x] No `LICENSE` file, although `package.json` declares Apache-2.0
- [x] Lato and Poppins are committed without their license text
- [x] No `exports` or `types` fields

### Security

`yarn audit` on the current lockfile reports 185 distinct advisories in 2,981 packages.

- Only `domutils` (high) and `css-what` (moderate), both under `react-native-svg`, reach consumers. The practical risk looks low.
- The rest affect development and CI, mostly through Storybook 5, React Native and Jest.
- The audit does not flag it, but the locked `@react-native-community/cli-server-api` 7.0.4 is in the affected range of [CVE-2025-11953](https://jfrog.com/blog/cve-2025-11953-critical-react-native-community-cli-vulnerability), a critical command injection in the Metro development server. Do not run `yarn start` on an untrusted network before phase 2.
- CI uses a long-lived npm token, Node 16, old actions and a third-party action pinned only to a tag.

## Target design

### Package

| Item | Target |
|---|---|
| Build | `react-native-builder-bob`: ES modules and type declarations |
| Entry points | `exports` with types, plus `./package.json` |
| Peer dependencies | `react`, `react-native`, `react-native-svg`, `@react-native-community/slider` |
| Optional peer dependencies | `react-dom`, `react-native-web` (0.21 or later) |
| Dependencies | `@pedrohalmeida/astro-tokens` (`^0.3.0`) |
| Repository layout | Library in `src/`, Expo app for iOS, Android and web in `example/` |

For `react-native-svg` and the slider, use the versions Expo SDK 56 installs as the minimum.

### Theming

A `ThemeProvider` and a `useTheme()` hook select `themes.light` or `themes.dark` from the tokens. The default follows the system setting. Components read semantic colors only, never the raw scales.

Import tokens from `@pedrohalmeida/astro-tokens/native` on all three platforms, because `react-native-web` expects the same unitless values.

### Fonts

The library does not ship font files, matching the tokens package. The README explains how to load `Poppins-Regular`, `Poppins-SemiBold` and `Poppins-Bold` with `expo-font`, or with `@font-face` rules of the same names on the web. Do not combine these family names with `fontWeight`.

The token text styles use Poppins only, so the components drop Lato. This changes how body text looks.

### Tokens in 0.3.0

astro-tokens 0.3.0 has what the components need. No further token work blocks this plan.

| Export | Use in components |
|---|---|
| `themes.light`, `themes.dark` | Every color, including disabled, button intents, switch and slider |
| `textStyles` | All text, including the `Strong` variants for bold |
| `gradients` | Icon gradients, as `colors` and `locations` |
| `durations` | `Toggle` (`durations[300]`) and input labels (`durations[200]`) |
| `opacity.pressed` | Pressed buttons |
| `sizes`, `radius`, `borders`, `shadows` | Spacing, corners, borders and elevation |

Dimensions that belong to one component, such as the 50 × 30 switch, stay in the library. The exported `zIndex` scale is not used by any component, so it is removed.

### Token migration

Colors change visibly: for example, the main blue goes from `#159ce4` to `#2f70dc`. Map by purpose, not by hex value.

| Old | Used for | New |
|---|---|---|
| `space100` | Surfaces | `background.default` or `background.elevated` |
| `space100` | Text and icons on solid colors | `action.text`, `action.{intent}.text` or `feedback.*.onSolid` |
| `space100` | Default icon color | `text.primary` |
| `space100` | Switch thumb | `control.thumb` |
| `moon900` | Text, input border | `text.primary`, `border.strong` |
| `moon600` | Neutral button | `action.neutral.*` |
| `moon500` | Control borders | `border.strong` |
| `moon400` | Labels, switch and slider tracks | `text.secondary`, `control.track` |
| `moon300`, `moon200` | Disabled states | `text.disabled`, `background.disabled`, `border.disabled` |
| `moon100` | Subtle and disabled backgrounds | `background.subtle`, `background.disabled` |
| `uranus500` | Actions, focus, selection | `action.background`, `border.focus`, `control.trackActive` |
| `uranus500` | Outline, ghost and link text | `action.foreground` |
| `uranus700` | Pressed | `action.backgroundPressed` |
| `uranus600`, `uranus400` | Full-fill slider | `control.trackActive` for both sides or a new design |
| `mars500` | Errors | `feedback.danger.text`, `action.danger.*` |
| `earth400`, `earth600` | Success | `feedback.success.text`, `action.success.*` |
| `venus400` | Pink button | Removed |

Text components map by size. Use the `Strong` style where `bold` or `semiBold` was set.

| Old size | New text style |
|---|---|
| 12 | `caption`, `captionStrong` |
| 14 | `bodySmall`, `bodySmallStrong` |
| 16 | `bodyMedium`, `bodyMediumStrong` |
| 24 | `bodyExtraLarge`; `headingMedium` for bold |
| 32 (`TitleSmall`) | `headingLarge` |
| 40 (`TitleMedium`) | `headingExtraLarge` |
| 48 (`TitleLarge`) | `display` |

Titles become Poppins Bold instead of SemiBold.

The button `color` prop becomes `intent`:

| Old `color` | New `intent` |
|---|---|
| `uranus` | `primary` (the `action.*` colors) |
| `earth` | `success` |
| `mars` | `danger` |
| `moon` | `neutral` |
| `space` | `inverse`, for buttons on `background.inverse` |
| `venus` | Removed |

### Components

The ten button components become two, and icons are passed as components instead of names:

```tsx
<Button variant="outline" intent="danger" size="medium" startIcon={TrashIcon}>
  Delete
</Button>
<IconButton icon={CloseIcon} accessibilityLabel="Close" />
```

Rules for every component:

- forwards `ref` and merges the `style` prop (on inputs, `ref` is the text input and `style` applies to the container);
- supports both controlled and uncontrolled use (`value` and `defaultValue`);
- calls callbacks from event handlers, with the original event where one exists;
- has a role, an accessible name and a state on native and web;
- on the web, works with the keyboard and shows focus and hover states.

### Web differences to handle

| Area | Native | Web |
|---|---|---|
| Touch area | `hitSlop` | Ignored, so size the element itself |
| Shadows | `boxShadow`; Android before 9 needs `elevation` | `boxShadow` |
| Accessibility | `role` and `aria-*` props | The same props become ARIA attributes |
| Interaction | Press | Press, hover, focus and keyboard |
| Animation | Native driver | No native driver |
| Layout direction | Use start and end styles | Use start and end styles |

## Phases

### Phase 0: Make the fork yours

- [x] Rename the package and update `repository`, `author`, `homepage` and `bugs`
- [x] Add `LICENSE` (Apache-2.0) with attribution to Magnetis and the original contributors, and the font licenses while the fonts remain
- [x] Delete `.travis.yml` (it holds the original author's encrypted npm token), the Slack workflow, `mention-to-slack.yml`, `CODEOWNERS`, `.flowconfig`, `.buckconfig` and the Buck files
- [x] Rewrite the README, `CONTRIBUTING.md` and the code of conduct contacts
- [x] Delete the inherited version tags and their changelog entries from your fork (done without a backup)
- [x] Add `.gitattributes` (LF line endings), `.nvmrc` and `devEngines`
- [ ] Check that `.npmrc` holds no credentials

**Done when:** the only Magnetis references left are attribution. The `@magnetis/astro-galaxy-tokens` package is the exception until [phase 3](#phase-3-tokens-and-theming) replaces it.

### Phase 1: Prepare astro-tokens (done)

- [x] Add gradients, motion durations, opacity, theme colors and strong text styles
- [x] Release 0.3.0

**Done when:** the published tokens package covers every value the components need.

### Phase 2: New project structure and tooling

- [x] Set up the library with builder-bob and the Expo SDK 58 app in `example/`
- [x] Remove the root `android/` and `ios/` folders
- [x] Move from Yarn 1 to npm, as in astro-tokens
- [x] Set the dependencies listed in [Package](#package)
- [x] Upgrade TypeScript (6.x), ESLint (10, flat config), Prettier, husky and lint-staged; keep one Prettier config
- [x] Upgrade to Jest 30 and Testing Library 14; remove `jest-native`, `react-test-renderer`, `codecov` and `tscpaths`
- [x] Replace path aliases with relative imports
- [x] Add `@pedrohalmeida/astro-tokens` to `transformIgnorePatterns`, because it ships ES modules
- [x] Add pull request checks: lint, type check, tests, package checks (`publint`, `attw`) and the React Native version matrix

**Done when:** the existing components render in the example app on iOS, Android and web, and all checks pass. Web is checked and all three platforms bundle; rendering on an iOS and an Android device is still to be checked.

Notes from this phase:

- `@magnetis/astro-galaxy-tokens` stays a dependency until phase 3 removes it.
- Storybook 5 is removed. The story files remain, excluded from checks, for phase 3 to port.
- The old publish workflow is deleted, so there is no release workflow until phase 5.

### Phase 3: Tokens and theming

- [x] Add `ThemeProvider` and `useTheme()`
- [x] Apply the [token migration](#token-migration), then remove the old tokens package and `src/tokens/`
- [x] Use `gradients`, `durations` and `opacity` in place of the local and hard-coded values
- [x] Review the new icon gradients on screen
- [x] Set up Storybook again and replace knobs stories with Storybook controls
- [x] Add contrast checks for component color pairs in both themes

**Done when:** no file imports `astro-galaxy-tokens`, and every component renders correctly in light and dark. Checked on the web; iOS and Android bundle but were not run.

Notes from this phase:

- The button and link `color` prop is now `intent`. `Link` no longer takes an arbitrary color.
- The `tokens` export is removed. Import gradients from the tokens package.
- Lato and the unused Poppins weights are removed. The three that remain belong to the example app.
- The `blackHole` gradient is hard to see on the dark background, because gradients are the same in both themes.
- With Vite, `Slider` needs `legacy.inconsistentCjsInterop`. Metro does not.

### Phase 4: Fix behavior and accessibility

Write a failing test for each item before fixing it.

Inputs:

- [x] With `defaultValue`, the label covers the text (`TextInput`, `TextAreaInput`)
- [x] `TextInput` ignores `secureTextEntry`
- [x] `ControlInput` accepts typed values outside `minValue` and `maxValue`
- [x] `ControlInput` with cents rounds down wrongly (0.57 + 0.57 gives 1.13)
- [x] 0.999 formats as `0,1.00`
- [x] `CurrencyInput` shows nothing for `initialValue={0}`
- [x] `onFocus` and `onBlur` drop the event
- [x] No input forwards `ref` or has an accessible name

Controls:

- [x] `Slider` with `value={50}` shows 0 in the header
- [x] Disabled and checked `Checkbox` and `Toggle` look unchecked
- [x] `Tabs` and `Selection` crash with an empty `items` array
- [x] `Toggle` has no role or state; `Checkbox`, `Radio`, `Tabs` and `Selection` do not expose their state
- [x] `Slider` labels are hard-coded in Portuguese and replace the spoken value

Text, buttons and icons:

- [x] Text components lose an array `style`
- [x] Buttons discard the `style` prop
- [x] `Link` replaces the child's style and renders nothing for a plain `Text`
- [x] Icon buttons default to an empty accessible name
- [x] Icons with `width="100%"` get `NaN`
- [x] Icons default to white, and `IconLinkButton` text is always white (fixed by the token migration in phase 3)
- [x] `Star`, `StarFilled` and `QuestionMark` are missing from `IconID` (`IconID` is removed)

Then:

- [x] Apply the [component rules](#components) and the new button API
- [x] Generate the 100 icons from SVG files, so apps bundle only the ones they import
- [x] Handle the [web differences](#web-differences-to-handle)

**Done when:** all items pass their tests, and a screen reader and keyboard walkthrough passes on iOS, Android and web. The tests pass, and the keyboard walkthrough and accessibility tree are checked on the web in Edge. No screen reader was run, and iOS and Android bundle but were not run.

Notes from this phase:

- `Button` and `IconButton` replace nine components. `Link` stays, because it styles inline text.
- Components take icons as components. `IconID` is removed, and icons are imported from `@pedrohalmeida/astro-native/icons/<Name>Icon`.
- Props renamed: `startChecked`, `startEnabled`, `selected`, `defaultOption`, `defaultSelected` and `initialValue` are now `value` or `defaultValue`. `onPress` (checkbox), `onSelect`, `onOptionChange` and `onChange` are now `onValueChange`.
- Callbacks fire only for changes made by the user. Changing a prop no longer calls them.
- `Slider` calls `onValueChange` while it moves and `onSlidingComplete` on release.
- `ControlInput` applies `maxValue` while typing and `minValue` when the input loses focus.
- Text inputs and `Link` have no hover style beyond the cursor.

### Phase 5: Release

- [x] Add Changesets and the release workflow from astro-tokens
- [x] Approve the install scripts of `esbuild` and `@parcel/watcher` (`npm approve-scripts`) and commit the `allowScripts` entry
- [ ] Try the packed tarball in a new Expo app on iOS, Android and web
- [ ] Publish 0.2.0 by hand with `npm publish`
- [ ] Add the npm trusted publisher within two days of the next release, then enable `NPM_PUBLISH_ENABLED`
- [ ] Publish the web Storybook to GitHub Pages

**Done when:** merging a release pull request publishes a new version with no manual steps.

Notes from this phase:

- The tarball was tried in a new Expo SDK 58 app: it type checks, bundles for all three platforms and renders on the web in Edge. It was not run on an iOS or Android device.
- The Storybook workflow publishes to <https://pedrohamarques.github.io/astro-native/> on each push to `main`. GitHub Pages is set to deploy from GitHub Actions.
- The steps for the first release are in the [contributing guide](.github/CONTRIBUTING.md#releases).

### Phase 6: Fill the design system gaps

In suggested order:

1. Layout primitives (`Box`, `Stack`), `Divider`, `Spinner`
2. `Card`, `ListItem`, `Badge`, `Chip`, `Avatar`
3. `Modal`, `BottomSheet`, `Toast`, `Banner`, `Tooltip`
4. `Select`, `DateInput`, `SearchInput`
5. `Skeleton`, progress indicators, headers

The upstream `astro-native@next` branch has about 215 icons and a unified `Button`. It has no text or input components and stopped in 2023, so borrow from it rather than start from it.

## Not planned for now

The old React Native architecture, React Native versions before 0.85, TV, Windows, macOS and multi-brand themes.

## Not yet checked

The iOS and Android apps were not run on a device or emulator, and no screen reader has been used on any platform.

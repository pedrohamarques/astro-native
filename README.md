# Astro Native

Components for building mobile apps with React Native, based on the Astro design system.

This is an independently maintained fork of Magnetis Astro Native. The original repository is no
longer public.

## Status

The library is being modernized and **is not published to npm yet**. Component names, props and
import paths can still change. [ACTION_PLAN.md](ACTION_PLAN.md) describes what comes next,
including web support, light and dark themes and current React Native versions.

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
import { PrimaryButton, ThemeProvider } from '@pedrohalmeida/astro-native';

<ThemeProvider colorScheme="dark">
  <PrimaryButton text="Delete" intent="danger" onPress={remove} />
</ThemeProvider>;
```

`useTheme()` returns the semantic colors of the current theme, for your own views. Buttons and
`Link` take an `intent`: `primary` (default), `success`, `danger`, `neutral`, or `inverse` for use
on inverse backgrounds.

In an Expo app, set `"userInterfaceStyle": "automatic"` in `app.json`, so the app receives the
system setting.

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

See the [contributing guide](.github/CONTRIBUTING.md) before opening a pull request.

## Issues

Search the [existing issues](https://github.com/pedrohamarques/astro-native/issues) before
[opening a new one](https://github.com/pedrohamarques/astro-native/issues/new).

## License and credits

[Apache License 2.0](LICENSE). The original Astro Native was created by Magnetis and its
contributors. See [NOTICE](NOTICE).

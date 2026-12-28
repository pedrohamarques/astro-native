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

## Fonts

The components expect the Poppins and Lato fonts from [src/assets/fonts](src/assets/fonts) to be
loaded by your app, for example with `expo-font`. Both are licensed under the SIL Open Font
License 1.1. [The example app](example/App.tsx) shows how to load them.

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

See the [contributing guide](.github/CONTRIBUTING.md) before opening a pull request.

## Issues

Search the [existing issues](https://github.com/pedrohamarques/astro-native/issues) before
[opening a new one](https://github.com/pedrohamarques/astro-native/issues/new).

## License and credits

[Apache License 2.0](LICENSE). The original Astro Native was created by Magnetis and its
contributors. See [NOTICE](NOTICE).

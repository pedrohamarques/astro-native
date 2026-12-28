# Astro Native

Components for building mobile apps with React Native, based on the Astro design system.

This is an independently maintained fork of Magnetis Astro Native. The original repository is no
longer public.

## Status

The library is being modernized and **is not published to npm yet**. Component names, props and
import paths can still change. [ACTION_PLAN.md](ACTION_PLAN.md) describes what comes next,
including web support, light and dark themes and current React Native versions.

The current code targets React 17.0.2 and React Native 0.68.7.

## Fonts

The components expect the Poppins and Lato fonts from [src/assets/fonts](src/assets/fonts) to be
added to your app. Both are licensed under the SIL Open Font License 1.1.

## Development

You need Node.js 24 (see [.nvmrc](.nvmrc)) and Yarn 1.

```bash
yarn install
yarn test
yarn lint
yarn tsc --noEmit
```

The development tools are outdated and have known vulnerabilities. Do not run `yarn start` on an
untrusted network until they are upgraded.

See the [contributing guide](.github/CONTRIBUTING.md) before opening a pull request.

## Issues

Search the [existing issues](https://github.com/pedrohamarques/astro-native/issues) before
[opening a new one](https://github.com/pedrohamarques/astro-native/issues/new).

## License and credits

[Apache License 2.0](LICENSE). The original Astro Native was created by Magnetis and its
contributors. See [NOTICE](NOTICE).

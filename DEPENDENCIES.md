# Dependency alerts

Evaluation of the 12 open Dependabot alerts on `main`, made on 2026-12-30. None of the changes below is applied yet.

## Summary

- All 12 alerts can be cleared in this repository with npm `overrides`.
- None of them reaches apps through this package. Its only runtime dependency is `@pedrohalmeida/astro-tokens`. `react-native-svg` is a peer dependency, so each app resolves it, and the `overrides` of this repository do not apply there.

| Alerts | Package | Comes from | Decision proposed |
|---|---|---|---|
| 2 medium | `minimatch` | Jest, `react-native-builder-bob`, Expo and other tooling | Override |
| 1 medium | `glob` | Jest and `react-native-builder-bob` | Override |
| 2 high, 4 medium | `domutils` | `react-native-svg` → `css-select` 5 | Dismiss |
| 3 medium | `css-what` | `react-native-svg` → `css-select` 5 | Dismiss |

## `minimatch` and `glob`

Override the affected versions:

```json
"overrides": {
  "minimatch@>=7.0.0 <11.0.8": "^11.0.8",
  "glob@>=13.0.5 <14.0.6": "^14.0.6"
}
```

`npm install` alone keeps the versions already in the lock file. Remove the `minimatch` 7 to 10 and `glob` 13 entries from `package-lock.json` first.

## `domutils` and `css-what`

`react-native-svg` uses `css-select` only in its `react-native-svg/css` entry. The library, the icons and the example app do not import it, so the affected code does not run.

The latest `react-native-svg`, 15.16.2, still depends on `css-select` 5. The alerts can be cleared with this override:

```json
"overrides": {
  "react-native-svg": {
    "css-select": "^7.0.0"
  }
}
```

It is not proposed, because:

- The tests and the example app would use a major version that apps do not get.
- `css-select` 7 is published only as ES modules. Jest has to transform it and its dependencies, listed in `transformIgnorePatterns`.

Instead, dismiss the 9 alerts in Dependabot as "vulnerable code is not actually used". Look at them again when `react-native-svg` moves to a newer `css-select`, or before this package imports `react-native-svg/css`.

## What was checked

The three overrides were tried together on a copy of the repository:

| Check | Result |
|---|---|
| Build, lint, type check and package check | Passed |
| Tests | 678 passed |
| Storybook build | Passed |
| One temporary test of `SvgCss` with `css-select` 7 | Passed, after Jest was set to transform it |
| Visual tests and native builds | Not run |

## `npm audit`

`npm audit` counts more findings than Dependabot, because it also lists the packages that depend on an affected one. Do not run `npm audit fix --force`: it suggests older major versions, such as `react-native-svg` 10 and Expo 52.

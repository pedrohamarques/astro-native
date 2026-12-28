# Contributing Guide

# Table of Contents

- [Setup](#setup)
- [Branch Naming](#branch-naming)
- [Commit Messages](#commit-messages)
- [Committing](#committing)
- [Opening a PR](#opening-a-pr)
- [Releases](#releases)

## Standards

_The key words “MUST”, “MUST NOT”, “SHOULD”, “RECOMMENDED” and “MAY” in this document are to be interpreted as described in [RFC 2119](https://www.ietf.org/rfc/rfc2119.txt)._

### Setup

Use Node.js 24 (see `.nvmrc`). Run `npm install`, which also installs the Git hooks.

Run the example app with `npm run example start`.

Icons are generated: add or change an SVG file in `icons/`, run `npm run icons` and commit both. An
SVG may only contain `<path>` elements. Their fill comes from the `color` and `gradient` props.

### Branch Naming

Every branch **MUST** be prefixed with a valid type that describes its main purpose.

| Type        | Description                                                                 |
| ----------- | --------------------------------------------------------------------------- |
| main        | Represents production code                                                  |
| feat/\*     | Represents new features or improvements on some feature that already exists |
| fix/\*      | Represents a bugfix                                                         |
| chore/\*    | Maintenance, tooling and documentation                                      |

Releases are made from `main`, so there are no release or hotfix branches.

### Commit Messages

We use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) with [Angular Guidelines](https://github.com/angular/angular/blob/22b96b9/CONTRIBUTING.md#-commit-message-guidelines) as pattern.

Shortly, a commit:

- **MUST** have a valid type;
- **MAY** have a scope;
- **MUST** have a description, starting with a lowercase letter;
- **MAY** have a body;
- **MAY** have footer(s);
- **MUST NOT** end with period

#### Valid Types

- **_fix_**: Patches a bug in the codebase;
- **_feat_**: Introduces a new feature to the codebase;
- **_build_**: Changes that affect the build system or external dependencies;
- **_ci_**: Changes to our CI configuration files and scripts;
- **_docs_**: Documentation only changes;
- **_style_**: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc);
- **_refactor_**: A code change that neither fixes a bug nor adds a feature;
- **_perf_**: A code change that improves performance;
- **_test_**: Adding missing tests or correcting existing tests;
- **_chore_**: Changes that do not affect codebase and doesn't fit any other type;

#### Examples

![Bad](https://img.shields.io/badge/-Bad-red)

```
feat: implement GhostButton.
```

![Bad](https://img.shields.io/badge/-Bad-red)

```
Implement GhostButton
```

![Good](https://img.shields.io/badge/-Good-green)

```
feat(Buttons): implement GhostButton

```

### Committing

You can run `npx cz` to build the commit message interactively. CommitLint checks the message either way.

### Opening a PR

Pull requests target `main` of [pedrohamarques/astro-native](https://github.com/pedrohamarques/astro-native), or the open `release/…` branch for work that ships with that release. Before opening one:

- run `npm run lint`, `npm run typecheck` and `npm test`;
- add or update tests for changed behavior;
- show new components in the example app and add their stories (`npm run storybook`).

### Screenshots

CI compares a screenshot of every story, in light and dark, with the one in
[visual/__screenshots__/linux](../visual/__screenshots__/linux). When a check fails, download the
`visual-differences` artifact of the run to see what changed.

Text renders differently on each system, so only the screenshots taken on Linux are committed. When a
change to how components look is intended, take them again in CI and commit the result:

```bash
git push -f origin HEAD:baselines/my-change # runs the "Visual baselines" workflow
gh run watch
rm -rf visual/__screenshots__/linux
gh run download --name screenshots --dir visual/__screenshots__
git push origin --delete baselines/my-change
```

To compare on your own machine, run `npx playwright install chromium` once. Then run
`npm run test:visual -- --update-snapshots` before your change, and `npm run test:visual` after it.

### Releases

Versions follow [Semantic Versioning](https://semver.org/). Add a changeset to every pull request
that changes what gets published:

```bash
npm run changeset
```

When changesets reach `main`, the release workflow opens a `chore: release` pull request that
updates the version and `CHANGELOG.md`. Merging it publishes the package. Pull requests opened by the
workflow do not trigger other workflows, so the release workflow runs the checks itself before
publishing.

Every push to `main` also publishes Storybook to GitHub Pages.

#### First release (maintainer, once)

npm trusted publishing is configured on an existing package, so version 0.2.0 is published by hand.

1. On GitHub, under Settings > Actions > General, allow GitHub Actions to create pull requests, and
   set Settings > Pages > Source to GitHub Actions.
2. From an up-to-date `main`, run `npm ci`, `npm login` and `npm publish`.
3. On npmjs.com, open the package settings and add a trusted publisher: GitHub Actions, repository
   `pedrohamarques/astro-native`, workflow `release.yml`.
4. On GitHub, add the repository variable `NPM_PUBLISH_ENABLED` with the value `true`.

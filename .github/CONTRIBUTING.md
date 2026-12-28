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

Pull requests target `main` of [pedrohamarques/astro-native](https://github.com/pedrohamarques/astro-native). Before opening one:

- run `npm run lint`, `npm run typecheck` and `npm test`;
- add or update tests for changed behavior;
- show new components in the example app and add their stories (`npm run storybook`).

Each phase of the [action plan](../ACTION_PLAN.md) has its own branch and pull request.

### Releases

Releases are paused until the release phase of the [action plan](../ACTION_PLAN.md), which adds Changesets and npm trusted publishing. Do not publish a GitHub release before then.

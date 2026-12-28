# Contributing Guide

# Table of Contents

- [Setup](#setup)
- [Branch Naming](#branch-naming)
- [Commit Messages](#commit-messages)
- [Committing](#committing)
- [Opening a PR](#opening-a-pr)
- [Releases](#releases)
- [Troubleshooting](#troubleshooting)

## Standards

_The key words “MUST”, “MUST NOT”, “SHOULD”, “RECOMMENDED” and “MAY” in this document are to be interpreted as described in [RFC 2119](https://www.ietf.org/rfc/rfc2119.txt)._

### Setup

Use Node.js 24 (see `.nvmrc`) and Yarn 1. Run `yarn install`, which also installs the Git hooks.

### Branch Naming

Every branch **MUST** be prefixed with a valid type that describes its main purpose.

| Type          | Description                                                                 |
| ------------- | --------------------------------------------------------------------------- |
| main          | Represents production code                                                  |
| feature/\*    | Represents new features or improvements on some feature that already exists |
| bugfix/\*     | Represents a bugfix                                                         |
| release/x.x.x | New release                                                                 |
| hotfix/\*     | Fix to be applied on production code                                        |
| chore/\*      | Maintenance, tooling and documentation                                      |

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

You can run `yarn cz` to build the commit message interactively. CommitLint checks the message either way.

### Opening a PR

Pull requests target `main` of [pedrohamarques/astro-native](https://github.com/pedrohamarques/astro-native). Before opening one:

- run `yarn lint`, `yarn tsc --noEmit` and `yarn test`;
- add or update tests and Storybook stories for changed behavior.

Each phase of the [action plan](../ACTION_PLAN.md) has its own branch and pull request.

### Releases

Releases are paused until the release phase of the [action plan](../ACTION_PLAN.md), which adds Changesets and npm trusted publishing. Do not publish a GitHub release before then.

### Troubleshooting

#### Running Storybook on Android physical device

To use a physical Android device, run `adb reverse tcp:7007 tcp:7007` so that it can reach the Storybook server.

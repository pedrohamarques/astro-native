---
'@pedrohalmeida/astro-native': patch
---

Re-render less.

- The published code is compiled with the React Compiler, so components skip the work that did not change.
- `ThemeProvider` resolves the color scheme once, instead of each component asking the system.
- `TextInput` re-renders when it becomes empty or stops being empty, not on every keystroke.
- `Select` only renders the options near the visible ones, and opens on the selected one.
- `Avatar` no longer serializes its `source` on every render.
- `Skeleton` no longer keeps the virtualized lists around it from rendering more rows while it pulses.

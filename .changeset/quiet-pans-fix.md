---
'@pedrohalmeida/astro-native': patch
---

Fix input, slider, radio group, toast and keyboard bugs.

- Disabled `ControlInput`, `CurrencyInput` and `DateInput` now show their value, in the disabled color.
- `ControlInput` disables + and − at `maxValue` and `minValue`, no longer looks focused after they are pressed, and drops what was being typed when `value` changes.
- `Slider` uses the singular unit only for 1, and arrow keys no longer produce long decimals.
- `Tabs` and `ChipGroup` scroll to a selected item that is out of view, in left-to-right layouts.
- On the web, the arrow keys follow right-to-left layouts, and Home and End select the first and last items.
- A toast resumes its timer after a pause, or after an overlay opens, instead of starting over.
- The label of a field follows a change of `size`, and drops back after `ref.current.clear()`.
- `RadioGroup` no longer duplicates keys for labels that differ only in spaces, and small buttons no longer re-render on every layout.

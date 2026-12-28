# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: stories.spec.mjs >> text-all-sizes--default in the light theme
- Location: visual\stories.spec.mjs:10:5

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  37101 pixels (ratio 0.13 of all image pixels) are different.

  Snapshot: text-all-sizes--default--light.png

Call log:
  - Expect "toHaveScreenshot(text-all-sizes--default--light.png)" with timeout 5000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 37101 pixels (ratio 0.13 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 37101 pixels (ratio 0.13 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e5]: "PrimaryTextLarge: The quick brown fox"
  - generic [ref=e6]: "PrimaryTextMedium: The quick brown fox"
  - generic [ref=e7]: "PrimaryTextSmall: The quick brown fox"
  - generic [ref=e8]: "PrimaryTextVerySmall: The quick brown fox"
  - generic [ref=e9]: "SecondaryTextLarge: The quick brown fox"
  - generic [ref=e10]: "SecondaryTextMedium: The quick brown fox"
  - generic [ref=e11]: "SecondaryTextSmall: The quick brown fox"
  - generic [ref=e12]: "SecondaryTextVerySmall: The quick brown fox"
  - generic [ref=e13]: "Text: The quick brown fox"
  - 'heading "TitleLarge: The quick brown fox" [level=1] [ref=e14]'
  - 'heading "TitleMedium: The quick brown fox" [level=2] [ref=e15]'
  - 'heading "TitleSmall: The quick brown fox" [level=3] [ref=e16]'
```

# Test source

```ts
  1  | import { readFileSync } from 'node:fs';
  2  | import { expect, test } from '@playwright/test';
  3  | 
  4  | const index = JSON.parse(readFileSync(new URL('../storybook-static/index.json', import.meta.url), 'utf8'));
  5  | const stories = Object.values(index.entries).filter((entry) => entry.type === 'story');
  6  | const fonts = ['Poppins-Regular', 'Poppins-SemiBold', 'Poppins-Bold'];
  7  | 
  8  | for (const theme of ['light', 'dark']) {
  9  |   for (const { id } of stories) {
  10 |     test(`${id} in the ${theme} theme`, async ({ page }) => {
  11 |       await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`);
  12 |       await page.locator('#storybook-root > *').first().waitFor();
  13 |       // A font that no text has used yet is not loading, so `document.fonts.ready` would not wait for it.
  14 |       await page.evaluate((names) => Promise.all(names.map((name) => document.fonts.load(`16px ${name}`))), fonts);
  15 | 
> 16 |       await expect(page).toHaveScreenshot(`${id}--${theme}.png`, { fullPage: true });
     |                          ^ Error: expect(page).toHaveScreenshot(expected) failed
  17 |     });
  18 |   }
  19 | }
  20 | 
```
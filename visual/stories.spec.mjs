import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const index = JSON.parse(readFileSync(new URL('../storybook-static/index.json', import.meta.url), 'utf8'));
const stories = Object.values(index.entries).filter((entry) => entry.type === 'story');
const fonts = ['Poppins-Regular', 'Poppins-SemiBold', 'Poppins-Bold'];

for (const theme of ['light', 'dark']) {
  for (const { id } of stories) {
    test(`${id} in the ${theme} theme`, async ({ page }) => {
      // The pulse runs in JavaScript, which `toHaveScreenshot` cannot stop, so the screenshot would never settle.
      if (id.startsWith('feedback-skeleton')) await page.emulateMedia({ reducedMotion: 'reduce' });

      // These show what only wide screens do.
      if (id.endsWith('--popover')) await page.setViewportSize({ width: 800, height: 640 });

      await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`);
      await page.locator('#storybook-root > *').first().waitFor();
      // A font that no text has used yet is not loading, so `document.fonts.ready` would not wait for it.
      await page.evaluate((names) => Promise.all(names.map((name) => document.fonts.load(`16px ${name}`))), fonts);

      await expect(page).toHaveScreenshot(`${id}--${theme}.png`, { fullPage: true });
    });
  }
}

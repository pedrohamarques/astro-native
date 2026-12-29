import { themes } from '@pedrohalmeida/astro-tokens/native';

import type { Theme } from '../../theme';

// WCAG 2.2: https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

type Pair = [name: string, foreground: string, background: string];

// Disabled colors are left out: WCAG exempts disabled controls.
function textPairs(theme: Theme): Pair[] {
  const { action, background, feedback, text } = theme;
  const intents = { primary: action, danger: action.danger, success: action.success, neutral: action.neutral };

  return [
    ['text', text.primary, background.default],
    ['text on a card', text.primary, background.elevated],
    ['secondary text on a card', text.secondary, background.elevated],
    ['input labels and placeholder', text.secondary, background.default],
    ['input error message', feedback.danger.text, background.default],
    ['input validated label', feedback.success.text, background.default],
    ['unselected Selection item', action.foreground, background.subtle],
    ['inverse solid button', action.inverse.text, action.inverse.background],
    ['inverse outline button', action.inverse.foreground, background.inverse],
    ['inverse subtle button', action.inverse.foreground, action.inverse.backgroundSubtle],
    ...(['info', 'success', 'warning', 'danger'] as const).flatMap<Pair>((status) => [
      [`${status} subtle tag`, feedback[status].text, feedback[status].background],
      [`${status} solid tag and badge`, feedback[status].onSolid, feedback[status].solid],
    ]),
    ...Object.entries(intents).flatMap<Pair>(([intent, colors]) => [
      [`${intent} solid button`, colors.text, colors.background],
      [`${intent} subtle button`, colors.foreground, colors.backgroundSubtle],
      [`${intent} outline button and link`, colors.foreground, background.default],
    ]),
  ];
}

function graphicPairs({ action, background, border, control }: Theme): Pair[] {
  return [
    ['progress bar fill on its track', action.background, background.disabled],
    ['input, checkbox and radio border', border.strong, background.default],
    ['focused input border', border.focus, background.default],
    ['checked checkbox and radio', action.background, background.default],
    ['inactive toggle and slider track', control.track, background.default],
    ['active toggle and slider track', control.trackActive, background.default],
    ['thumb on inactive track', control.thumb, control.track],
    ['thumb on active track', control.thumb, control.trackActive],
  ];
}

describe.each(Object.entries(themes))('contrast in the %s theme', (_, theme) => {
  it.each(textPairs(theme))('%s has a ratio of at least 4.5', (_name, foreground, background) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(graphicPairs(theme))('%s has a ratio of at least 3', (_name, foreground, background) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(3);
  });
});

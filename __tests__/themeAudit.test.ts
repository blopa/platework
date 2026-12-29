import chroma from 'chroma-js';

import { auditThemes } from '../theme/audit';
import { THEME_IDS } from '../theme/registry';
import { themeColorsById } from '../theme/tokens';

describe('theme palette audit', () => {
  it('gives every theme the same semantic shape and a distinct palette', () => {
    const [referenceId, ...otherIds] = THEME_IDS;
    const reference = themeColorsById[referenceId];
    for (const themeId of otherIds) {
      const candidate = themeColorsById[themeId];
      expect(Object.keys(candidate)).toEqual(Object.keys(reference));
      expect(Object.keys(candidate.background)).toEqual(Object.keys(reference.background));
      expect(candidate.accent.primary).not.toBe(reference.accent.primary);
    }
  });

  it('passes the palette audit on every named theme', () => {
    expect(auditThemes()).toEqual([]);
  });

  it.each(THEME_IDS)('%s keeps secondary text readable on a raised card', (themeId) => {
    const colors = themeColorsById[themeId];

    expect(
      chroma.contrast(colors.text.secondary, colors.background.cardElevated)
    ).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps the retired gradient tokens gone', () => {
    const retired = [
      'primary',
      'card',
      'notification',
      'upNextCard',
      'indigoPurple',
      'emeraldTeal',
      'pinkRose',
      'onboardingAmbient',
      'inkSubtle',
      'backdrop90',
      'userBubble',
      'celebrationGlow',
      'blueEmerald',
      'landingBackground',
      'workoutStats',
      'accent',
      'button',
      'cta',
      'colorfulCard',
    ];
    for (const themeId of THEME_IDS) {
      for (const key of retired) {
        expect(themeColorsById[themeId].gradients).not.toHaveProperty(key);
      }
    }
  });
});

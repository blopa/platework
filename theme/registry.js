'use strict';

/**
 * The canonical catalogue of selectable themes.
 *
 * This file stays plain JavaScript because both the React Native bundle and
 * Tailwind's Node process consume it. A theme is one JSON file in `themes/`:
 * `mode`, the `extends` base it starts from, `backgroundStrength`, `skinPalette`
 * and `colorScheme`, the colours it changes. Every downstream representation is
 * derived from the objects built here.
 *
 * Every theme starts from the neutral base of its mode (grey surfaces, neutral
 * ink) and declares only what makes it different: its brand and status hues.
 *
 * `skinPalette` picks whether plated tones and background strokes come from the
 * theme's own palette (`theme`) or the Retro candy swatches (`memphis`).
 */

const BASES = Object.freeze({
  dark: require('../themes/base-dark.json'),
  light: require('../themes/base-light.json'),
});

/**
 * @typedef {{
 *   surfaceBase: string;
 *   surfaceCard: string;
 *   surfaceRaised: string;
 *   surfaceTint: string;
 *   borderHairline: string;
 *   textPrimary: string;
 *   textSecondary: string;
 *   textTertiary: string;
 *   inkOnAccent: string;
 *   scrimBase: string;
 *   surfacePlaceholder: string;
 *   surfaceAccent: string;
 *   brandPrimary: string;
 *   brandBright: string;
 *   brandPale: string;
 *   brandDeep: string;
 *   brandSurface: string;
 *   statusError: string;
 *   statusRose: string;
 *   statusWarning: string;
 *   statusAmber: string;
 *   statusInfo: string;
 *   statusIndigo: string;
 *   statusPurple: string;
 *   statusPink: string;
 *   alphas: { borderDefault: number; borderLight: number; borderSubtle: number; hairlineFill: number };
 *   cardWash: number;
 *   cardInk?: string;
 *   cardInkSecondary?: string;
 * }} Palette
 */

/**
 * @param {{
 *   mode: 'dark' | 'light';
 *   extends: 'dark' | 'light';
 *   backgroundStrength: number;
 *   skinPalette: 'theme' | 'memphis';
 *   colorScheme: Partial<Palette>;
 * }} file
 * @returns {{ readonly mode: 'dark' | 'light'; readonly backgroundStrength: number; readonly skinPalette: 'theme' | 'memphis'; readonly palette: Readonly<Palette> }}
 */
function defineTheme(file) {
  const base = BASES[file.extends];

  return Object.freeze({
    mode: file.mode,
    backgroundStrength: file.backgroundStrength,
    skinPalette: file.skinPalette ?? 'theme',
    palette: Object.freeze(/** @type {Palette} */ ({ ...base.colorScheme, ...file.colorScheme })),
  });
}

// Spelled out, not built from a list, so the keys stay a literal union for `ThemeId`.
const THEME_DEFINITIONS = Object.freeze({
  'kinetic-depth': defineTheme(require('../themes/kinetic-depth.json')),
  'kinetic-light': defineTheme(require('../themes/kinetic-light.json')),
  'kinetic-shock': defineTheme(require('../themes/kinetic-shock.json')),
  'kinetic-volt': defineTheme(require('../themes/kinetic-volt.json')),
  'kinetic-blush': defineTheme(require('../themes/kinetic-blush.json')),
  'kinetic-varia': defineTheme(require('../themes/kinetic-varia.json')),
  'kinetic-scope': defineTheme(require('../themes/kinetic-scope.json')),
  'kinetic-retro': defineTheme(require('../themes/kinetic-retro.json')),
  'kinetic-retro-light': defineTheme(require('../themes/kinetic-retro-light.json')),
});

const THEME_IDS = Object.freeze(Object.keys(THEME_DEFINITIONS));

/**
 * Which named theme a display mode falls back to.
 *
 * This is the answer to "the system says light, now what?", and it is also what
 * `darkTheme`/`lightTheme`, `darkColors`/`lightColors` and the Tailwind base
 * variables mean. One definition so those cannot drift apart.
 */
const DEFAULT_THEME_BY_MODE = Object.freeze({
  dark: 'kinetic-depth',
  light: 'kinetic-light',
});

module.exports = {
  DEFAULT_THEME_BY_MODE,
  THEME_DEFINITIONS,
  THEME_IDS,
};

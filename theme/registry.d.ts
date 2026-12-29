export type Palette = {
  surfaceBase: string;
  surfaceCard: string;
  surfaceRaised: string;
  surfaceTint: string;
  borderHairline: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  inkOnAccent: string;
  scrimBase: string;
  surfacePlaceholder: string;
  surfaceAccent: string;
  brandPrimary: string;
  brandBright: string;
  brandPale: string;
  brandDeep: string;
  brandSurface: string;
  statusError: string;
  statusRose: string;
  statusWarning: string;
  statusAmber: string;
  statusInfo: string;
  statusIndigo: string;
  statusPurple: string;
  statusPink: string;
  alphas: {
    borderDefault: number;
    borderLight: number;
    borderSubtle: number;
    hairlineFill: number;
  };
  cardWash: number;
  cardInk?: string;
  cardInkSecondary?: string;
};
/**
 * Which named theme a display mode falls back to.
 *
 * This is the answer to "the system says light, now what?", and it is also what
 * `darkTheme`/`lightTheme`, `darkColors`/`lightColors` and the Tailwind base
 * variables mean. One definition so those cannot drift apart.
 */
export const DEFAULT_THEME_BY_MODE: Readonly<{
  dark: 'kinetic-depth';
  light: 'kinetic-light';
}>;
export const THEME_DEFINITIONS: Readonly<{
  'kinetic-depth': {
    readonly mode: 'dark' | 'light';
    readonly backgroundStrength: number;
    readonly skinPalette: 'theme' | 'memphis';
    readonly palette: Readonly<Palette>;
  };
  'kinetic-light': {
    readonly mode: 'dark' | 'light';
    readonly backgroundStrength: number;
    readonly skinPalette: 'theme' | 'memphis';
    readonly palette: Readonly<Palette>;
  };
  'kinetic-shock': {
    readonly mode: 'dark' | 'light';
    readonly backgroundStrength: number;
    readonly skinPalette: 'theme' | 'memphis';
    readonly palette: Readonly<Palette>;
  };
  'kinetic-volt': {
    readonly mode: 'dark' | 'light';
    readonly backgroundStrength: number;
    readonly skinPalette: 'theme' | 'memphis';
    readonly palette: Readonly<Palette>;
  };
  'kinetic-blush': {
    readonly mode: 'dark' | 'light';
    readonly backgroundStrength: number;
    readonly skinPalette: 'theme' | 'memphis';
    readonly palette: Readonly<Palette>;
  };
  'kinetic-varia': {
    readonly mode: 'dark' | 'light';
    readonly backgroundStrength: number;
    readonly skinPalette: 'theme' | 'memphis';
    readonly palette: Readonly<Palette>;
  };
  'kinetic-scope': {
    readonly mode: 'dark' | 'light';
    readonly backgroundStrength: number;
    readonly skinPalette: 'theme' | 'memphis';
    readonly palette: Readonly<Palette>;
  };
  'kinetic-retro': {
    readonly mode: 'dark' | 'light';
    readonly backgroundStrength: number;
    readonly skinPalette: 'theme' | 'memphis';
    readonly palette: Readonly<Palette>;
  };
  'kinetic-retro-light': {
    readonly mode: 'dark' | 'light';
    readonly backgroundStrength: number;
    readonly skinPalette: 'theme' | 'memphis';
    readonly palette: Readonly<Palette>;
  };
}>;
export const THEME_IDS: readonly string[];

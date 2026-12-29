import { isLoaded, loadAsync } from 'expo-font';

import type { FontLoader } from './src/config/types';

const FONT_FILES: Record<string, number> = {
  Rubik_800ExtraBold_Italic: require('./assets/fonts/rubik/Rubik-ExtraBoldItalic.ttf'),
};

export const expoFontLoader: FontLoader = {
  isLoaded,
  load: (family) => loadAsync({ [family]: FONT_FILES[family] }),
};

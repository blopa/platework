import { createContext } from 'react';

import type { ThemeConfig } from '../config/types';
import { createTheme, type Theme } from '../theme/createTheme';

export const DEFAULT_THEME_ID = 'kinetic-scope';

export const ThemeValueContext = createContext<Theme>(createTheme(DEFAULT_THEME_ID));

export const ThemeConfigContext = createContext<ThemeConfig>({});

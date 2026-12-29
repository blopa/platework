import { useContext } from 'react';

import { ThemeConfigContext } from '../provider/ThemeContext';
import type { ThemeConfig } from './types';

export function useThemeConfig(): ThemeConfig {
  return useContext(ThemeConfigContext);
}

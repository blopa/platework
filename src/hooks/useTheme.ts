import { useContext } from 'react';

import { ThemeValueContext } from '../provider/ThemeContext';
import type { Theme } from '../theme/createTheme';

export function useTheme(): Theme {
  return useContext(ThemeValueContext);
}

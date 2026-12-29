import { type ReactNode, useContext } from 'react';

import type { ThemeConfig } from '../config/types';
import type { Theme } from '../theme/createTheme';
import { ThemeConfigContext, ThemeValueContext } from './ThemeContext';

type ThemeContextProviderProps = {
  theme: Theme;
  /** Overrides, labels and the like. Left out, the ones from further up stay. */
  config?: ThemeConfig;
  children: ReactNode;
};

/**
 * Hands a theme to the components without painting anything. For apps that set
 * the NativeWind CSS variables themselves; everyone else wants `ThemeProvider`.
 */
export function ThemeContextProvider({ theme, config, children }: ThemeContextProviderProps) {
  const inherited = useContext(ThemeConfigContext);

  return (
    <ThemeValueContext.Provider value={theme}>
      <ThemeConfigContext.Provider value={config ?? inherited}>
        {children}
      </ThemeConfigContext.Provider>
    </ThemeValueContext.Provider>
  );
}

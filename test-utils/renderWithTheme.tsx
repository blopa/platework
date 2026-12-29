import { render } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';

import type { ThemeConfig } from '../src/config/types';
import { ThemeContextProvider } from '../src/provider/ThemeContextProvider';
import type { Theme } from '../src/theme/createTheme';

export function themeWrapper(theme: Theme, config?: ThemeConfig) {
  return function ThemeWrapper({ children }: { children: ReactNode }) {
    return (
      <ThemeContextProvider theme={theme} config={config}>
        {children}
      </ThemeContextProvider>
    );
  };
}

export function renderWithTheme(theme: Theme, element: ReactElement, config?: ThemeConfig) {
  return render(element, { wrapper: themeWrapper(theme, config) });
}

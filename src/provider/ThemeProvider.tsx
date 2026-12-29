import { colorScheme, vars } from 'nativewind';
import { type ReactNode, useEffect, useMemo } from 'react';
import { Platform, type StyleProp, View, type ViewStyle } from 'react-native';

import { THEME_DEFINITIONS } from '../../theme/registry';
import { createRuntimeCssVariables } from '../../theme/tokens';
import type { ThemeConfig } from '../config/types';
import { createTheme, type CreateThemeOptions } from '../theme/createTheme';
import type { ThemeId } from '../theme/themeId';
import { DEFAULT_THEME_ID } from './ThemeContext';
import { ThemeContextProvider } from './ThemeContextProvider';

export type ThemeProviderProps = CreateThemeOptions & {
  themeId?: ThemeId;
  config?: ThemeConfig;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

export function ThemeProvider({
  themeId = DEFAULT_THEME_ID,
  isPlated,
  hasBackground,
  skin,
  config,
  style,
  children,
}: ThemeProviderProps) {
  const theme = useMemo(
    () => createTheme(themeId, { isPlated, hasBackground, skin }),
    [themeId, isPlated, hasBackground, skin]
  );
  const variables = useMemo(
    () =>
      vars(
        createRuntimeCssVariables(theme.colors, { web: Platform.OS === 'web' }) as Record<
          `--${string}`,
          string
        >
      ),
    [theme.colors]
  );
  const mode = THEME_DEFINITIONS[themeId].mode;

  useEffect(() => {
    colorScheme.set(mode);
  }, [mode]);

  return (
    <ThemeContextProvider theme={theme} config={config}>
      <View style={[{ flex: 1 }, variables, style]}>{children}</View>
    </ThemeContextProvider>
  );
}

import { colorScheme, vars } from 'nativewind';
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
} from 'react';
import { Platform, type StyleProp, View, type ViewStyle } from 'react-native';

import { THEME_DEFINITIONS } from '../../theme/registry';
import { createRuntimeCssVariables } from '../../theme/tokens';
import type { ThemeConfig } from '../config/types';
import { createTheme, type CreateThemeOptions } from '../theme/createTheme';
import type { ThemeId } from '../theme/themeId';
import { applyThemeToDocument } from '../web/themeDocument';
import { DEFAULT_THEME_ID } from './ThemeContext';
import { ThemeContextProvider } from './ThemeContextProvider';

export type ThemeProviderProps = CreateThemeOptions & {
  themeId?: ThemeId;
  config?: ThemeConfig;
  style?: StyleProp<ViewStyle>;
  /**
   * Web only: keep the theme to this provider's own View. Left out, the outermost
   * provider paints the whole page, and any provider inside it keeps to its View.
   */
  scoped?: boolean;
  children: ReactNode;
};

const InsideThemeProvider = createContext(false);

export function ThemeProvider({
  themeId = DEFAULT_THEME_ID,
  isPlated,
  hasBackground,
  skin,
  config,
  style,
  scoped = false,
  children,
}: ThemeProviderProps) {
  const nested = useContext(InsideThemeProvider);
  // On web the palette of the page goes on `:root`: inline on a View it would outrank the
  // variables a first-paint script set, and miss everything portalled to `body`.
  const paintsDocument = Platform.OS === 'web' && !scoped && !nested;

  const theme = useMemo(
    () => createTheme(themeId, { isPlated, hasBackground, skin }),
    [themeId, isPlated, hasBackground, skin]
  );
  const variables = useMemo(
    () =>
      createRuntimeCssVariables(theme.colors, { web: Platform.OS === 'web' }) as Record<
        `--${string}`,
        string
      >,
    [theme.colors]
  );
  const viewVariables = useMemo(
    () => (paintsDocument ? null : vars(variables)),
    [paintsDocument, variables]
  );
  const mode = THEME_DEFINITIONS[themeId].mode;

  useEffect(() => {
    colorScheme.set(mode);
  }, [mode]);

  useLayoutEffect(() => {
    if (!paintsDocument) {
      return;
    }

    applyThemeToDocument({
      themeId,
      skinId: theme.skin.id,
      hasBackground: theme.skin.hasBackground,
      variables,
    });
  }, [paintsDocument, themeId, theme.skin.id, theme.skin.hasBackground, variables]);

  return (
    <InsideThemeProvider.Provider value>
      <ThemeContextProvider theme={theme} config={config}>
        <View style={[{ flex: 1 }, viewVariables, style]}>{children}</View>
      </ThemeContextProvider>
    </InsideThemeProvider.Provider>
  );
}

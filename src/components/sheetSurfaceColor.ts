import type { Theme } from '../theme/createTheme';

export function sheetSurfaceColor(theme: Theme): string {
  return theme.colors.background.cardElevated;
}

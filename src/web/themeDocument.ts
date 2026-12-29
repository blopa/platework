export type DocumentTheme = {
  themeId: string;
  skinId: string;
  hasBackground: boolean;
  variables: Record<string, string | number>;
};

/**
 * Paints a theme on the whole page: its CSS variables on `:root` and the
 * `data-theme-id`, `data-skin` and `data-background` attributes. Does nothing
 * without a document.
 */
export function applyThemeToDocument({
  themeId,
  skinId,
  hasBackground,
  variables,
}: DocumentTheme): void {
  if (typeof document === 'undefined') {
    return;
  }

  const root = document.documentElement;
  for (const [name, value] of Object.entries(variables)) {
    root.style.setProperty(name, String(value));
  }

  root.setAttribute('data-theme-id', themeId);
  root.setAttribute('data-skin', skinId);
  root.setAttribute('data-background', hasBackground ? 'on' : 'off');
}

import type { ThemeMirror } from './themeMirror';

export type ThemePrepaintOptions = {
  /** The `storageKey` of the theme mirror. */
  storageKey: string;
  /** Painted when the stored preference is `system` or has no palette yet, by OS scheme. */
  fallbacks: { dark: Record<string, string>; light: Record<string, string> };
  fallbackIds: { dark: string; light: string };
  /** The skin and pattern background of each theme, when the visitor has not chosen. */
  skins: Record<string, string>;
  backgrounds: Record<string, boolean>;
  /** What is painted while nothing is stored. */
  firstVisit: ThemeMirror;
  /** Font files to preload, by skin id. */
  fontPreloads?: Record<string, string[]>;
  /** The tab icon of each theme. */
  favicons?: Record<string, { flat: string; plated: string }>;
};

// Inlined into the page as source text, so it may use nothing from outside its own body.
export function themePrepainter(options: ThemePrepaintOptions) {
  let mirrored: ThemeMirror | null = options.firstVisit;
  try {
    const raw = localStorage.getItem(options.storageKey);
    if (raw) {
      mirrored = JSON.parse(raw) as ThemeMirror;
    }
  } catch {}

  try {
    const mode =
      typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: light)').matches
        ? 'light'
        : 'dark';
    const exact =
      mirrored && mirrored.preference !== 'system' && mirrored.variables && mirrored.themeId
        ? mirrored
        : null;
    const variables = exact ? (exact.variables as Record<string, string>) : options.fallbacks[mode];
    const themeId = exact ? (exact.themeId as string) : options.fallbackIds[mode];

    for (const name of Object.keys(variables)) {
      document.documentElement.style.setProperty(name, variables[name]);
    }

    document.documentElement.setAttribute('data-theme-id', themeId);
    const skin = (mirrored && mirrored.skinId) || options.skins[themeId] || 'flat';
    document.documentElement.setAttribute('data-skin', skin);
    const background =
      mirrored && typeof mirrored.background === 'boolean'
        ? mirrored.background
        : Boolean(options.backgrounds[themeId]);
    document.documentElement.setAttribute('data-background', background ? 'on' : 'off');

    const favicon = options.favicons && options.favicons[themeId];
    if (favicon) {
      for (const link of document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]')) {
        link.type = 'image/png';
        link.setAttribute('href', skin === 'flat' ? favicon.flat : favicon.plated);
      }
    }

    for (const href of (options.fontPreloads && options.fontPreloads[skin]) || []) {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'font';
      link.crossOrigin = 'anonymous';
      link.href = href;
      document.head.appendChild(link);
    }
  } catch {}
}

/** The source of a `<script>` for the page's head, which paints the theme before anything else. */
export function themePrepaintScript(options: ThemePrepaintOptions): string {
  const data = JSON.stringify(options).replace(/</g, '\\u003c');

  return `(${themePrepainter.toString()})(${data});`;
}

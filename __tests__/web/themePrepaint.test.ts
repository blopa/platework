import type { ThemeMirror } from '../../src/web/themeMirror';
import {
  themePrepainter,
  type ThemePrepaintOptions,
  themePrepaintScript,
} from '../../src/web/themePrepaint';
import { DEFAULT_THEME_BY_MODE, THEME_DEFINITIONS, THEME_IDS } from '../../theme/registry';
import { themeCssVariables } from '../../theme/tokens';

const variablesOf = (themeId: string) => themeCssVariables[themeId] as Record<string, string>;
const isCandy = (themeId: string) =>
  THEME_DEFINITIONS[themeId as 'kinetic-retro'].skinPalette === 'memphis';

const options: ThemePrepaintOptions = {
  storageKey: 'theme',
  fallbacks: {
    dark: variablesOf(DEFAULT_THEME_BY_MODE.dark),
    light: variablesOf(DEFAULT_THEME_BY_MODE.light),
  },
  fallbackIds: { dark: DEFAULT_THEME_BY_MODE.dark, light: DEFAULT_THEME_BY_MODE.light },
  skins: Object.fromEntries(THEME_IDS.map((id) => [id, isCandy(id) ? 'memphis' : 'flat'])),
  backgrounds: Object.fromEntries(THEME_IDS.map((id) => [id, isCandy(id)])),
  firstVisit: {
    preference: 'kinetic-scope',
    themeId: 'kinetic-scope',
    skinId: 'plated',
    variables: variablesOf('kinetic-scope'),
    background: true,
  },
  fontPreloads: { memphis: ['/fonts/x.ttf'] },
  favicons: {
    'kinetic-scope': { flat: '/scope.png', plated: '/scope-plated.png' },
    'kinetic-depth': { flat: '/depth.png', plated: '/depth-plated.png' },
  },
};

let prefersLight = false;

const root = () => document.documentElement;
const paintedBackgroundColor = () => root().style.getPropertyValue('--c-bg-primary');
const paintedThemeId = () => root().getAttribute('data-theme-id');
const paintedSkin = () => root().getAttribute('data-skin');
const paintedPattern = () => root().getAttribute('data-background');

function storeMirror(mirror: ThemeMirror) {
  localStorage.setItem(options.storageKey, JSON.stringify(mirror));
}

function storeTheme(themeId: string, extra: Partial<ThemeMirror> = {}) {
  storeMirror({ preference: themeId, themeId, variables: variablesOf(themeId), ...extra });
}

function addIcon() {
  const icon = document.createElement('link');
  icon.rel = 'icon';
  icon.setAttribute('href', '/favicon.ico');
  document.head.appendChild(icon);

  return icon;
}

const prepaint = () => themePrepainter(options);

beforeEach(() => {
  localStorage.clear();
  for (const name of ['style', 'data-theme-id', 'data-skin', 'data-background']) {
    root().removeAttribute(name);
  }

  document.head.innerHTML = '';
  prefersLight = false;
  window.matchMedia = ((query: string) => ({
    matches: query === '(prefers-color-scheme: light)' && prefersLight,
  })) as unknown as typeof window.matchMedia;
});

describe('themePrepainter', () => {
  it('paints the exact palette the visitor picked', () => {
    storeTheme('kinetic-volt');

    prepaint();

    expect(paintedBackgroundColor()).toBe(variablesOf('kinetic-volt')['--c-bg-primary']);
    expect(paintedThemeId()).toBe('kinetic-volt');
  });

  it.each([
    ['kinetic-retro', 'memphis'],
    ['kinetic-scope', 'flat'],
  ])('names the skin of %s before the first paint', (themeId, skin) => {
    storeTheme(themeId);

    prepaint();

    expect(paintedSkin()).toBe(skin);
  });

  it.each([
    ['kinetic-scope', 'plated'],
    ['kinetic-retro', 'flat'],
  ] as const)('lets the mirrored skin of %s win (%s)', (themeId, skinId) => {
    storeTheme(themeId, { skinId });

    prepaint();

    expect(paintedSkin()).toBe(skinId);
  });

  it('paints the first-visit look while nothing is stored, whatever the OS scheme', () => {
    prefersLight = true;

    prepaint();

    expect(paintedThemeId()).toBe('kinetic-scope');
    expect(paintedSkin()).toBe('plated');
    expect(paintedPattern()).toBe('on');
  });

  it('follows the OS scheme for a system preference, not the palette recorded under it', () => {
    storeMirror({
      preference: 'system',
      themeId: DEFAULT_THEME_BY_MODE.dark,
      variables: options.fallbacks.dark,
    });
    prefersLight = true;

    prepaint();

    expect(paintedThemeId()).toBe(DEFAULT_THEME_BY_MODE.light);
    expect(paintedBackgroundColor()).toBe(options.fallbacks.light['--c-bg-primary']);
  });

  it('falls back to the OS scheme while a picked theme has no recorded palette yet', () => {
    storeMirror({ preference: 'kinetic-blush' });

    prepaint();

    expect(paintedThemeId()).toBe(DEFAULT_THEME_BY_MODE.dark);
  });

  it('still paints a palette when storage cannot be read', () => {
    const getItem = jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });

    try {
      prepaint();
    } finally {
      getItem.mockRestore();
    }

    expect(paintedThemeId()).toBe('kinetic-scope');
  });

  it('points the tab icon at the plated picture on a first visit', () => {
    const icon = addIcon();

    prepaint();

    expect(icon.getAttribute('href')).toBe('/scope-plated.png');
    expect(icon.type).toBe('image/png');
  });

  it('points the tab icon at the flat picture for a stored flat theme', () => {
    const icon = addIcon();
    storeTheme('kinetic-depth');

    prepaint();

    expect(icon.getAttribute('href')).toBe('/depth.png');
  });

  it.each([
    ['kinetic-retro', undefined, 'on'],
    ['kinetic-depth', undefined, 'off'],
    ['kinetic-retro', false, 'off'],
    ['kinetic-depth', true, 'on'],
  ])('draws the pattern of %s with a stored choice of %s as %s', (themeId, background, shown) => {
    storeTheme(themeId, { background });

    prepaint();

    expect(paintedPattern()).toBe(shown);
  });

  it('preloads the display font only for a skin that lists one', () => {
    storeTheme('kinetic-retro');
    prepaint();

    const link = document.head.querySelector('link[rel="preload"]') as HTMLLinkElement;
    expect(link.getAttribute('href')).toBe('/fonts/x.ttf');
    expect(link.crossOrigin).toBe('anonymous');

    document.head.innerHTML = '';
    storeTheme('kinetic-depth');
    prepaint();

    expect(document.head.querySelectorAll('link[rel="preload"]')).toHaveLength(0);
  });

  it('works as the source of a script, with no `<` that could end it', () => {
    storeTheme('kinetic-shock');
    const script = themePrepaintScript({
      ...options,
      favicons: { x: { flat: '</script>', plated: '' } },
    });

    expect(script).not.toContain('</script>');
    new Function(script)();

    expect(paintedThemeId()).toBe('kinetic-shock');
  });
});

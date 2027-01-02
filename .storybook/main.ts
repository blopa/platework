import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

import type { StorybookConfig } from '@storybook/react-native-web-vite';
import tailwindcss from 'tailwindcss';
import type { Plugin, PluginOption } from 'vite';

const require = createRequire(import.meta.url);
const THEME_FILE = /[\\/]theme[\\/]\w+\.js$/;

// `theme/*.js` is CommonJS so that Tailwind can read it in Node. The converter React Native Web
// brings loses some of its exports, in the dev server and in the build, so these are converted here.
const themeAsEsm: Plugin = {
  name: 'platework:theme-as-esm',
  enforce: 'pre',
  transform(code, id) {
    const file = id.split('?')[0];

    if (!THEME_FILE.test(file) || file.includes('node_modules')) {
      return null;
    }

    const imports: string[] = [];
    const body = code.replace(/require\('([^']+)'\)/g, (_, path: string) => {
      const name = `__import${imports.length}`;
      imports.push(`import ${name} from '${path}';`);

      return name;
    });
    const exports = Object.keys(require(file)).map(
      (key, index) =>
        `const __export${index} = module.exports.${key};\nexport { __export${index} as ${key} };`
    );

    return [
      ...imports,
      'const module = { exports: {} };',
      body,
      ...exports,
      'export default module.exports;',
    ].join('\n');
  },
};

// Keeps the stock converter off the files handled above.
function skipTheme(plugins: PluginOption[] = []): PluginOption[] {
  return plugins.map((plugin) => {
    if (Array.isArray(plugin)) {
      return skipTheme(plugin);
    }

    if (!plugin || !('name' in plugin) || plugin.name !== 'vite-plugin-commonjs') {
      return plugin;
    }

    const { transform } = plugin as unknown as {
      transform: (code: string, id: string) => unknown;
    };

    return {
      ...plugin,
      transform(this: unknown, code: string, id: string) {
        return THEME_FILE.test(id.split('?')[0]) ? null : transform.call(this, code, id);
      },
    } as PluginOption;
  });
}

const config: StorybookConfig = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: '@storybook/react-native-web-vite',
    options: {
      modulesToTranspile: ['nativewind', 'react-native-css-interop'],
      pluginReactOptions: {
        jsxImportSource: 'nativewind',
        babel: { presets: ['nativewind/babel'] },
      },
    },
  },
  viteFinal: async (viteConfig) => ({
    ...viteConfig,
    // Relative, so the built site works under any path, such as `/platework/` on GitHub Pages.
    base: './',
    plugins: [themeAsEsm, ...skipTheme(viteConfig.plugins)],
    resolve: {
      ...viteConfig.resolve,
      alias: {
        ...viteConfig.resolve?.alias,
        '@react-native/assets-registry/registry': fileURLToPath(
          new URL('./assetsRegistry.js', import.meta.url)
        ),
      },
    },
    css: { postcss: { plugins: [tailwindcss({ config: '.storybook/tailwind.config.js' })] } },
  }),
};

export default config;

const path = require('path');
const plugin = require('tailwindcss/plugin');

const { RADIUS } = require('./theme/shape');
const { createTailwindColors, darkCssVariables, lightCssVariables } = require('./theme/tokens');

/**
 * Add this to `presets` after `nativewind/preset`, and `contentPath` to `content`
 * so Tailwind compiles the classes the library's components use.
 */
module.exports = {
  darkMode: 'class',
  contentPath: path.join(__dirname, 'src/**/*.{ts,tsx}'),
  theme: {
    extend: {
      colors: createTailwindColors(),
      borderRadius: Object.fromEntries(
        Object.entries(RADIUS).map(([name, px]) => [name, `${px}px`])
      ),
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ':root': lightCssVariables,
        '.dark:root': darkCssVariables,
      });
    }),
  ],
};

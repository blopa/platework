const platework = require('../tailwind-preset');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./stories/**/*.tsx', './.storybook/preview.tsx', platework.contentPath],
  presets: [require('nativewind/preset'), platework],
};

const platework = require('platework/tailwind-preset');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', platework.contentPath],
  presets: [require('nativewind/preset'), platework],
};

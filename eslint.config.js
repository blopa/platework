const path = require('node:path');

const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const reactEffects = require('eslint-plugin-react-you-might-not-need-an-effect');
const simpleImportSort = require('eslint-plugin-simple-import-sort');
const tailwindcss = require('eslint-plugin-tailwindcss');
const unusedImports = require('eslint-plugin-unused-imports');

const localRules = require('./eslint-rules');

const RESTRICTED_IMPORTS = [
  {
    module: 'react-native',
    name: 'Animated',
    message:
      'Animate with react-native-reanimated: a native-driven Animated view leaves measure() at its start position, so Pressable drops taps.',
    allow: [],
  },
  {
    module: 'react-native',
    name: 'KeyboardAvoidingView',
    message: 'Use KeyboardAwareScrollView from react-native-keyboard-controller.',
    allow: [],
  },
  {
    module: 'react-native',
    name: 'Switch',
    message: 'Use components/Switch, which follows the theme skin.',
    allow: ['src/flat/FlatSwitch.tsx'],
  },
  {
    module: 'lucide-react-native',
    name: 'ArrowLeft',
    message: 'A back button is components/BackButton, so every one follows the theme.',
    allow: ['src/components/BackButton.tsx', 'src/flat/FlatBackButton.tsx'],
  },
];

const restrictionBlocks = () =>
  [undefined, ...new Set(RESTRICTED_IMPORTS.flatMap((item) => item.allow))].map((file) => ({
    ...(file && { files: [file] }),
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: RESTRICTED_IMPORTS.filter((item) => !item.allow.includes(file)).map(
            ({ module, name, message }) => ({ name: module, importNames: [name], message })
          ),
        },
      ],
    },
  }));

module.exports = defineConfig([
  { ignores: ['node_modules/**', 'examples/**', 'coverage/**', 'storybook-static/**'] },
  expoConfig,
  {
    plugins: {
      local: localRules,
      'simple-import-sort': simpleImportSort,
      'unused-imports': unusedImports,
      tailwindcss,
      'react-you-might-not-need-an-effect': reactEffects,
    },
    settings: {
      tailwindcss: { config: path.join(__dirname, 'tailwind.config.js') },
    },
    rules: {
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      'sort-imports': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'error',
        {
          vars: 'all',
          args: 'none',
          ignoreRestSiblings: true,
          caughtErrors: 'all',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
      curly: ['error', 'all'],
      'padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: ['block-like', 'if', 'function'], next: '*' },
      ],
      'no-nested-ternary': 'error',
      eqeqeq: 'error',
      'react/display-name': 'off',
      // It resolves `./Thing` to `./Thing.web`, so its autofix merges the two faces into one import.
      'import/no-duplicates': 'off',
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  {
    // Rules for what apps import, which tests are free to fake.
    files: ['src/**/*.{ts,tsx}', 'expo.ts'],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: __dirname } },
    rules: {
      'local/no-function-style': 'error',
      'local/no-render-phase-set-state': 'error',
      'react-you-might-not-need-an-effect/no-derived-state': 'error',
      'react-you-might-not-need-an-effect/no-chain-state-updates': 'error',
      'react-you-might-not-need-an-effect/no-adjust-state-on-prop-change': 'error',
      'react-you-might-not-need-an-effect/no-reset-all-state-on-prop-change': 'error',
      'react-you-might-not-need-an-effect/no-external-store-subscription': 'error',
      'react-you-might-not-need-an-effect/no-initialize-state': 'error',
      'react-hooks/set-state-in-effect': 'error',
      'react-hooks/set-state-in-render': 'error',
      'react-hooks/immutability': 'error',
      'react-hooks/refs': 'error',
      'react-hooks/purity': 'error',
      'react-hooks/static-components': 'error',
      'react-hooks/error-boundaries': 'error',
      'react-hooks/preserve-manual-memoization': 'error',
      'tailwindcss/no-custom-classname': 'error',
      'tailwindcss/no-contradicting-classname': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': [
        'error',
        { checksVoidReturn: { attributes: false } },
      ],
      '@typescript-eslint/await-thenable': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
    },
  },
  ...restrictionBlocks(),
  {
    files: ['*.js', 'theme/**/*.js', 'scripts/**/*.js', 'eslint-rules/**/*.js'],
    languageOptions: { globals: { __dirname: 'readonly', process: 'readonly' } },
  },
  {
    files: ['**/__tests__/**', 'test-utils/**', '__mocks__/**', 'jest.setup.js'],
    languageOptions: {
      globals: { jest: 'readonly', describe: 'readonly', it: 'readonly', expect: 'readonly' },
    },
    // Mock factories have to `require`, and their stand-in components are not app code.
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
      'import/no-named-as-default-member': 'off',
      'react-hooks/exhaustive-deps': 'off',
      'react-hooks/immutability': 'off',
    },
  },
  {
    // Declaration files spell out token shapes, empty groups included.
    files: ['**/*.d.ts'],
    rules: { '@typescript-eslint/no-empty-object-type': 'off' },
  },
]);

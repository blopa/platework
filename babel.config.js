// For this repository's tests only; an app compiles the library with its own config.
module.exports = (api) => {
  api.cache(true);

  return {
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }], 'nativewind/babel'],
  };
};

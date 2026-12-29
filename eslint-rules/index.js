const { createHash } = require('node:crypto');
const { readdirSync, readFileSync } = require('node:fs');
const path = require('node:path');

const noFunctionStyle = require('./no-function-style');
const noRenderPhaseSetState = require('./no-render-phase-set-state');

// ESLint's cache knows a plugin by its name and version, not by its rule code. The version is a
// hash of this folder, so editing a rule lints every file again.
const sources = createHash('sha1');
for (const file of readdirSync(__dirname).sort()) {
  if (file.endsWith('.js')) {
    sources.update(readFileSync(path.join(__dirname, file)));
  }
}

module.exports = {
  meta: { name: 'eslint-plugin-local', version: sources.digest('hex') },
  rules: {
    'no-function-style': noFunctionStyle,
    'no-render-phase-set-state': noRenderPhaseSetState,
  },
};

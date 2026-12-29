const js = require('@eslint/js');
const { defineConfig, globalIgnores } = require('eslint/config');
const prettier = require('eslint-plugin-prettier/recommended');
const reactHooks = require('eslint-plugin-react-hooks');
const globals = require('globals');
const tseslint = require('typescript-eslint');

module.exports = defineConfig(
  globalIgnores([
    'dist/',
    'playwright-report/',
    'test-results/',
    'coverage/',
    'storybook-static/',
    'example/.expo/',
    'example/dist/',
  ]),
  js.configs.recommended,
  tseslint.configs.recommended,
  prettier,
  // Also reports what keeps the React Compiler from optimizing a component.
  reactHooks.configs.flat.recommended,
  { files: ['**/*.mjs'], languageOptions: { globals: globals.node } },
  {
    files: ['**/*.js', '**/*.cjs'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  // Functions passed to the page run in the browser.
  { files: ['visual/**/*.mjs'], languageOptions: { globals: globals.browser } },
  // Metro loads assets through require().
  { files: ['example/App.tsx'], rules: { '@typescript-eslint/no-require-imports': 'off' } }
);

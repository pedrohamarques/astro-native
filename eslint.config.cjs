const js = require('@eslint/js');
const { defineConfig, globalIgnores } = require('eslint/config');
const prettier = require('eslint-plugin-prettier/recommended');
const globals = require('globals');
const tseslint = require('typescript-eslint');

module.exports = defineConfig(
  // Stories wait for the new Storybook setup.
  globalIgnores(['dist/', 'coverage/', 'example/.expo/', 'example/dist/', 'src/components/**/stories/']),
  js.configs.recommended,
  tseslint.configs.recommended,
  prettier,
  { files: ['**/*.mjs'], languageOptions: { globals: globals.node } },
  {
    files: ['**/*.js', '**/*.cjs'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  // Metro loads assets through require().
  { files: ['example/App.tsx'], rules: { '@typescript-eslint/no-require-imports': 'off' } }
);

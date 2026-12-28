// Plain command strings let lint-staged split long file lists, which Windows needs.
module.exports = {
  '**/*.{ts,tsx}': ['prettier --write', 'eslint --fix --no-warn-ignored', () => 'npm run typecheck'],
  '**/*.{js,cjs,mjs}': ['prettier --write', 'eslint --fix --no-warn-ignored'],
};

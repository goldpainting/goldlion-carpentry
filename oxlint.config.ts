import { defineConfig } from 'oxlint';
import core from 'ultracite/oxlint/core';
import next from 'ultracite/oxlint/next';
import react from 'ultracite/oxlint/react';

// Progressive migration (Ultracite docs): rules the legacy code still breaks,
// turned off after the presets so `ultracite check` passes. This is debt, not policy:
// turn them back on one at a time (remove the line, run `npm run lint:fix`, fix the rest).
const progressiveMigration = {
  'arrow-body-style': 'off',
  curly: 'off',
  'import/consistent-type-specifier-style': 'off',
  'import/no-named-as-default': 'off',
  'import/no-named-as-default-member': 'off',
  'jsx-a11y/prefer-tag-over-role': 'off',
  'nextjs/no-html-link-for-pages': 'off',
  'no-nested-ternary': 'off',
  'no-plusplus': 'off',
  'no-shadow': 'off',
  'no-use-before-define': 'off',
  'object-shorthand': 'off',
  'prefer-destructuring': 'off',
  'react/exhaustive-effect-dependencies': 'off',
  'react/iframe-missing-sandbox': 'off',
  'react/jsx-no-constructed-context-values': 'off',
  'react/no-danger': 'off',
  'react/no-object-type-as-default-prop': 'off',
  'react/todo': 'off',
  'require-await': 'off',
  'require-unicode-regexp': 'off',
  'typescript/consistent-return': 'off',
  'typescript/no-confusing-void-expression': 'off',
  'typescript/no-deprecated': 'off',
  'typescript/no-import-type-side-effects': 'off',
  'typescript/no-non-null-assertion': 'off',
  'typescript/no-unnecessary-type-assertion': 'off',
  'typescript/no-unsafe-class-instance-assignment': 'off',
  'typescript/no-unsafe-type-assertion': 'off',
  'typescript/prefer-nullish-coalescing': 'off',
  'typescript/prefer-string-starts-ends-with': 'off',
  'typescript/promise-function-async': 'off',
  'unicorn/import-style': 'off',
  'unicorn/no-array-for-each': 'off',
  'unicorn/prefer-dom-node-append': 'off',
  'unicorn/prefer-import-meta-properties': 'off',
  'unicorn/prefer-number-coercion': 'off',
  'unicorn/prefer-query-selector': 'off',
  'unicorn/prefer-spread': 'off',
  'unicorn/prefer-string-replace-all': 'off',
  'unicorn/prefer-string-starts-ends-with': 'off',
  'unicorn/text-encoding-identifier-case': 'off',
} as const;

// Mirrors ixartz/Next-js-Boilerplate's oxlint.config.ts.
export default defineConfig({
  env: core.env,
  extends: [core, react, next],
  ignorePatterns: [
    ...core.ignorePatterns,
    // Agent tooling, not part of the app
    '.agents/**',
    '.claude/**',
    '.continue/**',
    '.atl/**',
    // Content and static assets, not app code
    'doc/**',
    'public/**',
  ],
  rules: {
    'no-warning-comments': 'off', // Allow TODO and FIXME comments
    'no-inline-comments': 'off', // Allow nearby comments

    'sort-keys': 'off',
    'func-style': 'off',

    'typescript/no-unsafe-assignment': 'off', // Allow implicit `any` assignments
    'typescript/no-unsafe-call': 'off', // Allow implicit `any` calls
    'typescript/no-unsafe-member-access': 'off', // Allow member access on implicit `any` values
    'typescript/strict-boolean-expressions': 'off', // Allow non-boolean conditional checks
    'typescript/consistent-type-definitions': ['error', 'type'], // Use `type` instead of `interface`
    'typescript/no-misused-promises': 'off', // React Hook Form's handleSubmit returns a Promise-typed handler
    'typescript/strict-void-return': 'off', // Allow functions returning Promise<void> where void functions are expected
    'typescript/prefer-regexp-exec': 'off', // Allow use of String#match

    'prefer-named-capture-group': 'off', // Allow unnamed capture groups in regexes

    'react/function-component-definition': 'off', // Allow function declarations and arrow components
    'react/no-unstable-nested-components': 'off', // Allow inline render props

    'unicorn/filename-case': 'off', // Impossible to enforce consistent filename case due to multiple conventions

    // --- JSDoc Rules ---
    'jsdoc/require-param': 'off', // Boilerplate: error. Progressive migration
    'jsdoc/require-param-description': 'error',
    'jsdoc/require-returns': 'off', // Boilerplate: error. Progressive migration
    'jsdoc/require-returns-description': 'error',

    ...progressiveMigration,
  },
  options: {
    typeAware: true,
    reportUnusedDisableDirectives: 'error',
  },
});

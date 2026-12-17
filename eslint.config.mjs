import js from '@eslint/js';
import typescript from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import angular from 'angular-eslint';
import { defineConfig } from 'eslint/config';
import unusedImports from 'eslint-plugin-unused-imports';

export default defineConfig([
  { ignores: ['docs/**', 'dist/**', '**/*.generated.ts'] },
  { files: ['**/*.mjs'], rules: js.configs.recommended.rules, languageOptions: { globals: { URL: 'readonly', console: 'readonly', process: 'readonly' } } },
  {
    files: ['**/*.ts'],
    languageOptions: { parser: tsParser },
    plugins: { '@typescript-eslint': typescript, 'unused-imports': unusedImports },
    rules: {
      ...js.configs.recommended.rules,
      ...typescript.configs['eslint-recommended'].overrides[0].rules,
      ...typescript.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': 'off',
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': ['error', { args: 'none', varsIgnorePattern: '^_' }],
    },
  },
  { files: ['**/*.ts'], extends: angular.configs.tsRecommended, processor: angular.processInlineTemplates },
  {
    files: ['**/*.ts'],
    rules: {
      '@angular-eslint/component-selector': ['error', { type: 'element', prefix: 'cn', style: 'kebab-case' }],
      '@angular-eslint/prefer-on-push-component-change-detection': 'off',
      '@angular-eslint/no-output-on-prefix': 'off',
    },
  },
  {
    files: ['**/*.html'],
    extends: angular.configs.templateRecommended,
    rules: {
      '@angular-eslint/template/eqeqeq': 'error',
      '@angular-eslint/template/no-inline-styles': 'error',
    },
  },
]);

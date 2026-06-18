
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import eslintPluginUnicorn from 'eslint-plugin-unicorn';
export default defineConfig({
  files: ['**/*.{js,ts}'],
  extends: [js.configs.recommended, tseslint.configs.recommended],
}, {
  files: ['**/*.{js,ts}'],
  plugins: {
			unicorn: eslintPluginUnicorn,
		},
		rules: {
      'unicorn/prefer-module': 'error',
			'unicorn/no-useless-undefined': 'error',
		},
});

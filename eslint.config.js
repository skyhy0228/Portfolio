// @ts-check
// ESLint 10 flat config
// .astro 파일은 `astro check`(타입 진단)와 Prettier로 검사한다.
// (eslint-plugin-astro 최신 버전은 Node 22.22.3 이상을 요구해 현재 로컬 환경(Node 22.13)에서 쓰지 않는다.)
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import globals from 'globals';

export default defineConfig([
  globalIgnores(['dist/', '.astro/', 'node_modules/', 'image/', 'internal/', '.playwright-mcp/']),
  {
    files: ['**/*.{js,mjs,ts}'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error', 'info'] }],
    },
  },
]);

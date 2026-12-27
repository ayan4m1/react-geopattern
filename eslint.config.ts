import eslint from '@eslint/js';
import tslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';
import { configs as reactConfigs } from 'eslint-plugin-react';
import eslintPluginPrettier from 'eslint-plugin-prettier/recommended';

export default defineConfig(
  eslint.configs.recommended,
  ...tslint.configs.recommended,
  reactConfigs.flat.recommended,
  reactConfigs.flat['jsx-runtime'],
  {
    files: ['**/*.ts', '**/*.tsx'],
    settings: {
      react: {
        version: 'detect'
      }
    }
  },
  eslintPluginPrettier
);

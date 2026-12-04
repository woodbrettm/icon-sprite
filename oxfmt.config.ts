import type { OxfmtConfig } from 'oxfmt';
import { defineConfig } from 'oxfmt';

const configArg: OxfmtConfig = {
  embeddedLanguageFormatting: 'auto',
  endOfLine: 'lf',
  insertFinalNewline: true,
  printWidth: 80,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'all',
  useTabs: false,
  sortPackageJson: true,
  sortImports: true,
  arrowParens: 'always',
  jsdoc: true,
  bracketSpacing: true,
  semi: true,
  ignorePatterns: ['pnpm-lock.yaml'],
};

const configDefined: OxfmtConfig = defineConfig(configArg);

export default configDefined;

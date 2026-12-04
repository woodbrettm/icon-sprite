import type { OxlintConfig } from 'oxlint';
import { defineConfig } from 'oxlint';

const configArg: OxlintConfig = {
  plugins: ['typescript', 'unicorn', 'oxc', 'import'],
  categories: {
    correctness: 'error',
  },
  env: {
    builtin: true,
  },
};

const definedConfig: OxlintConfig = defineConfig(configArg);

export default definedConfig;

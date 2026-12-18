import process from 'node:process';

import type { UserConfig } from 'tsdown';
import { defineConfig } from 'tsdown';

const configArg: UserConfig = {
  root: '.',
  entry: {
    main: 'src/_entry/main.ts',
  },
  outDir: 'dist',
  target: 'node26',
  dts: true,
  format: 'esm',
  fixedExtension: false,
  platform: 'node',
  clean: true,
  tsconfig: 'tsconfig.lib.json',
  failOnWarn: true,
  // attw: @arethetypeswrong/core
  attw: true,
  publint: true,
  unbundle: false,
  sourcemap: true,
  cwd: process.cwd(),
  logLevel: 'info',
  write: true,
  minify: false,
  copy: [
    { from: '../LICENSE', to: '.' },
    { from: '../README.md', to: '.' },
  ],
};

const definedConfig: UserConfig = defineConfig(configArg);

export default definedConfig;

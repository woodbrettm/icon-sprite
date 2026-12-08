import type { UserConfig } from '@commitlint/types';

/*
  This commitlint config is used to lint PR titles
*/

const config: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'build',
        'chore',
        'ci',
        'docs',
        'feat',
        'fix',
        'perf',
        'refactor',
        'revert',
        'style',
        'test',
      ],
    ],
    'scope-empty': [2, 'never'],
    'scope-enum': [
      2,
      'always',
      [
        /**
         * Always use 'package' if any changes were made to files that affect
         * the package published to npm. That includes the readme or license.
         */
        'package',

        /**
         * General catch-all for changes made to the overall repo, or to
         * multiple packages that don't affect the main npm 'package'.
         */
        'workspace',

        /**
         * Commits made (typically by dependabot) that only bump the dev or
         * production package dependencies.
         */
        'deps',
        'deps-dev',

        /**
         * Commits made during the release/publish process. Changesets is
         * configured to use this scope.
         */
        'release',

        /**
         * For only if changes made are specific to these packages. Otherwise
         * use 'workspace' for multiple, or if any changes are made to
         * 'package', use that. Always use 'package' when changes are made to
         * the npm package, even if changes were also made to 'playground' for
         * example.
         */
        'playground',
        'test',
        'tsconfig',
      ],
    ],
  },
};

export default config;

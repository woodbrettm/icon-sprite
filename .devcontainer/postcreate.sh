#!/usr/bin/env bash
set -euo pipefail

pnpm install --frozen-lockfile

# Keep version in sync with:
# .github/workflows/ci_lint-actions-lock.yml
gh extension install github/gh-actions-lock --pin v0.5.1

# Use `devcontainer upgrade` to update the
# devcontainer-lock.json file.
pnpm add --global @devcontainers/cli

#!/usr/bin/env bash
set -e

echo "Running format and lint"
if [ -f package.json ]; then
  npm run -s format || true
  npm run -s lint
fi

echo "Precommit checks passed"

#!/usr/bin/env bash
set -e

echo "Running tests"
if [ -f package.json ]; then
  npm test
fi

echo "Prepush checks passed"

#!/bin/sh
set -eu
pnpm exec tsc lib/acquisition/handler.ts lib/acquisition/attribution.ts lib/acquisition/analytics.ts --outDir /private/tmp/eryze-acquisition-tests --module commonjs --moduleResolution node --target ES2022 --lib ES2023,DOM --strict --esModuleInterop --skipLibCheck
node --test tests/acquisition/*.mjs

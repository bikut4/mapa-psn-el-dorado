#!/usr/bin/env bash
# Arma swing-gate/sg3d.js desde swing-gate/src3d/.  Uso: bash tools/build3d.sh   (necesita node y red para npm)
set -e
R="$(cd "$(dirname "$0")/.." && pwd)"
T="${TMPDIR:-/tmp}/sg3d-armado"
mkdir -p "$T"
[ -d "$T/node_modules/three" ] || npm install --prefix "$T" --no-save three@0.188.0 esbuild@0.28.2 >/dev/null
NODE_PATH="$T/node_modules" "$T/node_modules/.bin/esbuild" "$R/swing-gate/src3d/main.js" --bundle --minify --format=iife --target=es2020 \
  --charset=utf8 --legal-comments=none \
  --banner:js="/* Swing gate 3D: archivo armado desde swing-gate/src3d con tools/build3d.sh. Incluye three.js r188 (licencia MIT, (c) three.js authors). */" \
  --outfile="$R/swing-gate/sg3d.js"

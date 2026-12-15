#!/usr/bin/env bash
# Arma, prueba y publica.  Uso:  bash tools/release.sh "mensaje del commit"
set -e
cd "$(dirname "$0")/.."
python3 -I tools/build.py
python3 -I tools/test.py
git add -A
git -c user.name="bikut4" -c user.email="noreply@anthropic.com" commit -q -m "${1:-Actualización}"
git -c push.negotiate=true push origin main
echo "publicado"

#!/usr/bin/env bash
# Sube esta carpeta como repositorio propio.  Uso, una sola vez:
#   bash herramientas/subir.sh https://github.com/USUARIO/restricciones-psn-el-dorado.git
set -e
cd "$(dirname "$0")/.."
[ -z "$1" ] && { echo "Falta la dirección del repositorio nuevo."; exit 1; }
node herramientas/armar.mjs
git init -b main 2>/dev/null || true
git add -A
git -c user.name="${GIT_NOMBRE:-bikut4}" -c user.email="${GIT_CORREO:-noreply@example.com}" \
    commit -m "Restricciones PSN El Dorado: consultor de restricciones entre posiciones" || true
git remote remove origin 2>/dev/null || true
git remote add origin "$1"
git push -u origin main
echo "Listo. Para publicarla en línea: Settings -> Pages -> main / (root), y queda en /dist/app/"

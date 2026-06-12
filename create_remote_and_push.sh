#!/usr/bin/env sh
# create_remote_and_push.sh
# Uso: desde la carpeta del proyecto: sh create_remote_and_push.sh

REPO="programa-torneo"
USER="KevinDimas94"
FULL="$USER/$REPO"

if ! command -v gh >/dev/null 2>&1; then
  echo "Instala GitHub CLI (gh): https://cli.github.com/"
  exit 1
fi

# Verificar autenticación
if ! gh auth status >/dev/null 2>&1; then
  echo "No estás autenticado en GitHub CLI. Ejecuta: gh auth login"
  exit 1
fi

if [ ! -d .git ]; then
  git init
fi

git add .
if ! git commit -m "Inicial: página torneo" >/dev/null 2>&1; then
  echo "No hay cambios para commitear"
fi

echo "Creando repo en GitHub y empujando..."
gh repo create "$FULL" --public --source=. --remote=origin --push --confirm

echo "Hecho. URLs esperadas:"
echo "Repo: https://github.com/$FULL"
echo "Pages (si Pages está activado): https://$USER.github.io/$REPO/"

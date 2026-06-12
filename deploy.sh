#!/usr/bin/env sh
# Script simple para inicializar git y hacer push (requiere que configures remote URL)
# Uso: sh deploy.sh <remote-git-url>

REMOTE_URL="$1"
if [ -z "$REMOTE_URL" ]; then
  echo "Error: proporciona la URL remota del repo (ej: https://github.com/usuario/repo.git)"
  exit 1
fi

echo "Inicializando git local..."
if [ ! -d .git ]; then
  git init
fi

git add .
git commit -m "Deploy: página torneo" || true

echo "Agregando remote origin -> $REMOTE_URL"
git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE_URL"

echo "Subiendo a main..."
git branch -M main
ngit_push() {
  git push -u origin main
}

eval ngit_push

echo "Hecho. Visita tu repo en GitHub para activar Pages o conecta a Netlify/Vercel."
# FC FEST COMPETITION — Página del torneo

Esta carpeta contiene la página estática del torneo (HTML/CSS/JS).

Contenido:
- `index.html` — página principal
- `styles.css` — estilos
- `script.js` — lógica de la ruleta/selección
- `Logo.png` — logo del torneo

Qué hice por ti
- Dejé los 16 participantes por defecto cargados en los inputs.
- Añadí estilos y una interfaz para asignar posiciones y generar todos los giros.
- Generé este `README.md`, `.gitignore` y un script `deploy.sh` con comandos listos.

Probar localmente
-----------------
Desde la carpeta del proyecto (`c:\Users\USUARIO\Desktop\Programa Torneo`) ejecuta cualquiera de estas opciones:

Con Python 3 (simple):
```bash
python -m http.server 8000
# abre http://localhost:8000
```

Con Node (http-server):
```bash
npx http-server -c-1
# abre http://localhost:8080 (según http-server)
```

Subir a GitHub y desplegar (pasos rápidos)
-----------------------------------------
1) Inicializar repo local y commit:
```bash
cd "c:\Users\USUARIO\Desktop\Programa Torneo"
git init
git add .
git commit -m "Inicial: página torneo"
```

2a) (Con `gh` CLI, crea y sube el repo automáticamente)
```bash
# reemplaza <tu-usuario> y confirma cuando gh lo pida
gh repo create <tu-usuario>/programa-torneo --public --source=. --remote=origin --push
```

2b) (Sin `gh`) crea un repo en github.com y luego:
```bash
git remote add origin https://github.com/<tu-usuario>/programa-torneo.git
git branch -M main
git push -u origin main
```

GitHub Pages (usar `main` branch):
- Ve a `https://github.com/<tu-usuario>/programa-torneo` → Settings → Pages
- Selecciona la rama `main` y la carpeta `/ (root)`, guarda.
- Espera unos minutos; la URL será `https://<tu-usuario>.github.io/programa-torneo/`.

Netlify (drag & drop o conectar repo)
-------------------------------------
Drag & drop (muy rápido):
- Abre https://app.netlify.com/sites
- Arrastra la carpeta del proyecto (la que contiene `index.html`) al área "Drag and drop".

Conectar repo:
- En Netlify: New site → Import from Git → conecta GitHub → selecciona tu repo → Deploy.

Vercel
------
- Regístrate en https://vercel.com
- Importa tu repo desde GitHub y despliega (detecta sitio estático automáticamente).

Script útil (deploy.sh)
-----------------------
He incluido `deploy.sh` en la carpeta. Revisa y ejecuta si quieres automatizar:
```bash
# ejemplo de uso:
sh deploy.sh https://github.com/<tu-usuario>/programa-torneo.git
```

Notas y permisos
-----------------
- Haz el repo público si quieres que cualquiera lo use.
- Si quieres que yo intente crear el repo remoto (requiere `gh` y autorización), puedo generar los comandos exactos para copiar/pegar.

¿Quieres que yo cree el `git commit` y suba el repo (te doy los comandos) o prefieres que lo haga tú manualmente? Puedo también guiarte para configurar Netlify o Vercel paso a paso.

Configuraciones añadidas automáticamente
-------------------------------------
- `/.github/workflows/pages.yml` — workflow de GitHub Actions que publica el contenido de la rama `main` en GitHub Pages tras un `push`.
- `netlify.toml` — configuración para Netlify (publica la raíz del proyecto).
- `vercel.json` — configuración mínima para despliegue estático en Vercel.

Con esto, una vez que empujes el repo a GitHub (o conectes el repo en Netlify/Vercel), el sitio podrá publicarse automáticamente.

# create_remote_and_push.ps1
# Uso: abrir PowerShell en la carpeta del proyecto y ejecutar: .\create_remote_and_push.ps1

$repo = "programa-torneo"
$user = "KevinDimas94"
$full = "$user/$repo"

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    Write-Error "No se encontró 'gh' (GitHub CLI). Instálalo y vuelve a ejecutar: https://cli.github.com/"
    exit 1
}

# Verificar autenticación
$auth = gh auth status 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "No estás autenticado en GitHub CLI. Ejecuta: gh auth login" -ForegroundColor Yellow
    exit 1
}

if (-not (Test-Path .git)) {
    git init
}

git add .
# intenta commitear, ignora si no hay cambios
git commit -m "Inicial: página torneo" 2>$null || Write-Host "No hay cambios para commitear"

# Crear repo y pushear (si ya existe, gh hará el push al remoto existente)
Write-Host "Creando repo en GitHub y empujando..." -ForegroundColor Cyan
gh repo create $full --public --source=. --remote=origin --push --confirm

Write-Host "Hecho. URLs esperadas:" -ForegroundColor Green
Write-Host "Repo: https://github.com/$full"
Write-Host "Pages (si Pages está activado): https://$user.github.io/$repo/"

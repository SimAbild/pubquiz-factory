# Indlæser workflows fra factory\n8n-workflows i n8n (eksisterende med samme id overskrives).
# Kræver at du har oprettet ejerkonto i n8n først.
# Kør efter git pull:  powershell -ExecutionPolicy Bypass -File scripts\import-workflows.ps1

$factory = Join-Path $PSScriptRoot '..\factory'
$composeFile = Join-Path $factory 'docker-compose.yml'
$folder = Join-Path $factory 'n8n-workflows'

if (-not (Get-ChildItem $folder -Filter '*.json')) {
    Write-Host 'Ingen workflows i factory\n8n-workflows endnu.' -ForegroundColor Yellow
    exit 0
}

docker compose -f $composeFile exec -T n8n n8n import:workflow --separate --input=/workflows/
if ($LASTEXITCODE -ne 0) {
    Write-Host 'Import fejlede. Kører stakken, og har du oprettet ejerkonto i n8n?' -ForegroundColor Red
    exit 1
}
Write-Host 'Workflows importeret. Credentials skal oprettes i n8n, hvis de mangler.' -ForegroundColor Green

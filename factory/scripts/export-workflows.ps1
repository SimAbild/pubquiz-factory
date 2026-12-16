# Gemmer alle n8n-workflows som JSON i factory\n8n-workflows, så de kan committes.
# Kør før du committer/skifter maskine:  powershell -ExecutionPolicy Bypass -File factory\scripts\export-workflows.ps1
# Credentials eksporteres IKKE (de indeholder dine nøgler).

$factory = Join-Path $PSScriptRoot '..'
$composeFile = Join-Path $factory 'docker-compose.yml'
$folder = Join-Path $factory 'n8n-workflows'

# Fjern gamle eksporter, så slettede workflows også forsvinder fra repoet (git kan gendanne dem)
Get-ChildItem $folder -Filter '*.json' | Remove-Item

docker compose -f $composeFile exec -T n8n n8n export:workflow --all --separate --pretty --output=/workflows/
if ($LASTEXITCODE -ne 0) {
    Write-Host 'Eksport fejlede. Kører stakken (factory\scripts\setup.ps1), og findes der workflows?' -ForegroundColor Red
    exit 1
}

# n8n navngiver filerne efter id. Omdøb dem, så de hedder det samme som i n8n.
Get-ChildItem $folder -Filter '*.json' | ForEach-Object {
    $name = (Get-Content -LiteralPath $_.FullName -Raw -Encoding UTF8 | ConvertFrom-Json).name
    Rename-Item -LiteralPath $_.FullName -NewName (($name -replace '[\\/:*?"<>|]', '-') + '.json')
}

$count = (Get-ChildItem $folder -Filter '*.json').Count
Write-Host "$count workflow(s) gemt i factory\n8n-workflows. Husk git add + commit." -ForegroundColor Green

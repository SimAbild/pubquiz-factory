# Starter fabrikkens Docker-stak på en ny eller eksisterende maskine.
# Kør fra repo-roden:  powershell -ExecutionPolicy Bypass -File factory\scripts\setup.ps1

$factory = Join-Path $PSScriptRoot '..'
$composeFile = Join-Path $factory 'docker-compose.yml'
$envFile = Join-Path $factory '.env'

function Stop-WithError($message) {
    Write-Host "FEJL: $message" -ForegroundColor Red
    exit 1
}

# 1. Docker kører?
docker info *> $null
if ($LASTEXITCODE -ne 0) { Stop-WithError 'Docker Desktop kører ikke. Start det og prøv igen.' }

# 2. .env findes og er udfyldt?
if (-not (Test-Path $envFile)) {
    Stop-WithError "factory\.env mangler. Kopiér den fra din anden maskine (skabelon: factory\.env.example)."
}
$envValues = @{}
Get-Content $envFile | Where-Object { $_ -match '^\s*([A-Z0-9_]+)\s*=\s*(.*)$' } | ForEach-Object {
    $envValues[$Matches[1]] = $Matches[2].Trim()
}
foreach ($key in 'POSTGRES_PASSWORD', 'N8N_ENCRYPTION_KEY', 'NEO4J_PASSWORD') {
    if (-not $envValues[$key]) { Stop-WithError "$key er tom i factory\.env." }
}

# 3. Porte ledige og ikke reserveret af Windows?
$ports = @{
    N8N_PORT        = 15678
    NEO4J_HTTP_PORT = 17474
    NEO4J_BOLT_PORT = 17687
}
foreach ($key in @($ports.Keys)) { if ($envValues[$key]) { $ports[$key] = [int]$envValues[$key] } }

$running = docker compose -f $composeFile ps -q 2>$null
$excluded = netsh int ipv4 show excludedportrange protocol=tcp |
    Where-Object { $_ -match '^\s*(\d+)\s+(\d+)' } |
    ForEach-Object { [pscustomobject]@{ Start = [int]$Matches[1]; End = [int]$Matches[2] } }

foreach ($key in $ports.Keys) {
    $port = $ports[$key]
    if ($excluded | Where-Object { $port -ge $_.Start -and $port -le $_.End }) {
        Stop-WithError "Port $port ($key) er reserveret af Windows. Vælg en anden i factory\.env."
    }
    if (-not $running) {
        $inUse = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
        if ($inUse) { Stop-WithError "Port $port ($key) bruges allerede af et andet program." }
    }
}

# 4. Start stakken
Write-Host 'Starter containerne (første gang tager det nogle minutter)...' -ForegroundColor Cyan
docker compose -f $composeFile up -d
if ($LASTEXITCODE -ne 0) { Stop-WithError 'docker compose up fejlede.' }

# 5. Embedding-modellen (gør ingenting, hvis den allerede er hentet)
Write-Host 'Henter Ollama-modellen nomic-embed-text...' -ForegroundColor Cyan
docker compose -f $composeFile exec -T ollama ollama pull nomic-embed-text
if ($LASTEXITCODE -ne 0) { Stop-WithError 'Kunne ikke hente nomic-embed-text.' }

docker compose -f $composeFile ps
Write-Host ''
Write-Host 'Klar!' -ForegroundColor Green
Write-Host "  n8n:   http://localhost:$($ports.N8N_PORT)"
Write-Host "  Neo4j: http://localhost:$($ports.NEO4J_HTTP_PORT)  (bruger: neo4j)"
Write-Host ''
Write-Host 'Ny maskine? 1) Opret ejerkonto i n8n  2) Kør factory\scripts\import-workflows.ps1  3) Opret credentials (fx Gemini) i n8n'

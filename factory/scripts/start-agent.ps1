# Starter coding-agenten (Claude Code) lokalt på et godkendt issue — Basic A (F6).
# Kør fra repo-roden:  powershell -ExecutionPolicy Bypass -File factory\scripts\start-agent.ps1 -Issue 2
# Scriptet gør det samme, som runner-Actionen (F9) senere gør i skyen:
# Approved → Building → agenten arbejder → Your QA (PR) / Waiting for you (spørgsmål) / Stuck (fejl eller timeout)
param([Parameter(Mandatory = $true)][int]$Issue)

$TIMEOUT_MINUTES = 30
$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..\..')
$branch = "issue-$Issue"
$agentDir = Join-Path $repoRoot 'factory\agent'
$promptTemplate = Join-Path $agentDir 'opgave.md'
$rulesFile = Join-Path $agentDir 'regler.md'
$settingsFile = Join-Path $agentDir 'settings.json'
$promptFile = Join-Path $env:TEMP "pubquiz-agent-issue-$Issue.md"
$log = Join-Path $env:TEMP "pubquiz-agent-issue-$Issue.log"

function Stop-WithError($message) {
    Write-Host "FEJL: $message" -ForegroundColor Red
    exit 1
}

function Get-IssueLabels {
    return @(gh issue view $Issue --json labels --jq '.labels[].name')
}

function Set-IssueLabel($remove, $add) {
    gh issue edit $Issue --remove-label $remove --add-label $add | Out-Null
}

Set-Location $repoRoot

# 1. Issuet skal være godkendt
if ((Get-IssueLabels) -notcontains 'Approved') { Stop-WithError "Issue #$Issue har ikke labelen Approved." }

# 2. Ren arbejdsmappe, frisk main og branchen issue-N
if (git status --porcelain) { Stop-WithError 'Arbejdsmappen har ændringer, der ikke er committet. Commit eller stash dem først.' }
git checkout main -q
git pull --ff-only -q
if ($LASTEXITCODE -ne 0) { Stop-WithError 'git pull fejlede.' }
git rev-parse --verify --quiet $branch | Out-Null
if ($LASTEXITCODE -eq 0) { git checkout $branch -q } else { git checkout -b $branch -q }

# 3. Building
Set-IssueLabel 'Approved' 'Building'
Write-Host "Issue #${Issue}: Building. Agenten arbejder (højst $TIMEOUT_MINUTES min). Log: $log" -ForegroundColor Cyan

# 4. Prompten: alt under stregen i opgave.md, med issue-nummeret udfyldt
$template = Get-Content $promptTemplate -Raw -Encoding UTF8
$prompt = $template.Substring($template.IndexOf("`n---") + 4).Trim().Replace('{{ISSUE_NUMBER}}', "$Issue")
[IO.File]::WriteAllText($promptFile, $prompt, (New-Object Text.UTF8Encoding $false))

# 5. Kør agenten med tidsgrænse.
#    settings.json: agenten læser hverken CLAUDE.md (Simons læringsnoter) eller hukommelse.
#    regler.md: agentens regler som systemprompt.
#    Opgaven sendes som fil, så æ/ø/å ikke ødelægges i Windows-konsollen.
$instruction = "Read the file $promptFile and follow the instructions in it exactly."
$claudeArgs = "/c claude -p `"$instruction`" --settings `"$settingsFile`" --append-system-prompt-file `"$rulesFile`" " +
    "--permission-mode acceptEdits --add-dir `"$env:TEMP`" " +
    "--allowedTools `"Bash(git:*)`" `"Bash(gh:*)`" `"Bash(node:*)`" `"Bash(npm:*)`""
$process = Start-Process cmd.exe -ArgumentList $claudeArgs -NoNewWindow -PassThru -WorkingDirectory $repoRoot `
    -RedirectStandardOutput $log -RedirectStandardError "$log.err"
$finished = $process.WaitForExit($TIMEOUT_MINUTES * 60 * 1000)
if (-not $finished) { taskkill /T /F /PID $process.Id | Out-Null }

# 6. Resultat → label
$pr = gh pr list --head $branch --state open --json url --jq '.[0].url'
if ($pr) {
    Set-IssueLabel 'Building' 'Your QA'
    Write-Host "Færdig: $pr — issuet har nu Your QA. Test i Expo og merge." -ForegroundColor Green
} elseif ((Get-IssueLabels) -contains 'Waiting for you') {
    Write-Host 'Agenten har stillet et spørgsmål på issuet (Waiting for you).' -ForegroundColor Yellow
} else {
    $reason = if ($finished) { 'Agenten stoppede uden PR eller spørgsmål.' } else { "Agenten brugte over $TIMEOUT_MINUTES minutter og blev stoppet." }
    gh issue comment $Issue --body "⚠️ Coding-agenten fejlede: $reason Loggen ligger på maskinen, der kørte den." | Out-Null
    Set-IssueLabel 'Building' 'Stuck'
    Write-Host "Stuck: $reason Log: $log" -ForegroundColor Red
}

git checkout main -q
Write-Host '--- Agentens sidste linjer ---'
Get-Content $log -Tail 5 -Encoding UTF8

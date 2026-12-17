$api = $PSScriptRoot
$ml = Split-Path $api -Parent
New-Item -ItemType Directory -Force "$api\data" | Out-Null
Copy-Item "$ml\ratings.csv", "$ml\users.csv" "$api\data"
Copy-Item "$ml\..\app\data\quizzes.json" "$api\data"
$gcloud = "$env:LOCALAPPDATA\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd"
& $gcloud run deploy pubquiz-ml --source $api --region europe-west1 --allow-unauthenticated --max-instances 1 --quiet

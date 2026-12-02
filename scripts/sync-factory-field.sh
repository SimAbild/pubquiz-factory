#!/usr/bin/env bash
# Spejler issuets fabrik-label over i issue fieldet "Factory", så kortet står i den rigtige
# kolonne på boardet (F12). Labels er fabrikkens sandhed — feltet skrives kun herfra.
#
# Brug: bash scripts/sync-factory-field.sh <issue-nummer>
# Kræver miljøvariablerne GH_TOKEN, GH_REPO (ejer/repo) og FACTORY_FIELD_ID.
set -euo pipefail

ISSUE="${1:?Brug: sync-factory-field.sh <issue-nummer>}"
: "${GH_REPO:?GH_REPO mangler}"
: "${FACTORY_FIELD_ID:?FACTORY_FIELD_ID mangler (repo-variabel)}"

# Fabrikkens labels i flow-rækkefølge — præcis samme navne som valgmulighederne i feltet
FACTORY_LABELS=("Ideas" "Refining" "Questions for you" "Ready for approval" "Approved" "Building" "Waiting for you" "Stuck" "Your QA" "Done")

VALUES_URL="repos/$GH_REPO/issues/$ISSUE/issue-field-values"

# Første linje er issuets state, resten er dets labels
mapfile -t ISSUE_INFO < <(gh issue view "$ISSUE" --repo "$GH_REPO" --json state,labels --jq '.state, .labels[].name')
STATE="${ISSUE_INFO[0]}"
LABELS=("${ISSUE_INFO[@]:1}")

# Find den værdi, feltet skal have
WANTED=""
if [ "$STATE" = "CLOSED" ]; then
  WANTED="Done"
else
  # Har issuet flere fabrik-labels, vinder den, der er længst i flowet
  for FACTORY_LABEL in "${FACTORY_LABELS[@]}"; do
    for LABEL in "${LABELS[@]}"; do
      if [ "$LABEL" = "$FACTORY_LABEL" ]; then
        WANTED="$FACTORY_LABEL"
      fi
    done
  done
fi

CURRENT=$(gh api "$VALUES_URL" --jq ".[] | select(.issue_field_id == $FACTORY_FIELD_ID) | .single_select_option.name")

if [ "$WANTED" = "$CURRENT" ]; then
  echo "Issue #$ISSUE: Factory er allerede '${CURRENT:-tom}'."
  exit 0
fi

if [ -z "$WANTED" ] && [ "$CURRENT" = "Ideas" ]; then
  # Et nyt kort, admin har oprettet i Ideas på boardet. Samtale-workflowet i n8n tager det
  # inden for et minut og giver det en label — indtil da skal kortet blive stående.
  echo "Issue #$ISSUE: nyt kort i Ideas — venter på Samtale i n8n."
  exit 0
fi

if [ -z "$WANTED" ]; then
  # Ingen fabrik-label → kortet hører ikke til i nogen kolonne
  gh api -X DELETE "$VALUES_URL/$FACTORY_FIELD_ID" > /dev/null
  echo "Issue #$ISSUE: Factory ryddet (var '$CURRENT')."
  exit 0
fi

# -F sender field_id som tal, -f sender værdien som tekst; [] laver en liste med ét objekt
gh api -X POST "$VALUES_URL" \
  -F "issue_field_values[][field_id]=$FACTORY_FIELD_ID" \
  -f "issue_field_values[][value]=$WANTED" > /dev/null
echo "Issue #$ISSUE: Factory = '$WANTED' (var '${CURRENT:-tom}')."

# Pubquiz Factory

Eksamensprojekt i tre valgfag. Hvert fag har sin egen mappe.

| Mappe | Fag | Start her |
|---|---|---|
| [`app/`](app/) | Mobile Development (React Native, Expo) | [`app/src/README.md`](app/src/README.md) |
| [`factory/`](factory/) | AI-agenter (fabrikken) | [`factory/aflevering/ai-agenter/`](factory/aflevering/ai-agenter/) |
| [`ml/`](ml/) | Machine Learning (decision tree) | [`ml/ml.md`](ml/ml.md) |

## AI-agenter

| Indhold | Sted |
|---|---|
| Afleverede filer | [`factory/aflevering/ai-agenter/`](factory/aflevering/ai-agenter/) |
| n8n-workflows | [`factory/n8n-workflows/`](factory/n8n-workflows/) |
| Prompt og specifikationstemplate | [`factory/prompts/`](factory/prompts/) |
| Agentens regler | [`factory/agent/`](factory/agent/) |
| Scripts | [`factory/scripts/`](factory/scripts/) |
| Runner | [`.github/workflows/runner.yml`](.github/workflows/runner.yml) |

Runneren og de øvrige GitHub Actions ligger i `.github/workflows/` uden for `factory/`, fordi GitHub kun kører workflows derfra.

## Øvrige mapper

`docs/` og `.claude/` er arbejdsnoter og indstillinger til Claude Code. De er ikke en del af afleveringerne.

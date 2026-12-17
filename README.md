# Pubquiz Factory

Eksamensprojekt i tre valgfag.

- [Mobile Development](#mobile-development) (`app/`)
- [Machine Learning](#machine-learning) (`ml/`)
- [AI-agenter](#ai-agenter) (`factory/`)

## Mobile Development

Alt ligger i [app/](app/), også hvordan appen åbnes.

Afleveringen (skærmbilleder og kode for de primære features) er [Mobile Dev Aflevering.pdf](app/aflevering/Mobile%20Dev%20Aflevering.pdf). Word-filen den er lavet fra er [mobile.docx](app/aflevering/mobile.docx).

## Machine Learning

Alt ligger i [ml/](ml/). Start med [ml.md](ml/ml.md).

## AI-agenter

En fabrik, der gør et kort på et GitHub-board til en pull request med en ny eller rettet quiz i appen.

### Afleveringen

| Hvad | Læs her |
|---|---|
| Rapporten (samme som i Wiseflow) | [6-rapport.pdf](factory/aflevering/ai-agenter/6-rapport.pdf) |
| Arkitekturdiagram og flow | [2-arkitekturdiagram.pdf](factory/aflevering/ai-agenter/2-arkitekturdiagram.pdf) |
| Specifikationstemplate | [spec-template.md](factory/prompts/spec-template.md) |
| Prompten til AI-trinnet (Refine) | [refine-prompt.md](factory/prompts/refine-prompt.md) |
| Opgaver kørt gennem fabrikken | [5-opgaver.pdf](factory/aflevering/ai-agenter/5-opgaver.pdf) |

### Fabrikken

| Del | Fil |
|---|---|
| n8n: Flyt kort (styrer tilstandene) | [Flyt kort.json](factory/n8n-workflows/Flyt%20kort.json) |
| n8n: Refine (AI-trinnet) | [Refine.json](factory/n8n-workflows/Refine.json) |
| n8n: Neo4j – synk quizzer | [Neo4j – synk quizzer.json](factory/n8n-workflows/Neo4j%20%E2%80%93%20synk%20quizzer.json) |
| Runner | [runner.yml](.github/workflows/runner.yml) |
| Boardet | [factory-board.yml](.github/workflows/factory-board.yml) |
| Validering af pull requests | [validate.yml](.github/workflows/validate.yml) |
| Agentens regler | [factory/agent/](factory/agent/) |
| Scripts | [factory/scripts/](factory/scripts/) |

Runneren og de øvrige GitHub Actions ligger i `.github/workflows/`, fordi GitHub kun kører workflows derfra.

### Opgaverne på GitHub

| Opgave | Issue | Pull request |
|---|---|---|
| Farfars Bodega | [#3](https://github.com/SimAbild/pubquiz-factory/issues/3) | [#17](https://github.com/SimAbild/pubquiz-factory/pull/17) |
| Nordvest ølbar | [#21](https://github.com/SimAbild/pubquiz-factory/issues/21) | [#24](https://github.com/SimAbild/pubquiz-factory/pull/24) |
| Cucaracha Bar | [#27](https://github.com/SimAbild/pubquiz-factory/issues/27) | [#29](https://github.com/SimAbild/pubquiz-factory/pull/29) |
| Rabalder Bar | [#31](https://github.com/SimAbild/pubquiz-factory/issues/31) | [#32](https://github.com/SimAbild/pubquiz-factory/pull/32) |
| Café Halvvejen | [#33](https://github.com/SimAbild/pubquiz-factory/issues/33) | [#48](https://github.com/SimAbild/pubquiz-factory/pull/48) |
| Rettelse: navnet på Golle's Quiz | [#50](https://github.com/SimAbild/pubquiz-factory/issues/50) | [#51](https://github.com/SimAbild/pubquiz-factory/pull/51) |

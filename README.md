# Pubquiz Factory

Eksamensprojekt i tre valgfag. Hvert fag har sin egen mappe og sin egen sektion herunder.

- [Mobile Development](#mobile-development) (`app/`)
- [Machine Learning](#machine-learning) (`ml/`)
- [AI-agenter](#ai-agenter) (`factory/`)

## Mobile Development

Pub Quiz CPH: en React Native-app (Expo), der viser pubquizzer i København og har en logbog.

### Sådan åbner du appen

Du skal bruge [Node.js](https://nodejs.org) (LTS) og appen **Expo Go** på telefonen (SDK 58). Telefon og computer skal være på samme netværk.

```bash
git clone https://github.com/SimAbild/pubquiz-factory.git
cd pubquiz-factory/app
npm ci
npx expo start
```

Scan QR-koden med telefonens kamera (iPhone) eller i Expo Go (Android). Firebase-opsætningen ligger allerede i [`app/.env`](app/.env).

Testene køres med `npm test` i `app/`.

### Læs koden her

- [Opbygningen af koden](app/src/README.md)
- [Skærme og komponenter](app/src/features/)
- [Design](app/design/)
- [Databaseregler](app/firestore.rules) og [regler for fotos](app/storage.rules)

## Machine Learning

Et decision tree og XGBoost, der gætter, om en bruger kan lide en quiz.

- [Aflevering med skærmbilleder og forklaringer](ml/ml.md)
- [Notebooken](ml/quiz_recommendation.ipynb)
- [Åbn notebooken i Google Colab](https://colab.research.google.com/github/SimAbild/pubquiz-factory/blob/main/ml/quiz_recommendation.ipynb). Vælg *Runtime → Run all*. Den henter selv data fra GitHub.
- Data: [ratings](ml/real_ratings.csv), [brugere](ml/real_users.csv) og [quizzer](app/data/quizzes.json)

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

### Den kørende fabrik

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

---

`docs/` og `.claude/` er arbejdsnoter og indstillinger til Claude Code. De er ikke en del af afleveringerne.

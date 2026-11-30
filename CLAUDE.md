# Pubquiz Factory — projektnoter til Claude

Simon arbejder på projektet fra både bærbar og stationær. Denne fil er den fælles hukommelse — hold "Status" og "Overlevering" opdateret, når et byggetrin er færdigt eller en session slutter.

Simons generelle regler (gælder altid, også DTO-reglerne): @docs/claude/simon-guidelines.md

## Overlevering (seneste session, 2026-11-30, stationær)

Stationæren er sat op og virker: Docker-stakken kører, 4 test-workflows importeret, credentials oprettet (alle tests grønne), `npx expo start` virker.
- Fundet og rettet: `react-dom` (hentet automatisk som peer dependency i 19.3.1) passede ikke med `react` 19.3.0 → `npm ci` fejlede på ren maskine. Låst til 19.3.0 i `app/package.json` (commit `cb51206`).

**Åbne punkter:**
- **Næste gang på den bærbare:** `git pull` → `npm ci` i `app/` (ikke `npm install`). Tjek `npm --version` — stationæren har 11.6.2; forskellig npm-version giver støj i `package-lock.json` (fx `"libc"`-linjer).
- **Credential-id'er er forskellige på de to maskiner.** Workflows eksporteret fra én maskine peger på credentials, der ikke findes på den anden → noderne skal have credential valgt igen efter import. Ikke løst. Mulig løsning at drøfte med Simon: flyt credentials krypteret med `n8n export:credentials` / `import:credentials` (virker fordi `N8N_ENCRYPTION_KEY` er ens) — uden for Git, ligesom `.env`.
- Læringsnote: han har ikke svaret på, hvad `N8N_ENCRYPTION_KEY` bruges til (krypterer credentials i n8n's database). Tag det op sammen med punktet ovenfor.
- Valgfrit, eget commit: `npx expo install --check` foreslår `expo ~58.1.0` og `expo-router ~58.0.33`. Kør aldrig `npm audit fix --force` (bryder SDK-låste versioner).

## Status

- Guide: `pubquiz-factory-opsaetningsguide-v4.md`. Del 1–5 færdige. App-byggetrin B1–B7 færdige.
- B6 QuizCard (2026-11-30): `app/src/components/QuizCard.js` viser navn (fed), "tid · pris" og alle tags som mærker. `app/src/utils/format.js` har `formatPrice` (null → "Price unknown", 0 → "Free") og `formatTime` (null → "Start time unknown"). Simon skrev `formatTime` selv.
- B7 Detaljeside (2026-11-30): QuizCard er en `Pressable` med `onPress`-prop; `index.js` navigerer med ``router.push(`/quiz/${item.id}`)``. `app/src/app/quiz/[id].js` henter id med `useLocalSearchParams`, finder quizzen med `getQuizById` (`find`, i `utils/quizzes.js`) og viser navn + sted; ukendt id → "Quiz not found". Simon forstår nu fil-baseret routing (`[id]` = pladsholder) og Stack som "bunke papirer".
- B8 (2026-11-30): ESLint sat op (`app/eslint.config.js`, `npm run lint` i `app/`), 0 fejl/advarsler.
- F1 (2026-11-30): `factory/prompts/spec-template.md` (Steel House-eksempel: admin-besked → AI-svar som JSON) og `factory/prompts/refine-prompt.md` (rolle, input med `{{ADMIN_MESSAGE}}`/`{{PAGE_TEXT}}`/`{{TAGS}}`/`{{SIMILAR_QUIZZES}}`, regler, output, eksempel). Testet i Google AI Studio: "tidspunkt mangler" og "deal med pris" giver begge rigtigt svar. Claude skrev prompten på Simons ønske — reglerne er hans egne beslutninger fra B6.
  - **Vedligehold:** blokken "Det viser appen i dag" i `refine-prompt.md` skal opdateres, når kortet eller detaljesiden ændres — ellers skriver AI'en forkerte acceptkriterier.
  - Gemini kan ikke selv åbne links: Refine-workflowet (F3) skal hente sidens tekst med en HTTP Request-node og sende den som `{{PAGE_TEXT}}`.
- **Næste: F2 — Quizzer ind i Neo4j** (guide afsnit 7.6). Fabrikken er ca. 1½ uge bagud ift. guidens plan (Basic A var planlagt til 1. dec, Basic B 8. dec).
- **Til sidst (Simons ønske):** layout på QuizCard og detaljesiden skal matche `design/Pub Quiz CPH – app screens.html`. Detaljesiden mangler også `deal`, `prize`, `endTime`, `signUpType`.

**Beslutninger (Simon, 2026-11-30) — afviger fra guiden:**
- Kortet viser **alle tags**, ikke "maks 3 + +N". Begrundelse: der kommer ikke mange tags pr. quiz.
- Kortet viser kun **starttid** (kun én quiz har sluttid).
- Data: `priceDkk` = pris for at **deltage** (0 = gratis). Pris for et tilbud (fri bar osv.) står i `deal`-teksten, fx "Free beer 1 hour: 70 kr". "No sign-up" betyder altid også "Drop-in". Basement mandag starter faktisk 00:00. Kapiche er fjernet med vilje.

## Sådan hjælper du Simon

- Han er datamatikerstuderende (3. semester) og skal kunne forklare alt til eksamen. **Han skriver selv al app-kode.**
- Byggetrin laves som øvelser: færdigt eksempel → udfyld `____` → facit + fejlfindingstabel. Hvert hint peger nøjagtigt på fil + linje, hvor lignende kode er brugt (tjek linjenumre med grep først).
- Guide-afsnit: tabeller "Ændring / Hvorfor (til eksamen)", markering ⚙️ Opsætning vs 🔨 Du bygger selv.
- Typiske fejl: forkert placeret `}` i JSX-props, `=` i stedet for `=>`, glemt placeholder-tekst. Giv præcise linjehints.
- Svar på dansk.

## Lokal opsætning (ens på alle maskiner)

- Ny maskine: installer Docker Desktop, Node.js LTS, Git → `git clone` → kopiér `factory/.env` manuelt (aldrig i Git; skabelon `factory/.env.example`) → `powershell -ExecutionPolicy Bypass -File scripts\setup.ps1` → opret ejerkonto i n8n → `scripts\import-workflows.ps1` → opret credentials i n8n inde fra hver node ("Create new credential", så noden kobles): Gemini, Neo4j Basic Auth (`neo4j` / NEO4J_PASSWORD) og GitHub API (fine-grained token, rettigheder i guiden linje 163) → `npm ci` i `app/` → `npx expo start`.
- Før maskineskift: `scripts\export-workflows.ps1` → commit → push. Efter: `git pull` → `scripts\import-workflows.ps1`.
- Porte (kun 127.0.0.1): **n8n 15678**, **Neo4j 17474 (HTTP) / 17687 (Bolt)**. Kan overskrives i `.env`. Guiden nævner 5678/7474 — brug portene her.
- Compose-projektnavn `pubquiz-factory`; volumes hedder `factory_*` (bevarer den bærbares data). Image-versioner er låst i `factory/docker-compose.yml`.
- Inde i Docker taler n8n med `http://ollama:11434` og `http://neo4j:7474` (ikke localhost). Ollama-model: `nomic-embed-text`.

## Arkitekturvalg (foreslå ikke at ændre dem)

- Gemini (gratis) til planlægningstrinnet i n8n. Ingen Anthropic API-nøgle i n8n.
- Claude Code kun i GitHub Actions via `CLAUDE_CODE_OAUTH_TOKEN`.
- Ingen n8n-MCP forbundet — guid via screenshots.
- Kendt: "Element type is invalid" skyldes tomme `_layout`-filer. Login kun på Logbook. UI-skitse: `design/Pub Quiz CPH – app screens.html`.

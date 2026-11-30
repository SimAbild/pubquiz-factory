# Pubquiz Factory — projektnoter til Claude

Simon arbejder på projektet fra både bærbar og stationær. Denne fil er den fælles hukommelse — hold "Status" og "Overlevering" opdateret, når et byggetrin er færdigt eller en session slutter.

Simons generelle regler (gælder altid, også DTO-reglerne): @docs/claude/simon-guidelines.md

## Overlevering (seneste session, 2026-11-30, bærbar)

Simon flytter til **stationæren**. Gjort i denne session (commit `1b87124` + denne):
- Stakken gjort ens på alle maskiner: låste image-versioner, porte 15678/17474/17687, projektnavn `pubquiz-factory`.
- Scripts: `scripts/setup.ps1`, `scripts/export-workflows.ps1`, `scripts/import-workflows.ps1`.
- 4 test-workflows eksporteret til `factory/n8n-workflows/` (github test, neo4j test, Gemini test, ollama neo4j test).
- Denne fil + `docs/claude/simon-guidelines.md` lagt i repoet.

**Første gang på stationæren — hjælp ham igennem i denne rækkefølge og tjek hvert trin af:**
1. `factory/.env` findes med de SAMME værdier som på den bærbare (han indsætter dem selv — bed ikke om at se dem).
2. Docker Desktop kører → `powershell -ExecutionPolicy Bypass -File scripts\setup.ps1`. Ved "FEJL:" — læs beskeden; ved reserveret port: vælg en anden i `.env`.
3. http://localhost:15678 → opret ejerkonto → `scripts\import-workflows.ps1`.
4. Opret credentials i n8n: Gemini + Neo4j Basic Auth (`neo4j` / NEO4J_PASSWORD). Kør de importerede test-workflows for at bekræfte.
5. Node.js LTS installeret (`winget install OpenJS.NodeJS.LTS`) → `npm install` i `app/` → `npx expo start` virker.
6. Derefter: **B6 QuizCard** som øvelse (se Status).

## Status

- Guide: `pubquiz-factory-opsaetningsguide-v4.md`. Del 1–5 færdige. App-byggetrin B1–B5 committet.
- **Næste: B6 — QuizCard** (guide afsnit 6.8, "B6"), lavet som øvelse (se nedenfor).
  - Ny fil `app/src/components/QuizCard.js`: navn, tid, pris, max 3 tags + "+N" (slice).
  - Null-håndtering: `priceDkk` er null i flere quizzer (se `app/data/quizzes.json`).
  - Formatering af tid/pris som små funktioner i ny fil `app/src/utils/format.js`.
  - Erstat `<Text>{item.name}</Text>` i `app/src/app/(tabs)/index.js` med `<QuizCard quiz={item} />`.
  - Gode henvisninger: props-destrukturering, StyleSheet og betinget style i `app/src/components/WeekStrip.js`; util-funktion i `app/src/utils/quizzes.js`.
- Læringsnote: tjek kort at han forstår, at `item` i `renderItem` er hele quiz-objektet (ikke id'et fra `keyExtractor`).

## Sådan hjælper du Simon

- Han er datamatikerstuderende (3. semester) og skal kunne forklare alt til eksamen. **Han skriver selv al app-kode.**
- Byggetrin laves som øvelser: færdigt eksempel → udfyld `____` → facit + fejlfindingstabel. Hvert hint peger nøjagtigt på fil + linje, hvor lignende kode er brugt (tjek linjenumre med grep først).
- Guide-afsnit: tabeller "Ændring / Hvorfor (til eksamen)", markering ⚙️ Opsætning vs 🔨 Du bygger selv.
- Typiske fejl: forkert placeret `}` i JSX-props, `=` i stedet for `=>`, glemt placeholder-tekst. Giv præcise linjehints.
- Svar på dansk.

## Lokal opsætning (ens på alle maskiner)

- Ny maskine: installer Docker Desktop, Node.js LTS, Git → `git clone` → kopiér `factory/.env` manuelt (aldrig i Git; skabelon `factory/.env.example`) → `powershell -ExecutionPolicy Bypass -File scripts\setup.ps1` → opret ejerkonto i n8n → `scripts\import-workflows.ps1` → opret credentials i n8n.
- Før maskineskift: `scripts\export-workflows.ps1` → commit → push. Efter: `git pull` → `scripts\import-workflows.ps1`.
- Porte (kun 127.0.0.1): **n8n 15678**, **Neo4j 17474 (HTTP) / 17687 (Bolt)**. Kan overskrives i `.env`. Guiden nævner 5678/7474 — brug portene her.
- Compose-projektnavn `pubquiz-factory`; volumes hedder `factory_*` (bevarer den bærbares data). Image-versioner er låst i `factory/docker-compose.yml`.
- Inde i Docker taler n8n med `http://ollama:11434` og `http://neo4j:7474` (ikke localhost). Ollama-model: `nomic-embed-text`.

## Arkitekturvalg (foreslå ikke at ændre dem)

- Gemini (gratis) til planlægningstrinnet i n8n. Ingen Anthropic API-nøgle i n8n.
- Claude Code kun i GitHub Actions via `CLAUDE_CODE_OAUTH_TOKEN`.
- Ingen n8n-MCP forbundet — guid via screenshots.
- Kendt: "Element type is invalid" skyldes tomme `_layout`-filer. Login kun på Logbook. UI-skitse: `design/Pub Quiz CPH – app screens.html`.

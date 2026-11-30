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

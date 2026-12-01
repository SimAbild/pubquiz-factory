# Pubquiz Factory — projektnoter til Claude

Simon arbejder på projektet fra både bærbar og stationær. Denne fil er den fælles hukommelse — hold "Status" og "Overlevering" opdateret, når et byggetrin er færdigt eller en session slutter.

Simons generelle regler (gælder altid, også DTO-reglerne): @docs/claude/simon-guidelines.md

## Overlevering (seneste session, 2026-12-01, stationær)

**Gjort 2026-12-01 (stationær, alt committet og pushet):** F2–F5 færdige, F6 næsten (se Status). Simon besluttede: fabrikken bygges af Claude; credential-problemet udskudt; ingen model-sammenligning nu; læringsnoterne bliver i denne fil.

**Start næste gang — tjek af i denne rækkefølge:**
1. **Bærbar?** `git pull` → `setup.ps1` (Neo4j-indstilling ændret i compose) → `scripts\import-workflows.ps1` → vælg credentials igen i noderne (Neo4j i "Neo4j – synk quizzer" og "Refine"; Gemini og GitHub i "Refine") → **kør "Neo4j – synk quizzer" én gang** (den bærbares Neo4j er tom, så RAG finder intet) → vil du køre Refine på den bærbare: `unpublish:workflow` på stationæren og `publish:workflow` på den bærbare (kommandoer under "Lokal opsætning"). **Stationær?** Bare `git pull`; Refine er aktiv her.
2. **F6 færdig — Farfars Bodega-testen (Simons idé):** Farfars er fjernet fra `quizzes.json` (commit `e9059f1`, original i `git show 7fdf762:app/data/quizzes.json`) og fra Neo4j. **Issue #3** "Ny quiz: Farfars Bodega" har admins besked og **ingen label**. Efter kl. 09 (Gemini-kvoten nulstilles): sæt `Ideas` på #3 → plan inden for ~2 min (RAG må ikke finde en dublet nu) → læs planen → `Approved` → `powershell -ExecutionPolicy Bypass -File scripts\start-agent.ps1 -Issue 3` → sammenlign PR'en med originalen (tirsdag+torsdag 19:00, `priceDkk` 0, `deal` "Free beer 1 hour: 70 kr", `signUpType` email, tags Free/Deal/Email sign-up) → test i Expo → merge → kør "Neo4j – synk quizzer" (indtil F11 gør det automatisk).
3. **F8 afsluttes:** når GitHub Pages er slået til, åbn https://simabild.github.io/pubquiz-factory/ på stationæren og send en test-opgave (Chrome spørger måske om adgang til lokalt netværk første gang — tillad). Luk test-issuet bagefter.

**Gjort 2026-11-30 (stationær, alt committet og pushet):**
- Stationæren sat op (Docker-stak, workflows importeret, credentials Gemini/Neo4j/GitHub oprettet, Expo virker). `react-dom` låst til 19.3.0, så `npm ci` virker fra bunden.
- App: B6 QuizCard, B7 detaljeside, B8 ESLint. Data rettet efter Simons gennemgang (pris = deltagelse, deals i `deal`, Kapiche fjernet).
- Fabrik: F1 prompt + spec-skabelon, testet i AI Studio.
- Læringsstil skrevet i `docs/claude/simon-guidelines.md` — **læs den først**. Ren FØR/EFTER-kode virkede; ord-tunge forklaringer og symboler i kode gjorde ikke.

**Start i morgen — tjek af i denne rækkefølge:**
1. **Bærbar?** `git pull` → `npm ci` i `app/` (nye pakker: react-dom-rettelse + ESLint). Tjek `npm --version` mod stationærens 11.6.2. Ingen n8n-workflows er ændret i dag, så import er ikke nødvendig. **Stationær?** Bare `git pull`.
2. Docker Desktop kører → `powershell -ExecutionPolicy Bypass -File scripts\setup.ps1` (sikker at køre igen) → n8n på http://localhost:15678.
3. **Beslut credential-problemet, før F2-workflowet eksporteres** (første rigtige workflow, der skal i Git): credential-id'er er forskellige på de to maskiner, så et workflow eksporteret fra én maskine mister sin Neo4j-credential på den anden. Forslag: flyt credentials krypteret med `n8n export:credentials --all` / `import:credentials` (virker, fordi `N8N_ENCRYPTION_KEY` er ens), uden for Git ligesom `.env`. Simon har ikke svaret på, hvad `N8N_ENCRYPTION_KEY` bruges til — tag det op her.
4. **F2 — Quizzer ind i Neo4j** (guide linje 951). Nyt n8n-workflow "Neo4j – synk quizzer": hent quizzes.json fra main → én item pr. quiz → byg fast embed-tekst (navn, sted, dage, tags) → Ollama `http://ollama:11434/api/embed` → Neo4j `MERGE` på id + `(Quiz)-[:HAS_TAG]->(Tag)` → `CREATE VECTOR INDEX` (768, cosine). Start fra det importerede "ollama neo4j test"-workflow, som allerede kalder begge. Færdig når: én Quiz-node pr. quiz (17) i Neo4j Browser (http://localhost:17474), og en ny kørsel giver ikke flere noder.

**Øvrige åbne punkter:**
- Valgfrit, eget commit: `npx expo install --check` foreslår `expo ~58.1.0` og `expo-router ~58.0.33`. Kør aldrig `npm audit fix --force`.
- Små tomme-linjer-oprydninger i `app/src` blev sprunget over i B8 (kosmetisk).

## Status

- Guide: `pubquiz-factory-opsaetningsguide-v4.md`. Del 1–5 færdige. App-byggetrin B1–B8 færdige. Fabrik: F1–F5 færdige.
- B6 QuizCard (2026-11-30): `app/src/components/QuizCard.js` viser navn (fed), "tid · pris" og alle tags som mærker. `app/src/utils/format.js` har `formatPrice` (null → "Price unknown", 0 → "Free") og `formatTime` (null → "Start time unknown"). Simon skrev `formatTime` selv.
- B7 Detaljeside (2026-11-30): QuizCard er en `Pressable` med `onPress`-prop; `index.js` navigerer med ``router.push(`/quiz/${item.id}`)``. `app/src/app/quiz/[id].js` henter id med `useLocalSearchParams`, finder quizzen med `getQuizById` (`find`, i `utils/quizzes.js`) og viser navn + sted; ukendt id → "Quiz not found". Simon forstår nu fil-baseret routing (`[id]` = pladsholder) og Stack som "bunke papirer".
- B8 (2026-11-30): ESLint sat op (`app/eslint.config.js`, `npm run lint` i `app/`), 0 fejl/advarsler.
- F1 (2026-11-30): `factory/prompts/spec-template.md` (Steel House-eksempel: admin-besked → AI-svar som JSON) og `factory/prompts/refine-prompt.md` (rolle, input med `{{ADMIN_MESSAGE}}`/`{{PAGE_TEXT}}`/`{{TAGS}}`/`{{SIMILAR_QUIZZES}}`, regler, output, eksempel). Testet i Google AI Studio: "tidspunkt mangler" og "deal med pris" giver begge rigtigt svar. Claude skrev prompten på Simons ønske — reglerne er hans egne beslutninger fra B6.
  - **Vedligehold:** blokken "Det viser appen i dag" i `refine-prompt.md` skal opdateres, når kortet eller detaljesiden ændres — ellers skriver AI'en forkerte acceptkriterier.
  - Gemini kan ikke selv åbne links: Refine-workflowet (F3) skal hente sidens tekst med en HTTP Request-node og sende den som `{{PAGE_TEXT}}`.
- F2 (2026-12-01, bygget af Claude): workflow "Neo4j – synk quizzer" (`factory/n8n-workflows/m9lefTMMyOfvoZAk.json`): 3 skema-noder (constraints `quiz_id`, `tag_name` + vektorindeks `quiz_embedding`, 768/cosine, alle `IF NOT EXISTS`) → Hent quizzer (raw GitHub, Response Format JSON) → Byg embed-tekst (`"<name> at <venue>. Days: … Tags: …"`) → Saml quizzer (Aggregate → ét item `quizzes`) → Ollama embed (ét kald, liste af tekster) → Neo4j gem (ét kald, `UNWIND $quizzes`, sletter gamle HAS_TAG og genopretter). Resultat: 17 Quiz, 12 Tag, 47 HAS_TAG — identisk efter 3 kørsler.
  - **Lærdom (til eksamen):** første version sendte 17 parallelle kald → 33 Tag-dubletter (MERGE er ikke sikker parallelt uden constraint), og bagefter deadlock på populære tags. Løst med constraints + én transaktion.
  - ~~F4 skal bruge `search_query: `~~ — **modbevist ved måling i F4** (se F4-noten): søgeteksten skal bygges med samme skabelon og `search_document: ` som quizzerne.
  - ~~Kendt begrænsning: en quiz, der slettes fra quizzes.json, bliver liggende i Neo4j.~~ Rettet 2026-12-01: "Neo4j gem" starter med `MATCH (gammel:Quiz) WHERE NOT gammel.id IN [...] DETACH DELETE gammel` (samme transaktion). Efter fjernelse af Farfars: 16 Quiz, 12 Tag, 44 HAS_TAG, stabilt ved genkørsel.
  - Claude kan køre et workflow fra CLI: `docker compose -f factory/docker-compose.yml exec -T -e N8N_RUNNERS_BROKER_PORT=5690 n8n n8n execute --id=<id>` (anden port, ellers kolliderer den med den kørende n8n). Ændringer laves ved export → redigér JSON → `import:workflow` (Simon skal genindlæse editoren bagefter).
  - Kun det nye workflow er eksporteret (ikke `export-workflows.ps1`), så test-workflowsene i Git beholder den bærbares credential-id'er.
- F3 (2026-12-01, bygget af Claude): workflow "Refine" (`factory/n8n-workflows/Rf3nQzPl4nWrk001.json`): Hent prompt + Hent tags (raw GitHub main, Response Format Text) → Testopgaver (3 stk., midlertidigt indtil F5) → Split Out → Find link (regex) → Har link? → [Hent linkets side → Lav siden om til tekst (HTML→Markdown, maks 12.000 tegn)] → Byg prompt (alt fra "## Rolle" i refine-prompt.md, felter udfyldt med regex-replace, `{{SIMILAR_QUIZZES}}` = `[]` indtil F4) → Lav plan med Gemini (Basic LLM Chain, gemini-3-flash-preview, temperature 0.2) + Tjek svarets form (Structured Output Parser, JSON Schema) → Plan klar / Svar var ugyldigt (fejlgren).
  - Testet: "Ny quiz uden noget særligt" og "Quiz med link" giver gyldige planer; "Quiz uden tidspunkt" giver `startTime: null` + spørgsmål. Fejlgrenen testet med en umulig skemaregel.
  - Parseren håndhæver: required (kun felter, der står i `properties`), enum, pattern, min/maxItems, `additionalProperties: false`. Gemini ser skemaet og udfylder alle felter, det kræver — også med gæt (fx `teamSize: 0`), så skemaet må kun kræve felter, vi vil have.
  - Prompten hentes fra main: ændringer i `refine-prompt.md` virker først i n8n efter push.
  - Fund i "Quiz med link" (Léanowski) → to nye regler i `refine-prompt.md` (Simon, 2026-12-01): `deal` = tilbud til **alle** deltagere, `prize` = det de bedste hold vinder til sidst; små konkurrencer undervejs (fx "shot question") skrives **ingen steder**. Acceptkriterier må kun nævne det, appen viser i dag, når `uiChange` er "no".
- **F4 — RAG i Refine (færdig 2026-12-01, bygget af Claude)**, samme workflow "Refine" (`factory/n8n-workflows/Rf3nQzPl4nWrk001.json`). Design: to Gemini-omgange — udkast (lite) → søgetekst i F2-skabelonen → Ollama `search_document:` → `db.index.vector.queryNodes` top 5 (kun id, name, venue, days, tags, score) → "Markér mulige dubletter" (score ≥ `dubletGrænse` i noden "Indstillinger") → endelig plan med `{{SIMILAR_QUIZZES}}` udfyldt.
  - **Målinger (til eksamen):** admins rå danske besked som søgetekst virker ikke (dubletter 0,78–0,85, kun 2/4 fundet; nye quizzer op til 0,85). Samme skabelon som F2: dubletter 0,974–0,999 (4/4), ikke-dubletter højst 0,951 (Basement ny dag) → `dubletGrænse` 0,96.
  - RAG-delen er verificeret (Rævens Bar 0,983 og Léanowski 0,974 markeret; nye quizzer ≤ 0,918).
  - **Gemini-fund:** `gemini-3-flash-preview` har kun **20 gratis kald/dag pr. model** (429 → LangChain prøver stille igen → 3 min ventetid). lite (`gemini-3.5-flash-lite`) ~1,5 s uden tænkning, men skrev `deal: "Yes"`, et forbudt spørgsmål og én gang ødelagt JSON. Valgt (Simon): lite (`Gemini lite (udkast)`) til udkast, `gemini-3.5-flash` (`Gemini (plan)`) til endelig plan. Retry on Fail: 2 forsøg (hvert forsøg bruger af dagskvoten — LangChain prøver også selv igen ved 429/503).
  - Verificeret med 3.5-flash: "Ny quiz", "Quiz uden tidspunkt" (spørger om tid) og "Samme quiz indsendt igen" (Rævens Bar i `similarQuizzes` med `possibleDuplicate: true`) gav korrekte planer. "Quiz med link" fejlede kun pga. Googles rate limit. Kald tog 4–12 min den dag, fordi Googles flash-modeller var overbelastede (503); `gemini-2.5-flash` giver 404. Dagskvoter nulstilles ca. kl. 09 dansk tid.
  - Modellen skiftes i noden "Gemini (plan)" → Model. Simon vil ikke have en model-sammenligning nu.
  - Prompt (pushet): format for lignende quizzer i Input, `similarQuizzes` = kun dem med `possibleDuplicate: true`, tag-regel (brug samme tag som lignende quizzer, men aldrig uden belæg).
  - Build-scriptet `build-refine-f4.js` ligger kun i Claudes scratchpad (kan forsvinde) — workflow-JSON'en i repoet er sandheden.
- **F5 — Refine koblet til GitHub (færdig 2026-12-01, bygget af Claude; Simon: "gør det hele selv")**, samme workflow "Refine". Kæde: Hver 2. minut (+ manuel trigger) → Indstillinger (`githubOwner`, `githubRepo`, `tilladtForfatter` = SimAbild) → Hent prompt/tags → Hent Ideas-issues (GitHub-node) → Kun fra admin (Filter: forfatter + ikke PR) → **Sæt Refining** (lås) → Hent kommentarer (HTTP som tekst) → Byg admin-besked (titel + body + admins kommentarer) → F4-kæden → Formatér plan som kommentar (Code-node, note om hvorfor) → Skriv planen på issuet → Sæt Ready for approval. Fejl (Gemini, Ollama, Neo4j) → Refine fejlede → kommentar + **Stuck**.
  - **Kontrakt med admin-siden (F8):** Intake opretter issuet med admins prompt (inkl. link) i body, labelen `Ideas`, med Simons GitHub-token (så forfatteren er SimAbild og filteret lukker det ind). Rettelser = kommentar fra admin + `Ideas` igen.
  - Refines egne kommentarer har en skjult markør (`<!-- refine-plan -->` / `<!-- refine-fejl -->`) og tælles ikke som admin-rettelser.
  - Testet på issue #1 (lukket bagefter): fremmed forfatter ignoreres; fejl → kommentar + Stuck; succes (lite som plan-model midlertidigt) → plankommentar + Ready for approval; admin-rettelse "kl. 20:00" kom med i planen. GitHubs label-liste kan være et par sekunder bagud efter et label-skift (næste poll tager det).
  - **Gratis-kvote: 20 kald/dag pr. flash-model** (også 3.5-flash og 3.6-flash) → ~20 planer/dag. Nulstilles ca. kl. 09 dansk tid.
  - **Workflowet er aktivt (published) på stationæren.** Kun én maskine må have det aktivt: `docker compose -f factory/docker-compose.yml exec n8n n8n unpublish:workflow --id=Rf3nQzPl4nWrk001` før maskineskift, `publish:workflow` på den nye. Ellers poller begge maskiner (Refining-låsen tager det meste, men ikke alt).
- **F6 — regler for coding-agenten og Basic A (i gang 2026-12-01, bygget af Claude).** Afviger fra guiden: agentens regler ligger **ikke** i rodens CLAUDE.md, fordi den fil er Simons læringsnoter (Simon: de skal blive, appen er ikke færdig). I stedet `factory/agent/`: `regler.md` (systemprompt via `--append-system-prompt-file`), `opgave.md` (opgaveprompt med `{{ISSUE_NUMBER}}`) og `settings.json` (`claudeMdExcludes: ["**/CLAUDE.md"]`, `autoMemoryEnabled: false`). Testet: med settings ser agenten ingen CLAUDE.md og ingen hukommelse, kun reglerne. Samme filer skal bruges af runner-Actionen i F9 (`claude_args`).
  - `scripts/start-agent.ps1 -Issue N` (Basic A): kræver Approved og ren arbejdsmappe → branch `issue-N` → Building → `claude -p` (højst 30 min, procestræet dræbes ved timeout) → Your QA (PR findes) / Waiting for you (agenten spurgte) / Stuck + kommentar. Log i `%TEMP%\pubquiz-agent-issue-N.log`.
  - `scripts/validate-quizzes.js` (første halvdel af F7) er lavet nu, fordi agenten skal køre den før PR. Én funktion pr. regel, samler alle fejl, exit 1. Rigtige data består; 8/8 plantede fejl fanges.
  - **Prøvekørsel OK (2026-12-01):** test-issue #1 → Approved → `start-agent.ps1 -Issue 1` → Building → agenten lavede PR #2 (kun `quizzes.json`, formatering bevaret, validering bestod, `Closes #1`, acceptkriterier som tjekliste, dansk commit) → Your QA. Agenten advarede selv om, at Testbaren er opdigtet. PR #2 lukket uden merge, branch slettet, issue lukket.
  - Mangler for "Færdig når": én rigtig gennemkørsel **med merge** (rigtig quiz, kræver Gemini-kvote → efter kl. 09).
- **F7 — validerings-Action (færdig 2026-12-01, bygget af Claude):** `.github/workflows/validate.yml` kører `node scripts/validate-quizzes.js` på PR'er og push til main, der ændrer `app/data/**`, valideringen eller workflowet. `permissions: contents: read`, `actions/checkout@v7` + `actions/setup-node@v7` (nyeste i dag), Node 24, `timeout-minutes: 5`. I GitHub Actions skriver scriptet hver fejl som annotation (`::error file=...::`), så den står på PR'en. Testet: PR #4 (Action'en) grøn og merget; PR #5 med to bevidste fejl rød med præcise annotationer, lukket uden merge.
  - **Kvalitetsport slået til (Simon, 2026-12-01):** rulesettet "default branch" (id 27730490) på `main` er nu `active`: kræv PR (0 godkendelser) + påkrævet tjek "Valider quizzes.json" + admin-bypass (`RepositoryRole 5`, always). `pull_request` i workflowet har **ingen** `paths` længere — ellers ville en PR uden dataændringer vente for evigt på et tjek, der aldrig starter. Testet med PR #6: kun ikke-data-fil → tjek kørte, CLEAN; med datafejl → rød, BLOCKED; lukket uden merge.
  - Direkte push til `main` (noter, fabriksfiler) virker stadig via Simons admin-bypass, og GitHub logger det. **Forsøg aldrig at merge en rød PR** — med bypass kunne det lykkes.
- **F8 — admin-side og Intake (bygget af Claude 2026-12-01, mangler kun live-test på Pages):**
  - Side: `docs/index.html`, `docs/style.css`, `docs/admin.js` (skitsens farver). Nøglen skrives i et adgangskodefelt og står aldrig i koden; skjult brugernavn, så browseren kan huske den. Viser tydeligt: oprettet (link til issuet), forkert nøgle (403), ugyldigt input (400 med n8n's besked), GitHub-fejl (502), n8n nås ikke. `docs/_config.yml` udelukker `docs/claude/` fra Pages.
  - Workflow "Intake" (`factory/n8n-workflows/Intake0Workflow1.json`, aktivt): Webhook `POST /webhook/intake` (Header Auth `X-Admin-Key` via credential "Intake-nøgle" id `IntakeKey0000001`, CORS `allowedOrigins` = `https://simabild.github.io`, svar fra Respond-noder) → Rens input → Tjek input (tom → "Prompten er tom.", > 4000 tegn, link uden http(s)) → Er input gyldigt? → Opret issue med Ideas (titel "Ny idé: …" maks 60 tegn, body = prompt + "Link: …") → 201 `{ok, issueNumber, url}` / 400 `{ok:false, fejl}` / 502.
  - Nøglen: `INTAKE_KEY` i `factory/.env` (skal kopieres til den bærbare som resten af `.env`) og i n8n-credentialen. Den bærbare skal have credentialen oprettet: Header Auth, navn `X-Admin-Key`, værdi = `INTAKE_KEY`.
  - Testet (curl + Playwright mod en lokal testside): preflight 204 med rigtig origin; forkert nøgle 403 (med CORS-header, så siden kan vise "Forkert admin-nøgle."); tom prompt og dårligt link 400; gyldig → issue med Ideas og korrekt æøå (curl i Git Bash sender æøå forkert — ikke en fejl i Intake). Andre origins får `Access-Control-Allow-Origin: https://simabild.github.io` og blokeres af browseren. Test-issues #7–#9 lukket.
  - **Til eksamen — hvorfor nøgle, selvom n8n kun kører lokalt:** enhver hjemmeside, du besøger, kan få din browser til at sende en simpel POST (fx en skjult formular) til `localhost:15678`. CORS stopper kun, at siden *læser* svaret — ikke at kaldet sker. En custom header som `X-Admin-Key` kan en simpel formular ikke sende, og uden den afviser n8n kaldet. Fabrikken er ca. 1½ uge bagud ift. guidens plan (Basic A var planlagt til 1. dec, Basic B 8. dec).
- **Credential-problemet er udskudt** (Simon, 2026-12-01): på den bærbare skal Neo4j-credential vælges igen i noderne efter import. Forslaget (export/import:credentials) står i Overlevering punkt 3.
- **Til sidst (Simons ønske):** layout på QuizCard og detaljesiden skal matche `design/Pub Quiz CPH – app screens.html`. Detaljesiden mangler også `deal`, `prize`, `endTime`, `signUpType`.

**Beslutninger (Simon, 2026-11-30) — afviger fra guiden:**
- Kortet viser **alle tags**, ikke "maks 3 + +N". Begrundelse: der kommer ikke mange tags pr. quiz.
- Kortet viser kun **starttid** (kun én quiz har sluttid).
- Data: `priceDkk` = pris for at **deltage** (0 = gratis). Pris for et tilbud (fri bar osv.) står i `deal`-teksten, fx "Free beer 1 hour: 70 kr". "No sign-up" betyder altid også "Drop-in". Basement mandag starter faktisk 00:00. Kapiche er fjernet med vilje.

## Sådan hjælper du Simon

- Han er datamatikerstuderende (3. semester) og skal kunne forklare alt til eksamen. **Han skriver selv al app-kode.**
- **Fabrikken (n8n, Neo4j, scripts) bygger Claude** (Simons ønske, 2026-12-01) — det vigtige er, at det virker, og at Simon forstår det. Byg det, test det, og forklar bagefter kort og visuelt, hvad hver del gør.
- Byggetrin laves i små skridt, hvor hvert skridt kan ses (på telefonen / i n8n / i Neo4j Browser): ren FØR-blok → ren EFTER-blok → kort nummereret "Det skal du gøre"-liste → hvad han skal se. Når han har set mønstret, får han selv en lille opgave med "input → output"-eksempler (virkede for `formatTime` og `getQuizById`). `____`-udfyldning og lange tabeller forvirrede ham.
- Guide-afsnit: tabeller "Ændring / Hvorfor (til eksamen)", markering ⚙️ Opsætning vs 🔨 Du bygger selv.
- Typiske fejl: forkert placeret `}` i JSX-props, `=` i stedet for `=>`, glemt placeholder-tekst. Giv præcise linjehints.
- Svar på dansk.

## Lokal opsætning (ens på alle maskiner)

- Ny maskine: installer Docker Desktop, Node.js LTS, Git → `git clone` → kopiér `factory/.env` manuelt (aldrig i Git; skabelon `factory/.env.example`) → `powershell -ExecutionPolicy Bypass -File scripts\setup.ps1` → opret ejerkonto i n8n → `scripts\import-workflows.ps1` → opret credentials i n8n inde fra hver node ("Create new credential", så noden kobles): Gemini, Neo4j Basic Auth (`neo4j` / NEO4J_PASSWORD) og GitHub API (fine-grained token, rettigheder i guiden linje 163) → `npm ci` i `app/` → `npx expo start`.
- Før maskineskift: `scripts\export-workflows.ps1` → commit → push → `unpublish:workflow --id=Rf3nQzPl4nWrk001` (Refine). Efter: `git pull` → `scripts\import-workflows.ps1` → vælg credentials i noderne igen (udskudt credential-problem) → `publish:workflow --id=Rf3nQzPl4nWrk001`.
- Porte (kun 127.0.0.1): **n8n 15678**, **Neo4j 17474 (HTTP) / 17687 (Bolt)**. Kan overskrives i `.env`. Guiden nævner 5678/7474 — brug portene her. Neo4j Browser logger ind med Connection URL `localhost:17687` (foreslås selv via `NEO4J_server_bolt_advertised__address` i compose).
- Compose-projektnavn `pubquiz-factory`; volumes hedder `factory_*` (bevarer den bærbares data). Image-versioner er låst i `factory/docker-compose.yml`.
- Inde i Docker taler n8n med `http://ollama:11434` og `http://neo4j:7474` (ikke localhost). Ollama-model: `nomic-embed-text`.

## Arkitekturvalg (foreslå ikke at ændre dem)

- Gemini (gratis) til planlægningstrinnet i n8n. Ingen Anthropic API-nøgle i n8n.
- Claude Code kun i GitHub Actions via `CLAUDE_CODE_OAUTH_TOKEN`.
- Coding-agenten læser ikke denne fil: den køres med `factory/agent/settings.json` og får sine regler fra `factory/agent/regler.md` (se F6). Skriv aldrig agent-regler her.
- Ingen n8n-MCP forbundet — guid via screenshots.
- Kendt: "Element type is invalid" skyldes tomme `_layout`-filer. Login kun på Logbook. UI-skitse: `design/Pub Quiz CPH – app screens.html`.

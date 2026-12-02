# Pubquiz Factory — projektnoter til Claude

Simon arbejder på projektet fra både bærbar og stationær. Denne fil er den fælles hukommelse — hold "Status" og "Overlevering" opdateret, når et byggetrin er færdigt eller en session slutter.

Simons generelle regler (gælder altid, også DTO-reglerne): @docs/claude/simon-guidelines.md

**Projektet dækker tre valgfag med én pubquiz-app:** Mobile Development (appen), AI-agenter og automatisering (fabrikken) og Machine Learning (decision tree i `ml/`). Kravene til de tre eksamener står i hvert sit afsnit nedenfor.

**Ingen kommentarer i koden til Mobile Development (`app/`) og Machine Learning (`ml/`)** (underviserne vil ikke have dem). Den kode skal være clean code, så kommentarer ikke er nødvendige: beskrivende navne, små funktioner med ét ansvar og ingen magiske værdier. Gælder også coding-agenten (`factory/agent/regler.md`), fordi den kun ændrer i `app/`. **Fabrikkens kode** (`factory/`, `scripts/`, `.github/`, n8n Code-noder) må gerne have kommentarer, på dansk (Simon, 2026-12-02).

**Rækkefølge (Simon, 2026-12-02): fabrikken færdig → mobil-appen færdig → Machine Learning.** Se de tre faser under "Start næste gang".

## Overlevering (seneste session, 2026-12-02 eftermiddag til sen aften, stationær)

**Gjort 2026-12-02 eftermiddag og aften (stationær):**
- F12 færdig (PR #20, #22, #23, #25): boardet er admins eneste indgang, 9 kolonner og automatisk merge, når PR'en er præcis planen. Se F12 under Status.
- PR #26: Cucaracha Bar, Rabalder Bar og Café Halvvejen blev fjernet for at blive tilføjet igen gennem fabrikken. Originalerne er facitliste: `git show 7641077:app/data/quizzes.json`.
- PR #28: "Find link" tog kommaet efter linket med (fundet på #27).
- PR #30: en rettelse efter planen vinder over godkendelsen (fundet på #27).
- **Opgave 3 og 4 er kørt med automatisk merge**: #27 → PR #29 og #31 → PR #32. Se "Opgaver til evalueringen" under F12. Neo4j: 17 Quiz, 13 Tag, 47 HAS_TAG.
- #21 er sat til Done. Den blev merget, før reglen "merget i hånden → Done" fandtes.
- **GitHub Actions havde et udfald fra ca. kl. 17:24 til 20:13** ("Incident with Webhooks and Actions").
- Åbne PR'er med grøn validering, MERGEABLE (venter på "merge"): **#35** (Drop-in erstatter tagget No sign-up) og **#37** (Refine kan rette en quiz, der findes i appen).
- #33 Café Halvvejen har en færdig plan (Ready for approval). #34 er lukket som dublet. Test-issue #36 er lukket.
- **PR #38 (branch `aflevering-skelet`) er sat på pause af Simon og ikke merget:**
  - `aflevering/arkitektur.md`: 3 Mermaid-diagrammer (overblik med trin 1–10, de 9 tilstande, hvor admin har kontrollen).
  - `aflevering/rapport-skelet.md`: rapportens 6 afsnit med sidetal, spørgsmål og fakta i punktform, inkl. evalueringstabellen med tal fra issuerne.
  - `aflevering/prompt-regler.md`: de 22 regler i Refine-prompten med dato og begrundelse.
  - Claude skriver ikke rapporten eller prompten "i Simons ordlyd" (individuelt projekt, *"a prompt you have written yourself"*). Forslag: interview-metoden. Claude stiller spørgsmål ét afsnit ad gangen, Simon svarer med egne ord, og svarene sættes ind ordret.
  - Metrics-scriptet er droppet: tabellen ligger i skelettet.
- Simon tilføjede de tre valgfag, kommentarreglen og `ml/` (commits "ML", 21:39–22:05).

**Start næste gang: tre faser i Simons rækkefølge.**

**Fase 1: gør fabrikken færdig**
1. **Opgave 5 og 6** (GitHub Actions virker igen):
   1. "merge" PR #35 → kør "Neo4j – synk quizzer".
   2. Tjek boardet: #21 i Done og #33 i Ready for approval. Ellers: `gh workflow run factory-board.yml -f issue=21` / `-f issue=33`.
   3. **Opgave 5:** træk #33 til Approved → automatisk merge → Done → kør "Neo4j – synk quizzer". Planen: name "Café Halvvejen", gratis, drop-in, 18:00–22:00, prize "Punch Card", tags Free, Prize, Drop-in.
   4. "merge" PR #37 → importér Refine → `publish:workflow --id=Rf3nQzPl4nWrk001` → `docker compose -f factory/docker-compose.yml restart n8n` → tjek under Executions, at Samtale har kørt inden for det seneste minut. `list:workflow --active=true` er ikke nok, for den viser kun databasen.
   5. **Opgave 6 (rettelse):** Simon opretter kortet "Ret navnet på Golles Quiz til Cucaracha Bar – Golle's Quiz". Forventet: "✏️ Rettelse" med kun `name` i Nu → Efter og samme id (`golles-quiz-cucaracha`) → træk til Approved → automatisk merge. Det er en anden slags opgave end "ny quiz", og det er godt til evalueringen.
   6. Merge aldrig PR #35, mens #33 står i Building: så er #33's branch lavet ud fra den gamle `tags.json`, og planen matcher ikke.
2. **Sæt plan-modellen tilbage** (efter kl. 09, når kvoten er nulstillet). Refine kører i n8n med `gemini-3.5-flash-lite` i "Gemini (plan)", mens repoet har `gemini-3.5-flash` (Simon 2026-12-02: "skift over til en anden model"). Importen i punkt 1.4 tager repoets version med flash; før kl. 09 laves en version med lite.
3. **"Check the agent's work", sidste del:** det rigtige resultat (validering + sammenligning med planen) skal stå på selve PR'en, ikke kun på issuet.
4. **Safe agent: Simon beslutter**, om den bygges eller begrundes i rapporten. Den kan laves i Actions: agenten kører i sin egen container på et lukket Docker-netværk og kan kun nå modellen. Runneren har tokenet og laver commit, push og PR. Kræves til Advanced.
5. **F11:** "Neo4j – synk quizzer" automatisk efter merge (i dag i hånden).
6. Valgfrit, Simon vælger fra "Åbne spørgsmål": Ollama som reserve, spørgsmålsreglen i kode, "linket kunne ikke hentes", to kort om samme quiz, `Book online`/`Online sign-up`.
7. **AI-afleveringen** (PR #38, genoptages, når fabrikken er færdig):
   1. Gennemgå diagram 1 i `aflevering/arkitektur.md` med Simon.
   2. Interview om rapporten, afsnit for afsnit.
   3. Simon omskriver `refine-prompt.md` ud fra `aflevering/prompt-regler.md`, og Claude kører testopgaverne igen.
   4. Forbered den 10 min præsentation og den generelle viden fra kurset (mundtlig i alle kursets emner).

**Fase 2: færdiggør mobil-appen** (Simon koder selv, Claude guider i små visuelle skridt)
- Tomme skærme (`PlaceholderScreen` i dag): Calendar, Map og Logbook (`index`, `new`, `[entryId]`). `LoginForm.js` er tom (login kun på Logbook).
- Detaljesiden viser kun navn og sted. Mangler `deal`, `prize`, `endTime` og `signUpType`, med designets to varianter: SMS sign-up og book online.
- Skærmen "All – tag explanation".
- Layout på QuizCard og detaljesiden som `design/Pub Quiz CPH – app screens.html` (skærme: All, All – tag explanation, Map, Logbook login/logged in, Logbook entry + photos, Quiz detail SMS/book online).
- Firebase: login, logbog (med fotos) og ratings. F10 = synk quizzer til Firestore. Logbog og ratings bliver senere ML's rigtige data.
- Eksamen: 10 min præsentation, slides med lidt tekst og ingen kommentarer i koden.
- **Åbent:** agenten må ændre app-kode, når `uiChange` ikke er "no". Det støder sammen med "Simon skriver selv al app-kode". Beslut det, før en UI-opgave går gennem fabrikken.

**Fase 3: Machine Learning:** se "Næste skridt" i afsnittet "Machine Learning-eksamen".

**Frister:** AI-rapporten skal afleveres mid-december, og ML afleveres i Wiseflow (fristen annonceres). ML-mundtlig er 5.–8. januar, før AI-mundtlig 11.–14. januar. Datoen for Mobile er ukendt. Tjek rækkefølgen mod fristerne, når de er annonceret.

**Fælles (uanset fase):**
5. **Simon** (hvis det ikke er gjort):
   - Fjern valgmuligheden `Questions for you` i Factory-feltet (Settings → Planning → Issue fields → Factory).
   - Slet workflowet "Intake" og credentialen "Intake-nøgle" i n8n **før** næste `export-workflows.ps1`.
   - Fjern `INTAKE_KEY` fra `factory/.env`.
6. **Bærbar?**
   - `git pull` → `npm ci` i `app/` → `setup.ps1` → `scripts\import-workflows.ps1`. Det importerer nu også Samtale, og Intake er væk.
   - Vælg credentials i noderne:
     - "Neo4j – synk quizzer": Neo4j
     - "Refine": Neo4j, Gemini og GitHub
     - "Samtale": GitHub i "Hent åbne issues", "Start runneren" og de tre "Sæt …"-noder
   - Kør "Neo4j – synk quizzer" én gang.
   - Vil du køre fabrikken dér: kør `unpublish:workflow --id=SamtaleWorkflow1` på stationæren. Kør derefter på den bærbare `publish:workflow` for Refine **først** og så for Samtale.

7. **ML-eksamen (separat fag):** `ml/` er pushet (2026-12-02). Se afsnittet "Machine Learning-eksamen" længere nede for beslutninger, resultater og næste skridt.

**Åbne spørgsmål og idéer:**
- **Ollama som reserve for Gemini** (Simon spurgte 2026-12-02; ikke besluttet):
  - n8n's "Basic LLM Chain" har indbygget *Fallback Model*.
  - Stationæren har RTX 4070 (12 GB) og 64 GB RAM.
  - GPU i Docker kræver en compose-fil, der kun bruges på stationæren.
  - Ollama skal måles med F4's testopgaver. Det er en lille model-sammenligning, selvom Simon 2026-12-01 sagde "ingen sammenligning nu".
  - Blev aktuel igen 2026-12-02 aften: kvoten for `gemini-3-flash-preview` løb tør (429) på #33.
- Refine spørger om andet end dag og tid (2. gang: pris og tilmelding på #34). Prompten alene holder det ikke. Det kan håndhæves i kode: hvert spørgsmål får et felt (`days`, `startTime` eller `modsigelse`), og andre spørgsmål fjernes.
- Overlappende tags: `Book online` og `Online sign-up`. Rabalder fik `Online sign-up`, originalen havde `Book online`. Simon beslutter, om de skal slås sammen, ligesom `No sign-up` blev det (PR #35).
- To kort om samme quiz (#33 og #34) opdages ikke, fordi RAG kun søger i merget data. Bliver begge bygget, fejler valideringen på den anden (samme `id`).
- Når linket ikke kan hentes, ser hverken admin eller Gemini det (sidens tekst er bare tom). Forslag: skriv "linket kunne ikke hentes" i Refines kommentar.
- "Kun hver 2. tirsdag i måneden" (Nordvest) kan appen ikke vise. Kandidat til en UI-opgave. Holdstørrelse ("maks 6 pr. hold") har heller intet felt.
- Test-issue #19 (Stuck) og #1 (uden label) kan lukkes eller slettes. Spørg Simon.
- Valgfrit, eget commit: `npx expo install --check` foreslår `expo ~58.1.0` og `expo-router ~58.0.33`. Kør aldrig `npm audit fix --force`.
- Små tomme-linjer-oprydninger i `app/src` blev sprunget over i B8 (kosmetisk).

**Tidligere beslutninger (Simon, 2026-12-01):** fabrikken bygges af Claude, credential-problemet er udskudt, og læringsnoterne bliver i denne fil.

## Status

- Guide: `pubquiz-factory-opsaetningsguide-v4.md`. Del 1–5 færdige. App-byggetrin B1–B8 færdige. Fabrik: F1–F9 + F12 færdige (2026-12-02); F8's admin-side er erstattet af boardet (F12). Tilbage: F10 (synk til Firestore — Done-labelen klares nu af F12) og F11 (Neo4j efter merge; indtil da køres "Neo4j – synk quizzer" i hånden efter hver merge).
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
  - **Siden F12 er Refine et sub-workflow** uden tidsplan: "Hver 2. minut", "Hent Ideas-issues", "Kun fra admin" og "Sæt Refining" ligger nu i Samtale, og Refine starter med "Når Samtale kalder" (input `issueNumber`) eller "Testissue (manuel)". Har planen spørgsmål → kommentar `<!-- refine-spoergsmaal -->` + Waiting for you; ellers plan + Ready for approval. Refine skal være **published** (ellers nægter n8n at publicere Samtale), og `import:workflow` afpublicerer — kør `publish:workflow` efter hver import, Refine før Samtale. Kun **Samtale** poller og må kun være aktiv på én maskine.
- **F6 — regler for coding-agenten og Basic A (færdig 2026-12-02, bygget af Claude).** Afviger fra guiden: agentens regler ligger **ikke** i rodens CLAUDE.md, fordi den fil er Simons læringsnoter (Simon: de skal blive, appen er ikke færdig). I stedet `factory/agent/`: `regler.md` (systemprompt via `--append-system-prompt-file`), `opgave.md` (opgaveprompt med `{{ISSUE_NUMBER}}`) og `settings.json` (`claudeMdExcludes: ["**/CLAUDE.md"]`, `autoMemoryEnabled: false`). Testet: med settings ser agenten ingen CLAUDE.md og ingen hukommelse, kun reglerne. Samme filer skal bruges af runner-Actionen i F9 (`claude_args`).
  - `scripts/start-agent.ps1 -Issue N` (Basic A): kræver Approved og ren arbejdsmappe → branch `issue-N` → Building → `claude -p` (højst 30 min, procestræet dræbes ved timeout) → Your QA (PR findes) / Waiting for you (agenten spurgte) / Stuck + kommentar. Log i `%TEMP%\pubquiz-agent-issue-N.log`.
  - `scripts/validate-quizzes.js` (første halvdel af F7) er lavet nu, fordi agenten skal køre den før PR. Én funktion pr. regel, samler alle fejl, exit 1. Rigtige data består; 8/8 plantede fejl fanges.
  - **Prøvekørsel OK (2026-12-01):** test-issue #1 → Approved → `start-agent.ps1 -Issue 1` → Building → agenten lavede PR #2 (kun `quizzes.json`, formatering bevaret, validering bestod, `Closes #1`, acceptkriterier som tjekliste, dansk commit) → Your QA. Agenten advarede selv om, at Testbaren er opdigtet. PR #2 lukket uden merge, branch slettet, issue lukket.
  - **Gennemkørsel med merge OK (2026-12-02):** Farfars Bodega, issue #3 → PR #17 via runneren (se Overlevering). Farfars blev fjernet fra `quizzes.json` og Neo4j før testen, så RAG ikke fandt en dublet (original i `git show 7fdf762:app/data/quizzes.json`).
- **F7 — validerings-Action (færdig 2026-12-01, bygget af Claude):** `.github/workflows/validate.yml` kører `node scripts/validate-quizzes.js` på PR'er og push til main, der ændrer `app/data/**`, valideringen eller workflowet. `permissions: contents: read`, `actions/checkout@v7` + `actions/setup-node@v7` (nyeste i dag), Node 24, `timeout-minutes: 5`. I GitHub Actions skriver scriptet hver fejl som annotation (`::error file=...::`), så den står på PR'en. Testet: PR #4 (Action'en) grøn og merget; PR #5 med to bevidste fejl rød med præcise annotationer, lukket uden merge.
  - **Kvalitetsport slået til (Simon, 2026-12-01):** rulesettet "default branch" (id 27730490) på `main` er nu `active`: kræv PR (0 godkendelser) + påkrævet tjek "Valider quizzes.json" + admin-bypass (`RepositoryRole 5`, always). `pull_request` i workflowet har **ingen** `paths` længere — ellers ville en PR uden dataændringer vente for evigt på et tjek, der aldrig starter. Testet med PR #6: kun ikke-data-fil → tjek kørte, CLEAN; med datafejl → rød, BLOCKED; lukket uden merge.
  - Direkte push til `main` (noter, fabriksfiler) virker stadig via Simons admin-bypass, og GitHub logger det. **Forsøg aldrig at merge en rød PR** — med bypass kunne det lykkes.
- **F8 — admin-side og Intake (2026-12-01) — erstattet af boardet i F12 (2026-12-02, PR #20).** Siden på GitHub Pages (`docs/index.html` m.fl.), webhook-workflowet "Intake" (Header Auth `X-Admin-Key`, CORS kun fra `https://simabild.github.io`) og `INTAKE_KEY` er fjernet; Pages er slået fra. Står i Git-historikken (fx `git show a052cb8:docs/admin.js`).
  - **Til eksamen — hvorfor nøgle, selvom n8n kun kørte lokalt:** enhver hjemmeside kan få din browser til at sende en simpel POST til `localhost:15678`; CORS stopper kun, at siden *læser* svaret. En custom header kan en simpel formular ikke sende. Med boardet er problemet væk: n8n spørger selv GitHub (polling), så intet udefra kalder n8n.
- **F9 — Runner / Basic B (færdig 2026-12-02, bygget af Claude):** `.github/workflows/runner.yml` har to jobs: `agent` (Approved → Building → claude-code-action med `factory/agent/`; `timeout-minutes` på **jobbet** = `vars.AGENT_TIMEOUT_MINUTES` eller 35) og `resultat` (`needs: agent`, `if: always() && needs.agent.result != 'skipped'`) → Your QA / Waiting for you / Stuck + kommentar. Runneren bruger Claude GitHub App'ens token (`id-token: write`, ingen `github_token`), så PR'en kommer fra `claude[bot]` og udløser valideringen (en bot-PR fra `github-actions` giver `action_required`, og et `workflow_dispatch`-tjek tæller ikke på PR'en).
  - **Ændret i F12 (2026-12-02):** startes kun med `workflow_dispatch` af Samtale (én opgave ad gangen; n8n's token skal have Actions: Read and write), tidsgrænse 30 min (projektkrav), og resultat-jobbet tjekker PR'en mod planen og merger selv (se F12). Beskrivelsen ovenfor (label Approved starter runneren, 35 min) er den oprindelige.
  - Kør **ikke** også `start-agent.ps1` på et Approved-issue — så bygger to agenter samme issue. Runneren fjerner ikke `Ready for approval`; byt den ud med `Approved` i samme kald.
  - **Test 1 OK (2026-12-01):** issue #1 → `Approved` → PR #12 fra `claude[bot]`, valideringen grøn, CLEAN, Your QA. Agenten tager ca. 45 s.
  - **Test 2 OK (2026-12-02, PR #15):** grænse 1 min → agent-jobbet stoppet efter 63 s (`cancelled`), resultat-jobbet satte Stuck + kommentar på #1.
  - **Lærdom (til eksamen):** `timeout-minutes` på trinnet med claude-code-action blev ignoreret (kørte 47 s trods 15 s) — på jobniveau håndhæves den altid. Når GitHub stopper et job, kører dets resterende trin ikke, derfor sætter et separat job (`resultat`) Stuck.
  - Kendt: agenten kan nå at oprette PR'en lige før tidsgrænsen (PR #16 i test 2) → et Stuck-issue kan have en ufærdig PR. Mulig forbedring: nævn PR'en i Stuck-kommentaren.
  - Ryddet op efter testene: variablen slettet, PR #12–#16 lukket uden merge, branch `issue-1` slettet, issue #1 åben **uden label**. Repo-indstillingen "Actions må oprette PR'er" kan slås fra (app-tokenet bruges nu).
- **F12 — Factory board (færdig 2026-12-02, bygget af Claude; PR #20, #22, #23, #25).** Boardet "Pubquiz Factory" i GitHub Projects (Simons personlige konto) er admins eneste indgang. Kolonnerne er issue fieldet `Factory` (single select, field id 50743612, repo-variabel `FACTORY_FIELD_ID`) med projektets 9 tilstande. Labels er sandheden, og feltet er et spejl.
  ```
  Ideas → Refining → Ready for approval → Approved → Building → Done
               ├─ Waiting for you (Refine/agenten spørger)        ├─ Waiting for you
               └─ Stuck                                           ├─ Stuck (fejl / rød validering / > 30 min)
                                                                  └─ Your QA (PR'en afviger fra planen)
  ```
  - **Regler for admin:**
    - Opret et kort i Ideas.
    - Kommentar = svar/ret (på Waiting for you, Ready for approval og Stuck).
    - Træk Ready for approval → Approved = godkend.
    - Træk Your QA → Done = merge.
    - Alle andre træk hopper tilbage.
  - **Hjernen er n8n "Samtale"** (`SamtaleWorkflow1.json`, kører hvert minut):
    - GraphQL henter labels, Factory-feltet og de seneste 10 kommentarer.
    - Code-noden "Hvad har admin gjort?" har én funktion pr. regel.
    - Switch med tre udgange:
      - Planlæg: Sæt Refining → Refine som sub-workflow (`waitForSubWorkflow: false`).
      - Svar til agenten: Sæt Approved.
      - Byg: `workflow_dispatch` af `runner.yml` + Sæt Building, kun når intet er i Building. Det giver én opgave ad gangen.
  - **Reflekserne er Actions:**
    - `factory-board.yml`: spejler label → felt med `scripts/sync-factory-field.sh`, godkender og merger med træk, sætter forkerte træk tilbage og laver Your QA om til Done ved merge i hånden.
    - `runner.yml`: startes kun med `workflow_dispatch`, tidsgrænse 30 min.
  - **Kun admins handlinger tæller:**
    - Kort oprettet af SimAbild.
    - Kommentarer fra SimAbild uden markøren `<!-- refine-`. Markøren er nødvendig, fordi Refine også skriver som SimAbild (PAT'en).
    - Waiting for you deles af Refine og agenten. Den seneste kommentar, der ikke er admins svar, afgør det: har den `<!-- refine-spoergsmaal -->`, laves en ny plan, ellers går svaret til agenten (Approved).
  - **Automatisk merge (PR #25):** runnerens resultat-job kører valideringen fra `main` på PR'ens data og derefter `scripts/check-pr-matches-plan.js`. Den kræver:
    - planens quiz med præcis de samme værdier
    - kun `quizzes.json`/`tags.json` ændret
    - andre quizzer uændrede
    - tags = de gamle + `newTags`
    - `uiChange` "no"

    Udfaldene:
    - Match + grønt påkrævet tjek → squash-merge (branchen bevares), Done, issuet lukkes.
    - Afvigelse → Your QA + kommentar med listen. Ændres `.github/` eller `scripts/`, sættes også Flagged.
    - Rød validering → Stuck.

    **Til eksamen:** admins review sker på planen, og fabrikken beviser, at PR'en er præcis det godkendte. Det er projektets "Check the agent's work". Valideringen og sammenligningen køres fra `main`, så agenten ikke kan svække dem.
  - **Nye tags og facebook (PR #22):**
    - Refine må foreslå højst 2 nye tags i `newTags`, hver med navn og engelsk beskrivelse. De vises som "🆕 Nye tags", før du godkender, og builderen tilføjer kun dem.
    - `signUpType` har nu `facebook`.
    - Listen over tilmeldingstyper står 3 steder: Refines skemaer, prompten og valideringen.
  - **Rettelser (PR #37, 2026-12-02):** Refine kan rette en quiz, der findes i appen.
    - "Hent quizzer" henter `quizzes.json` fra main.
    - "Markér mulige dubletter" er nu en Code-node: mulig dublet = vektorlighed ≥ 0,96 **eller** nævnt ved navn (små bogstaver, uden accenter). En kort rettelse mangler dag og tags, så vektorsøgningen finder den ikke altid. Mulige dubletter får hele den nuværende quiz med som `currentData`.
    - Prompten: ved en rettelse ændres id'et aldrig (quizzens "CPR-nummer"; URL'en `/quiz/<id>` afhænger af det). Start fra `currentData`, og ændr kun det, admin retter.
    - Kommentaren viser "✏️ Rettelse" som en Nu → Efter-tabel. Agenten erstatter quizzen, når id'et findes. `check-pr-matches-plan.js` klarede allerede rettelser.
    - Testet: 18/18 enhedstests og live på test-issue #36 (lite, 11 s, kun `name` ændret).
    - **Refine fra CLI:** `n8n execute` starter fra "Når Samtale kalder" uden issue-nummer. Til test: importér en version, hvor den trigger er `disabled`, og "Testissue (manuel)" har issue-nummeret. Importér den rigtige version bagefter, og kør `publish:workflow`.
  - **priceNote (PR #23):** kun `per person` / `per team`, ellers `null`. Holdstørrelse og antal hold skrives ingen steder.
  - **Fund (til evalueringen):**
    - Googles 503 + genforsøg (noden 2× × LangChain op til 6×) brugte op mod 14 af dagens 20 kald på ét forsøg (381 s). `gemini-3.5-flash` tæller på kvoten for `gemini-3.6-flash`.
    - lite skrev ødelagt JSON (spørgsmål uden anførselstegn), og fejlgrenen tog det.
    - Når skemaet blokerer (facebook), skubber AI'en ønsket ind i `uiChange`.
    - "maks 6 hold" blev læst som antal hold, men Simon mente holdstørrelse. Tvetydigt dansk input giver en forkert plan.
    - Refine spurgte om tilmelding, selvom prompten kun tillader spørgsmål om dag, tid og modsigelser.
    - Agenten spurgte i stedet for at gætte (#19 uden plan) og fulgte svaret "lav ingen ændringer".
    - n8n kræver, at et sub-workflow er published, før det workflow, der kalder det, kan publiceres.
    - n8n's GitHub-token manglede Actions: write (403 ved første start af runneren).
    - Kort #19 faldt af boardet (efter feltet var ryddet i en test). Løsning: tilføj det igen med "+ Add item".
    - **Samtale gik i stå efter `import:workflow` + `publish:workflow`** (#27 ventede 12 min): databasen sagde "aktiv", men den kørende n8n startede ikke timeren igen. Løsning: genstart n8n efter import af et workflow med tidsplan, og tjek, at det kører (se Lokal opsætning).
    - "Find link" tog kommaet med i "…/quiz, det koster" → 404 → tom sidetekst → Refine spurgte om dag og tid, der stod på siden (PR #28).
    - Admin skrev en rettelse og trak til Approved med det samme. Kommentaren kom aldrig ud (der blev ikke trykket "Comment"), men selv hvis den var kommet ud, ville Samtale have bygget den gamle plan. PR #30 lader rettelsen vinde.
    - En Refine-kørsel startede 2 s før den rettede Refine var publiceret og brugte den gamle version. Den blev stoppet med en genstart af n8n (status "crashed"), og labelen blev sat tilbage til Waiting for you.
    - Gemini var langsom: én plan tog 9 min, de næste 25–34 s.
    - Refine fandt selv adresse, sluttid og præmie på linkene (bedre end de håndskrevne originaler), men skrev "Golles Quiz" som navn (sidens navn i stedet for barens).
    - Originalerne havde fejl: tagget `Prize` uden `prize` (Rabalder, Halvvejen). Fabrikkens regler laver ikke den fejl.
    - Simon oprettede to kort for samme quiz (#33 og #34). Fabrikken opdager det ikke.
    - Refine satte både `Drop-in` og `No sign-up`, fordi prompten krævede dem sammen. Simon: de betyder det samme → PR #35.
    - Lite som plan-model skrev `prize` på dansk ("klippekort"), selvom prompten kræver engelsk. Admin fangede det i planen, før der blev bygget.
    - Simon lukkede #34 på boardet, men lukningen kom ikke igennem under GitHubs udfald.
  - **Testet live 2026-12-02:**
    - nyt kort → Refining (3 s efter Samtales runde)
    - Stuck → kommentar → ny plan
    - spørgsmål → svar → plan uden at spørge igen
    - Ready for approval + kommentar → ny plan
    - træk → Approved → Building inden for 1 min → PR (#24)
    - Waiting for you → svar → Approved → Building → Stuck (#19)
    - 1-minuts-grænse → køen frigives

    - **automatisk merge** (#29 og #32): præcis planen + grøn validering → merget, Done, issuet lukket, branchen bevaret
    - Refines spørgsmål → Waiting for you → svar → ny plan (#27)

    Ikke testet live endnu: Your QA → træk til Done, forkert træk hopper tilbage og "rettelse vinder over godkendelsen" (kun enhedstestet, 17/17).
  - **Opgaver til evalueringen** (tid fra kort til Done, spørgsmål, Stuck, felter ens med originalen):
    - #3 → PR #17 Farfars Bodega (F6): plan på 1½ min, merget i hånden.
    - #21 → PR #24 Nordvest ølbar: 2× Stuck (503 og ødelagt JSON fra lite), 1 spørgsmål, 2 rettelser, merget i hånden.
    - #27 → PR #29 Cucaracha Bar ("Golles Quiz"): Samtale i stå 12 min, Refine 9 min, spørgsmål om dag og tid pga. link-fejlen. Fra træk til merge 2 min 20 s. 12/17 felter som originalen.
    - #31 → PR #32 Rabalder Bar: 4 min 26 s fra kort til Done, ingen spørgsmål, admin rørte kortet 2 gange. 10/17 felter som originalen (de fleste forskelle er forbedringer).
    - #33 Café Halvvejen: plan på 5 min. Admin rettede tags og navn → Stuck på Gemini 429 → skift til lite → ny plan på 33 s → admin rettede `prize` til engelsk → plan på 8 s. Venter på GitHub Actions.
  - Claude har ikke `read:project`-scope (gh-refresh gik ikke igennem) og kan derfor ikke se boardet. Bed om et skærmbillede.
- **Credential-problemet er udskudt** (Simon, 2026-12-01): på den bærbare skal Neo4j-credential vælges igen i noderne efter import, fordi credential-id'erne er forskellige på de to maskiner. Forslag til senere: flyt credentials krypteret med `n8n export:credentials --all` / `import:credentials` (virker, fordi `N8N_ENCRYPTION_KEY` er ens), uden for Git ligesom `.env`. Simon har endnu ikke fået forklaret, hvad `N8N_ENCRYPTION_KEY` bruges til — tag det op samtidig.
- **Til sidst (Simons ønske):** layout på QuizCard og detaljesiden skal matche `design/Pub Quiz CPH – app screens.html`. Detaljesiden mangler også `deal`, `prize`, `endTime`, `signUpType`.

**Beslutninger (Simon, 2026-11-30) — afviger fra guiden:**
- Kortet viser **alle tags**, ikke "maks 3 + +N". Begrundelse: der kommer ikke mange tags pr. quiz.
- Kortet viser kun **starttid** (kun én quiz har sluttid).
- Data: `priceDkk` = pris for at **deltage** (0 = gratis). Pris for et tilbud (fri bar osv.) står i `deal`-teksten, fx "Free beer 1 hour: 70 kr". ~~"No sign-up" betyder altid også "Drop-in".~~ Ændret 2026-12-02 (Simon, PR #35): tagget `No sign-up` er fjernet, og `Drop-in` dækker også "ingen tilmelding". Basement mandag starter faktisk 00:00. Kapiche er fjernet med vilje.

## Eksamenskriterier (factory-project.html v2, gennemgået 2026-12-02)

- **Basic A ✅. Basic B ✅:** én opgave ad gangen via Samtale, 30 min, spørgsmål → Waiting for you → svar → Approved. Labels = projektets 9 tilstande.
- **Advanced:**
  - "Check the agent's work" er delvist opfyldt: runneren validerer og sammenligner med planen, sætter Stuck ved rød validering og Flagged ved ændringer i `.github/` eller `scripts/`. Der findes ingen app-tests, så de køres ikke.
  - "Safe agent" ❌ (ikke lavet): **kan** laves i Actions (se Fase 1, punkt 4). Rettet 2026-12-02: den tidligere vurdering "passer ikke med arkitekturen" var forkert.
  - Neo4j/RAG er en extension, og den tæller først, når de to krav ovenfor er lavet.
- **Aflevering:**
  - arbejdende fabrik
  - arkitekturdiagram
  - spec-template
  - AI-prompten
  - **mindst 5 opgaver med issues og PR'er** (4 nu: PR #17, #24, #29, #32; #33 mangler)
  - rapport på højst 5 sider

  Afleveringsdato "mid-December" (annonceres). Mundtlig eksamen 11.–14. januar.
- **Eksamensformat (AI-agenter):** mundtlig eksamen i alle kursets emner. 10 min præsentation af projektet, 10–15 min spørgsmål og 5 min karakter og feedback. Højst 30 min.
- **Til vejledning og rapport:**
  - Projektet kræver *"a prompt you have written yourself"*. Ordlyden i `refine-prompt.md` er Claudes, mens reglerne er Simons. Spørg underviseren, eller gennemskriv prompten. Hjælp: `aflevering/prompt-regler.md` (PR #38).
  - Runneren er `runner.yml` + claude-code-action og ikke "a small program you build yourself". Begrund valget.
  - Beskriv, hvordan Claude Code er brugt til at bygge fabrikken.

## Mobile Development-eksamen (pubquiz-appen)

Appen laves i React Native (Expo). Simon skriver selv al app-kode.

**Eksamensformat:** 10 min præsentation uden forstyrrelse, 12 min samtale, 5 min votering og 3 min til ind og ud. Intern censor.

**Vedtaget for eksamen:**
- En LNN-opgave kan løses (valgfrit). LNN er en øvelseshjemmeside med live React-kode.
- Hyggesnak.
- Liste med spørgsmål.
- Bring en ven.
- Hver studerende giver en præference for rækkefølge, LNN eller ej osv.

**Jons ønsker:** ingen kommentarer i koden, og slides med kun lidt tekst (gerne overskrifter).

## Machine Learning-eksamen: decision tree (startet 2026-12-02)

ML er et separat valgfag med egen eksamen (mundtlig 5.–8. januar 2027). Det bygger på samme app, men lever i `ml/` og rører hverken appen eller fabrikken.

**Eksamenskrav (fra underviseren):** 1) beskriv kort det problem, du vil løse, 2) find et datasæt (fx fra kaggle.com), 3) forbered data, 4) træn en model, 5) evaluer modellens kvalitet.
- Ekstra: publicer modellen på en webserver. Projektet kan også vises i Colab eller en anden Python-editor.
- Mulige metoder: superviseret læring (dybt neuralt netværk, CNN, GPT-finjustering og inferens) og unsupervised læring. Andre metoder kræver godkendelse af underviseren (Jone, jone@ek.dk).
- Aflevering i Wiseflow med skærmbilleder og forklaringer af de mest interessante dele, gerne med GitHub-link. Frist annonceres.

**Beslutninger (Simon, 2026-12-02):**
- Metode: **decision tree + XGBoost** (lektion 9). Står ikke under "Mulige metoder". **Underviserens godkendelse er ikke afklaret:** Simon undersøger (2026-12-02), om metoden og det selvlavede datasæt er i orden.
- Opbygningen følger lærerens Colab `XGBoost_Bank.ipynb` (lektion 9, https://colab.research.google.com/drive/1s77DdJXTtB6QYrbtj6F3A0CzOMIuYQCJ): load CSV → `dropna` → features + `get_dummies` → `train_test_split` → `DecisionTreeClassifier(max_depth=4, min_samples_split=10)` → `classification_report` + feature importance → `XGBClassifier` → confusion matrix → forudsigelse for en ny række.
- **Clean code, ingen kommentarer i koden.** Underviseren vil ikke have kodekommentarer i det afleverede. Navne på funktioner og variabler skal forklare koden. Forklaringer hører til i notebookens markdown-celler.
- Koden er skrevet af Claude på Simons ønske. Simon skal kunne forklare hver del til eksamen.
- Python, ikke JavaScript: det er det, kurset og Colab bruger.

**Problemet:** vil en registreret bruger tage til en bestemt quiz i næste måned, ud fra logbogen indtil nu? Så kan appen anbefale de quizzer, brugeren mest sandsynligt tager til, i stedet for samme liste til alle.

**Filer i `ml/`:**
- `simulate_data.py`: læser de 17 rigtige quizzer fra `app/data/quizzes.json` og simulerer 100 brugere (ca. 60 % registrerede, seed 42), hver med en skjult type: `competitive` (League, Prize), `casual` (Drop-in, Free, No sign-up) og `budget` (Free, Deal, pris ≤ 20 kr). Først en logbog for den forløbne periode (deltagelse + rating 1–5), derefter om brugeren kommer i næste måned. Kør: `python ml/simulate_data.py` (giver altid samme data).
- `pubquiz_interactions.csv`: 918 rækker = 54 registrerede brugere × 17 quizzer, 27 % ja. Kolonner: `user_id`, `user_type`, `quiz_id`, `day`, `price_dkk`, `tag_match`, `tag_rating`, `quiz_rating`, `user_logs`, `been_before`, `attends_next_month` (target).
- `pubquiz_decision_tree.ipynb`: notebooken til Colab. Afsnit: 1 Problem → 2 Datasæt → 3 Forberedelse → Baseline → 4 Decision tree (+ tegnet træ og dybde-sammenligning) → XGBoost → 5 Evaluering (confusion matrices + tabel) → "Fandt modellen brugertyperne?" → Ekstra: top 3-anbefalinger til én bruger. Den henter CSV'en fra `https://raw.githubusercontent.com/SimAbild/pubquiz-factory/main/ml/pubquiz_interactions.csv`, så `ml/` skal være pushet først.

**Til eksamen — data leakage (vigtig lærdom):** første version regnede features ud fra "brugerens *andre* quizzer". Det afslørede svaret (`user_logs` var præcis 1 mindre på ja-rækkerne, og `quiz_rating` skiftede tilsvarende), og XGBoost fik 97 %. Løsning: features bygges kun ud fra logbogen **indtil nu**, og target er **næste måned**. `user_type` fjernes fra features (kendes ikke i en rigtig app) og bruges kun til at tjekke, om modellen fandt typerne. `user_id` og `quiz_id` fjernes også.

**Resultater (testdata, 184 rækker, `random_state=42`):**

| Model | Accuracy | Precision ja | Recall ja | F1 ja |
|---|---|---|---|---|
| Baseline: always no | 0.728 | 0.00 | 0.00 | 0.00 |
| Baseline: highest rated | 0.663 | 0.39 | 0.44 | 0.42 |
| Decision tree (dybde 4) | 0.750 | 0.54 | 0.50 | 0.52 |
| XGBoost | 0.701 | 0.44 | 0.38 | 0.41 |

- Decision tree slår begge baselines. Vigtigste features: `tag_match`, `tag_rating`, `quiz_rating`.
- **Overfitting:** træningsscoren stiger med dybden (0.76 ved dybde 4, 0.85 uden grænse), mens testscoren falder (0.75 → 0.65). Dybde 4 er bedst.
- XGBoost er dårligere end ét træ: med under 1.000 rækker overfitter boosting. Godt diskussionspunkt.
- Modellen har lært typerne uden at se `user_type`: den siger oftest ja til `budget` og næsten aldrig til `competitive`, ligesom de rigtige tal.
- *Always no* har høj accuracy uden at anbefale noget, derfor vurderes modellerne også på precision, recall og F1 for ja.

**Mundtlig (Simon, 2026-12-02):** først spørgsmål til projektet (decision tree), derefter generel viden fra hele faget.

**Generel viden: kursets 12 emner** ("mangler" = Simons markering, 2026-12-02):
1. DNN-grundbegreber: neuroner, lag, vægte, bias, forward propagation og aktiveringsfunktioner som ReLU (DNN-simulatoren, Jons DNN-guide, L1).
2. Backpropagation og træning: gradienter, learning rate, momentum, loss og nye vægte (slides med AND/XOR).
3. Hands-on DNN: logiske porte (AND, OR, XOR, NAND) i simulatoren og DNN i Python på CSV-data i Colab (L2). **Mangler.**
4. CNN-arkitektur: Conv2D, MaxPool2D, Flatten, ImageDataGenerator (L4).
5. Billedklassifikation med CNN: bogstaver og grøntsager med prætrænede modeller i Colab.
6. YOLO: træn YOLOv9/YOLOv11 på et eget datasæt i Colab.
7. Word embeddings: hvordan de virker og trænes, og deres rolle i LLM'er. Fabrikken bruger dem: Ollama `nomic-embed-text` + Neo4j (F2/F4).
8. Self-attention, transformers og nanoGPT. **nanoGPT-øvelserne mangler.**
9. Decision trees og XGBoost (L9) = projektet. Godt til eksamen: Jons Optuna-celle tuner på testdata (early stopping og valg af parametre). Det er samme slags fejl som leakage-lærdommen ovenfor.
10. K-means og Self-Organizing Maps med visualiseringer (L10). **Mangler.**
11. ONNX: eksportér en Keras-model i Colab og kør den med ONNX Runtime i Python eller Spring Boot (L9). **Mangler.**
12. RAG med notebooken fra L11, evt. LM Studio og AnythingLLM. Fabrikkens Refine er RAG.

**Næste skridt:**
1. ✅ `ml/` er pushet (Simon, 2026-12-02). Kør notebooken i Colab (Fil → Upload notesbog).
2. **Spørg underviseren, om simuleret data er i orden** (krav 2 siger "find et datasæt, fx fra Kaggle"). Notebookens afsnit 2 begrunder valget.
3. Skærmbilleder med forklaringer til Wiseflow: det tegnede træ, dybde-tabellen, confusion matrices, sammenligningstabellen og anbefalingerne.
4. Valgfrit: øg `NUMBER_OF_USERS` og se, om XGBoost så overhaler træet. Kør notebooken igen bagefter, fordi tallene ovenfor ændrer sig.
   - **Før `simulate_data.py` køres igen:** scriptet læser `app/data/quizzes.json` direkte. PR #35 fjerner tagget `No sign-up` (fjern det fra `casual`), og #33 giver 18 quizzer. Data, tal og tabellen ovenfor ændrer sig. CSV'en i repoet ændrer sig ikke af sig selv.
5. Valgfrit ekstra: publicér modellen (Flask-endpoint, eller ONNX som i emne 11), så appen kan hente anbefalinger.
6. Senere i appen: når Logbook og ratings ligger i Firebase, kan samme features regnes ud fra rigtige data i stedet for simulerede.

## Sådan hjælper du Simon

- Han er datamatikerstuderende (5. semester) og skal kunne forklare alt til eksamen. **Han skriver selv al app-kode.**
- **Fabrikken (n8n, Neo4j, scripts) bygger Claude** (Simons ønske, 2026-12-01) — det vigtige er, at det virker, og at Simon forstår det. Byg det, test det, og forklar bagefter kort og visuelt, hvad hver del gør.
- Byggetrin laves i små skridt, hvor hvert skridt kan ses (på telefonen / i n8n / i Neo4j Browser): ren FØR-blok → ren EFTER-blok → kort nummereret "Det skal du gøre"-liste → hvad han skal se. Når han har set mønstret, får han selv en lille opgave med "input → output"-eksempler (virkede for `formatTime` og `getQuizById`). `____`-udfyldning og lange tabeller forvirrede ham.
- Guide-afsnit: tabeller "Ændring / Hvorfor (til eksamen)", markering ⚙️ Opsætning vs 🔨 Du bygger selv.
- Typiske fejl: forkert placeret `}` i JSX-props, `=` i stedet for `=>`, glemt placeholder-tekst. Giv præcise linjehints.
- Svar på dansk.

## Lokal opsætning (ens på alle maskiner)

- Ny maskine: installer Docker Desktop, Node.js LTS, Git → `git clone` → kopiér `factory/.env` manuelt (aldrig i Git; skabelon `factory/.env.example`) → `powershell -ExecutionPolicy Bypass -File scripts\setup.ps1` → opret ejerkonto i n8n → `scripts\import-workflows.ps1` → opret credentials i n8n inde fra hver node ("Create new credential", så noden kobles): Gemini, Neo4j Basic Auth (`neo4j` / NEO4J_PASSWORD) og GitHub API (fine-grained token, rettigheder i guiden linje 163) → `npm ci` i `app/` → `npx expo start`.
- Før maskineskift: `scripts\export-workflows.ps1` → commit → push → `unpublish:workflow --id=SamtaleWorkflow1` (Samtale er det eneste workflow, der poller). Efter: `git pull` → `scripts\import-workflows.ps1` → vælg credentials i noderne igen (udskudt credential-problem) → `publish:workflow --id=Rf3nQzPl4nWrk001` (Refine) → `publish:workflow --id=SamtaleWorkflow1` → **`docker compose -f factory/docker-compose.yml restart n8n`** (ellers starter Samtales timer ikke altid igen) → tjek efter 1–2 min, at Samtale har kørt (Executions i n8n). Kør derefter `list:workflow --active=true`: Samtale og Refine (Intake er væk).
- Porte (kun 127.0.0.1): **n8n 15678**, **Neo4j 17474 (HTTP) / 17687 (Bolt)**. Kan overskrives i `.env`. Guiden nævner 5678/7474 — brug portene her. Neo4j Browser logger ind med Connection URL `localhost:17687` (foreslås selv via `NEO4J_server_bolt_advertised__address` i compose).
- Compose-projektnavn `pubquiz-factory`; volumes hedder `factory_*` (bevarer den bærbares data). Image-versioner er låst i `factory/docker-compose.yml`.
- Inde i Docker taler n8n med `http://ollama:11434` og `http://neo4j:7474` (ikke localhost). Ollama-model: `nomic-embed-text`.

## Arkitekturvalg (foreslå ikke at ændre dem)

- Gemini (gratis) til planlægningstrinnet i n8n. Ingen Anthropic API-nøgle i n8n.
- Claude Code kun i GitHub Actions via `CLAUDE_CODE_OAUTH_TOKEN`.
- Coding-agenten læser ikke denne fil: den køres med `factory/agent/settings.json` og får sine regler fra `factory/agent/regler.md` (se F6). Skriv aldrig agent-regler her.
- Ingen n8n-MCP forbundet — guid via screenshots.
- Kendt: "Element type is invalid" skyldes tomme `_layout`-filer. Login kun på Logbook. UI-skitse: `design/Pub Quiz CPH – app screens.html`.

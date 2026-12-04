# Pubquiz Factory — projektnoter til Claude

Eksamensprojekt i tre valgfag i ét repo: `app/` = Mobile Development, `factory/` + `scripts/` + `.github/` = AI-agenter (fabrikken), `ml/` = Machine Learning.

Simon arbejder fra både bærbar og stationær. Denne fil er handoff'en mellem sessioner: hold "Overlevering" opdateret, når noget er færdigt, eller en session slutter.

Simons generelle regler: @docs/claude/simon-guidelines.md

## Sådan arbejder vi

- Svar på dansk. Simon er visuel og lærer ved at gøre: små skridt, og noget at se på telefonen efter hvert skridt.
- **Kodemetoden (app og ML): Simon skriver funktionaliteten selv.** Styling (StyleSheet, farver, layout som designet) skal han ikke lære. Den laver Claude direkte i filerne og siger, hvilke style-navne der er klar (fx `styles.logOut`).
  1. Status-linje (fx "Login: 2.1 ✅ · 2.2 ← nu") og **hvorfor** i 2–3 linjer.
  2. **Én kodeblok i chatten: FØR-koden med hints som TODO-kommentarer** indsat præcis der, hvor koden skal stå (`// TODO 1: …`, i JSX `{/* TODO 2: … */}`). Der kommer ingen separat FØR-blok eller hint-liste, fordi det ville gentage det samme. Claude skriver **aldrig** kommentarer ind i Simons filer.
  3. Hver TODO siger konkret, hvad der skal tilføjes: hvilke metoder og komponenter, hvor de importeres fra, og syntaksen som en lille skabelon. Henvis til lignende kode, han selv har skrevet (fx "minder om handleLogIn i LoginForm.js"). Hints må ikke være vage. Simon ved som regel, hvad der skal bruges og hvornår. Det er syntaksen, han mangler. Giv ikke den færdige løsning.
  4. Simon skriver koden i filen og siger "tjek koden". Claude tjekker filen og viser så **facit** (ren EFTER-kode uden kommentarer) med en kort forklaring pr. ændring. "facit" = vis den med det samme.
  5. Forklaringer i i-have-adhd-format (pluginnet `i-have-adhd@i-have-adhd`): næste handling først, nummererede trin, status hver tur, konkret tidsestimat, ingen indledning eller floskler, højst 5 punkter pr. liste.
  - Kommandoer (`npx expo install …`) og klik i konsoller gives direkte. Kodeblokke har ingen pile, markeringer eller linjenumre. TODO-hints i opgaveblokken er den eneste undtagelse. `____`-udfyldning og lange tabeller forvirrer. Giv præcise linjehints ved typiske fejl (forkert placeret `}` i JSX-props, `=` i stedet for `=>`, glemt placeholder-tekst).
- **Hvem laver hvad (Simon, 2026-12-02):**
  - Simon skriver al app-funktionalitet. Claude guider og laver styling.
  - Claude bygger fabrikken (n8n, scripts, Actions), tester den og forklarer bagefter kort og visuelt, hvad hver del gør.
  - **AI-rapporten: Claude hjælper med at skrive den.** Udgangspunkt: `aflevering/rapport-skelet.md` (PR #38).
  - **AI-prompten:** ordlyden i `factory/prompts/refine-prompt.md` er Claudes, og projektet kræver *"a prompt you have written yourself"*, så Simon omskriver den. Hjælp: `aflevering/prompt-regler.md` (PR #38).
  - **ML-koden: Claude hjælper og forklarer, men skriver den ikke for Simon, medmindre han specifikt beder om det.** Simon skal kunne forklare hver del.
- **Rækkefølge:** fabrikken færdig → appen færdig → Machine Learning.
- **Push og merge kun på Simons ord** ("merge", "push noterne"). Noter pushes direkte på main (Simons admin-bypass). Kode går via PR. Merge aldrig en rød PR.
- Boardet: et korts kolonne kan Claude læse uden ekstra rettigheder: `gh api repos/SimAbild/pubquiz-factory/issues/<N>/issue-field-values --jq '.[] | select(.issue_field_id == 50743612) | .single_select_option.name'`. Hele boardet kræver `read:project` (se Overlevering, punkt 0). Indtil da: bed om et skærmbillede.
- Coding-agenten læser ikke denne fil (`factory/agent/settings.json` har `claudeMdExcludes`). Agentens regler står i `factory/agent/regler.md`. Skriv aldrig agent-regler her.
- **Arkitekturvalg, som ikke skal foreslås ændret:** Gemini (gratis) i n8n og ingen Anthropic-nøgle dér. Claude Code kun i GitHub Actions via `CLAUDE_CODE_OAUTH_TOKEN`. Ingen n8n-MCP.

## Eksamenskriterier

### Fælles krav: kodekommentarer

- **Ingen kommentarer i koden til Mobile Development (`app/`) og Machine Learning (`ml/`)** (underviserne vil ikke have dem). Koden skal være clean code: beskrivende navne, små funktioner med ét ansvar og ingen magiske værdier. I notebooken hører forklaringer til i markdown-cellerne.
- **Koden til AI-fabrikken** (`factory/`, `scripts/`, `.github/`, n8n Code-noder) må gerne have kommentarer, på dansk.
- Coding-agenten ændrer kun i `app/`, derfor forbyder `factory/agent/regler.md` kommentarer.

### AI-agenter: fabrikken (factory-project v2)

- **Basic A ✅:** n8n spørger boardet og sætter tilstande. AI-trinnet Refine (Gemini, egen prompt) laver planen og stiller spørgsmål som kommentar. Agenten kan startes i hånden med `scripts/start-agent.ps1 -Issue N` på branchen `issue-N`. Resultatet er en PR.
- **Basic B ✅:** n8n "Samtale" starter runneren (`runner.yml`) for ét Approved-kort ad gangen (Building). Spørgsmål → Waiting for you → svar → Approved. Fabrikken opretter PR'en. Stuck ved fejl eller over 30 min. Kun kort og kommentarer fra Simon tæller.
- **Intet merges uden review:** reviewet sker på planen. En PR merges kun automatisk, når den er præcis den godkendte plan (`scripts/check-pr-matches-plan.js`) og valideringen er grøn. Ellers går den til Your QA.
- **Advanced:**
  - "Check the agent's work" er delvist lavet: runneren validerer og sammenligner med planen, sætter Stuck ved rød validering og Flagged ved ændringer i `.github/` eller `scripts/`. **Mangler:** det rigtige resultat på selve PR'en. Der findes ingen app-tests.
  - "Safe agent" ❌: kan laves i Actions. Agenten kører i sin egen container på et lukket Docker-netværk og kan kun nå modellen. Runneren har GitHub-tokenet og laver commit, push og PR.
  - Extensions (Neo4j/RAG er lavet) tæller først, når de to krav er lavet.
- **Aflevering:**
  - Fabrikken: n8n-workflows (`factory/n8n-workflows/`) og runneren.
  - Arkitekturdiagram. Udkast: `aflevering/arkitektur.md` (PR #38).
  - Spec-template: `factory/prompts/spec-template.md`. Designet og forklaret i rapporten. **Mangler `newTags` og et eksempel på en rettelse.**
  - AI-prompten, *"written yourself"* (se "Hvem laver hvad").
  - **Mindst 5 opgaver med issues og PR'er:**

    | Opgave | PR |
    |---|---|
    | #3 Farfars Bodega | #17 |
    | #21 Nordvest ølbar | #24 |
    | #27 Cucaracha Bar ("Golles Quiz") | #29 |
    | #31 Rabalder Bar | #32 |
    | #33 Café Halvvejen | venter |
    | Rettelse: Golles Quiz → "Cucaracha Bar – Golle's Quiz" | venter |

  - Rapport på højst 5 sider: arkitektur og valg af agent og model (evner, pris, grænser), spec-template og designvalg, prompten med designvalg og et eksempel på output, implementering, evaluering (hvor det virkede, hvor det stoppede, hvor Simon greb ind), rettigheder og sikkerhed (hvad agenten må uden Simon), refleksion og videre arbejde. Begrund runneren (`runner.yml` + claude-code-action i stedet for et selvbygget program), og beskriv, hvordan Claude Code er brugt til at bygge fabrikken.
  - Repoet skal være public ✅ (afleveres som link).

### Mobile Development: appen

- Simon skriver selv al app-kode i React Native (Expo). Ingen kommentarer, clean code.
- Status: byggetrin B1–B8 er færdige (liste med QuizCard, detaljeside med navn og sted, routing, ESLint med `npm run lint` i `app/`). Det, der mangler, står i Fase 2.
- **Beslutninger, der afviger fra guiden** (så der ikke bygges forkert):
  - Kortet viser alle tags og kun starttid.
  - `priceDkk` er prisen for at deltage (0 = gratis). Pris for et tilbud står i `deal`-teksten.
  - Tagget `Drop-in` dækker også "ingen tilmelding" (tagget `No sign-up` er fjernet, PR #35).
  - Kapiche er fjernet med vilje. Basement mandag starter faktisk 00:00.
- "Element type is invalid" skyldes tomme `_layout`-filer eller en komponent importeret fra den forkerte pakke (fx `Pressable` fra `'react'`). Indhold bag headeren på iOS 26 (Liquid Glass): `screenOptions={{ headerTransparent: false }}` på hver `Stack` (sat i `_layout.js` og `logbook/_layout.js`). Design: `design/Pub Quiz CPH – app screens.html`.

### Machine Learning: decision tree

- **Underviserens krav:** 1) beskriv problemet, 2) find et datasæt (fx fra Kaggle), 3) forbered data, 4) træn en model, 5) evaluer modellens kvalitet. Ekstra: publicér modellen på en webserver. Aflevering i Wiseflow med skærmbilleder og forklaringer af de mest interessante dele, gerne med GitHub-link. Metoder ud over listen (DNN, CNN, GPT, unsupervised) kræver underviserens godkendelse.
- **Metoden skal efterligne Jons Colab `XGBoost_Bank.ipynb`** (lektion 9, https://colab.research.google.com/drive/1s77DdJXTtB6QYrbtj6F3A0CzOMIuYQCJ):
  load CSV → `dropna` → features + `get_dummies` → `train_test_split(test_size=0.2, random_state=42)` → `DecisionTreeClassifier(max_depth=4, min_samples_split=10)` → `classification_report` + feature importance → `XGBClassifier(objective="binary:logistic", n_estimators=100, learning_rate=0.1, max_depth=4)` → confusion matrix → forudsigelse.
  Ændringer følger samme trin og kald. Ekstra afsnit kommer kun oven på. Python i Colab.
- **Problemet (Simon):** ud fra brugerens logbog indtil nu (quizzer + rating 1–5): tager brugeren til en bestemt quiz i næste måned? Så kan appen anbefale de quizzer, hver bruger mest sandsynligt tager til, i stedet for samme liste til alle.
- **Hvorfor decision tree (Simon):**
  - Dataene er en tabel med få, forståelige features: tag-match, brugerens rating af quizzer med samme tags, quizzens gennemsnitsrating, pris, ugedag og "været der før".
  - Målet er ja/nej, altså klassifikation ligesom bankkunde-eksemplet fra lektion 9.
  - Træet kan tegnes, så Simon kan vise og forklare, hvilke spørgsmål modellen stiller.
- **Datasættet:**
  - Quizzerne er rigtige (`app/data/quizzes.json`). Brugerne og logbøgerne er simulerede: 100 brugere med typerne konkurrence, hygge og budget, ca. 900 rækker.
  - Afleveringen skal sige tydeligt, at dataene er simulerede, hvilke regler scriptet bruger, og at næste skridt er rigtige brugerdata, når appen har brugere.
  - **Regel mod data leakage:** features bygges kun ud fra logbogen indtil nu, og target er næste måned. `user_type`, `user_id` og `quiz_id` er ikke features. `user_type` bruges kun til at tjekke, om modellen fandt typerne.
  - **Rigtige data (underviserens råd):** 15 personer rater hver 5 quizzer = 75 rækker (person · quiz · rating 1–5). Det er i den lave ende, men løfter projektet, så Simon skaffer dem. Det nuværende target `attends_next_month` kræver en "næste måned", som ratings ikke har. Simon vurderer og retter selv target og features.
- **Ikke afklaret med underviseren:** om metoden (decision tree/XGBoost) er godkendt, selvom den ikke står på listen.
- **Filer i `ml/`:**
  - `simulate_data.py`: læser quizzerne og laver datasættet (`python ml/simulate_data.py`, seed 42, giver altid samme data).
  - `pubquiz_interactions.csv`: datasættet (918 rækker, target `attends_next_month`).
  - `pubquiz_decision_tree.ipynb`: notebooken til Colab. Den henter CSV'en fra `https://raw.githubusercontent.com/SimAbild/pubquiz-factory/main/ml/pubquiz_interactions.csv`.
- Status: decision tree (dybde 4) slår begge baselines. XGBoost er dårligere, fordi der er for få rækker.

## Overlevering

Seneste session: 2026-12-02 sen aften, stationær. PR #35 er merget, og Neo4j er synket (17 Quiz, 46 HAS_TAG). #33 står i Ready for approval. PR #39 (Firestore-regler) er merget. Åbne PR'er: #37 (grøn), #38 (på pause) og #40 (login, Fase 2).

**0. Start af sessionen**
- Tjek, at Docker kører (`docker compose -f factory/docker-compose.yml ps`), og at Samtale har kørt inden for det seneste minut (Executions i n8n). Ellers `docker compose -f factory/docker-compose.yml restart n8n`.
- **Giv Claude adgang til hele boardet:** Simon kører `! gh auth refresh -h github.com -s read:project` og logger ind i browseren. Et tidligere forsøg gik ikke igennem. Tjek: `gh project list --owner SimAbild` viser "Pubquiz Factory", og `gh project item-list <nr> --owner SimAbild` viser kortene. Virker det, fjernes "bed om et skærmbillede" under "Sådan arbejder vi".

**Fase 1: gør fabrikken færdig**
1. **Opgave 5 og 6:**
   1. **Opgave 5:** Simon trækker #33 Café Halvvejen fra Ready for approval til Approved → Building inden for ca. 1 min → automatisk merge → Done → kør "Neo4j – synk quizzer".
   2. "merge" PR #37 (Refine kan rette en quiz) → importér Refine → `publish:workflow --id=Rf3nQzPl4nWrk001` → `docker compose -f factory/docker-compose.yml restart n8n` → tjek under Executions i n8n, at Samtale har kørt inden for det seneste minut.
   3. **Opgave 6:** Simon opretter kortet "Ret navnet på Golles Quiz til Cucaracha Bar – Golle's Quiz". Forventet: "✏️ Rettelse" med kun `name` ændret og samme id (`golles-quiz-cucaracha`) → træk til Approved → automatisk merge.
2. **Plan-modellen tilbage til flash** efter kl. 09, når Gemini-kvoten er nulstillet. n8n kører nu `gemini-3.5-flash-lite` i noden "Gemini (plan)", mens repoet har `gemini-3.5-flash`. Importen i 1.2 tager repoets version. Før kl. 09 sættes noden til lite efter importen.
3. **Opdatér spec-templaten** med `newTags` og et eksempel på en rettelse.
4. **Vis resultatet af tjekket på PR'en** (validering + sammenligning med planen), ikke kun på issuet.
5. **Safe agent:** Simon beslutter, om den bygges eller begrundes i rapporten.
6. **F10 + F11, "Synk quizzer" i n8n efter merge:** synker quizzerne til både Neo4j (så RAG kender den nye quiz) og Firestore-samlingen `quizzes` (så appen viser den uden en ny app-version). Det skal køre i n8n, fordi GitHub Actions ikke kan nå den lokale Neo4j. I dag køres "Neo4j – synk quizzer" i hånden. Synken sletter ikke tags uden quizzer: tagget "No sign-up" ligger tilbage uden forbindelser (harmløst, Refine bruger `tags.json`), så slet dem samtidig. `firestore.rules` skal have en regel for `quizzes`: alle må læse, ingen klient må skrive (n8n skriver med en service account).
   - **Beskyt Firebase mod agenten:** runneren sætter Flagged, når en PR rører `app/firestore.rules` eller `app/firebase.json`, ligesom ved `.github/` og `scripts/`. Agenten får aldrig Firebase-nøgler. Brug det i rapportens afsnit om rettigheder og sikkerhed.
7. **AI-afleveringen** (PR #38): diagrammet → Claude hjælper med at skrive rapporten → Simon omskriver prompten → Claude kører testopgaverne igen.

**Fase 2: gør appen færdig** (Simon koder, Claude guider)
- Tomme skærme (`PlaceholderScreen`): Calendar, Map og Logbook (`index`, `new`, `[entryId]`). `LoginForm.js` er tom. Login er kun på Logbook.
- Detaljesiden mangler `deal`, `prize`, `endTime` og `signUpType`, med designets to varianter (SMS sign-up og book online).
- **Reviews** (knappen "Reviews" på detaljesiden): samler alle brugeres ratings af quizzen med gennemsnit, antal og de valgfrie reviews (hold, dato, stjerner, tekst). Ratingen skrives i "Log a quiz" ("Your rating counts towards the quiz's average"). "Write a review" åbner "Log a quiz" med quizzen valgt, så en rating altid hører til et besøg i logbogen. Gennemsnittet vises også på detaljesiden, listen og kalenderen. Firebase: ratings og reviews skal kunne læses af alle, mens resten af logbogen er privat. Det er de samme ratings, ML-modellen bygger på.
- Skærmen "All – tag explanation".
- Layout på QuizCard og detaljesiden som designet.
- **Firebase** (projektet `pubquiz-factory`, web-appen findes):
  - **Datamodellen:** `users/{uid}/entries/{entryId}` (privat: quizId, quizName, date, placement, teamName, rating, review) og `ratings/{entryId}` (alle kan læse: quizId, userId, teamName, date, rating, review). Samme id. "Log a quiz" gemmer begge med `writeBatch`. "Name your own" (`quizId: null`) gemmes kun i logbogen. Alle felter skal altid være med (`null`, når de er tomme), og rating er et heltal 1–5. Appen regner gennemsnittet ud fra alle ratings.
  - **Reglerne:** `app/firestore.rules` er deployet (PR #39). Deploy: `npx -y firebase-tools@15.32.1 deploy --only firestore:rules` i `app/`. Emulatoren kræver Java 21 med firebase-tools 15 (maskinen har 17, så `firebase-tools@13.35.1` virker).
  - **Trinene** (Simon koder): 2) login ✅ (LoginForm: log ind, opret konto og log ud; `src/services/firebase.js` med AsyncStorage-persistens; config i `app/.env.local`) → 3) "Log a quiz" gemmer → 4) Logbook-listen og tallene → 5) siden for det enkelte besøg → 6) Reviews og gennemsnittet → 7) fotos. Firebase Storage kræver Blaze-planen, så fotos besluttes til sidst.
  - Appen læser quizzerne fra Firestore `quizzes`, når F10 er lavet (Fase 1, punkt 6).
- **Suggest-knap på Logbook** (ML-anbefalingen i appen): designet er klar (Logbook entries + de fire skærme "Suggest – …"). Arket viser én quiz, brugeren ikke har logget, med "% match", "See quiz" og "Another one", plus tilstandene for få quizzer, henter og fejl. Bygges efter logbogen i Firebase, fordi den kræver brugerens quizzer og ratings. Hvordan modellen når appen, står i Fase 3.
- Når kortet eller detaljesiden ændres: opdatér blokken "Det viser appen i dag" i `refine-prompt.md`, ellers skriver Refine forkerte acceptkriterier.
- **Åbent:** agenten må ændre app-kode, når planens `uiChange` ikke er "no". Det støder sammen med "Simon skriver selv al app-kode". Beslut det, før en UI-opgave går gennem fabrikken.

**Fase 3: Machine Learning** (Claude hjælper, men skriver ikke koden, medmindre Simon specifikt beder om det)
1. Kør notebooken i Colab (Fil → Upload notesbog).
2. Saml de rigtige ratings (15 personer × 5 quizzer). Spørg underviseren, om metoden er godkendt.
3. Skærmbilleder med forklaringer til Wiseflow: det tegnede træ, dybde-sammenligningen, confusion matrices, sammenligningstabellen og anbefalingerne.
4. Valgfrit: flere brugere (`NUMBER_OF_USERS`). Før `simulate_data.py` køres igen: PR #35 har fjernet tagget `No sign-up`, så fjern det fra `casual`. Husk også, at #33 giver 18 quizzer. Tallene ændrer sig.
5. Få anbefalingerne ud til Suggest-knappen. Ikke besluttet: publicér modellen på en webserver (ML-ekstraopgaven), eller kør træet i appen.

**Åbne beslutninger (Simon)**
- Ollama som reserve, når Gemini-kvoten er brugt.
- Håndhæv Refines spørgsmålsregel (kun dag, tid og modsigelser) i kode i stedet for i prompten.
- Overlappende tags: `Book online` og `Online sign-up`.
- To kort om samme quiz opdages ikke.
- Når et link ikke kan hentes, ser hverken admin eller Gemini det.
- "Kun hver 2. tirsdag" (Nordvest) og holdstørrelse kan appen ikke vise.
- Test-issue #19 (Stuck) og #1 (uden label): luk eller slet?
- `npx expo install --check` foreslår opdateringer (eget commit). Kør aldrig `npm audit fix --force`.

**Simons huskeliste**
- Fjern valgmuligheden `Questions for you` i Factory-feltet (Settings → Planning → Issue fields → Factory).
- Slet workflowet "Intake" og credentialen "Intake-nøgle" i n8n **før** næste `export-workflows.ps1`.
- Fjern `INTAKE_KEY` fra `factory/.env`.

**Maskineskift (bærbar ↔ stationær)**
- **Ny maskine:** installer Docker Desktop, Node.js LTS og Git → `git clone` → kopiér `factory/.env` manuelt (aldrig i Git; skabelon `factory/.env.example`) → `powershell -ExecutionPolicy Bypass -File scripts\setup.ps1` → opret ejerkonto i n8n → `scripts\import-workflows.ps1` → opret credentials inde fra hver node ("Create new credential"): Gemini, Neo4j Basic Auth (`neo4j` / NEO4J_PASSWORD) og GitHub API (fine-grained token, rettigheder i guiden linje 163, inkl. Actions: Read and write) → kopiér `app/.env.local` manuelt (Firebase-config, aldrig i Git) → `npm ci` i `app/` → `npx expo start` → ADHD-pluginnet: `claude plugin marketplace add ayghri/i-have-adhd` → `claude plugin install i-have-adhd@i-have-adhd` → Firebase til Claude: `claude plugin marketplace add firebase/agent-skills` → `claude plugin install firebase@firebase` → `npx -y firebase-tools@15.32.1 login` i et eget PowerShell-vindue (spørgsmålene kan ikke besvares via `!`).
- **Før skift:** `scripts\export-workflows.ps1` → commit → push → `unpublish:workflow --id=SamtaleWorkflow1` (Samtale er det eneste workflow, der poller, og må kun køre på én maskine).
- **Efter skift:** `git pull` → `npm ci` i `app/` → `scripts\import-workflows.ps1` → vælg credentials i noderne igen ("Neo4j – synk quizzer": Neo4j; "Refine": Neo4j, Gemini og GitHub; "Samtale": GitHub i "Hent åbne issues", "Start runneren" og de tre "Sæt …"-noder) → `publish:workflow --id=Rf3nQzPl4nWrk001` (Refine **først**) → `publish:workflow --id=SamtaleWorkflow1` → `docker compose -f factory/docker-compose.yml restart n8n` → tjek efter 1–2 min under Executions, at Samtale har kørt → kør "Neo4j – synk quizzer" én gang.
- `import:workflow` afpublicerer, og n8n starter ikke altid Samtales timer igen uden genstart. `list:workflow --active=true` viser kun databasen, ikke om timeren kører.
- Porte (kun 127.0.0.1): n8n **15678**, Neo4j **17474** (HTTP) / **17687** (Bolt). Compose-projektnavnet er `pubquiz-factory`, og volumes hedder `factory_*`.
- Credentials skal vælges igen efter import, fordi id'erne er forskellige på de to maskiner (udskudt). Forslag: flyt dem krypteret med `n8n export:credentials` / `import:credentials`. Forklar Simon, hvad `N8N_ENCRYPTION_KEY` bruges til, samtidig.

**Detaljer om fabrikkens opbygning, tests, fund og målinger** (fx CLI-kommandoer til n8n, testtricket for Refine, F4-målingerne og fundene til evalueringen): `git show 46d6266:CLAUDE.md` og `aflevering/rapport-skelet.md` (PR #38).

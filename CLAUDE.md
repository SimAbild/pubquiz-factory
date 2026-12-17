# Pubquiz Factory — projektnoter til Claude

Eksamensprojekt i tre valgfag i ét repo: `app/` = Mobile Development, `factory/` + `factory/scripts/` + `.github/` = AI-agenter (fabrikken), `ml/` = Machine Learning.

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
  - **Undtagelse (Simon, 2026-12-04):** Claude skrev resten af Fase 2 (styling og funktionalitet, branchen `mobile-fase-2`) og gennemgår den med Simon, så han kan forklare hver fil. Finpudsningen (PR #43: fotos, farvede bokse, swipe-sletning) skrev Claude også efter Simons valg. Nye app-opgaver følger kodemetoden igen, medmindre Simon siger andet.
  - Claude bygger fabrikken (n8n, scripts, Actions), tester den og forklarer bagefter kort og visuelt, hvad hver del gør.
  - **AI-rapporten: Claude hjælper med at skrive den.** Udgangspunkt: `factory/aflevering/rapport-skelet.md` (PR #38).
  - **AI-prompten:** ordlyden i `factory/prompts/refine-prompt.md` er Claudes, og projektet kræver *"a prompt you have written yourself"*, så Simon omskriver den. Hjælp: `factory/aflevering/prompt-regler.md` (PR #38). **Ændret (Simon, 2026-12-14):** vi antager, at AI gerne må formulere prompten. Claude må derfor rette den, og den skal ikke omskrives. Valgene er Simons, og han skal kunne forklare dem. Bekræftet af underviseren 16/12.
  - **ML-koden: Claude hjælper og forklarer, men skriver den ikke for Simon, medmindre han specifikt beder om det.** Simon skal kunne forklare hver del.
  - **Undtagelse (Simon, 2026-12-13):** frem til afleveringen 2026-12-18 må Claude skrive app- og ML-koden. Simon lærer den før mundtlig (11.–14. januar). Refine-prompten skriver Simon stadig selv.
- **Rækkefølge:** fabrikken færdig → appen færdig → Machine Learning.
- **Push og merge kun på Simons ord** ("merge", "push noterne"). Noter pushes direkte på main (Simons admin-bypass). Kode går via PR. Merge aldrig en rød PR.
- Boardet: et korts kolonne kan Claude læse uden ekstra rettigheder: `gh api repos/SimAbild/pubquiz-factory/issues/<N>/issue-field-values --jq '.[] | select(.issue_field_id == 50743612) | .single_select_option.name'`. Hele boardet kræver `read:project` (se Overlevering, punkt 0). Indtil da: bed om et skærmbillede.
- Coding-agenten læser ikke denne fil (`factory/agent/settings.json` har `claudeMdExcludes`). Agentens regler står i `factory/agent/regler.md`. Skriv aldrig agent-regler her.
- **Arkitekturvalg, som ikke skal foreslås ændret:** Gemini (gratis) i n8n og ingen Anthropic-nøgle dér. Claude Code kun i GitHub Actions via `CLAUDE_CODE_OAUTH_TOKEN`. Ingen n8n-MCP.

## Eksamenskriterier

### Fælles krav: kodekommentarer

- **Ingen kommentarer i koden til Mobile Development (`app/`) og Machine Learning (`ml/`)** (underviserne vil ikke have dem). Koden skal være clean code: beskrivende navne, små funktioner med ét ansvar og ingen magiske værdier. I notebooken hører forklaringer til i markdown-cellerne.
- **Koden til AI-fabrikken** (`factory/`, `factory/scripts/`, `.github/`, n8n Code-noder) må gerne have kommentarer, på dansk.
- Coding-agenten ændrer kun i `app/`, derfor forbyder `factory/agent/regler.md` kommentarer.

### AI-agenter: fabrikken (factory-project v2)

- **Basic A ✅:** n8n spørger boardet og sætter tilstande. AI-trinnet Refine (Gemini, egen prompt) laver planen og stiller spørgsmål som kommentar. Agenten kan startes i hånden med `factory/scripts/start-agent.ps1 -Issue N` på branchen `issue-N`. Resultatet er en PR.
- **Basic B ✅:** n8n "Flyt kort" starter runneren (`runner.yml`) for ét Approved-kort ad gangen (Building). Spørgsmål → Waiting for you → svar → Approved. Fabrikken opretter PR'en. Stuck ved fejl eller over 30 min. Kun kort og kommentarer fra Simon tæller.
- **Intet merges uden review** (Simon, 2026-12-14: auto-merge slået fra): alle PR'er går til Your QA og merges, når Simon trækker kortet til Done. Runneren kører validering, app-tests og sammenligning med planen og skriver resultatet på PR'en (PR #47).
- **Advanced:**
  - "Check the agent's work" er delvist lavet: runneren validerer og sammenligner med planen, sætter Stuck ved rød validering og Flagged ved ændringer i `.github/` eller `factory/scripts/`. **Mangler:** det rigtige resultat på selve PR'en. Der findes ingen app-tests.
  - "Safe agent" ❌: kan laves i Actions. Agenten kører i sin egen container på et lukket Docker-netværk og kan kun nå modellen. Runneren har GitHub-tokenet og laver commit, push og PR.
  - Extensions (Neo4j/RAG er lavet) tæller først, når de to krav er lavet.
- **Aflevering:**
  - Fabrikken: n8n-workflows (`factory/n8n-workflows/`) og runneren.
  - Arkitekturdiagram. Udkast: `factory/aflevering/arkitektur.md` (PR #38).
  - Spec-template: `factory/prompts/spec-template.md`. Designet og forklaret i rapporten. **Mangler `newTags` og et eksempel på en rettelse.**
  - AI-prompten, *"written yourself"* (se "Hvem laver hvad").
  - **Mindst 5 opgaver med issues og PR'er:**

    | Opgave | PR |
    |---|---|
    | #3 Farfars Bodega | #17 |
    | #21 Nordvest ølbar | #24 |
    | #27 Cucaracha Bar ("Golles Quiz") | #29 |
    | #31 Rabalder Bar | #32 |
    | #33 Café Halvvejen | #48 |
    | #50 Rettelse: Golles Quiz → "Cucaracha Bar – Golle's Quiz" | #51 |

  - Rapport på højst 5 sider: arkitektur og valg af agent og model (evner, pris, grænser), spec-template og designvalg, prompten med designvalg og et eksempel på output, implementering, evaluering (hvor det virkede, hvor det stoppede, hvor Simon greb ind), rettigheder og sikkerhed (hvad agenten må uden Simon), refleksion og videre arbejde. Begrund runneren (`runner.yml` + claude-code-action i stedet for et selvbygget program), og beskriv, hvordan Claude Code er brugt til at bygge fabrikken.
  - Repoet skal være public ✅ (afleveres som link).

### Mobile Development: appen

- React Native (Expo SDK 58). Ingen kommentarer, clean code. Hvem der skriver koden: se "Hvem laver hvad".
- Status: alle skærme fra designet er bygget og ryddet op med clean code-skills (PR #41). Det, der mangler, står i Fase 2.
- **Opbygningen i `app/src/`** (kortet og reglerne: `app/src/README.md`; ESLint håndhæver import-retningen og `max-params: 3`). Flowet går altid nedad: skærm → dele → hooks → logic og api.
  - `app/` = kun adresser (filnavnet er URL'en): `_layout`-filer og rutefiler på én linje, der peger på en skærm.
  - `features/<del>/` (`quizzes`, `logbook`, `account`) og `shared/` har de mapper, de har brug for (som Bulletproof React): `ui/` tegner (skærme og komponenter), `hooks/` husker (`use…`), `logic/` regner (rene funktioner og konstanter), og `api/` taler med omverdenen (`…Service.js`).
  - `api/…Service.js` er **det eneste lag, der importerer Firebase**, billedvælgeren og kort-apps. En skærm må bruge alle dele. Under skærmene går afhængigheder kun logbook → quizzes/account, og `shared/` bruger aldrig `features/`.
  - **Filfordeling (Simons facit):** filnavnet er `<emne><Ansvar>`, fx `quizCatalog` (hvilke), `quizSchedule` (hvornår), `quizTags` (mærker), `quizFormatting` (tekst). Ingen `…Rules`, `…Helpers` eller `…Utils`.
  - Navne: `…Screen` = skærm, `use…` = hook, `handle…` = kører ved tryk, `on…` = prop, der modtager en funktion, `is…`/`has…` = sand/falsk, `listenTo…` = Firestore-lytter, `build…` = laver et objekt, `save…` = gemmer. Ordet er **log** (Firestore-stien hedder stadig `entries`).
- **Beslutninger, der afviger fra guiden eller designet** (så der ikke bygges forkert):
  - Kortet viser alle tags og kun starttid.
  - **Log a quiz** (Simon, 2026-12-04): når en quiz er valgt, vælges datoen med knapper for de seneste 8 gange, quizzen har kørt (`RECENT_QUIZ_DATES_SHOWN`), og den nyeste er valgt fra start. "Name your own" beholder datovælgeren. Log a quiz ligger i rod-stakken (`app/log-quiz.js`), ikke i Logbook-fanen.
  - Map har ‹ › i toppen til at skifte dag. Pins findes kun for quizzer med `latitude`/`longitude` i `quizzes.json`. Alle 17 quizzer har adresse (fra Google Maps) og pin.
  - **Quiz page-knappen** (Simon, 2026-12-04) hedder "Quiz page" på alle quizzer og åbner `quizUrl`, dvs. quizsektionen på stedets egen hjemmeside (forsiden, hvis der ingen quizside er). Brugeren tilmelder sig selv dér. Den sender aldrig direkte til et bookingsystem (`signUpUrl` bruges ikke i appen). Alle 17 quizzer har `quizUrl`. Har siden intet anker ved quizzen, bruges et tekstanker (`#:~:text=…`), som hos Nordvest ølbar og Basement (`barkoncernen.dk/basement`). Knappen vises kun, når `quizUrl` findes.
  - "Sign up by SMS" kan ikke ringe op, fordi telefonnummeret ikke står i dataene. Detaljesiden viser beskrivelsen af tilmeldingen.
  - Suggest bruger en midlertidig regel (tag-match ud fra brugerens ratings) i `features/logbook/logic/suggestionMatching.js`. Byttepunktet til ML-modellen er `features/logbook/api/suggestionService.js` (`fetchSuggestion` er allerede async).
  - Besøgskortene i Logbook viser ikke antal fotos (det ville kræve et Storage-opslag pr. besøg).
  - **Fotos** (Simon, 2026-12-04): "Add photos" giver valget kamera eller bibliotek, både i Log a quiz og på en gemt log. I Log a quiz vises fotoene som forhåndsvisning med et rundt kryds, der fjerner dem. De uploades til loggens mappe, før loggen gemmes (id'et oprettes først). Tryk på et foto viser det i fuld skærm.
  - **Swipe til venstre** på en log eller sit eget review viser "Yes, delete"-boksen. Begge sletter **hele loggen**: log, rating, review og fotos (Simon).
  - Boksene på quizdetaljesiden har samme farve som deres tag (Price grøn ved gratis, Deal, Prizes, Sign-up efter tilmeldingstypen).
  - `priceDkk` er prisen for at deltage (0 = gratis). Pris for et tilbud står i `deal`-teksten. `deal` og `prize` er de præcise detaljer fra stedets egen side (hvad man får, hvor længe og for hvor meget), fordi detaljesiden viser dem, som de står. Quizdataene passer med stedernes sider (PR #42).
  - Tagget `Drop-in` dækker også "ingen tilmelding" (tagget `No sign-up` er fjernet, PR #35).
  - Kapiche er fjernet med vilje. Basement mandag starter faktisk 00:00.
- "Element type is invalid" skyldes tomme `_layout`-filer eller en komponent importeret fra den forkerte pakke (fx `Pressable` fra `'react'`). Billeder skal have bredde og højde i pixels (se `getPhotoSize` i `PhotoGrid`). Med procentbredde og `aspectRatio` vises de ikke på iPhone. Indhold bag headeren på iOS 26 (Liquid Glass): `headerTransparent: false` på hver `Stack` (står i `STACK_SCREEN_OPTIONS` i `constants/navigation.js`). Design: `app/design/Pub Quiz CPH – app screens.html`.

### Machine Learning: decision tree

- **Underviserens krav:** 1) beskriv problemet, 2) find et datasæt (fx fra Kaggle), 3) forbered data, 4) træn en model, 5) evaluer modellens kvalitet. Ekstra: publicér modellen på en webserver. Aflevering i Wiseflow med skærmbilleder og forklaringer af de mest interessante dele, gerne med GitHub-link. Metoder ud over listen (DNN, CNN, GPT, unsupervised) kræver underviserens godkendelse.
- **Metoden skal efterligne Jons Colab `XGBoost_Bank.ipynb`** (lektion 9, https://colab.research.google.com/drive/1s77DdJXTtB6QYrbtj6F3A0CzOMIuYQCJ):
  load CSV → `dropna` → features + `get_dummies` → `train_test_split(test_size=0.2, random_state=42)` → `DecisionTreeClassifier(max_depth=4, min_samples_split=10)` → `classification_report` + feature importance → `XGBClassifier(objective="binary:logistic", n_estimators=100, learning_rate=0.1, max_depth=4)` → confusion matrix → forudsigelse.
  Ændringer følger samme trin og kald. Ekstra afsnit kommer kun oven på. Python i Colab.
- **Problemet (Simon, 2026-12-13):** Suggest-knappen skal anbefale en quiz. Målet er derfor `likes_quiz` (rating 4–5) ud fra brugerens logbog.
- **Hvorfor decision tree (Simon):**
  - Dataene er en tabel med få, forståelige features: tag-match, brugerens rating af quizzer med samme tags, pris og ugedag.
  - Målet er ja/nej, altså klassifikation ligesom bankkunde-eksemplet fra lektion 9.
  - Træet kan tegnes, så Simon kan vise og forklare, hvilke spørgsmål modellen stiller.
- **Barebones (Simon, 2026-12-14):** kun det, eksamen kræver. Ingen simulerede data, baselines eller ekstra afsnit.
- **Data:** `ml/ratings.csv` (15 personer × 5 quizzer, senere 35 personer og 164 ratings) + `app/data/quizzes.json`. `ml/users.csv` (spørgeskemasvaret "hvad trækker mest") bruges kun i notebookens feature-test.
- **Features (Simon, 2026-12-17):** `price_dkk`, `tag_match`, `tag_rating`, `quiz_avg_rating`, `day`. Spørgeskemasvaret `has_wanted_tag` er fjernet (appen kender det ikke, og testen viste intet bidrag). Kollaborativ filtrering ("lignende personer") er fravalgt (ikke på underviserens metodeliste).
- **Notebook:** `ml/quiz_recommendation.ipynb` (alt i én fil, følger Jons `XGBoost_Bank.ipynb`). Én rating = én række, features fra personens øvrige ratings. Delt på rækker med Jons `train_test_split`. `quiz_avg_rating` regnes efter delingen og kun af træningsrækkerne (ellers datalæk). Afsnit 7-9: kontrol med hele personer holdt ude, "Hvad Suggest gør" (topvalg) og konklusion.
- Resultat (35 personer): træ og XGBoost 76 % på 33 testrækker, men 64 % og 61 %, når hele personer holdes ude (gæt-hyppigste 54 %). Topvalg: modellen 52 %, højeste quizgennemsnit 59 %, tilfældig 44 %. Aflevering: `ml/aflevering/ml.docx` (Word er kilden) og `ml/aflevering/ML-Aflevering.pdf` (eksporteret fra Word, laves igen ved ændringer). Webserver: `ml/api/` på Google Cloud Run (`deploy.ps1`), koblet på appens Suggest-knap. **Genoptræning:** appen kalder `POST /retrain` (Firebase-login) efter en gemt log, serveren træner på alle ratings i Firestore og beholder kun modellen, hvis den slår at gætte det hyppigste. `GET /model` viser status.

## Overlevering

Seneste session: 2026-12-17. **Fabrikken ✅ og ML ✅** (Simon, 17/12: begge færdige, kun hans egne rettelser tilbage). ML: Word (17 afsnit) og PDF (24 sider) er merget (PR #81), notebooken har kun titler. Notebooken gentager stadig XGBoost-træningen i afsnit 5 og 6 (Simon valgte at lade den stå). Alle 6 opgaver er merget (PR #17, #24, #29, #32, #48, #51). Appens koderettelser er merget (PR #55–#57).

### I morgen tidlig (onsdag 2026-12-16): start her

1. **Vejledningen er holdt ✅:** hvert punkt afleveres for sig (se nedenfor). AI må gerne have formuleret prompten (bekræftet).
2. **AI Agenter, upload i Wiseflow:** de fem PDF'er og teksten i `factory/aflevering/ai-agenter/`.
3. **Mobile, det sidste praktiske:** telefontest (`npx expo start -c` i `app/`), skærmbilleder i `app/aflevering/billeder/mobile/`, `app/aflevering/mobile.md`. Ca. 60 min.
4. **ML:** Simon læser `ml/ml.md`, tjekker formatkravet i Wiseflow, uploader. Spørgeskemaet har svarfrist i dag kl. 18. Ca. 30 min.
5. **Forståelse:** Simon læser `docs/claude/fabrikken-under-motorhjelmen.html` (start med flowet og tilstandene, åbn nodekortene ét ad gangen) og svarer på "Prøv selv"-spørgsmålene. Derefter "lektion 3" i `docs/claude/roede-traad/`.

16/12: Rettet i rapporten (PDF lavet igen) og `arkitektur.md`: Claude Code, ikke runneren, opretter PR'en, og auto-merge er væk fra diagrammerne. `fabrikken-under-motorhjelmen.html` afsnit 1 har fået en klik-gennem-visning i 7 trin. Skillen Visualize (github.com/Aaryan1524/Visualize) ligger i `~/.claude/skills/visualize` på denne maskine.

**Afleveringsformat AI Agenter (underviseren, 16/12):** hvert punkt afleveres for sig. Filerne ligger i `factory/aflevering/ai-agenter/` (5 PDF'er og Wiseflow-teksten; fabrikken afleveres som repo-linket, ingen zip-filer). Rapporten er 5 sider uden bilag; originalen er Word-filen `factory/aflevering/pubquiz-ai-rapport.docx`. Template, prompt og opgaver er nu egne PDF'er. Ændres en kildefil, skal PDF'en laves igen. `README.md` i roden har en sektion pr. fag med links, og rapporten linker til den. Diagrammerne står kun i `factory/aflevering/arkitekturdiagram.html` / `2-arkitekturdiagram.pdf`.

AI Agenter er på main (PR #58, 16/12): `factory/aflevering/ai-agenter/` med Wiseflow-teksten. Ikke committet: `app/aflevering/mobile.html` og `app/aflevering/billeder/mobile/` (mobile mangler telefontest).

**Aflevering fredag 2026-12-18 kl. 12** (mål: kl. 10). **Rækkefølge (Simon, 14/12):**

| Dag | Hvad |
|---|---|
| Tir 15 | **Alt det praktiske.** Gjort: Mobile-kode (PR #55–#57), AI-rapportens udkast og reader-test, omdøbning til Flyt kort. Resten flyttet til ons 16 (se ovenfor) |
| Ons 16, tor 17, fre 18 morgen | **Forståelse:** Simon skal kunne forklare, hvad der er lavet, og den røde tråd i alle tre fag. Onsdag er der også vejledning i AI Agenter |

- **Mobile (start her):** koden er merget (PR #55–#57: fejlbeskeder, Top 5s, kalender pr. måned, Save spærret under billedvælgeren). **Mangler:** telefontest (`npx expo start -c`), skærmbilleder i `app/aflevering/billeder/mobile/` og `app/aflevering/mobile.md` (`app/aflevering/mobile.html` ligger ukommitteret).
- **AI-rapporten ✅ (16/12):** kun PDF'en afleveres (`factory/aflevering/ai-agenter/6-rapport.pdf`, 5 sider). Den laves fra Word-filen `factory/aflevering/pubquiz-ai-rapport.docx` (Gem som PDF), plus link til det offentlige repo. Skrivestilen står i skill'en `dansk-rapportskrivning`. Det personlige forklaringsdokument `docs/claude/fabrikken-under-motorhjelmen.html` viser stadig det gamle Refine.
- **ML, resten:** Simon retter selv i Word/PDF og uploader i Wiseflow. Spørgeskemaet er valgfrit (svarfrist ons 16/12 kl. 18, Simon retter selv formularen). Træet i Suggest er **ikke** besluttet (anbefaling: spring over).
- **Fredag:** oprydning i repoet efter planen. `ml/ml.md` bruger `ml/billeder/`.
- **Sådan forklares der (Simon, 14/12):** det praktiske først, forståelsen bagefter. Kort, visuelt, ét skridt ad gangen, koblet til undervisningen. Barebones: intet ekstra uden et ja.

Wiseflow: **3 separate afleveringer**, én pr. fag. Workflowet "Intake" er slettet fra n8n (15/12, databasen). Repoet havde ingen fil for det. Mailen i workflow-eksporterne er accepteret (Simon).

Board og PR'er: ingen åbne PR'er. Kun test-issue #19 (Stuck) er åbent.

**0. Start af sessionen**
- Tjek, at Docker kører (`docker compose -f factory/docker-compose.yml ps`), og at Flyt kort har kørt inden for det seneste minut (Executions i n8n). Ellers `docker compose -f factory/docker-compose.yml restart n8n`.
- **Giv Claude adgang til hele boardet:** Simon kører `! gh auth refresh -h github.com -s read:project` og logger ind i browseren. Et tidligere forsøg gik ikke igennem. Tjek: `gh project list --owner SimAbild` viser "Pubquiz Factory", og `gh project item-list <nr> --owner SimAbild` viser kortene. Virker det, fjernes "bed om et skærmbillede" under "Sådan arbejder vi".

**Fase 1: gør fabrikken færdig**
1. **Opgave 5 og 6 ✅** (PR #48 og #51 merget, Flyt kort importeret og kørende 15/12 med repoets version, så Refines plan-model er `gemini-3.5-flash`). Resten af dette punkt er historik:
   1. **Opgave 5:** Simon trækker #33 Café Halvvejen fra Ready for approval til Approved → Building inden for ca. 1 min → automatisk merge → Done → kør "Neo4j – synk quizzer".
   2. "merge" PR #37 (Refine kan rette en quiz) → importér Refine → `publish:workflow --id=Rf3nQzPl4nWrk001` → `docker compose -f factory/docker-compose.yml restart n8n` → tjek under Executions i n8n, at Flyt kort har kørt inden for det seneste minut.
   3. **Opgave 6:** Simon opretter kortet "Ret navnet på Golles Quiz til Cucaracha Bar – Golle's Quiz". Forventet: "✏️ Rettelse" med kun `name` ændret og samme id (`golles-quiz-cucaracha`) → træk til Approved → automatisk merge.
2. **Plan-modellen flash ✅** (importen 15/12 tog repoets version `gemini-3.5-flash`).
3. **Opdatér spec-templaten** med `newTags` og et eksempel på en rettelse.
4. **Vis resultatet af tjekket på PR'en** (validering + sammenligning med planen), ikke kun på issuet.
   - **App-tests, så runneren har noget at køre:** på en ny branch: `npx expo install jest-expo jest @testing-library/react-native` og et `test`-script i `app/package.json`. Simon skriver den første test selv (fx at QuizCard viser navn og starttid), og skillen `react-native-testing` hjælper. Claude kobler `npm test` på runnerens validering.
5. **Safe agent:** Simon beslutter, om den bygges eller begrundes i rapporten.
6. **F10 + F11, "Synk quizzer" i n8n efter merge:** synker quizzerne til både Neo4j (så RAG kender den nye quiz) og Firestore-samlingen `quizzes` (så appen viser den uden en ny app-version). Det skal køre i n8n, fordi GitHub Actions ikke kan nå den lokale Neo4j. I dag køres "Neo4j – synk quizzer" i hånden. Synken sletter ikke tags uden quizzer: tagget "No sign-up" ligger tilbage uden forbindelser (harmløst, Refine bruger `tags.json`), så slet dem samtidig. `firestore.rules` skal have en regel for `quizzes`: alle må læse, ingen klient må skrive (n8n skriver med en service account).
   - **Beskyt Firebase mod agenten:** runneren sætter Flagged, når en PR rører `app/firestore.rules`, `app/storage.rules` eller `app/firebase.json`, ligesom ved `.github/` og `factory/scripts/`. Agenten får aldrig Firebase-nøgler. Brug det i rapportens afsnit om rettigheder og sikkerhed.
7. **AI-afleveringen** (PR #38): diagrammet → Claude hjælper med at skrive rapporten (med skillen `doc-coauthoring`) → Simon omskriver prompten → Claude kører testopgaverne igen.
8. **Refine efter den nye app:** opdatér blokken "Det viser appen i dag" i `refine-prompt.md`, fordi kortet og detaljesiden er ændret (rating, deal, prize, sign-up, knapper). Refine skal også udfylde `quizUrl` med quizsektionen på stedets hjemmeside (den side, Quiz page-knappen åbner), `address` og en præcis `deal`, så nye quizzer kan få koordinater med `node factory/scripts/geocode-quizzes.js` og vises på Map.

**Fase 2: gør appen færdig** (koden er skrevet, se "Hvem laver hvad")
1. **Storage til fotos ✅:** bucketen `pubquiz-factory.firebasestorage.app` findes, og `app/storage.rules` er deployet. Deploy igen ved ændringer: `npx -y firebase-tools@15.32.1 deploy --only storage` i `app/`.
2. **Test på telefonen:** `npx expo start` i `app/` (kør `npm ci` og `npx expo start -c` første gang efter PR #43, og `-c` igen efter PR #46, hvor filerne er flyttet). Gå alle skærme igennem mod designet. Rettelser laves på en ny branch fra main.
3. **Omstruktureringen ✅** (PR #44, planen: `docs/claude/plan-mobile-struktur.md`). Telefontest, clean code-tjek og emulatortest (7/7) var grønne. Save to logbook hang, fordi Firestore-svaret ikke kom tilbage. Det er løst med `experimentalForceLongPolling` i `shared/api/firebaseService.js`.
   - **Næste:** Simons egne opgaver efter kodemetoden: #8 (login-fejl ud fra fejlkoden i `useLoginForm`) og #41 (fejl ud fra fejlkoden ved sletning i `SwipeToDeleteRow` og fotos i `useLogPhotos`, plus et pladsholder-billede). Begge minder om `getSaveErrorMessage` i `logFormatting.js`.
   - **Kan tages senere** (clean code-agentens Bør-fund): del `useLogQuizForm` (90 linjer) og flyt fotodelen ud i en egen hook. Kalenderens optælling bliver i `quizSchedule` (Simons valg #110).
4. **Gennemgang med Simon (i gang): "Den røde tråd"** i `docs/claude/roede-traad/` (åbnes med Preview i IntelliJ). `0-start-her.md` har lektionslisten med status og ordlisten. Lektion 1–2 er skrevet. **Næste:** "lektion 3" (Log ind) = skriv `3-log-ind.md`.
   - Format (Simons valg): brugerens vej trin for trin (hvad man ser og trykker → hvilken fil og kode). Hvert nyt begreb forklares første gang, det dukker op. Stier skrives fuldt som klikbare relative links (`%28tabs%29`, `%5Bid%5D`). Til sidst kommer "Prøv selv" og eksamensspørgsmål. Nye begreber skrives i ordlisten, og status rettes i tabellen. Én lektion pr. tur.
   - Simons spørgsmål undervejs besvares i chatten, ikke i filerne, medmindre han beder om det.
   - Venter: Simons svar på eksamensspørgsmålene i lektion 2 og hans nye svar på spørgsmål 2 og 3 i lektion 1. Tjek dem, når han giver dem.
   - Det gamle artifact (slug `d89d4076-ea5c-4621-89fc-ce8d7d4b6d56`) har forældede stier efter PR #46. Brug md-filerne.
- **Firebase** (projektet `pubquiz-factory`, Blaze):
  - **Datamodellen:** `users/{uid}/entries/{entryId}` (privat: quizId, quizName, date, placement, teamName, rating, review) og `ratings/{entryId}` (alle kan læse: quizId, userId, teamName, date, rating, review). Samme id, gemt med `writeBatch`. "Name your own" (`quizId: null`) gemmes kun i logbogen. Alle felter er altid med (`null`, når de er tomme). Rating er et heltal 1–5. Fotos: `users/{uid}/entries/{entryId}/photos/{tid}.jpg` i Storage.
  - **Reglerne:** `app/firestore.rules` er deployet (PR #39). `app/storage.rules` er deployet (kun ejeren, kun billeder under 10 MB). Deploy af Firestore: `npx -y firebase-tools@15.32.1 deploy --only firestore:rules` i `app/`. Emulatoren kræver Java 21 med firebase-tools 15 (maskinen har 17, så `firebase-tools@13.35.1` virker).
  - Appen læser quizzerne fra Firestore `quizzes`, når F10 er lavet (Fase 1, punkt 6).
- **Åbent:** agenten må ændre app-kode, når planens `uiChange` ikke er "no". Det støder sammen med "Hvem laver hvad". Beslut det, før en UI-opgave går gennem fabrikken.

**Fase 3: Machine Learning** (Claude hjælper, men skriver ikke koden, medmindre Simon specifikt beder om det)
1. Kør notebooken i Colab (Fil → Upload notesbog).
2. Saml de rigtige ratings (15 personer × 5 quizzer). Spørg underviseren, om metoden er godkendt.
3. Skærmbilleder med forklaringer til Wiseflow: det tegnede træ (som ekstra afsnit kan det tegnes med `dtreeviz`, som viser fordelingen i hver node: `!pip install dtreeviz` i Colab; Simon skriver koden), dybde-sammenligningen, confusion matrices, sammenligningstabellen og anbefalingerne.
4. Valgfrit: flere rigtige personer i `ml/ratings.csv`. Kør notebooken igen og ret tallene i konklusionen.
5. Få anbefalingerne ud til Suggest-knappen (erstatter den midlertidige regel i `suggestionMatching.js` via `fetchSuggestion` i `app/src/features/logbook/api/suggestionService.js`). Ikke besluttet: publicér modellen på en webserver (ML-ekstraopgaven), eller kør træet i appen.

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
- Slet credentialen "Intake-nøgle" i n8n (workflowet er allerede slettet).
- Fjern `INTAKE_KEY` fra `factory/.env`.

**Maskineskift (bærbar ↔ stationær)**
- **Ny maskine:** installer Docker Desktop, Node.js LTS og Git → `git clone` → kopiér `factory/.env` manuelt (aldrig i Git; skabelon `factory/.env.example`) → `powershell -ExecutionPolicy Bypass -File factory\scripts\setup.ps1` → opret ejerkonto i n8n → `factory\scripts\import-workflows.ps1` → opret credentials inde fra hver node ("Create new credential"): Gemini, Neo4j Basic Auth (`neo4j` / NEO4J_PASSWORD) og GitHub API (fine-grained token, rettigheder i guiden linje 163, inkl. Actions: Read and write) → `npm ci` i `app/` → `npx expo start` → ADHD-pluginnet: `claude plugin marketplace add ayghri/i-have-adhd` → `claude plugin install i-have-adhd@i-have-adhd` → Firebase til Claude: `claude plugin marketplace add firebase/agent-skills` → `claude plugin install firebase@firebase` → `npx -y firebase-tools@15.32.1 login` i et eget PowerShell-vindue (spørgsmålene kan ikke besvares via `!`). → kopiér afsnittet "Filfordeling" fra den globale `~/.claude/CLAUDE.md` → installér skills (se næste punkt).
- **Skills (stationæren har dem, bærbaren mangler dem én gang):** Claude henter med `git clone --depth 1` og kopierer mapperne til `~/.claude/skills/` (aldrig i projektets `.claude/`, så coding-agenten ikke ser dem): `czlonkowski/n8n-skills` → `skills/n8n-expression-syntax`, `n8n-code-javascript`, `n8n-error-handling`, `n8n-workflow-patterns` · `callstackincubator/agent-skills` → `plugins/vendored/.agents/skills/react-native-testing` · `anthropics/skills` → `skills/doc-coauthoring`.
- **Før skift:** `factory\scripts\export-workflows.ps1` → commit → push → `unpublish:workflow --id=SamtaleWorkflow1` (Flyt kort er det eneste workflow, der poller, og må kun køre på én maskine).
- **Efter skift:** `git pull` → `npm ci` i `app/` → `factory\scripts\import-workflows.ps1` → vælg credentials i noderne igen ("Neo4j – synk quizzer": Neo4j; "Refine": Neo4j, Gemini og GitHub; "Flyt kort": GitHub i "Hent åbne issues", "Start runneren" og de tre "Sæt …"-noder) → `publish:workflow --id=Rf3nQzPl4nWrk001` (Refine **først**) → `publish:workflow --id=SamtaleWorkflow1` → `docker compose -f factory/docker-compose.yml restart n8n` → tjek efter 1–2 min under Executions, at Flyt kort har kørt → kør "Neo4j – synk quizzer" én gang.
- `import:workflow` afpublicerer, og n8n starter ikke altid timeren i Flyt kort igen uden genstart. `list:workflow --active=true` viser kun databasen, ikke om timeren kører.
- Porte (kun 127.0.0.1): n8n **15678**, Neo4j **17474** (HTTP) / **17687** (Bolt). Compose-projektnavnet er `pubquiz-factory`, og volumes hedder `factory_*`.
- Credentials skal vælges igen efter import, fordi id'erne er forskellige på de to maskiner (udskudt). Forslag: flyt dem krypteret med `n8n export:credentials` / `import:credentials`. Forklar Simon, hvad `N8N_ENCRYPTION_KEY` bruges til, samtidig.

**Detaljer om fabrikkens opbygning, tests, fund og målinger** (fx CLI-kommandoer til n8n, testtricket for Refine, F4-målingerne og fundene til evalueringen): `git show 46d6266:CLAUDE.md` og `factory/aflevering/rapport-skelet.md` (PR #38).

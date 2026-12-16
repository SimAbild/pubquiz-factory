# Afleveringsplan: fredag 18. december kl. 12:00

## Context
Alle tre fag i eksamensprojektet skal afleveres fredag kl. 12. Vi tager ét fag ad gangen: **AI → ML → Mobile**. Du har 8+ timer om dagen. Claude må skrive koden, og du lærer den før mundtlig (11.–14. januar). Det ene, du **skal** skrive selv, er Refine-prompten (krav: "a prompt you have written yourself").

| Dag | Fag | Færdig når |
|---|---|---|
| Man 14 | AI: fabrikken | 6 opgaver er Done, test-resultat står på PR'en |
| Tir 15 | AI: rapporten | PDF på højst 5 sider |
| Ons 16 | ML | Notebook med output + forklaringer |
| Tor 17 | Mobile | Skærmbilleder + forklaringer på GitHub |
| Fre 18 | Buffer | **Afleveret kl. 10** |

## Ny rækkefølge (Simon, 14/12): alt praktisk før tekst
Går forud for tabellen ovenfor. Indholdet i afsnittene nedenfor gælder stadig.

| Dag | Hvad |
|---|---|
| Man 14 | Fabrikken ✅ og ML ✅ |
| Tir 15 | Alt det praktiske: Mobile-kode, telefontest, PR, skærmbilleder, `mobile.md`, udkast til AI-rapporten |
| Ons 16 | Forståelse + vejledning i AI Agenter |
| Tor 17 | Forståelse + rapporten skrives færdig |
| Fre 18 | Forståelse om morgenen, oprydning, **afleveret kl. 10** (3 afleveringer i Wiseflow) |

**ML blev anderledes end afsnittet "Onsdag: ML" nedenfor:** én notebook (`ml/quiz_recommendation.ipynb`) efter Jons Colab, kun rigtige data, og intet træ i appen.

## Krav og status

**AI** (tjekket mod [projektbeskrivelsen](https://vogelsang.github.io/AI-Agenter-E2026-public/projects/factory-project.html); afleveres i Wiseflow som rapport + repo-link)

| Krav | Status |
|---|---|
| Fabrik med n8n + runner, Basic A og B | ✅ |
| Arkitekturdiagram | udkast (PR #38) |
| Spec-template | mangler `newTags` + rettelse |
| Egen prompt | **mangler** |
| Mindst 5 opgaver med issue og PR | 4 af 5 |
| Rapport, højst 5 sider | kun skelet |
| Advanced 1: tjek agentens arbejde | delvist |

**ML:** problem, datasæt, forberedelse, træning, evaluering, skærmbilleder med forklaringer. Notebooken findes, men har intet gemt output.

**Mobile:** skærmbilleder af kode og app + forklaring af det vigtigste. Må ligge på GitHub. Appen virker, afleveringsdokumentet mangler.

## Mandag først: ting med ventetid (du, 30 min)
1. ~~Ratings fra 15 personer~~ ✅ ligger i `ml/real_ratings.csv`.
2. Spørg underviserne: ML: er decision tree/XGBoost godkendt? AI: tæller GitHub Actions som "runner"?
3. Tjek i Wiseflow: én samlet aflevering eller én pr. fag?

## Mandag: fabrikken
Projektets kerne: *du skriver en specifikation, agenten bygger, og du styrer, hvad der accepteres*. Rigtige opgaver skal køres, og både det, der virkede, og det, der ikke gjorde, skal vises.

**Beslut først (du):** skal auto-merge slås fra, så alle PR'er går til Your QA? **Anbefaling: ja**, fordi Basic A siger "intet merges uden dit review". Siger du nej, begrundes det i rapporten (reviewet sker på planen).

1. **09:00** (begge, 30 min): start Docker, tjek Flyt kort. "merge" PR #38 og #37, importér Refine (trinene står i `CLAUDE.md`, Fase 1 punkt 1.2).
2. **Du (2 t):** omskriv `factory/prompts/refine-prompt.md` med egne ord ud fra `factory/aflevering/prompt-regler.md`. Claude lægger den ind i n8n og tester.
3. **Du (30 min):** opgave 5: #33 → Approved. Opgave 6: kortet med rettelsen af Golles Quiz.
4. **Claude (3 t):**
   - App-test med `jest-expo` + `npm test` i `.github/workflows/runner.yml`
   - Resultat af validering, tests og plan-tjek skrives på PR'en
   - `Flagged` også ved ændring i eksisterende tests (kravet nævner det)
   - `newTags` og rettelse i `factory/prompts/spec-template.md`
5. **Begge (30 min):** vis det virker med en lille testopgave. Kør `factory/scripts/export-workflows.ps1`.
   - Først: du sletter "Intake" i n8n og lukker test-issue #1 og #19.

Gemini har **20 kald om dagen**. Ingen unødige kørsler.

## Tirsdag: rapporten
1. **Claude (2 t):** udkast til alle 6 afsnit ud fra `factory/aflevering/rapport-skelet.md`, opdateret med mandagens tal.
2. **Du (4 t):** skriv det om med egne ord. Du skal kunne forsvare hver sætning.
3. **Claude (1 t):** ret `factory/aflevering/arkitektur.md`, lav diagram til PDF, tjek sidetal og fakta mod koden.

Rapporten skal være ærlig om disse fire:
- **Auto-merge:** beskriv mandagens beslutning og hvorfor.
- **Neo4j:** den gemmer quizzer, ikke færdige opgaver. Den tæller som RAG i AI-trinnet, **ikke** som "Memory"-udvidelsen.
- **Runner og "track PRs":** løst med GitHub Actions i stedet for eget program og tredje n8n-workflow. Begrundes.
- **Safe agent:** bygges ikke. Det kræver en ombygning af runneren, som kan vælte det, der virker. Beskrives under videre arbejde.

## Onsdag: ML
**Målet (Simon, 13/12):** "kan brugeren lide quizzen?" (rating 4–5), fordi Suggest skal anbefale en quiz.

```
quizzes.json → simulate_data.py → CSV → notebook (træet) → suggestionTree.json → Suggest i appen
```

1. **Claude (2 t):** `ml/simulate_data.py`: nyt mål `likes_quiz` i stedet for `attends_next_month`, og fjern `No sign-up`. Én quiz gemmes væk ad gangen, så træet ikke ser svaret. Lav CSV'en igen (med Farfars' præmie og #33), og push den, så Colab kan hente den.
2. **Claude (2 t):** notebooken: samme metode som lektion 9 med det nye mål. Test træet på de 15 rigtige personer (`ml/real_ratings.csv`, 75 rækker: de 4 andre quizzer er "logbogen"). Sammenlign med "højest ratede quiz". `dtreeviz`-træ, hvis der er tid.
3. **Claude (2 t):** notebooken gemmer træet som `app/data/suggestionTree.json`. En lille funktion i appen går ned gennem træet og erstatter den midlertidige regel i `suggestionMatching.js`.
4. **Du (30 min):** kør notebooken i Colab, gem med output, og tryk Suggest på telefonen.
5. **Claude + du (3 t):** `ml/ml.md` med skærmbilleder og forklaringer: problem, data (**simuleret** til træning, **15 rigtige personer** til test), træet, dybde, confusion matrix, anbefalinger og hvad der kræves mere (flere personer, rigtige logbøger over flere måneder).

Fravalgt: webserver. "Hvad betyder mest?" (`ml/real_users.csv`) bruges ikke som feature, for appen spørger ikke om det.

## Torsdag: Mobile
1. **Claude (3 t):** ny branch.
   - #8: login-fejl ud fra fejlkoden (`useLoginForm`)
   - #41: fejlbeskeder ved sletning og fotos (`SwipeToDeleteRow`, `useLogPhotos`), samme mønster som `getSaveErrorMessage` i `logFormatting.js`
   - Top 5s og kalender pr. måned efter `docs/claude/plan-logbook-kalender.md`
2. **Du (1 t):** telefontest af alle skærme (`npx expo start -c`). Claude retter fejl.
3. Clean code-agent + `npx eslint src` → PR → "merge".
4. **Du (1 t):** skærmbilleder af alle skærme.
5. **Claude (2 t) + du (1 t):** `app/aflevering/mobile.md`: skærm for skærm med billede, kodeudsnit og kort forklaring (flow ui → hooks → logic → api, Firebase, navigation, fotos, kort).

## Fredag: aflever inden kl. 10
1. **Claude:** ryd op i repoet, så censor og lektor kun ser projektet. Først **kopieres filerne til `C:\Users\simon\IdeaProjects\pubquiz-noter\`** (uden for repoet), så du har dem til mundtlig. Derefter fjernes de:
   - `CLAUDE.md`
   - `.claude/` (clean code-agenten og dens hukommelse)
   - `app/.claude/` og `app/AGENTS.md`
   - `docs/claude/` (planer, retningslinjer, "Den røde tråd")
   - `pubquiz-factory-opsaetningsguide-v4.md`
   - `factory/aflevering/rapport-skelet.md` og `factory/aflevering/prompt-regler.md`

   **Bliver:** `factory/` (også `agent/regler.md`, som er en del af fabrikken), `app/src/README.md`, `design/`, `factory/aflevering/arkitektur.md`, `ml.md` og `mobile.md`.

   Filerne kan stadig findes i Git-historikken. Den omskrives ikke, fordi issues og PR'er er dokumentation for fabrikken.
2. **Claude:** `README.md` i roden med links til de tre fag.
3. **Claude:** tjek, at repoet er public og uden hemmeligheder, at ingen links peger på de fjernede filer, og at valideringen stadig er grøn.
4. **Du:** upload i Wiseflow.

## Hvis en dag skrider
Skær i denne rækkefølge:
1. Kalender pr. måned
2. `dtreeviz`
3. Top 5s
4. Træet i appen (Suggest beholder den midlertidige regel)
5. App-test (så står Advanced 1 som "delvist" i rapporten)

Aldrig: prompten, 5 opgaver, rapporten, de tre afleveringsdokumenter.

## Ikke i denne uge
"Den røde tråd", F10/F11 (Firestore-synk), Ollama som reserve. Læringen tages i julen før mundtlig.

## Verifikation
- **AI:** mindst 5 issues med mergede PR'er; `npm test` grøn i runneren; rapport ≤ 5 sider; prompten i n8n er din.
- **ML:** notebooken kører fra top til bund i Colab; tallene i `ml.md` matcher outputtet.
- **Mobile:** `npx eslint src` grøn; alle skærme virker på telefonen; ingen kommentarer i `app/`.
- **Hver aften:** dagens "færdig når" er opfyldt, og "Overlevering" i `CLAUDE.md` opdateres.

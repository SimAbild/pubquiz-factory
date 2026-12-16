# Rapport — skelet (højst 5 sider)

> **Teksten skriver Simon.** Her står overskrifterne, sidetallene fra projektbeskrivelsen, spørgsmålene hvert afsnit skal svare på, og fakta og tal i punktform. Punkterne er noter, ikke færdige sætninger. Slet dem, efterhånden som du skriver.
>
> Krav fra projektbeskrivelsen (version 2): arkitektur og valg af agent og model (evner, pris, grænser) · spec-template og designvalg · AI-trinnets prompt, designvalg og et eksempel på output · implementering · evaluering (hvor det virkede, hvor det stoppede, hvor du greb ind) · rettigheder og sikkerhed · refleksion og videre arbejde.

---

## 1. Arkitektur og valg af agent og model (ca. 1 side)

**Svar på:**
- Hvad er de 4 dele (GitHub, n8n, runner, coding-agent), og hvordan taler de sammen?
- Hvorfor Gemini til planen, Claude Code til koden og Ollama til embeddings?
- Hvad kan modellerne, hvad koster de, og hvor stoppede de?
- Hvorfor er runneren `runner.yml` + claude-code-action og ikke et lille program, du selv har skrevet? (Projektet foreslår et selvbygget program, så begrund valget.)

**Fakta:**
- Diagram: `factory/aflevering/arkitektur.md`.
- Board: GitHub Projects, feltet `Factory` med 9 tilstande. Labels er sandheden, feltet er et spejl (`factory/scripts/sync-factory-field.sh`).
- n8n kører lokalt i Docker (porte kun på 127.0.0.1). Flyt kort spørger GitHub hvert minut, fordi GitHub ikke kan kalde n8n på min PC.
- Gemini (gratis): ingen Anthropic-nøgle i n8n. Kvote: **20 kald/dag pr. flash-model**. Ved Googles 503 brugte genforsøg op til 14 af dagens 20 kald på ét forsøg (381 s). `gemini-3.5-flash` tæller på kvoten for `gemini-3.6-flash`. Kvoten nulstilles ca. kl. 09.
- Lite (`gemini-3.5-flash-lite`): hurtig (planer på 8–33 s), men skrev én gang ødelagt JSON og skrev `prize` på dansk ("klippekort").
- Også `gemini-3-flash-preview` brød prompten: den spurgte om tilmelding (#21) og om pris og tilmelding (#34), selvom den kun må spørge om dag og tid.
- Claude Code: abonnement (OAuth-token i GitHub Actions), ingen pris pr. kald. Agenten tog 45–80 s pr. opgave.
- Ollama `nomic-embed-text` (768 dimensioner) lokalt, gratis. Bruges kun til vektorer.
- Runner-valg: agenten kører i en GitHub Actions-maskine, ikke på min PC. Tidsgrænsen (30 min) håndhæves på jobniveau. På trin-niveau blev den ignoreret (test 2, 2026-12-01). PR'en kommer fra `claude[bot]`, så valideringen starter. En PR fra `github-actions` gør ikke.

---

## 2. Spec-template og AI-trinnet (ca. 1 side)

**Svar på:**
- Hvorfor er spec'en et JSON-objekt med netop de felter?
- Hvorfor to Gemini-omgange (udkast → lignende quizzer → endelig plan)?
- Hvorfor må AI'en kun spørge om dag og tid?
- Hvad viser eksemplet på output?

**Fakta:**
- Spec-template: `factory/prompts/spec-template.md`. Prompt: `factory/prompts/refine-prompt.md`. Regeloversigt med dine beslutninger: `factory/aflevering/prompt-regler.md`.
- **Mangler i spec-templaten i dag:** `newTags` (kræves af skemaet siden PR #22) og et eksempel på en rettelse (PR #37). Feltet `signUpType` har nu `facebook`.
- Skemaet håndhæves af n8n's Structured Output Parser (JSON Schema): required, enum, pattern, `additionalProperties: false`. Fund: når skemaet blokerer et ønske (fx facebook før PR #22), skubber Gemini ønsket ind i `uiChange`.
- RAG-måling (F4): admins rå danske besked som søgetekst gav dubletter 0,78–0,85 (kun 2/4 fundet). Med samme skabelon som quizzerne: dubletter 0,974–0,999 (4/4), ikke-dubletter højst 0,951 → grænse 0,96.
- Rettelser (PR #37): navne-match + `currentData`. Et id ændres aldrig.
- **Eksempel på output:** planen på #31 Rabalder Bar (`gemini-3-flash-preview`, plan på 34 s, ingen spørgsmål, adresse, sluttid og præmie fundet på linket).

---

## 3. Implementering (ca. 1 side)

**Svar på:**
- Hvad gør hver workflow og hver Action, kort?
- Hvordan sikres "én opgave ad gangen" og "Stuck efter 30 min"?

**Fakta:**
- n8n-workflows: **Flyt kort** (hjernen: GraphQL → Code-node med én funktion pr. regel → Switch: planlæg / svar til agenten / byg), **Refine** (AI-trinnet, sub-workflow), **Neo4j – synk quizzer** (embeddings af alle quizzer, én transaktion).
- Actions: `factory-board.yml` (spejl, træk-regler), `runner.yml` (job `agent` + job `resultat`), `validate.yml` (påkrævet tjek på PR'er).
- Én ad gangen: Flyt kort starter kun runneren, når intet kort er i Building. Den tager det ældste godkendte.
- 30 min: `timeout-minutes` på hele jobbet. Et separat job sætter Stuck, fordi et stoppet job ikke kører sine sidste trin.
- Automatisk merge (PR #25): `factory/scripts/check-pr-matches-plan.js` kræver planens quiz med præcis de samme værdier, kun `quizzes.json`/`tags.json` ændret, ingen andre quizzer ændret og `uiChange` "no".
- Agentens regler: `factory/agent/regler.md`, `settings.json` (ingen CLAUDE.md, ingen hukommelse), `opgave.md`.
- Ruleset på `main`: kræv PR + påkrævet tjek "Valider quizzes.json".
- Lærdomme: MERGE i Neo4j uden constraint gav dubletter ved parallelle kald. Et sub-workflow skal være published, før det kaldende workflow kan publiceres. Efter `import:workflow` skal n8n genstartes, ellers starter timeren ikke altid igen.

---

## 4. Evaluering (ca. 1,5 side)

**Svar på:**
- Hvor virkede fabrikken af sig selv?
- Hvor stoppede den, og hvorfor?
- Hvor måtte du gribe ind?
- Hvor tæt kom resultatet på dine håndskrevne data?

**Opgaverne** (tal fra issuernes historik):

| Opgave | PR | Kort → første plan | Godkendt → Done | Spørgsmål fra Refine | Stuck | Dine indgreb | Merge |
|---|---|---|---|---|---|---|---|
| #3 Farfars Bodega | #17 | 1½ min (fra Ideas) | 4½ min (inkl. din test i Expo) | 0 | 0 | test + merge | i hånden |
| #21 Nordvest ølbar | #24 | 40 min | 4½ t (PR efter 1 min 20 s, resten ventede på din test) | 1 | 3 | 7 kommentarer (svar, 2 rettelser, "prøv igen") + merge | i hånden |
| #27 Cucaracha Bar | #29 | 29 min | 2 min 23 s | 1 (dag og tid, pga. link-fejlen) | 0 | 1 svar + træk | automatisk |
| #31 Rabalder Bar | #32 | 1½ min | 1 min 46 s | 0 | 0 | kun træk | automatisk |
| #33 Café Halvvejen | – | 5 min | – | 0 | 1 (Gemini 429) | 3 kommentarer (tags + navn, "prøv igen", prize på engelsk) | venter på GitHub |
| Rettelse: Golles Quiz | – | – | – | – | – | – | – |

**Felter som dine originale data** (originalerne: `git show 7641077:app/data/quizzes.json`):
- #27: 12/17. #31: 10/17. #33: 10/17.
- De fleste forskelle er forbedringer: adresse, sluttid, link og præmie fundet på siden.
- Originalerne havde fejl: tagget `Prize` uden `prize` (Rabalder, Halvvejen).
- Navnet blev "Golles Quiz" (sidens navn i stedet for barens).

**Hvor det virkede:**
- #31: 4 min 26 s fra kort til Done, du rørte kortet 2 gange.
- Automatisk merge (#29, #32): præcis planen + grøn validering → merget, Done, issuet lukket, branchen bevaret.
- RAG fandt dubletter (Rævens Bar 0,983, Léanowski 0,974).
- Agenten spurgte i stedet for at gætte (#19) og fulgte svaret "lav ingen ændringer".

**Hvor det stoppede:**
- Gemini: 503 (overbelastet) og 429 (kvote brugt), #21 og #33.
- Lite skrev ødelagt JSON. Fejlgrenen fangede det → Stuck.
- Kommaet efter linket kom med → 404 → Refine spurgte om dag og tid, der stod på siden (rettet i PR #28).
- timeren i Flyt kort gik i stå efter en import (#27 ventede 12 min).
- n8n's GitHub-token manglede Actions: write (403).
- GitHub Actions havde et udfald 2026-12-02 aften (#33 kunne ikke bygges).

**Hvor du greb ind:**
- Tvetydigt dansk: "maks 6 hold" blev læst som antal hold, men du mente holdstørrelse.
- Refine spurgte om pris og tilmelding (2 gange), selvom prompten forbyder det.
- Overlappende tags: `Drop-in` og `No sign-up` (rettet i PR #35). `Book online` og `Online sign-up` er stadig åben.
- Du rettede og trak med det samme. Flyt kort byggede den gamle plan (rettet i PR #30).
- To kort om samme quiz (#33 og #34) blev ikke opdaget.

---

## 5. Rettigheder og sikkerhed: hvad agenten må uden mig

**Svar på:**
- Hvad må agenten, og hvornår skal den stoppe og spørge?
- Hvorfor er automatisk merge sikkert nok, når jeg har godkendt planen?
- Hvorfor er "Safe agent" (lukket container) ikke lavet / hvordan er den lavet?

**Fakta:**
- Agenten må: `app/data/quizzes.json`, `tags.json` (kun planens `newTags`), app-mapper kun når `uiChange` ikke er "no".
- Agenten skal spørge ved: `package.json`/nye pakker, Firebase, filer uden for listen (`.github/`, `factory/`, `factory/scripts/`), sletning af en quiz, uklar plan.
- Aldrig: push til `main`, merge, force-push, hemmeligheder.
- Værktøjer: kun `Read, Glob, Grep, Edit, Write, Bash(git/gh/node/npm)`.
- Kun admins handlinger tæller: kort oprettet af SimAbild og kommentarer fra SimAbild uden markøren `<!-- refine-`.
- Automatisk merge kun ved præcis match. Valideringen og sammenligningen køres fra `main`. `Flagged` ved ændringer i `.github/` eller `factory/scripts/`.
- Agenten kører i en GitHub Actions-maskine: ingen adgang til mine filer eller SSH-nøgler, men den har et GitHub-token og internet. Det er derfor ikke "Safe agent" endnu.
- n8n kan ikke nås udefra (127.0.0.1, polling). Admin-siden med webhook blev fjernet (F8 → F12).

---

## 6. Refleksion og videre arbejde (ca. ½ side)

**Svar på:**
- Hvad lærte du om at lade en AI planlægge og en anden bygge?
- Hvad ville du gøre anderledes?
- Hvordan blev Claude Code brugt til at bygge fabrikken? (Projektet anbefaler også at bygge fabrikken med fabrikken.)

**Fakta / idéer:**
- Safe agent: agenten i egen container på et lukket netværk, kun adgang til modellen. Runneren har tokenet.
- Ollama som reserve, når Gemini-kvoten er brugt.
- Håndhæv spørgsmålsreglen i kode i stedet for i prompten.
- Opdag to kort om samme quiz.
- Vis admin, når et link ikke kunne hentes.
- F10 (Firestore) og F11 (Neo4j efter merge).
- Claude Code byggede n8n-workflows, Actions og scripts efter dine beslutninger. Du skrev app-koden selv.

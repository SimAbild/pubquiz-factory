# Plan: ny mappestruktur og navneregler i appen (`app/src`)

## Context
Simon kan ikke længere se den røde tråd i appen: 90 filer i 21 mapper. Han har bekræftet fire problemer:
1. **Hop mellem mapper:** Logbook er spredt over cirka 25 filer i 8 mapper (components, hooks, services, utils, constants …).
2. **For mange små filer:** fx 7 filer på 10–22 linjer i `logbook/suggestion/` og `constants/layout.js` med én linje.
3. **Navne passer ikke sammen:** appen siger "log", mens koden siger "entry". Mappen `quizDetail` hører til skærmen `quiz/[id]`.
4. **Rodefiler:** `utils/format.js` har 18 funktioner om fem emner, og `constants/logbook.js` blander login, fotos, Suggest og sletning.

**Simons valg:**
- Én mappe pr. del af appen (`features/`).
- Ordet **log** bruges i koden.
- Claude flytter filerne, og bagefter følger en gennemgang.

**Mål:** alt om én del af appen ligger i én mappe. Hver del har den samme form, så flowet skærm → dele → hooks → services ser ens ud overalt. Appen gør præcis det samme som før: der flyttes og omdøbes kun, og ingen logik ændres.

**Nyt ønske fra Simon:** en agent, der tjekker arbejdet for clean code og filstruktur. Hans valg:
- Den tjekker kun `app/`.
- Den laver kun en rapport og retter ikke selv.
- Den har fast viden plus hukommelse.
- Den skal køre **nu**, før omstruktureringen.

## Trin 0: clean code-agenten (laves og køres først)
**Fil:** `.claude/agents/clean-code-reviewer.md` i repoet. Den ligger i Git, så begge maskiner har den.

```yaml
---
name: clean-code-reviewer
description: Tjekker app-koden (app/) og planer for den for clean code, filstruktur og navneregler. Giver en rapport (fil:linje, regel, hvorfor, forslag) og retter aldrig kode. Brug den, når Simon beder om et clean code-tjek, og før hver PR med app-kode.
tools: Read, Grep, Glob, Bash, WebSearch, WebFetch
model: inherit
memory: project
skills: [clean-code, solid-principles]
color: green
---
```

**Indholdet (dansk, kodeord på engelsk):**
1. **Rolle og grænser:**
   - Den er kun læsende. Bash bruges kun til `npx eslint`, `git diff/log` og `grep`/`find`.
   - Den skriver kun i sin hukommelsesmappe.
   - Den jagter ikke bugs (det gør `/code-review`) og vurderer ikke styling.
   - Beslutningerne under "Beslutninger, der afviger" i CLAUDE.md rapporteres ikke som fejl.
2. **Læs først (projektets egne regler, én kilde til sandheden):**
   - `app/src/README.md`: kortet og navnereglerne. Den findes efter trin 8, og indtil da bruges planen.
   - CLAUDE.md, afsnittene "Fælles krav" og "Mobile Development".
   - `app/AGENTS.md`.
   - Dens egen `MEMORY.md`.
3. **Fast viden (researchet nu, med kilder i filen):**
   - **Filstruktur** ([Expos guide, Kadi Kraman 2025/26](https://expo.dev/blog/expo-app-folder-structure-best-practices) og colocation):
     - `src/app` indeholder kun ruter og tynde skærme.
     - Det, kun én del bruger, ligger hos den del. Det, flere dele bruger, ligger i shared.
     - En mappe pr. komponent først, når den har underdele.
     - Styles nederst i komponentfilen.
     - Filnavne skal være **konsekvente**. Expo tillader både PascalCase og kebab-case, og projektet har valgt PascalCase, så kebab-case kræves ikke.
     - Kort import-alias `@/`.
   - **Hvornår en fil deles, og hvornår filer lægges sammen:**
     - Del en fil, når den har flere emner eller ansvar.
     - Læg sammen, når en lille hjælper (under ca. 25 linjer) kun bruges af én fil.
     - Ingen filer med én linje og ingen rodefiler (`format`, `helpers`, `utils` med blandede emner).
   - **Clean code** (Robert C. Martin):
     - Beskrivende navne efter faste mønstre.
     - Funktioner under ca. 20 linjer med ét ansvar. Komponenters JSX-return er undtaget.
     - Højst 3 parametre, ellers et objekt.
     - Ingen magiske værdier, ingen død kode og ingen ubrugte exports.
     - Early return frem for dyb nesting.
     - Fejl fanges med fejlkoden og sluges aldrig.
     - Ingen kommentarer i `app/`.
   - **SOLID og GRASP**, kort:
     - High Cohesion/SRP: én fil, ét emne.
     - Low Coupling: afhængighedsreglerne.
     - Information Expert: en regel ligger hos sit emne.
     - Pure Fabrication: services.
     - Protected Variations: `services/suggestions.js` er byttepunktet til ML-modellen.
   - **Simplificering:**
     - Ingen abstraktion, der kun bruges ét sted (byttepunktet er en bevidst undtagelse).
     - Ingen dobbelt tilstand.
     - Færre filer og mapper, når overblikket ikke lider.
   - **Ved tvivl:** søg viden (Expo-, React- og MDN-dokumentation) og nævn kilden i rapporten.
4. **Fremgangsmåde:**
   1. Find omfanget: `git diff main...HEAD` plus ikke-committede ændringer, ellers den mappe eller plan, den får.
   2. Kør de automatiske tjek: eslint og grep-tjek af afhængighedsreglerne.
   3. Læs hver fil og vurdér den mod reglerne.
5. **Rapport** (på dansk, højst 15 fund):
   - Fundene grupperes som "Skal rettes", "Bør rettes" og "Kan overvejes".
   - Hvert fund angiver `fil:linje`, reglen, hvorfor og et forslag på 1–2 linjer.
   - Til sidst kommer 1–3 ting, der er gode. Er der ingen fund, står der "0 fund".
6. **Hukommelse** (`.claude/agent-memory/clean-code-reviewer/`, i Git):
   - Den gemmer Simons beslutninger om struktur og navne og fund, der går igen.
   - Den gemmer ikke enkeltfund.

**Kør den nu, når planen er godkendt:**
1. Opret filen på branchen `mobile-struktur`.
2. Kør agenten på (a) den nuværende `app/src` og (b) denne plan.
3. Vis Simon rapporten kort, og ret planen efter de fund, han siger ja til.
4. Gå først derefter videre til trin 1.

**Resultat af første kørsel (2026-12-05):** 0 eslint-fejl og 0 kommentarer i `src`. Firebase bruges kun i `services/`, og planen dækker alle 90 filer. Agenten fandt 19 ting. Simon svarede:
- **Ja til A** (#12–15, fejl i planen), **B** (#2–7 og #9–11, oprydning uden ny logik) og **C** (#16, #17, #19, planens tekst). Rettelserne står nedenfor.
- **Nej til #18** (aliaset `@data/`): kun `quizzes.js` henter fra `data/`, så den beholder én relativ sti.
- **#8** (login-fejl ud fra fejlkoden) er ny adfærd. Simon laver den selv efter kodemetoden, når PR'en er merget.

**Tredje og fjerde kørsel (2026-12-05): systemudvikling og fuld gennemgang.** Agenten lavede en domænemodel (Larman, DDD) og fulgte 5 brugerhandlinger gennem koden. Simon sagde ja til alt undtagen #30 (`Tag` bliver). #28 er trukket tilbage. R-fundene (omskrivning uden ny adfærd) laver Claude i omstruktureringen. A-fundene (#8, #41) er Simons egne opgaver.
- **Domænet:** User ◆ Log ◆ Rating/Photo. Log er ejeren (aggregate root) og opretter og sletter rating og fotos. Rating peger på Quiz med `quizId`, og Quiz peger på Tag. Et review hører derfor til loggen, ikke til quizzen: **skrivning følger ejeren (logbook), visning følger skærmen (quizzes).**
- **Navneregel (Simon):** navnet alene skal forklare, hvad funktionen gør. Hellere et langt navn end et uklart. Agenten laver en liste over navne, der ikke opfylder reglen (#42 og frem).

Agenten køres igen på den færdige branch før PR'en, og ellers når Simon beder om det ("tjek clean code").

Coding-agenten i Actions kan også se `.claude/agents/`. Det er harmløst, fordi agenten kun læser og laver en rapport.

## Den nye opbygning
```
src/
├─ app/                    skærmene (Expo Router, filnavn = URL). Uændret bortset fra [entryId] → [logId]
├─ features/
│  ├─ quizzes/             Quizzes, Calendar, Map, quizdetalje, Reviews
│  │  ├─ components/       QuizCard, DayPicker, TagFilter, TagExplanationSheet, CalendarDay,
│  │  │                    MapDayHeader, QuizMapCard, QuizInfoBoxes, QuizActionButtons,
│  │  │                    ReviewCard, AverageRating, RatingSummaryLine
│  │  ├─ hooks/            useRatings
│  │  ├─ services/         quizzes.js, ratings.js (læser ratings til quizsiderne), externalLinks.js
│  │  ├─ quizRules.js      utils/quizzes + tag-opslag + quiztekster fra format.js
│  │  │                    (pris, tid, undertitler inkl. formatDaySubtitle, formatQuizCount,
│  │  │                    formatSignUp, getInfoBoxColors)
│  │  ├─ ratingRules.js    utils/ratings + formatAverage + formatRatingOutOfMax + formatRatingCount
│  │  └─ quizConstants.js  TAG_NAMES + stjerneskalaen 1–5 (kun værdier, som flere filer deler)
│  ├─ logbook/             Logbook, én log, Log a quiz, Suggest, fotos
│  │  ├─ components/       LogCard, LogbookHeader (+ stats), LoggableFieldsHint,
│  │  │                    SuggestionSheet, LogQuizForm, QuizField, DateField (+ picker),
│  │  │                    StarRating, PhotoGrid, PhotoViewer, RoundCloseButton
│  │  ├─ hooks/            useLogs, useLogPhotos, useLogQuizForm, useSuggestion
│  │  ├─ services/         logs.js, photos.js, suggestions.js (byttepunktet til ML-modellen)
│  │  ├─ logRules.js       utils/logEntry + logbookStats + formatPlacement + getLogById
│  │  ├─ suggestionRules.js
│  │  └─ logbookConstants.js  MIN_LOGS_FOR_SUGGESTION, PHOTO_SOURCES, CAMERA_PERMISSION_DENIED, SUGGESTION_STATUS
│  └─ account/             login
│     ├─ components/       LoginForm
│     ├─ hooks/            useLoginForm, useSignedInUser
│     └─ services/         auth.js
├─ shared/                 byggeklodser og opslag, som flere dele bruger. Importerer aldrig fra features/
│  ├─ components/          Button, Card, Chip, ChipRow, FieldLabel, TextField, InfoBox, BottomSheet,
│  │                       ScreenTitle, TabScreen, Tag, TagList, SwipeToDelete
│  ├─ services/            firebase.js + databasestierne USERS_COLLECTION, LOGS_COLLECTION, RATINGS_COLLECTION
│  ├─ theme.js             farver + SCREEN_PADDING (colors.js + layout.js) + NO_VALUE ('—')
│  ├─ tagColors.js         tagfarver + getTagColors (bruges af Tag og quizRules)
│  ├─ navigation.js        header-indstillinger og stier (navigation.js + routes.js)
│  └─ dateRules.js         dage og datoer + dato- og dagstekster fra format.js
└─ README.md               kortet: træet, flowet og navnereglerne
```
- **Logbook:** 1 mappe i stedet for 8.
- **Filer:** cirka 90 → 73 plus `README.md`.
- **Imports:** de korte stier `@/…` erstatter `../../../`. `app/jsconfig.json` indeholder `{"compilerOptions": {"paths": {"@/*": ["./src/*"]}}}` (trin 1). Expo SDK 58 læser den automatisk (`tsconfigPaths` er slået til som standard), og ESLint læser den gennem `import/resolver typescript` i `eslint.config.js`. Eksempel: `import Button from '@/shared/components/Button'`.

## Regler for, hvem der må bruge hvem
1. `app/` (skærmene) må bruge alt.
2. En del (`features/x`) må bruge `shared/` og en anden dels hooks, services, regler og konstanter, men **aldrig en anden dels components**. Logbook henter fx quizzerne fra `quizzes/services`, og `StarRating` bruger `RATING_VALUES` fra `quizConstants`.
3. `shared/` bruger aldrig `features/`.
4. Kun `services/`-mapper importerer Firebase, billedvælgeren og kort-apps (som i dag).
5. **Delene afhænger kun af hinanden i én retning** (#32): logbook må bruge quizzes og account. quizzes og account bruger aldrig en anden del. Det er samme retning som pilene i domænemodellen (Log → Quiz) og forhindrer imports i ring (Acyclic Dependencies Principle, Martin, *Clean Architecture* kap. 14).

## Navneregler
Reglerne skrives ind i `src/README.md` i trin 8. Den bliver den eneste kilde til navnereglerne, og agenten læser dem dér.

**Grundreglen (Simon, 2026-12-05): navnet alene skal forklare, hvad funktionen gør. Hellere et langt navn end et uklart.** Man skal kunne læse navnet uden at se koden og sige, hvad den gør, og hvad den giver tilbage. Navnet nævner også en skjult virkning (gemmer, sletter, uploader). Agentens navneliste (#42 og frem) laves i trin 6.

| Hvad | Regel | Eksempel |
|---|---|---|
| Del-mappe | engelsk, som delen hedder i appen | `features/logbook` |
| Komponent | PascalCase, filnavn = komponentnavn, peger på designet | `LogCard.js` |
| Hook | `use` + det, den giver | `useLogs`, `useLogQuizForm` |
| Service | filen hedder det, den henter og gemmer | `logs.js`: `listenToLogs`, `saveLog`, `deleteLog` |
| Regler | `<emne>Rules.js`, rene funktioner uden React: beregner, sorterer, validerer og laver tekst | `quizRules.js` |
| Faste værdier | SCREAMING_SNAKE_CASE. Bruger kun én fil værdien, står den øverst i den fil. Kun værdier, som flere filer deler, står i `<del i ental>Constants.js` (#31) | `MAX_REVIEW_LENGTH` øverst i `LogQuizForm.js`, `MAX_RATING` i `quizConstants.js` |
| Funktioner | verbum + hvad den arbejder på. `handle…` = tryk, `on…` = prop, `is…`/`has…` = sand/falsk, `listenTo…` = lytter, `format…` = laver tekst (ikke `describe…`), `get…`/`calculate…` = beregning | `formatSignUp`, `getRecentQuizDates` |

**Ordliste** (ét ord pr. ting):
- **quiz**
- **log**: ét besøg i logbogen
- **rating**: stjerner plus en eventuel tekst, dokumentet i `ratings`. En variabel med et rating-dokument hedder `rating`, også når den vises som et review (`ReviewCard({rating})` viser `rating.review`).
- **review**: teksten og Reviews-skærmen
- **En rating (med review) skrives kun gennem loggen (logbook) og vises på quizsiderne (quizzes).** Feltet `rating` er stjernerne 1–5 i både log og rating-dokument (#29).
- **tag**

Firestore- og Storage-stierne hedder fortsat `entries`, så gemte data og reglerne virker uden deploy. Alle databasestier står ét sted, i `shared/services/firebase.js`: `USERS_COLLECTION = 'users'`, `LOGS_COLLECTION = 'entries'` og `RATINGS_COLLECTION = 'ratings'` (#27). `logs.js`, `photos.js` og `ratings.js` importerer dem derfra (de henter allerede `db`/`storage` dér). Så importerer `photos.js` ikke fra `logs.js` (det ville være en ring), og logbook henter ikke noget fra quizzes' service.

**Omdøbninger fra entry til log.** Reglen: **alle navne med Entry/entries bliver til Log/logs**, også variabler, props, komponenter, hooks, funktioner, konstanter og nøgler. Eksempler:
- `EntryCard` → `LogCard`, `useLogEntries` → `useLogs`, `useEntryPhotos` → `useLogPhotos`
- `services/logbook.js` → `logs.js`: `createLogEntryId` → `createLogId`, `saveLogEntry` → `saveLog`, `deleteLogEntry` → `deleteLog`, `listenToLogEntries` → `listenToLogs`, `getEntriesRef` → `getLogsRef`, `getEntryRef` → `getLogRef`, `toLogEntry` → `toLog`
- `photos.js`: `uploadEntryPhotos` → `uploadLogPhotos`, `listEntryPhotoUrls` → `listLogPhotoUrls`, `deleteEntryPhotos` → `deleteLogPhotos`, `getEntryPhotosRef` → `getLogPhotosRef`
- `createLogEntry` → `createLog`, `validateLogEntry` → `validateLog`, `getLogbookEntryRoute` → `getLogRoute`, `MIN_ENTRIES_FOR_SUGGESTION` → `MIN_LOGS_FOR_SUGGESTION`, `notEnoughEntries` → `notEnoughLogs`, `LogbookEntryScreen` → `LogScreen`, `logEntry`/`entry`/`entries` → `log`/`logs`
- `logbook/[entryId].js` → `[logId].js`, og `<Stack.Screen name="[entryId]" />` i `logbook/_layout.js` → `name="[logId]"`
- brugerteksten "refused the entry" → "refused the log", og "Could not save log entry" i `useLogQuizForm` → "Could not save log"

**Trin 6 starter med stierne:** de tre konstanter lægges i `shared/services/firebase.js`, og `logbook.js`, `photos.js` og `ratings.js` bruger dem. Så står `'entries'` kun ét sted, også i Storage-stien i `photos.js`, der i dag er en template-streng (`` `users/${userId}/entries/${entryId}/photos` ``). Ellers ville omdøbningen ændre stien til `logs/`, og de gemte fotos kunne ikke findes.

Derefter springer scriptet over: `Object.entries`, `Object.fromEntries`, `secureTextEntry` og `LOGS_COLLECTION = 'entries'`. Efter trin 6 må `grep -rni entr src` kun vise de fire.

**Omdøbninger fra review til rating** (når det er et rating-dokument):
- `ReviewCard({review})` → `ReviewCard({rating})`
- `getReviews` → `getRatingsWithReview`
- i `quiz/[id]/reviews.js`: `reviews` → `ratingsWithReview`, `handleDeleteReview(review)` → `handleDeleteReview(rating)`

## Færre små filer og ingen rodefiler
- **Suggest-arket:** de 8 filer bliver til 1, `SuggestionSheet.js` (ca. 130 linjer). Tilstandene (Found, Loading, NoneLeft, NotEnoughLogs, Error) og `SuggestionHeading`/`SuggestionMessage` bliver ikke-eksporterede funktioner i filen. Hvis `FoundSuggestion` var en egen fil, skulle den importere `SuggestionHeading` fra den fil, der selv importerer den (en cirkulær import).
- **Logbook-toppen (#35):** `LogbookStats` lægges ind i `LogbookHeader.js` med `StatTile` som privat funktion (ca. 50 linjer). I dag sender `LogbookHeader` loggene videre uden selv at bruge dem.
- **Datovælgeren (#36):** `DatePicker` lægges ind i `DateField.js` som ikke-eksporteret funktion (ca. 80 linjer). Kun `DateField` bruger den.
- **Fotos:** `PhotoThumbnail` flytter ind i `PhotoGrid.js`, og mappen `photoGrid/` forsvinder. `getPhotoSize` flyttes op over `styles`, så styles står nederst. `PhotoViewer.js` forbliver en egen fil. `RoundCloseButton` flytter med til logbook, fordi kun fotoene bruger den.
- **`format.js` deles efter emne:**
  - quizzer → `quizRules`, også `formatDaySubtitle`, fordi den tæller quizzer
  - dage og datoer → `dateRules`. `formatDayList` og `formatDayAndMonth` forbliver eksporteret, fordi `quizRules` også bruger dem.
  - rating → `ratingRules`
  - placering → `logRules`
  - `formatCount` → `quizRules` (eksporteret), fordi kun `formatQuizCount` og `formatRatingCount` i quizzes bruger den
  - `NO_VALUE` (`'—'`) → `shared/theme.js`. Det er det tegn, skærmen viser, når en værdi mangler, så det hører til udseendet. Quiz-, rating- og logreglerne bruger det (Simon, #24)
  - `formatTimeRange` bruges kun i `quizRules`, så den mister `export`.
- **Konstanterne følger én regel (#31):** står øverst i den eneste fil, der bruger dem. Kun delte værdier står i `…Constants.js`.
  - → `quizRules`: `LATE_NIGHT_CUTOFF_HOUR`, `UNNAMED_QUIZ_TITLE`, `SIGN_UP_DESCRIPTIONS`, `SIGN_UP_TAG_NAMES` (quizRules bliver ca. 160 linjer, men har stadig ét emne)
  - → `logRules`: `WINNING_PLACEMENT`, `MIN_PLACEMENT`, `MAX_PLACEMENT`, `SAVE_ERROR_MESSAGES`, `PHOTO_ERROR_MESSAGES`
  - → komponenter og hooks: `QUIZZES_SHOWN_PER_CALENDAR_DAY` (CalendarDay), de fire `MAX_…_LENGTH` (LogQuizForm), `RECENT_QUIZ_DATES_SHOWN` (useLogQuizForm), `LOGGABLE_FIELDS` (LoggableFieldsHint), `AUTH_ERROR_MESSAGES` (useLoginForm), `DELETE_ERROR_MESSAGE` (SwipeToDelete)
  - → skærme: `COPENHAGEN_REGION` (`map.js`), `TAB_ICONS` (`(tabs)/_layout.js`), `DELETE_LOG_CONFIRMATION` (`logbook/index.js`), `DELETE_REVIEW_CONFIRMATION` (`quiz/[id]/reviews.js`)
  - tilbage i `quizConstants`: `TAG_NAMES` og stjerneskalaen 1–5. Tilbage i `logbookConstants`: `MIN_LOGS_FOR_SUGGESTION`, `PHOTO_SOURCES`, `CAMERA_PERMISSION_DENIED`, `SUGGESTION_STATUS`
- **Andre små filer, der forsvinder:**
  - `utils/logbookStats.js` → `logRules`
  - `constants/days.js` → `dateRules`
  - `constants/map.js` → `map.js`-skærmen
  - `constants/layout.js` → `theme`

## Oprydning fra agentens rapport (ingen ny adfærd)
Appen gør stadig præcis det samme. Der flyttes, samles, omdøbes og omskrives (R-fund) kun.
1. **DRY (#5, #7):**
   - `formatQuizCount(count)` i quizRules erstatter de 3 steder med `formatCount(…, 'quiz', 'quizzes')`.
   - `formatRatingCount(count)` i ratingRules erstatter de 2 steder med `'rating', 'ratings'`.
   - `AverageRating` bruger `NO_VALUE` i stedet for sit eget `'—'`.
2. **Loggen skriver sin rating (#27, erstatter #6):** `createRating` og `getRatingRef` bliver i `logs.js`, fordi loggen gemmer sin rating i samme batch (Log er ejeren). `quizzes/services/ratings.js` læser kun (`listenToRatings`). Databasestierne står i `shared/services/firebase.js` (se Ordliste).
3. **Færre parametre (#9):** `uploadLogPhotos` laver mappens ref én gang og kalder `uploadLogPhoto(photosRef, imageUri, index)` med 3 parametre i stedet for 4.
4. **Reglen hos sit emne (#10):** `getLogById(logs, logId)` i logRules erstatter `entries.find(...)` i skærmen `[logId].js`, ligesom `getQuizById`.
5. **Signaturen viser, hvad der bruges (#11):** `deleteLog(userId, {id, quizId})`. Reviews-skærmen sender et rating-dokument, og det virker, fordi rating og log har samme id.
6. **Én tilstand for quizvalget (#34, R):** `selectedQuizId` og `isNamingOwnQuiz` i `useLogQuizForm` sættes altid sammen. De bliver til én `quizChoice` (`null`, et quiz-id eller `OWN_QUIZ`), og `isNamingOwnQuiz` og `selectedQuiz` beregnes ud fra den.
7. **Farverne til infoboksene ét sted (#37, R):** `getInfoBoxColors(quiz)` i quizRules giver `{price, deal, prize, signUp}` og erstatter `getPriceColors`, `getSignUpColors` og de to `getTagColors(TAG_NAMES.x)` i `QuizInfoBoxes`.
8. **Navne og tekster (#38, #39, #40):** `describeSignUp` → `formatSignUp`. `'Name your own'` (to gange i `QuizField`) bliver til `OWN_QUIZ_LABEL`. Prop'en `photoUrls` på `PhotoGrid` → `photoUris`, fordi Log a quiz sender lokale filer.

Desuden: død kode fjernes (#3), og den eneste kommentar i `app/` (linje 1 i `eslint.config.js`) slettes (#4).

## Rækkefølge
Arbejdet foregår på branchen `mobile-struktur` fra main.

Claude laver flytningerne med et Node-script i scratchpad. Scriptet:
- bruger `git mv`, så historikken bevares
- omskriver imports til `@/…` ud fra en flytteliste
- bevarer CRLF

Der kommer ét commit pr. trin, så hvert trin kan ses for sig:
0. Clean code-agenten (`.claude/agents/clean-code-reviewer.md`). Den køres med det samme, og planen rettes efter rapporten (se trin 0).
1. `jsconfig.json` med `@/`, og kommentaren i `eslint.config.js` slettes.
2. `shared/`.
3. `features/quizzes/`.
4. `features/account/`.
5. `features/logbook/` med de sammenlagte Suggest- og fotofiler og `RoundCloseButton`.
6. Stierne i konstanter først, derefter omdøbningen fra entry til log, inkl. ruten `[logId]`, og fra review til rating, hvor det er et rating-dokument.
7. `format.js` og konstanterne deles (#31), oprydningen fra agentens rapport laves, og de gamle mapper `components/`, `hooks/`, `services/`, `utils/` og `constants/` slettes.
8. `src/README.md` (kortet: træet, domænemodellen, de 5 regler for afhængigheder, navnereglerne og **den røde tråd, én linje pr. brugerhandling** (#33), fx "Log a quiz: `app/log-quiz.js` → `LogQuizForm` → `useLogQuizForm` → `logs.js` (log + rating i én batch) + `photos.js` · regler: logRules") og opdatering af `factory/agent/regler.md`:
   - linje 18: mapper for UI → `app/src/app/`, `app/src/features/*/components/`, `app/src/shared/components/` og `*Rules.js`/`*Constants.js`
   - linje 23: aldrig nogen `services/`-mappe
   - linje 35: den nye opbygning og navnereglerne

Derefter:
- `clean-code-reviewer` køres på hele branchen, og fundene under "Skal rettes" rettes.
- PR'en oprettes først, når Simon siger "push". Den merges, når han siger "merge".
- Simons egne opgaver bagefter (kodemetoden), begge ligesom `getSaveErrorMessage`:
  - #8: login-fejl ud fra fejlkoden i `useLoginForm`
  - #41: fejl ud fra fejlkoden ved sletning (`SwipeToDelete`) og fotos (`useLogPhotos`), og et pladsholder-billede, når et foto ikke kan vises
- Når han siger "push noterne", opdateres CLAUDE.md: afsnittet om opbygningen, navnereglerne, stien til `services/suggestions.js`, `STACK_SCREEN_OPTIONS` i `shared/navigation.js`, og "én fil pr. tilstand" udgår. Hukommelsen `flere-filer-clean-code` opdateres også.

## Verificering
**Agenten:** filen indlæses (agenten kan kaldes som `clean-code-reviewer`), og den første rapport er vist til Simon, før trin 1 begynder. Før PR'en skal den give "0 fund" under "Skal rettes".

**Efter hvert commit:**
- `npx eslint src` i `app/` giver 0 fejl, også `import/no-unresolved` for `@/`-stierne. Læser ESLint ikke jsconfig, tilføjes `import/resolver` i `eslint.config.js`.
- `npx expo export --platform ios` bygger.

**Tjekscript (scratchpad), der skal give 0 fund:**
- ingen imports fra de gamle mapper
- Firebase, `expo-image-picker` og `Linking` kun i `services/`-mapper
- ingen del importerer en anden dels `components/`
- `shared/` importerer intet fra `features/`
- `quizzes/` og `account/` importerer intet fra andre dele (#32)

**Emulatortest:** `rules-test` køres igen med de nye stier, så det er bekræftet, at gem og slet virker med de omdøbte funktioner:
- en log med fotos
- sletning af et review
- sletning af en "Name your own"-log
- en fremmed bruger kan ikke slette

**Simon på telefonen** (`npx expo start -c`):
- Quizzes, Calendar, Map, quizdetalje og Reviews (swipe sit eget review)
- Logbook: login, logout og swipe for at slette
- én log: tilføj et foto og vis det i fuld skærm
- Log a quiz: fotos, krydset og gem
- Suggest

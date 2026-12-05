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
- **Filnavne viser rollen (Simon):** "så man kan læse på filen hvad den vil indeholde". Skærmene flytter ud af `app/` til `features/<del>/screens/<Navn>Screen.js` (Simon valgte "i hver del", senere `ui/`, se femte kørsel). En rutefil i `app/` er én linje, der peger på skærmen, som Expo-bloggen anbefaler (*"create a /screens folder, with every route simply returning a screen component"*). Services hedder `…Service.js`, og shared-filerne får rollen i navnet. Se "Filnavne viser rollen" nedenfor.
- **Navneregel (Simon):** navnet alene skal forklare, hvad funktionen gør. Hellere et langt navn end et uklart. Agenten laver en liste over navne, der ikke opfylder reglen (#42 og frem).

**Femte kørsel (2026-12-05): visning eller logik på ét blik.** Simon: "Det skal være dummyproof og let at forstå om det er en fil med business logik eller med visning skærm". Agenten sammenlignede endelser, `ui/`+`logic/`, Feature-Sliced Design, Clean Architecture, stort/lille forbogstav og Spring Boot-lag.
- **Simon valgte `ui/` og `logic/`:** hver del og `shared/` får to mapper. `ui/` tegner (skærme og komponenter), og `logic/` tænker (hooks, services, regler og konstanter). Endelserne gælder stadig.
- **Ingen Spring-omdøbning og ingen Spring-ordbog i dokumenterne** (Simon: "ikke nødvendigt"). `…Service.js` bliver ikke til `…Repository.js`, fordi kun halvdelen af services taler med en database.
- Ja til #107–#112 (se "Oprydning", punkt 9–12, og navnetabellen).

Agenten køres igen på den færdige branch før PR'en, og ellers når Simon beder om det ("tjek clean code").

Coding-agenten i Actions kan også se `.claude/agents/`. Det er harmløst, fordi agenten kun læser og laver en rapport.

## Den nye opbygning
```
src/
├─ app/                 ADRESSERNE (Expo Router: filnavn = URL): _layout-filer + rutefiler på én linje
│                       export {default} from '@/features/logbook/ui/LogbookScreen';
├─ features/
│  ├─ quizzes/          Quizzes, Calendar, Map, quizdetalje, Reviews
│  │  ├─ ui/            TEGNER: QuizListScreen, CalendarScreen, MapScreen, QuizDetailScreen,
│  │  │                 QuizReviewsScreen, QuizCard, DayPicker, TagFilterChips, TagExplanationSheet,
│  │  │                 CalendarDayRow, MapDayHeader, QuizMapCard, QuizInfoBoxes, QuizActionButtons,
│  │  │                 ReviewCard, AverageRatingText, RatingSummaryLine
│  │  └─ logic/         TÆNKER: useRatings, quizService (kataloget), ratingService (læser ratings),
│  │                    externalLinkService, quizRules, ratingRules, quizConstants
│  ├─ logbook/          Logbook, én log, Log a quiz, Suggest, fotos
│  │  ├─ ui/            TEGNER: LogbookScreen, LogDetailScreen, LogQuizScreen, LogCard,
│  │  │                 LogbookHeader (+ stats), LoggableFieldsHint, SuggestionSheet, LogQuizForm,
│  │  │                 QuizField, DateField (+ picker), StarRatingPicker, PhotoGrid, PhotoViewer,
│  │  │                 RoundCloseButton
│  │  └─ logic/         TÆNKER: useLogs, useLogPhotos, useLogQuizForm, useSuggestionSheet,
│  │                    logService (log + rating i én batch), photoService,
│  │                    suggestionService (byttepunktet til ML-modellen), logRules,
│  │                    suggestionRules, logbookConstants
│  └─ account/          login
│     ├─ ui/            TEGNER: LoginForm
│     └─ logic/         TÆNKER: useLoginForm, useSignedInUser, authService
├─ shared/              byggeklodser og opslag, som flere dele bruger. Importerer aldrig fra features/
│  ├─ ui/               TEGNER: Button, Card, Chip, ChipRow, FieldLabel, TextField, InfoBox,
│  │                    BottomSheet, ScreenTitle, TabScreenSafeArea, Tag, TagList, SwipeToDeleteRow
│  └─ logic/            TÆNKER: themeConstants (farver, SCREEN_PADDING, NO_VALUE),
│                       navigationConstants (STACK_SCREEN_OPTIONS), routeRules (stierne),
│                       tagColorRules, dateRules, firebaseService (forbindelsen + databasestierne)
└─ README.md            kortet: træet, domænemodellen, reglerne, navnene og den røde tråd
```
**Til eksamen:** "`ui/` tegner, `logic/` tænker." Endelserne siger, hvad slags fil det er: `…Screen`, komponenter med stort forbogstav, `use…` (hook), `…Service` (taler med omverdenen), `…Rules` (rene regler), `…Constants` (faste værdier).
- **Logbook:** 1 mappe i stedet for 8.
- **Filer:** cirka 90 → 82 plus `README.md` (8 nye skærmfiler og `navigationConstants`, mens rutefilerne bliver til én linje).
- **Imports:** de korte stier `@/…` erstatter `../../../`. `app/jsconfig.json` indeholder `{"compilerOptions": {"paths": {"@/*": ["./src/*"]}}}` (trin 1). Expo SDK 58 læser den automatisk (`tsconfigPaths` er slået til som standard), og ESLint læser den gennem `import/resolver typescript` i `eslint.config.js`. Eksempel: `import Button from '@/shared/components/Button'`.

## Regler for, hvem der må bruge hvem
1. `app/` indeholder kun `_layout`-filer og rutefiler på én linje, der peger på en `…Screen` i `features/*/ui/`.
2. **`ui/` tegner kun:** vise, skjule og reagere på tryk. Alt, der regner noget ud om quizzer, logs eller ratings, ligger i `logic/` (#108). `useState`, der kun styrer udseendet (en liste er åben, et foto vises), må gerne stå i `ui/`.
3. **`logic/` importerer aldrig fra `ui/` og indeholder ingen JSX.**
4. **En skærm (`ui/…Screen.js`) må bruge alle dele**, fordi den sætter delene sammen. Fx sletter `QuizReviewsScreen` (quizzes) en log med `logService` (logbook), og `LogbookScreen` viser `LoginForm` (account). Resten af en del må bruge `shared/` og en anden dels `logic/`, men aldrig en anden dels `ui/`.
5. **Under skærmene afhænger delene kun af hinanden i én retning** (#32): logbook må bruge quizzes og account. quizzes og account bruger aldrig en anden del. Det er samme retning som pilene i domænemodellen (Log → Quiz) og forhindrer imports i ring (Acyclic Dependencies Principle, Martin, *Clean Architecture* kap. 14).
6. `shared/` bruger aldrig `features/`.
7. Kun `…Service.js`-filer importerer Firebase, `expo-image-picker` og `Linking`.

## Navneregler
Reglerne skrives ind i `src/README.md` i trin 8. Den bliver den eneste kilde til navnereglerne, og agenten læser dem dér.

**Grundreglen (Simon, 2026-12-05): navnet alene skal forklare, hvad funktionen gør. Hellere et langt navn end et uklart.** Man skal kunne læse navnet uden at se koden og sige, hvad den gør, og hvad den giver tilbage. Navnet nævner også en skjult virkning (gemmer, sletter, uploader). Agentens navneliste (#42 og frem) laves i trin 6.

| Hvad | Regel | Eksempel |
|---|---|---|
| **Filnavn** | **viser filens rolle**, så man kan læse på navnet, hvad filen indeholder (Simon) | se rækkerne herunder |
| Del-mappe | engelsk, som delen hedder i appen | `features/logbook` |
| Rute (`app/`) | Expo Routers navn (filnavn = URL), én linje | `(tabs)/logbook/index.js` |
| Mappe | `ui/` = tegner (skærme og komponenter), `logic/` = tænker (hooks, services, regler, konstanter) | `features/logbook/ui/`, `features/logbook/logic/` |
| Skærm | `<Navn>Screen.js` i `ui/` | `LogbookScreen.js`, `QuizDetailScreen.js` |
| Komponent | stort forbogstav, filnavn = komponentnavn, sidste ord = det, man ser i designet (#107). Eksempler: `Card`, `Sheet`, `Form`, `Field`, `Picker`, `Button`, `Header`, `Row`, `Grid`, `Chips` | `LogCard.js`, `CalendarDayRow.js`, `PhotoGrid.js` |
| Hook | `use` + det, den giver | `useLogs`, `useLogQuizForm` |
| Service | `<emne>Service.js`: det eneste lag, der taler med omverdenen (Firebase, kamera, kort-app) | `logService.js`: `listenToLogs`, `saveLogAndRating` |
| Regler | `<emne>Rules.js`, rene funktioner uden React: beregner, sorterer, validerer og laver tekst | `quizRules.js` |
| Faste værdier | SCREAMING_SNAKE_CASE. Bruger kun én fil værdien, står den øverst i den fil. Kun værdier, som flere filer deler, står i `<del i ental>Constants.js` (#31) | `MAX_REVIEW_LENGTH` øverst i `LogQuizForm.js`, `MAX_RATING` i `quizConstants.js` |
| Funktioner | verbum + hvad den arbejder på. `handle…` = tryk, `on…` = prop, `is…`/`has…` = sand/falsk, `listenTo…` = lytter, `format…` = laver tekst (ikke `describe…`), `build…` = laver et objekt i hukommelsen og gemmer intet, `save…` = gemmer i databasen (Simon, #83/#86/#96), `get…`/`calculate…` = beregning | `formatSignUp`, `getRecentQuizDates` |

**Ordliste** (ét ord pr. ting):
- **quiz**
- **log**: ét besøg i logbogen
- **rating**: stjerner plus en eventuel tekst, dokumentet i `ratings`. En variabel med et rating-dokument hedder `rating`, også når den vises som et review (`ReviewCard({rating})` viser `rating.review`).
- **review**: teksten og Reviews-skærmen
- **En rating (med review) skrives kun gennem loggen (logbook) og vises på quizsiderne (quizzes).** Feltet `rating` er stjernerne 1–5 i både log og rating-dokument (#29).
- **tag**

Firestore- og Storage-stierne hedder fortsat `entries`, så gemte data og reglerne virker uden deploy. Alle databasestier står ét sted, i `shared/logic/firebaseService.js`: `USERS_COLLECTION = 'users'`, `LOGS_COLLECTION = 'entries'` og `RATINGS_COLLECTION = 'ratings'` (#27). `logs.js`, `photos.js` og `ratings.js` importerer dem derfra (de henter allerede `db`/`storage` dér). Så importerer `photos.js` ikke fra `logs.js` (det ville være en ring), og logbook henter ikke noget fra quizzes' service.

**Omdøbninger fra entry til log.** Reglen: **alle navne med Entry/entries bliver til Log/logs**, også variabler, props, komponenter, hooks, funktioner, konstanter og nøgler. Eksempler:
- `EntryCard` → `LogCard`, `useLogEntries` → `useLogs`, `useEntryPhotos` → `useLogPhotos`
- `services/logbook.js` → `logs.js`: `createLogEntryId` → `createLogId`, `saveLogEntry` → `saveLog`, `deleteLogEntry` → `deleteLog`, `listenToLogEntries` → `listenToLogs`, `getEntriesRef` → `getLogsRef`, `getEntryRef` → `getLogRef`, `toLogEntry` → `toLog`
- `photos.js`: `uploadEntryPhotos` → `uploadLogPhotos`, `listEntryPhotoUrls` → `listLogPhotoUrls`, `deleteEntryPhotos` → `deleteLogPhotos`, `getEntryPhotosRef` → `getLogPhotosRef`
- `createLogEntry` → `createLog`, `validateLogEntry` → `validateLog`, `getLogbookEntryRoute` → `getLogRoute`, `MIN_ENTRIES_FOR_SUGGESTION` → `MIN_LOGS_FOR_SUGGESTION`, `notEnoughEntries` → `notEnoughLogs`, `LogbookEntryScreen` → `LogScreen`, `logEntry`/`entry`/`entries` → `log`/`logs`
- `logbook/[entryId].js` → `[logId].js`, og `<Stack.Screen name="[entryId]" />` i `logbook/_layout.js` → `name="[logId]"`
- brugerteksten "refused the entry" → "refused the log", og "Could not save log entry" i `useLogQuizForm` → "Could not save log"

**Trin 6 starter med stierne:** de tre konstanter lægges i `shared/logic/firebaseService.js`, og `logbook.js`, `photos.js` og `ratings.js` bruger dem. Så står `'entries'` kun ét sted, også i Storage-stien i `photos.js`, der i dag er en template-streng (`` `users/${userId}/entries/${entryId}/photos` ``). Ellers ville omdøbningen ændre stien til `logs/`, og de gemte fotos kunne ikke findes.

Derefter springer scriptet over: `Object.entries`, `Object.fromEntries`, `secureTextEntry` og `LOGS_COLLECTION = 'entries'`. Efter trin 6 må `grep -rni entr src` kun vise de fire.

**Omdøbninger fra review til rating** (når det er et rating-dokument):
- `ReviewCard({review})` → `ReviewCard({rating})`
- `getReviews` → `getRatingsWithReview`
- i `quiz/[id]/reviews.js`: `reviews` → `ratingsWithReview`, `handleDeleteReview(review)` → `handleDeleteReview(rating)`

## Filnavne viser rollen
**Skærme** (indholdet flytter fra `app/` til `features/<del>/ui/`, og rutefilen bliver til én linje):
- quizzes: `(tabs)/index.js` → `QuizListScreen`, `(tabs)/calendar.js` → `CalendarScreen`, `(tabs)/map.js` → `MapScreen`, `quiz/[id]/index.js` → `QuizDetailScreen`, `quiz/[id]/reviews.js` → `QuizReviewsScreen`
- logbook: `(tabs)/logbook/index.js` → `LogbookScreen`, `(tabs)/logbook/[logId].js` → `LogDetailScreen`, `log-quiz.js` → `LogQuizScreen`
- `_layout.js`-filerne bliver i `app/`. `TAB_ICONS` flytter ind i `(tabs)/_layout.js` (#31).

**Services:** `quizzes.js` → `quizService.js`, `ratings.js` → `ratingService.js`, `externalLinks.js` → `externalLinkService.js`, `logbook.js` → `logService.js`, `photos.js` → `photoService.js`, `suggestions.js` → `suggestionService.js`, `auth.js` → `authService.js`, `firebase.js` → `firebaseService.js`.

**shared:** `theme.js` → `themeConstants.js`, `tagColors.js` → `tagColorRules.js`, `navigation.js` deles i `navigationConstants.js` (`STACK_SCREEN_OPTIONS`) og `routeRules.js` (stierne).

**Komponenter uden type i navnet:** `TabScreen` → `TabScreenSafeArea` (den lægger skærmen inden for telefonens kanter og er ikke en skærm), `SwipeToDelete` → `SwipeToDeleteRow`, `CalendarDay` → `CalendarDayRow`, `AverageRating` → `AverageRatingText`, `StarRating` → `StarRatingPicker` (#54), `TagFilter` → `TagFilterChips` (#112).

Hooks hedder fortsat `use…` (Reacts egen regel, og ESLint genkender hooks på det).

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
2. **Loggen skriver sin rating (#27, erstatter #6):** `createRating` og `getRatingRef` bliver i `logs.js`, fordi loggen gemmer sin rating i samme batch (Log er ejeren). `quizzes/logic/ratingService.js` læser kun (`listenToRatings`). Databasestierne står i `shared/logic/firebaseService.js` (se Ordliste).
3. **Færre parametre (#9):** `uploadLogPhotos` laver mappens ref én gang og kalder `uploadLogPhoto(photosRef, imageUri, index)` med 3 parametre i stedet for 4.
4. **Reglen hos sit emne (#10):** `getLogById(logs, logId)` i logRules erstatter `entries.find(...)` i skærmen `[logId].js`, ligesom `getQuizById`.
5. **Signaturen viser, hvad der bruges (#11):** `deleteLog(userId, {id, quizId})`. Reviews-skærmen sender et rating-dokument, og det virker, fordi rating og log har samme id.
6. **Én tilstand for quizvalget (#34, R):** `selectedQuizId` og `isNamingOwnQuiz` i `useLogQuizForm` sættes altid sammen. De bliver til én `quizChoice` (`null`, et quiz-id eller `OWN_QUIZ`), og `isNamingOwnQuiz` og `selectedQuiz` beregnes ud fra den.
7. **Farverne til infoboksene ét sted (#37, R):** `getInfoBoxColors(quiz)` i quizRules giver `{price, deal, prize, signUp}` og erstatter `getPriceColors`, `getSignUpColors` og de to `getTagColors(TAG_NAMES.x)` i `QuizInfoBoxes`.
8. **Navne og tekster (#38, #39, #40):** `describeSignUp` → `formatSignUp`. `'Name your own'` (to gange i `QuizField`) bliver til `OWN_QUIZ_LABEL`. Prop'en `photoUrls` på `PhotoGrid` → `photoUris`, fordi Log a quiz sender lokale filer.
9. **Dropdown-teksten er en regel (#109, R):** `getDropdownText` i `QuizField` → `formatQuizDropdownText` i `logRules`, og `useLogQuizForm` giver teksten tilbage. `NAME_YOUR_OWN_LABEL` flytter til `logbookConstants`, fordi to filer så bruger den.
10. **Kalenderens optælling er en regel (#110, R):** `getQuizzesShownOnCalendarDay(quizzes, isExpanded)` og `countHiddenCalendarQuizzes(quizzes)` i `quizRules`. `QUIZZES_SHOWN_PER_CALENDAR_DAY` flytter med (ændrer #31). `isExpanded` bliver i `CalendarDayRow`, fordi det kun styrer udseendet.
11. **Formularen udleder ikke selv (#111, R):** `useLogQuizForm` giver `selectedQuizDays` tilbage, så `LogQuizForm` ikke skriver `form.selectedQuiz?.days ?? []`.
12. **`TagFilter` → `TagFilterChips` (#112, F).**

Desuden: død kode fjernes (#3), og den eneste kommentar i `app/` (linje 1 i `eslint.config.js`) slettes (#4).

## Trin 7b: quizlogikken delt efter ansvar (Simon, 2026-12-05)
`quizService` og `quizRules` findes ikke længere. Det gælder også, hvor de er nævnt ovenfor. Filnavnet skal forklare ansvaret.
- `quizCatalog.js`: hvilke quizzer findes (hentning, opslag, filtrering, titel, adresse). Ved F10 flyttes hentningen ud i en `…Service.js`, fordi kun services må importere Firebase.
- `quizSchedule.js`: hvornår er der quiz (dage, starttider, kalenderens optælling, seneste datoer)
- `quizTags.js`: tags og farver
- `quizFormatting.js`: quizdata til tekst

## Trin 7c: samme fordeling i resten af appen (Simon sagde ja, 2026-12-05)
Ingen filer hedder længere `…Rules`. Trin 8 (README og `factory/agent/regler.md`) bruger disse navne:
- `ratingRules` → `ratingCatalog`, `ratingStatistics`, `ratingFormatting`; `quizConstants` → `ratingConstants`
- `logRules` → `logCatalog`, `logForm` (bygger og validerer), `logStatistics`, `logFormatting`; `WINNING_PLACEMENT` → `logbookConstants`
- `suggestionRules` → `suggestionMatching`
- `dateRules` → `weekDates`, `dateFormatting`; `routeRules` → `routes`; `tagColorRules` → `tagColors`

## Rækkefølge
Arbejdet foregår på branchen `mobile-struktur` fra main.

Claude laver flytningerne med et Node-script i scratchpad. Scriptet:
- bruger `git mv`, så historikken bevares
- omskriver imports til `@/…` ud fra en flytteliste
- bevarer CRLF

Der kommer ét commit pr. trin, så hvert trin kan ses for sig:
0. Clean code-agenten (`.claude/agents/clean-code-reviewer.md`). Den køres med det samme, og planen rettes efter rapporten (se trin 0).
1. `jsconfig.json` med `@/`, og kommentaren i `eslint.config.js` slettes.
2. `shared/`. **2b:** shared-filerne og -komponenterne får rollen i navnet. **2c:** `shared/ui/` og `shared/logic/`.
3. `features/quizzes/ui/` og `logic/` med skærmene og `…Service`-navnene (inkl. #110 og #112).
4. `features/account/ui/` og `logic/`.
5. `features/logbook/ui/` og `logic/` med skærmene, `…Service`-navnene, #109, #111, de sammenlagte Suggest- og fotofiler og `RoundCloseButton`.
6. Stierne i konstanter først, derefter omdøbningen fra entry til log, inkl. ruten `[logId]`, og fra review til rating, hvor det er et rating-dokument.
7. `format.js` og konstanterne deles (#31), oprydningen fra agentens rapport laves, og de gamle mapper `components/`, `hooks/`, `services/`, `utils/` og `constants/` slettes.
8. `src/README.md` (kortet: træet, domænemodellen, de 5 regler for afhængigheder, navnereglerne , sætningen "`ui/` tegner, `logic/` tænker" og **den røde tråd, én linje pr. brugerhandling** (#33), fx "Log a quiz: `app/log-quiz.js` → `LogQuizForm` → `useLogQuizForm` → `logs.js` (log + rating i én batch) + `photos.js` · regler: logRules") og opdatering af `factory/agent/regler.md`:
   - linje 18: mapper for UI → `app/src/app/`, `app/src/features/*/ui/`, `app/src/shared/ui/` og `*Rules.js`/`*Constants.js`
   - linje 23: aldrig nogen `…Service.js`-fil
   - linje 35: den nye opbygning og navnereglerne

Derefter:
- `clean-code-reviewer` køres på hele branchen, og fundene under "Skal rettes" rettes.
- PR'en oprettes først, når Simon siger "push". Den merges, når han siger "merge".
- Simons egne opgaver bagefter (kodemetoden), begge ligesom `getSaveErrorMessage`:
  - #8: login-fejl ud fra fejlkoden i `useLoginForm`
  - #41: fejl ud fra fejlkoden ved sletning (`SwipeToDeleteRow`) og fotos (`useLogPhotos`), og et pladsholder-billede, når et foto ikke kan vises
- Når han siger "push noterne", opdateres CLAUDE.md: afsnittet om opbygningen, navnereglerne, stien til `features/logbook/logic/suggestionService.js`, `STACK_SCREEN_OPTIONS` i `shared/logic/navigationConstants.js`, og "én fil pr. tilstand" udgår. Hukommelsen `flere-filer-clean-code` opdateres også.

## Verificering
**Agenten:** filen indlæses (agenten kan kaldes som `clean-code-reviewer`), og den første rapport er vist til Simon, før trin 1 begynder. Før PR'en skal den give "0 fund" under "Skal rettes".

**Efter hvert commit:**
- `npx eslint src` i `app/` giver 0 fejl, også `import/no-unresolved` for `@/`-stierne. Læser ESLint ikke jsconfig, tilføjes `import/resolver` i `eslint.config.js`.
- `npx expo export --platform ios` bygger.

**Tjekscript (scratchpad), der skal give 0 fund:**
- ingen imports fra de gamle mapper
- Firebase, `expo-image-picker` og `Linking` kun i `…Service.js`-filer
- ingen JSX i `logic/`, og `logic/` importerer aldrig fra `ui/`
- ingen del importerer en anden dels `ui/` (undtagen skærme)
- `shared/` importerer intet fra `features/`
- `quizzes/` og `account/` importerer intet fra andre dele, undtagen fra skærmene (#32)
- hver rutefil i `app/` (undtagen `_layout`) er én linje, der peger på en `…Screen` i `features/*/ui/`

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

## Bilag: navneliste efter Simons navneregel (agentens #42–106)
**Simon sagde ja (2026-12-05) til hele listen** og til mønsteret `build…` (laver et objekt, gemmer intet) / `save…` (gemmer i databasen). Listen er lavet i trin 6 (#47 allerede i trin 3). #60 og #69 laves i trin 7, fordi `getInfoBoxColors` og `OWN_QUIZ` først opstår dér. #70 var allerede opfyldt med `NAME_YOUR_OWN_LABEL`.

Laves i trin 6 sammen med omdøbningen fra entry til log. Testen: kan man læse navnet alene og sige, hvad koden gør og giver tilbage, også når den gemmer, sletter eller uploader? #46 er Claudes rettelse af agentens `handleDeleteLogBehindReview`.

| # | Nu (efter planens omdøbning) | Nyt navn | Fil | Hvorfor |
|---|---|---|---|---|
| 42 | `selectedDay`, parametre `day`, `getNeighbourDay` | `selectedDayName`, `dayName`, `getNeighbourDayName` | `app/(tabs)/index.js` m.fl. | `day` ligner en dato |
| 43 | `LogScreen` | `LogDetailScreen` | `app/(tabs)/logbook/[logId].js` | viser én log, som QuizDetailScreen |
| 44 | `suggestion` (fra `useSuggestion`) | `suggestionSheet` | `app/(tabs)/logbook/index.js` | er arkets tilstand |
| 45 | `actions.close/.logQuiz/.seeQuiz/.showAnother/.retry` | `onClose`, `onLogQuiz`, `onSeeQuiz`, `onShowAnotherSuggestion`, `onRetrySuggestion` | `app/(tabs)/logbook/index.js` | funktions-props starter med `on` |
| 46 | `handleDeleteReview(rating)` | `handleDeleteReviewAndItsLog(rating)` | `app/quiz/[id]/reviews.js` | sletter hele loggen |
| 47 | `hiddenCount` | `hiddenQuizCount` | `CalendarDay.js` | siger, hvad der tælles |
| 48 | `quizDates`, `hasQuizDates` | `recentQuizDates`, `hasRecentQuizDates` | `DateField.js`, `useLogQuizForm` | de seneste datoer |
| 49 | `handleChange` | `handleChangeDate` | `DatePicker.js` | siger, hvad der ændres |
| 50 | `form` | `logQuizForm`, `loginForm` | `LogQuizForm.js`, `LoginForm.js` | `form` siger intet |
| 51 | `isOpen`, `handleToggleList` | `isQuizListOpen`, `handleToggleQuizList` | `QuizField.js` | siger, hvilken liste |
| 52 | `hasChoice` | `hasChosenQuiz` | `QuizField.js` | siger, hvad der er valgt |
| 53 | `getDropdownText` | `formatQuizDropdownText` | `QuizField.js` | laver tekst |
| 54 | `StarRating` | `StarRatingPicker` | `StarRating.js` | er et valg, som DayPicker |
| 55 | `isFilled(value, rating)` | `isStarFilled(starValue, rating)` | `StarRating.js` | siger, at det er stjerner |
| 56 | `onAnotherOne` | `onShowAnotherSuggestion` | `FoundSuggestion.js` | samme navn som hookens |
| 57 | `NoneLeft`, `noneLeft` | `NoSuggestionsLeft`, `noSuggestionsLeft` | `NoneLeft.js` | siger, hvad der mangler |
| 58 | `NotEnoughLogs`, `notEnoughLogs` | `NotEnoughLogsForSuggestion`, `notEnoughLogsForSuggestion` | `NotEnoughEntries.js` | siger, hvad det ikke rækker til |
| 59 | `PREVIOUS_DAY`, `NEXT_DAY` | `PREVIOUS_DAY_STEP`, `NEXT_DAY_STEP` | `MapDayHeader.js` | er et skridt (-1/+1) |
| 60 | `getInfoBoxColors` | `getQuizInfoBoxColors` | `QuizInfoBoxes.js` | matcher komponenten |
| 61 | `VARIANTS` | `VARIANT_STYLES` | `Button.js` | styles pr. variant |
| 62 | `shownPhotoUrl` | `fullScreenPhotoUri` | `PhotoGrid.js` | fotoet i fuld skærm |
| 63 | `confirmation` (prop) | `confirmationTexts` | `SwipeToDelete.js` | titel og tekst |
| 64 | `deleteRow` | `deleteRowOrShowError` | `SwipeToDelete.js` | viser også fejlboksen |
| 65 | `WEEK_DAYS` | `WEEK_DAY_NAMES` | `dateRules.js` | er navne |
| 66 | `CAMERA_PERMISSION_DENIED` | `CAMERA_PERMISSION_DENIED_CODE` | `logbookConstants` | er en fejlkode |
| 67 | `MAX_PLACEMENT_LENGTH` | `MAX_PLACEMENT_DIGITS` | `LogQuizForm.js` | antal cifre |
| 68 | `addPhotos` (useLogPhotos) | `pickAndUploadPhotos` | `useLogPhotos.js` | uploader med det samme |
| 69 | `OWN_QUIZ` | `OWN_QUIZ_CHOICE` | `useLogQuizForm.js` | en værdi af `quizChoice` |
| 70 | `OWN_QUIZ_LABEL` | `NAME_YOUR_OWN_LABEL` | `QuizField.js` | samme ord som i appen |
| 71 | `selectQuiz` | `selectQuizAndLatestDate` | `useLogQuizForm.js` | sætter også datoen |
| 72 | `selectOwnQuiz` | `selectNameYourOwn` | `useLogQuizForm.js` | samme ord som i appen |
| 73 | `addPhotos` (useLogQuizForm) | `pickAndAddPhotos` | `useLogQuizForm.js` | viser kun fotoene først |
| 74 | `removePhoto` | `removePickedPhoto` | `useLogQuizForm.js` | sletter intet gemt |
| 75 | `saveLogWithPhotos` | `uploadPhotosAndSaveLog` | `useLogQuizForm.js` | fotos først, så loggen |
| 76 | `save` | `validateAndSaveLog` | `useLogQuizForm.js` | validerer også |
| 77 | `switchMode` | `toggleCreatingAccount` | `useLoginForm.js` | siger, hvilke tilstande |
| 78 | `submit` | `logInOrCreateAccount` | `useLoginForm.js` | siger, hvad der sendes |
| 79 | `useSuggestion` | `useSuggestionSheet` | `useSuggestion.js` | styrer arket |
| 80 | `suggestion` (felt i hooken) | `foundSuggestion` | `useSuggestion.js` | kun sat, når et forslag er fundet |
| 81 | `showSuggestion` | `fetchAndShowSuggestion` | `useSuggestion.js` | henter også |
| 82 | `openDirections` | `openDirectionsInMapsApp` | `externalLinks.js` | åbner kort-appen |
| 83 | `createLogId` | `generateNewLogId` | `logs.js` | gemmer intet |
| 84 | `saveLog` | `saveLogAndRating` | `logs.js` | gemmer også ratingen |
| 85 | `deleteLog` | `deleteLogWithRatingAndPhotos` | `logs.js` | sletter også rating og fotos |
| 86 | `createRating` | `buildRatingFromLog` | `logs.js` | gemmer intet |
| 87 | `toLog` | `convertDocumentToLog` | `logs.js` | siger, hvad den laver om |
| 88 | `result` | `pickerResult` | `photos.js` | `result` siger intet |
| 89 | `takePhotoWithCamera` | `askPermissionAndTakePhoto` | `photos.js` | beder også om adgang |
| 90 | `quizzesData`, `tagsData` | `quizzesJson`, `tagsJson` | `quizzes.js` | siger kilden |
| 91 | `toRating` | `convertDocumentToRating` | `ratings.js` | som #87 |
| 92 | `getCurrentWeek` | `getDaysOfCurrentWeek` | `dateRules.js` | dagsnavn og dato pr. dag |
| 93 | `formatTime` | `formatStartTime` | `quizRules` | kun starttiden |
| 94 | `formatAverage` | `formatAverageRating` | `ratingRules` | gennemsnit af hvad |
| 95 | `formatQuizLabel` | `formatQuizNameAndDays` | `quizRules` | "Basement · Monday" |
| 96 | `createLog` | `buildLogFromFormFields` | `logRules` | gemmer intet |
| 97 | `validateLog` | `getLogValidationError` | `logRules` | giver fejltekst eller null |
| 98 | `getQuizzesForDay` | `getQuizzesOnDaySortedByTime` | `quizRules` | sorterer også |
| 99 | `getDestination` | `getDirectionsDestination` | `quizRules` | til kortvejledningen |
| 100 | `getLatestQuizDate` | `getMostRecentQuizDateOrToday` | `quizRules` | falder tilbage til i dag |
| 101 | `formatSignUp` | `formatSignUpDescription` | `quizRules` | det er beskrivelsen |
| 102 | `getEveningMinutes` | `getSortableStartMinutes` | `quizRules` | efter midnat sorteres sidst |
| 103 | `getRatingsForQuiz` | `getRatingsForQuizNewestFirst` | `ratingRules` | sorterer også |
| 104 | `findBestMatch` | `findBestSuggestion` | `suggestionRules` | giver en Suggestion |
| 105 | `toPreference` | `convertAverageRatingToPreference` | `suggestionRules` | siger, hvad den laver om |
| 106 | `calculateMatch` | `calculateMatchScore` | `suggestionRules` | tal fra 0 til 1 |

Bevidst uændret, selvom de er korte: `useLogs` og `useRatings` (de levende lister, ingen skrivning), `pickPhotos(source)` (gemmer intet) og `getQuizTitle` ("title" er designets ord).

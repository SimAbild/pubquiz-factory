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
│  │  ├─ services/         quizzes.js, ratings.js, externalLinks.js
│  │  ├─ quizRules.js      utils/quizzes + tag-opslag + quiztekster fra format.js (pris, tid, undertitel, antal)
│  │  ├─ ratingRules.js    utils/ratings + formatAverage + formatRatingOutOfMax
│  │  └─ quizConstants.js  constants/quizzes + TAG_NAMES + rating 1–5 + COPENHAGEN_REGION
│  ├─ logbook/             Logbook, én log, Log a quiz, Suggest, fotos
│  │  ├─ components/       LogCard, LogbookHeader, LogbookStats, LoggableFieldsHint,
│  │  │                    SuggestionSheet, FoundSuggestion, LogQuizForm, QuizField,
│  │  │                    DateField, DatePicker, StarRating, PhotoGrid, PhotoViewer
│  │  ├─ hooks/            useLogs, useLogPhotos, useLogQuizForm, useSuggestion
│  │  ├─ services/         logs.js, photos.js, suggestions.js (byttepunktet til ML-modellen)
│  │  ├─ logRules.js       utils/logEntry + logbookStats + formatPlacement
│  │  ├─ suggestionRules.js
│  │  └─ logbookConstants.js
│  └─ account/             login
│     ├─ components/       LoginForm
│     ├─ hooks/            useLoginForm, useSignedInUser
│     └─ services/         auth.js
├─ shared/                 byggeklodser, der intet ved om quizzer eller logs
│  ├─ components/          Button, Card, Chip, ChipRow, FieldLabel, TextField, InfoBox, BottomSheet,
│  │                       ScreenTitle, TabScreen, Tag, TagList, RoundCloseButton, SwipeToDelete
│  ├─ services/            firebase.js
│  ├─ theme.js             farver + SCREEN_PADDING (colors.js + layout.js)
│  ├─ tagColors.js         tagfarver + getTagColors (bruges af Tag og quizRules)
│  ├─ navigation.js        header-indstillinger, faneikoner og stier (navigation.js + routes.js)
│  └─ dateRules.js         dage og datoer + dato- og dagstekster fra format.js
└─ README.md               kortet: træet, flowet og navnereglerne
```
- **Logbook:** 1 mappe i stedet for 8.
- **Filer:** cirka 90 → 75.
- **Imports:** de korte stier `@/…` erstatter `../../../`. En ny `app/jsconfig.json` indeholder `{"compilerOptions": {"baseUrl": ".", "paths": {"@/*": ["./src/*"]}}}`. Expo SDK 58 læser den automatisk (`tsconfigPaths` er slået til som standard). Eksempel: `import Button from '@/shared/components/Button'`.

## Regler for, hvem der må bruge hvem
1. `app/` (skærmene) må bruge alt.
2. En del (`features/x`) må bruge `shared/` og en anden dels hooks, services og regler, men **aldrig en anden dels components**. Logbook henter fx quizzerne fra `quizzes/services`.
3. `shared/` bruger aldrig `features/`.
4. Kun `services/`-mapper importerer Firebase, billedvælgeren og kort-apps (som i dag).

## Navneregler
Reglerne skrives ind i `src/README.md` i trin 8. Den bliver den eneste kilde til navnereglerne, og agenten læser dem dér.

| Hvad | Regel | Eksempel |
|---|---|---|
| Del-mappe | engelsk, som delen hedder i appen | `features/logbook` |
| Komponent | PascalCase, filnavn = komponentnavn, peger på designet | `LogCard.js` |
| Hook | `use` + det, den giver | `useLogs`, `useLogQuizForm` |
| Service | filen hedder det, den henter og gemmer | `logs.js`: `listenToLogs`, `saveLog`, `deleteLog` |
| Regler | `<emne>Rules.js`, rene funktioner uden React: beregner, sorterer, validerer og laver tekst | `quizRules.js` |
| Faste værdier | `<del>Constants.js`, SCREAMING_SNAKE_CASE | `MAX_REVIEW_LENGTH` |
| Funktioner | `handle…` = tryk, `on…` = prop, `is…`/`has…` = sand/falsk, `listenTo…` = lytter, `format…` = tekst, `get…`/`calculate…` = beregning | |

**Ordliste** (ét ord pr. ting):
- **quiz**
- **log**: ét besøg i logbogen
- **rating**: stjerner plus en eventuel tekst, dokumentet i `ratings`
- **review**: teksten og Reviews-skærmen
- **tag**

Firestore- og Storage-stierne hedder fortsat `entries`, så gemte data og reglerne virker uden deploy. Servicen siger det med en konstant `LOGS_COLLECTION = 'entries'`.

**Omdøbninger fra entry til log:**
- `EntryCard` → `LogCard`
- `useLogEntries` → `useLogs`
- `useEntryPhotos` → `useLogPhotos`
- `services/logbook.js` → `logs.js`: `createLogEntryId` → `createLogId`, `saveLogEntry` → `saveLog`, `deleteLogEntry` → `deleteLog`, `listenToLogEntries` → `listenToLogs`
- `createLogEntry` → `createLog`, `validateLogEntry` → `validateLog`
- `getLogbookEntryRoute` → `getLogRoute`
- `MIN_ENTRIES_FOR_SUGGESTION` → `MIN_LOGS_FOR_SUGGESTION`
- variablerne `entry`/`entries` → `log`/`logs`
- `logbook/[entryId].js` → `[logId].js`

## Færre små filer og ingen rodefiler
- **Suggest-arket:** de 8 filer bliver til 2. De små tilstande (Loading, NoneLeft, NotEnoughLogs, Error, Heading, Message) bliver ikke-eksporterede funktioner i `SuggestionSheet.js`. `FoundSuggestion.js` forbliver en egen fil.
- **Fotos:** `PhotoThumbnail` flytter ind i `PhotoGrid.js`, og mappen `photoGrid/` forsvinder. `PhotoViewer.js` forbliver en egen fil.
- **`format.js` deles efter emne:**
  - quizzer → `quizRules`
  - dage og datoer → `dateRules`
  - rating → `ratingRules`
  - placering → `logRules`
  - `formatTimeRange`, `formatDayList` og `formatDayAndMonth` bruges kun i deres egen fil, så de mister `export`.
- **`constants/logbook.js` deles:**
  - rating 1–5 → `quizConstants`
  - `AUTH_ERROR_MESSAGES` → ind i `useLoginForm.js` (kun den bruger dem)
  - `DELETE_ERROR_MESSAGE` → ind i `SwipeToDelete.js`
  - resten → `logbookConstants`
- **Andre små filer, der forsvinder:**
  - `utils/logbookStats.js` → `logRules`
  - `constants/days.js` → `dateRules`
  - `constants/map.js` → `quizConstants`
  - `constants/layout.js` → `theme`

## Rækkefølge
Arbejdet foregår på branchen `mobile-struktur` fra main.

Claude laver flytningerne med et Node-script i scratchpad. Scriptet:
- bruger `git mv`, så historikken bevares
- omskriver imports til `@/…` ud fra en flytteliste
- bevarer CRLF

Der kommer ét commit pr. trin, så hvert trin kan ses for sig:
0. Clean code-agenten (`.claude/agents/clean-code-reviewer.md`). Den køres med det samme, og planen rettes efter rapporten (se trin 0).
1. `jsconfig.json` med `@/`.
2. `shared/`.
3. `features/quizzes/`.
4. `features/account/`.
5. `features/logbook/` med de sammenlagte Suggest- og fotofiler.
6. Omdøbningen fra entry til log, inkl. ruten `[logId]`.
7. `format.js` og `constants/logbook.js` deles, og de gamle mapper `components/`, `hooks/`, `services/`, `utils/` og `constants/` slettes.
8. `src/README.md` (kortet) og opdatering af `factory/agent/regler.md`:
   - linje 18: mapper for UI → `app/src/app/`, `app/src/features/*/components/`, `app/src/shared/components/` og `*Rules.js`/`*Constants.js`
   - linje 23: aldrig nogen `services/`-mappe
   - linje 35: den nye opbygning og navnereglerne

Derefter:
- `clean-code-reviewer` køres på hele branchen, og fundene under "Skal rettes" rettes.
- PR'en oprettes først, når Simon siger "push". Den merges, når han siger "merge".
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

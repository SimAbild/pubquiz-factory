# Kort over appen (`app/src`)

**`ui/` tegner, `hooks/` husker, `logic/` regner, `api/` taler med omverdenen.** Flowet går altid nedad: skærm → dele → hooks → logic og api.

## Træet

```
src/
├─ app/                 ADRESSERNE (filnavn = URL): _layout-filer og rutefiler på én linje
├─ features/
│  ├─ quizzes/          Quizzes, Calendar, Map, quizdetalje, Reviews
│  │  ├─ ui/            én mappe pr. skærm (se "Mapper i ui/")
│  │  │  ├─ quizList/   QuizListScreen + dens komponenter
│  │  │  ├─ calendar/   CalendarScreen …
│  │  │  ├─ map/        MapScreen …
│  │  │  ├─ quizDetail/ QuizDetailScreen …
│  │  │  └─ quizReviews/ QuizReviewsScreen …
│  │  ├─ hooks/         useRatings
│  │  ├─ logic/         quiz…, rating…
│  │  └─ api/           ratingService, externalLinkService
│  ├─ logbook/          Logbook, én log, Log a quiz, Suggest, fotos
│  │  ├─ ui/            logbook/, logQuiz/, logDetail/ + delte fotokomponenter
│  │  ├─ hooks/         useLogs, useLogQuizForm, useLogPhotos, useSuggestionSheet
│  │  ├─ logic/         log…, suggestionMatching, logbookConstants
│  │  └─ api/           logService, photoService, suggestionService
│  └─ account/          login
│     ├─ ui/
│     ├─ hooks/         useLoginForm, useSignedInUser
│     └─ api/           authService
└─ shared/              byggeklodser, som flere dele bruger
   ├─ ui/               Button, Card, Chip, Tag, BottomSheet, SwipeToDeleteRow …
   ├─ logic/            datoer, ruter, farver
   └─ api/              firebaseService
```

## Mapper i `ui/`

Hver skærm har sin egen mappe med skærmen og de komponenter, kun den bruger. Så kan man se, hvad en skærm består af, ved at åbne én mappe.

- **I en skærmmappe:** bruges kun af den skærm, fx `quizList/DayPicker`.
- **Løst i `ui/`:** deles af flere skærme i samme del, fx `quizzes/ui/AverageRatingText` (quizList og calendar) og `logbook/ui/PhotoGrid` (logQuiz og logDetail).
- **I `shared/ui/`:** bruges på tværs af delene, fx `Button` og `Card`.
- Mapperne hedder efter skærmene, ikke efter fanerne, fordi quizdetaljen, Reviews og Log a quiz ikke er faner. Fanen "Quizzes" er `quizList/`, så fanen, titlen og mappen bruger samme ord.
- Bruger en ny skærm en komponent fra en skærmmappe, flyttes komponenten op i `ui/`.

En del har kun de mapper, den har brug for: `account/` har intet at regne på og derfor ingen `logic/`.

Vejen gennem en del er en gaffel, fordi en hook både regner og henter:

```
ui/  →  hooks/  →  logic/
           ↘
            api/  →  Firebase, kamera, kort-app
```

En skærm må springe hooken over, når den kun skal gøre én ting ved et tryk (fx slette en log eller åbne kort-appen).

## Domænemodellen

```
User 1 ──◆ * Log 1 ──◆ 0..1 Rating
                 │ ──◆ * Photo
                 │
                 └──> 0..1 Quiz * ──> * Tag
```

- Loggen ejer sin rating og sine fotos: den opretter dem og sletter dem.
- En log uden quiz ("Name your own") gemmes kun i logbogen.
- **Skrivning følger ejeren (logbook). Visning følger skærmen (quizzes).**

## Hvem må bruge hvem

1. `app/` har kun `_layout`-filer og rutefiler på én linje, der peger på en `…Screen`.
2. `ui/` viser, skjuler og reagerer på tryk. Beregninger ligger i `logic/`.
3. `hooks/`, `logic/` og `api/` importerer aldrig fra `ui/` og har ingen JSX.
4. `logic/` regner kun: den importerer aldrig `hooks/` eller `api/`. `api/` importerer aldrig `hooks/`.
5. En skærm må bruge alle dele. Resten af en del må bruge `shared/` og andre deles `hooks/`, `logic/` og `api/`, aldrig deres `ui/`.
6. Under skærmene går pilene kun én vej: logbook → quizzes og account.
7. `shared/` bruger aldrig `features/`.
8. Kun `api/…Service.js` importerer Firebase, billedvælgeren og `Linking`.

ESLint håndhæver reglerne 1 og 3–8 og højst 3 parametre pr. funktion (`npx eslint src`). En forkert import bliver rød i editoren.

## Filnavne: `<emne><Ansvar>`

| Filnavn | Spørgsmål | Eksempel |
|---|---|---|
| `…Catalog` | Hvilke findes? | `quizCatalog`, `logCatalog` |
| `…Schedule`, `weekDates` | Hvornår? | `quizSchedule` |
| `…Tags`, `tagColors` | Hvilke mærker? | `quizTags`, `logTags` |
| `…Formatting` | Hvordan skrives det? | `ratingFormatting` |
| `…Statistics` | Hvad kan tælles? | `logStatistics` |
| `…Form` | Hvad bygges og valideres? | `logForm` |
| `…Matching` | Hvad passer til brugeren? | `suggestionMatching` |
| `routes` | Hvilke adresser? | `routes` |
| `…Constants` | Faste værdier, som flere filer deler | `logbookConstants` |
| `…Service` | Taler med omverdenen (ligger i `api/`) | `logService` |
| `use…` | Hook (ligger i `hooks/`) | `useLogs` |
| `…Screen` | Skærm | `LogbookScreen` |

- Ingen `…Rules`, `…Helpers` eller `…Utils`.
- Komponenter har stort forbogstav, og filnavnet er komponentens navn. Sidste ord siger, hvad man ser: `LogCard`, `PhotoGrid`.
- En konstant, som kun én fil bruger, står øverst i den fil.

## Funktionsnavne

Navnet alene skal sige, hvad funktionen gør. Hellere langt end uklart.

| Navn | Betyder |
|---|---|
| `handle…` | kører ved tryk |
| `on…` | prop, der modtager en funktion |
| `is…`, `has…` | sand eller falsk |
| `listenTo…` | Firestore-lytter |
| `format…` | laver tekst |
| `build…` | laver et objekt og gemmer intet |
| `save…` | gemmer i databasen |
| `get…`, `calculate…` | slår op eller regner |

## Ordliste

- **log**: ét besøg i logbogen. Firestore-stien hedder stadig `entries`.
- **rating**: stjerner 1–5 og en eventuel tekst.
- **review**: teksten og Reviews-skærmen.

## Den røde tråd

| Brugeren | Vejen gennem koden |
|---|---|
| finder en quiz | `QuizListScreen` → `quizCatalog` + `quizSchedule` + `useRatings` → `QuizCard` |
| finder vej | `MapScreen` → `QuizMapCard` → `externalLinkService` |
| logger en quiz | `LogQuizScreen` → `LogQuizForm` → `useLogQuizForm` → `logForm` → `photoService` → `logService` (log og rating i én batch) |
| sletter et review | `QuizReviewsScreen` → `SwipeToDeleteRow` → `logService` (log, rating og fotos) |
| beder om et forslag | `LogbookScreen` → `useSuggestionSheet` → `suggestionService` → `suggestionMatching` |
| logger ind | `LoginForm` → `useLoginForm` → `authService` |

`suggestionService.js` er stedet, hvor ML-modellen senere kobles på.

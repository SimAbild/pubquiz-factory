# Plan: Logbook "Top 5s" og Calendar pr. måned

Besluttet med Simon 2026-12-07. Kodes efter kodemetoden (CLAUDE.md, "Sådan arbejder vi"): Simon skriver funktionaliteten ud fra TODO-hints, Claude laver styling og viser facit efter "tjek koden". Branch: `mobile-kalender-maaned` fra main.

## Hvorfor
1. **Logbook** viser "Avg rating", som ikke er relevant for brugeren. Den skal vise **Quizzes · Wins · Top 5s** (antal gange på 1.–5. plads, så en sejr også er en top 5).
2. **Calendar** viser kun den aktuelle uge. Den skal vise **en måned ad gangen**, så brugeren kan **planlægge frem**.

## Simons valg
- Formål: kun planlægge fremad. Kalenderen viser ikke logs.
- Visning: **månedsgitter + dagens liste** (iOS Kalender-modellen, det mest brugte mønster på mobil).
- Top 5 = placering 1–5.
- Fravalgt: `react-native-calendars` (ny pakke og sværere at forklare til eksamen). Gitteret bygges selv.

## Fakta om dataene
Alle 17 quizzer kører hver uge, kun mandag til torsdag (`days` i `app/data/quizzes.json`, ingen datoer). Gitteret viser derfor samme ugemønster hver uge. Værdien er at se de rigtige datoer frem i tiden og trykke på en dato.

## Del 1: Logbook Top 5s (ca. 10 min)
- `app/src/features/logbook/logic/logStatistics.js`: `averageRating` erstattes af `topFiveCount` = logs med `placement !== null && placement <= TOP_FIVE_PLACEMENT`. `const TOP_FIVE_PLACEMENT = 5` står øverst i filen, fordi den er den eneste bruger. Importen `calculateAverage` fjernes. Mønsteret svarer til `winCount` på linjen over.
- `app/src/features/logbook/ui/LogbookHeader.js`: den tredje `StatTile` får `value={stats.topFiveCount}` og `label="Top 5s"`. Importen `formatAverageRating` fjernes.
- Telefon: Logbook viser Quizzes · Wins · Top 5s.

## Del 2: Calendar pr. måned (5 trin, hvert med noget at se på telefonen)

### Logik (Simon skriver)
- `shared/logic/weekDates.js`: eksportér de private hjælpere `getMondayBasedDayIndex` og `addDays`.
- **Ny** `shared/logic/monthDates.js` (Hvornår? for en måned):
  - `getFirstDayOfMonth(date)`
  - `addMonths(monthStart, step)`
  - `getMonthWeeks(monthStart)` → en liste af uger, hver med 7 `{date, isInMonth}`, mandag først (bruger `getMondayBasedDayIndex` og `addDays`)
  - `isBeforeToday(date)`: dage før i dag vises dæmpet uden prik
- `shared/logic/dateFormatting.js`: ny `formatMonthAndYear(date)` → "December 2026" (samme `toLocaleDateString(LOCALE, …)`-mønster som `formatDate`). Slet `formatWeekRange` og dens hjælper, når CalendarScreen ikke længere bruger dem (de bruges ingen andre steder).
- Genbruges uændret: `getDayName` og `isSameDay` (weekDates), `getQuizzesOnDaySortedByTime` og `countQuizzesForDay` (quizSchedule), `summarizeRatingsByQuiz` og `useRatings`.

### UI (Claude laver StyleSheet og layout, Simon skriver det, der reagerer og viser data)
- **Ny** `features/quizzes/ui/MonthHeader.js`: ‹ "December 2026" ›. Samme opbygning som `MapDayHeader.js` (Card + Ionicons chevrons). ‹ er deaktiveret på den aktuelle måned.
- **Ny** `features/quizzes/ui/MonthGrid.js`: en række med ugedagene (Mo … Su) og ugerne med dagceller. En celle viser datoen, en prik hvis der er en quiz den ugedag, markering af i dag og den valgte dag, og er dæmpet uden for måneden eller før i dag. Props samles i ét objekt (`weeks`, `selectedDate`, `hasQuizOnDate`, `onSelectDate`), fordi ESLint tillader højst 3 parametre.
- **Genbrug** `features/quizzes/ui/CalendarDayRow.js` under gitteret til den valgte dag (dato-badge, quizliste og "+N more" findes allerede).
- `features/quizzes/ui/CalendarScreen.js`: `useState` for `visibleMonth` (starter på denne måned) og `selectedDate` (starter i dag). Ved månedsskift vælges den 1. i den nye måned. Ugeløkken erstattes af `MonthHeader` → `MonthGrid` → `CalendarDayRow`.

### Trin (én TODO-blok pr. trin → Simon skriver → "tjek koden" → facit)
1. `formatMonthAndYear` og titlen "December 2026"
2. `getFirstDayOfMonth`, `addMonths` og `MonthHeader` med ‹ › (måneden skifter)
3. `getMonthWeeks` og `MonthGrid` tegner datoerne
4. Prikker (`countQuizzesForDay(quizzes, getDayName(date)) > 0`), i dag og dæmpede dage (`isBeforeToday`)
5. Tryk på en dag → `selectedDate` → `CalendarDayRow` viser dagens quizzer

## Bagefter (Claude)
- `app/src/README.md`: filnavnet `monthDates` (Hvornår?) og den røde tråd for kalenderen.
- Artifactet "Den røde tråd" (slug `d89d4076-ea5c-4621-89fc-ce8d7d4b6d56`): kalenderens filer under "Finde en quiz".
- CLAUDE.md under "Beslutninger": Logbook viser Quizzes/Wins/Top 5s, og Calendar er et månedsgitter med dagens liste, kun fremad.

## Verifikation
1. `npx eslint src` i `app/` er grøn.
2. Telefon:
   - Log en quiz med placering 3: Top 5s stiger med 1, Wins er uændret. Med placering 1 stiger begge.
   - Calendar: ‹ er deaktiveret i den aktuelle måned. › går til næste måned, og den 1. er valgt. Prikker vises kun på man–tors. Dage før i dag er dæmpede.
   - En onsdag viser 7 quizzer (efter "+N more"). Tryk på en quiz åbner detaljesiden.
   - En måned med 6 uger (fx marts 2027) og februar vises korrekt.
3. Clean code-agenten kører før PR'en.
4. PR → grøn → Simon siger "merge".

## Kilder (research om månedsvisning)
- Mantine MobileMonthView (gitter + dagens liste, iOS-modellen): https://mantine.dev/schedule/mobile-month-view
- SAP Fiori iOS Calendar usage: https://www.sap.com/design-system/fiori-design-ios/v25-11/components/calendar/usage
- Ubuntu calendar key journeys (swipe, i dag fremhævet): https://ubuntu.com/blog/app-patterns-applied-calendar-key-journeys
- NN/g Date Input (fuldt udskrevne månedsnavne, ikke-valgbare datoer gråtonet): https://www.nngroup.com/articles/date-input/
- react-native-calendars (fravalgt): https://github.com/wix/react-native-calendars

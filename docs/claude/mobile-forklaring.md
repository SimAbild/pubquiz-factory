# Mobile: forklaring til eksamen

Teksten stod før i afleveringen. Underviseren vil kun have billeder og kode, så forklaringerne ligger her til den mundtlige. Kodeudsnittene er de samme som i `app/aflevering/mobile.docx`.

## Opbygning (side 1)

Koden er delt i fire lag, og et kald går altid nedad. Skærmen (`ui`) tegner, en hook (`hooks`) husker tilstanden, `logic` regner med rene funktioner, og `api` er det eneste lag, der taler med Firebase, billedvælgeren og kort-apps. Figur 1 viser det med Login: `LoginForm` tegner formularen, `useLoginForm` husker email, kodeord og fejl, `authFormatting` laver fejlteksten, og `authService` kalder Firebase.

ESLint tjekker, at et lag ikke importerer opad, og mappen `app/` indeholder kun adresser, der peger på skærmene. Alle featurene på de næste sider er bygget på samme måde, og hver side viser skærmen, de vigtigste stykker kode og en forklaring.

## 1. Quiz-liste med dag og tag-filter

Forsiden er en `FlatList`, der får quizzerne i `quizzesShown` som `data` og tegner hver quiz som et `QuizCard`. Øverst i listen (`ListHeaderComponent`) ligger titlen, `DayPicker` til at vælge dag og `TagFilterChips` til at vælge tag, og er der ingen quizzer, vises teksten "No quizzes added yet". Trykker man på et kort, sender `router.push` en videre til quizzens side med `getQuizRoute`, og trykker man på et tag på kortet, åbner `TagExplanationSheet` med tagets forklaring. Skærmen husker den valgte dag, det valgte tag og det tag, der forklares, og den starter på dagens dag og uden tag.

Selve udvælgelsen ligger ikke i skærmen, men i `quizCatalog.js` og `quizSchedule.js`. `getQuizzesOnDaySortedByTime` finder quizzerne på dagen, og `filterQuizzesByTag` beholder dem med det valgte tag eller alle, hvis intet tag er valgt. `getSortableStartMinutes` regner starttiden om til minutter og lægger 24 timer til tider før klokken 6, så en quiz, der starter klokken 00:00, kommer sidst på aftenen og ikke først, og quizzer uden starttid kommer nederst.

## 2. Kalender

Skærmen består af tre dele under titlen. `MonthHeader` viser måneden med pile til forrige og næste måned, og pilen til forrige måned er slået fra i den nuværende måned (`isPreviousDisabled`). `MonthGrid` tegner ugerne i måneden med `getMonthWeeks`, markerer de dage, hvor `hasQuizOnDate` siger, at der er en quiz, og lader en vælge en dag. `CalendarDayRow` viser quizzerne på den valgte dag, og trykker man på en, sender `router.push` en videre til quizzens side. `key` på `CalendarDayRow` er datoen, så rækken starter forfra, når man vælger en anden dag.

Når man skifter måned, regner `handleChangeMonth` den nye måned ud med `addMonths` og vælger en ny dag med `getDefaultSelectedDate`, så der altid er en valgt dag. Quizzerne i `quizzes.json` har ugedage og ikke datoer, så `hasQuizOnDate` oversætter datoen til en ugedag med `getDayName` og spørger `hasQuizOnDay`, der tæller, om ugedagen har mindst én quiz.

## 3. Kort

Kortet er et `MapView` fra `react-native-maps`, hvor hver quiz på den valgte dag tegnes som en `Marker` på sine koordinater. Den valgte nål får en anden farve (`pinColor`), og når en nål er valgt, vises `QuizMapCard` nederst med knapperne Details og Directions, som åbner quizzens side og rutevejledning. Øverst ligger `MapDayHeader`, hvor man skifter dag med pilene, og skiftet nulstiller den valgte nål.

Kun quizzer med både breddegrad og længdegrad i `quizzes.json` kommer på kortet, og det afgør `hasLocation`, som `getQuizzesWithLocation` bruger til at frasortere resten. Trykker man et andet sted på kortet, nulstiller `handlePressMap` valget, men ikke hvis trykket var på en nål (`MARKER_PRESS_ACTION`).

## 4. Quiz-detalje, Reviews og Directions

Detaljesiden finder quizzen ud fra id i adressen med `useLocalSearchParams` og viser en rullende del og en fast del nederst. Den rullende del har titel, gennemsnitlig rating fra logbøgerne (`RatingSummaryLine`), tags og informationsbokse (`QuizInfoBoxes`). Den faste del er `QuizActionButtons` med tre knapper: Quiz page åbner stedets egen hjemmeside og vises kun, hvis quizzen har en `quizUrl`, Reviews viser, hvad andre brugere har skrevet, og Directions åbner rutevejledning.

`openDirectionsInMapsApp` vælger Apple Maps på iOS og Google Maps på Android med `Platform.OS`, og `getDirectionsDestination` finder målet: koordinaterne, hvis quizzen har dem, ellers adressen og ellers navnet efterfulgt af København.

## 5. Login

Formularen er et `Card` med to `TextField`, en fejltekst, en knap og et link til at skifte mellem at logge ind og oprette en bruger. Den henter alt fra hooken `useLoginForm`: felterne får deres værdi og `onChangeText` derfra, og knappens tekst og linkets tekst kommer fra `texts`, som er forskellig for login og oprettelse. Fejlteksten vises kun, hvis `loginForm.error` har en værdi.

`isCreatingAccount` afgør, om `logInOrCreateAccount` kalder `createAccount` eller `logIn` i `authService.js`, og de to funktioner kalder Firebase Authentication. Går noget galt, oversætter `getLogInErrorMessage` Firebases fejlkode til en tekst, man kan forstå, fx `auth/invalid-credential` til "Wrong email or password", og en ukendt kode vises sammen med koden i teksten. Logbook-fanen viser formularen, indtil man er logget ind.

## 6. Logbook med Top 5s

Øverst i logbogen viser `LogbookHeader` titlen, en Log out-knap og tre felter med antal quizzer, antal sejre og antal top 5s, som `calculateLogbookStats` har regnet ud. Trykker man på feltet Top 5s, åbner `TopFiveSheet` et ark, hvor hver log vises som et `LogCard`, og hvis listen er tom, står der en tekst om at logge en quiz med en placering fra 1 til 5. Under overskriften viser logbogen quizaftenerne som kort med den nyeste øverst.

`getTopFiveLogs` beholder de logs, hvor placeringen er 5 eller bedre, og sorterer dem efter placering og, ved samme placering, nyeste først. Funktionerne i `logStatistics.js` er rene funktioner uden Firebase, så de kun regner på den liste af logs, de får.

## 7. Log a quiz med fotos

Formularen er en `ScrollView` med felter for quiz, dato, placering og holdnavn, og udsnittet viser den nederste del: en rating med stjerner (`StarRatingPicker`), et review (`TextField`), fotos (`PhotoGrid`), en eventuel fejltekst og knappen Save to logbook, som er slået fra, mens der gemmes eller vælges billeder. Formularen holder ikke selv styr på tilstanden, men får værdier og funktioner fra hooken `useLogQuizForm`, og felterne ændres med `changeField`. Fotoene tilføjes fra kamera eller bibliotek med `pickAndAddPhotos` og vises som forhåndsvisning.

`validateAndSaveLog` bygger en log af formularens felter og tjekker den med `getLogValidationError`, som kræver en quiz, et holdnavn og en rating, og hvis noget mangler, vises fejlen i stedet for at gemme. Ellers kalder den `uploadPhotosAndSaveLog`, som først uploader fotoene til Firebase Storage og derefter gemmer loggen. `saveLogAndRating` gemmer loggen og ratingen samtidig med `writeBatch`, så den ene ikke kan blive gemt uden den anden, og ratingen gemmes kun, når quizzen findes i appen, altså ikke ved "Name your own". `pickPhotos` giver billedernes adresser eller en tom liste, hvis man annullerer. Efter en gemt log beder appen serveren om at træne modellen igen med `requestModelRetraining`.

## 8. Suggest

Suggest åbner som et ark (`SuggestionSheet`), der viser én af fem tilstande ud fra `status`: for få logs, henter forslag, fandt et forslag, ingen forslag tilbage eller fejl. `FoundSuggestion` viser quizzens navn, dage, starttid og adresse, dens tags og, hvor mange procent den passer (`matchPercent`), og knapperne See quiz og Another one, som viser det næstbedste forslag.

`getUntriedQuizzes` finder de quizzer, man ikke har logget eller sprunget over, og for hver af dem laver `buildQuizFeatures` de fem tal, som modellen får: prisen, hvor stor en del af quizzens tags man har mødt, hvad man i gennemsnit har givet quizzer med de samme tags, quizzens gennemsnitsrating og ugedagen. Tallene sendes til modellen fra ML-delen, der kører på Google Cloud Run, og den svarer med sandsynligheden for, at man kan lide quizzen, og `pickBestMatch` vælger den højeste. Svarer serveren ikke, falder `fetchSuggestion` tilbage på en enkel regel, der bruger gennemsnittet af ens egne ratings pr. tag, så Suggest altid giver et svar.

`useLogQuizForm` er på 111 linjer og returnerer mange værdier. Fotodelen kunne flyttes ud i en egen hook, så den hook, der håndterer formularen, bliver kortere.

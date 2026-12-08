# Lektion 2: Find en quiz

Status: 1 Appen åbner ✅ · **2 Find en quiz ← nu** · 3 Log ind · 4 Log en quiz · 5 Slet et review · 6 Få et forslag · 7 Hele tråden

Tid: ca. 40 min. Del den gerne i to: trin 1–4 (quizlisten) og trin 5–7 (quizdetaljen).

Brugerens vej:

```
Quizzes-fanen → vælg dag → vælg tag → tryk på et tag i et kort → tryk på kortet
          → Quizdetalje → Quiz page / Directions → Reviews
```

---

## Trin 1: Quizlisten tegnes

**Du ser:**

```
┌───────────────────────────────┐
│ Quizzes                       │
│ Tuesday 8 Dec · 3 quizzes     │
│ [Mon 7][Tue 8][Wed 9] …       │
│ [All][Free][Drop-in] …        │
│ ┌───────────────────────────┐ │
│ │ Farfars Bodega ★4.2  19:00│ │
│ │ [Free][Prize]        Free │ │
│ └───────────────────────────┘ │
└───────────────────────────────┘
```

**Koden:** [pubquiz-factory/app/src/features/quizzes/ui/quizList/QuizListScreen.js](../../../app/src/features/quizzes/ui/quizList/QuizListScreen.js)

```js
export default function QuizListScreen() {
    const quizzes = getAllQuizzes();
    const tags = getAllTags();
    const week = getDaysOfCurrentWeek();
    const ratings = useRatings();
    const [selectedDayName, setSelectedDayName] = useState(getTodayName());
    const [selectedTag, setSelectedTag] = useState(null);
    const [explainedTag, setExplainedTag] = useState(null);

    const ratingSummaries = summarizeRatingsByQuiz(ratings);
    const quizzesShown = filterQuizzesByTag(getQuizzesOnDaySortedByTime(quizzes, selectedDayName), selectedTag);
    const subtitle = formatDaySubtitle(selectedDayName, getDateOfDay(week, selectedDayName), quizzesShown.length);
```

Funktionen har tre dele, og de står altid i denne rækkefølge:

1. **Hent data:** quizzer, tags, ugen og ratings.
2. **Husk valg:** tre `useState`.
3. **Regn ud:** hvad der skal vises, ud fra 1 og 2.

Så kommer `return (…)` med det, der tegnes.

> **Nyt begreb: quizzerne kommer fra en JSON-fil**
> - **Fil:** [pubquiz-factory/app/src/features/quizzes/logic/quizCatalog.js](../../../app/src/features/quizzes/logic/quizCatalog.js)
>
> ```js
> import quizzesJson from '../../../../data/quizzes.json';
>
> export function getAllQuizzes() {
>     return quizzesJson;
> }
> ```
>
> - **Hvad:** `import` kan også hente en JSON-fil. Så bliver den til et almindeligt array. Filen er [pubquiz-factory/app/data/quizzes.json](../../../app/data/quizzes.json), og det er den, fabrikken (AI-agenten) tilføjer nye quizzer til.
> - **Hvorfor en funktion og ikke bare `quizzesJson` direkte:** skærmen ved ikke, *hvor* quizzerne kommer fra. Når quizzerne senere skal hentes fra Firestore, ændres kun denne fil.

> **Nyt begreb: `useState`**
> - **Hvad:** fra `react`. Komponenten husker en værdi mellem tegninger. Du får to ting tilbage: værdien og en funktion, der ændrer den.
>
> ```js
> const [selectedDayName, setSelectedDayName] = useState(getTodayName());
> ```
>
> - `selectedDayName` er værdien nu, fx `'Tuesday'`. `setSelectedDayName` er funktionen, der skifter den. `useState(getTodayName())` sætter startværdien til dagen i dag.
> - **Billede:** en tavle på væggen. `selectedDayName` er det, der står på tavlen. `setSelectedDayName('Wednesday')` visker ud og skriver noget nyt, og **så tegner React skærmen igen** med den nye værdi.
> - **Hvorfor ikke en almindelig variabel (`let day = …`):** den ville blive nulstillet ved hver tegning, og React ville ikke vide, at den er ændret.
> - **Hvorfor `null`:** `useState(null)` betyder "intet valgt". `selectedTag === null` er "All", og `explainedTag === null` er "ingen forklaring åben".

> **Nyt begreb: værdier, der regnes ud, i stedet for at blive gemt**
> - `quizzesShown` og `subtitle` er **ikke** state. De regnes ud forfra ved hver tegning ud fra dag og tag.
> - **Hvorfor:** gemte man listen i state også, kunne den komme ud af trit med den valgte dag. Nu er der kun én sandhed (dag + tag), og resten følger med.
> - Læs linjen indefra og ud: `getQuizzesOnDaySortedByTime(...)` (quizzer på dagen, sorteret efter tid) → `filterQuizzesByTag(..., selectedTag)` (kun dem med tagget).

### Ratings kommer live fra Firestore

**Koden:** [pubquiz-factory/app/src/features/quizzes/hooks/useRatings.js](../../../app/src/features/quizzes/hooks/useRatings.js)

```js
export default function useRatings() {
    const [ratings, setRatings] = useState([]);

    useEffect(() => {
        return listenToRatings(setRatings);
    }, []);

    return ratings;
}
```

**Og:** [pubquiz-factory/app/src/features/quizzes/api/ratingService.js](../../../app/src/features/quizzes/api/ratingService.js)

```js
export function listenToRatings(onChange) {
    return onSnapshot(collection(db, RATINGS_COLLECTION), (snapshot) => onChange(snapshot.docs.map(convertDocumentToRating)));
}
```

> **Nyt begreb: en hook (`use…`)**
> - **Hvad:** en funktion, der starter med `use` og selv bruger `useState` eller `useEffect`. Den samler "husk noget + hent noget" ét sted, så skærmen bare skriver `const ratings = useRatings();`.
> - **Hvorfor:** quizdetaljen og reviews-skærmen skal også bruge ratings. Med en hook skrives lytningen kun én gang.

> **Nyt begreb: `useEffect(() => {…}, [])`**
> - **Hvad:** fra `react`. Koden indeni kører **efter** skærmen er tegnet. `[]` til sidst betyder "kun én gang, når skærmen åbner".
> - **Hvorfor ikke direkte i funktionen:** komponenten kører ved *hver* tegning. Så ville man starte en ny lytning til Firestore hver gang, og der ville hurtigt være hundredvis af dem.
> - **`return listenToRatings(...)`:** det, man returnerer fra `useEffect`, er **oprydningen**. `onSnapshot` returnerer en "stop med at lytte"-funktion, og React kalder den, når skærmen lukkes.

> **Nyt begreb: `onSnapshot` (Firestore)**
> - **Hvad:** fra `firebase/firestore`. Den lytter på samlingen `ratings` og kalder funktionen **hver gang noget ændrer sig**, også når en anden bruger gemmer en rating.
> - **Flowet:** Firestore ændres → `onSnapshot` kalder `onChange` → det er `setRatings` → state ændres → skærmen tegnes igen → stjernerne opdateres.
> - **`db`** kommer fra [pubquiz-factory/app/src/shared/api/firebaseService.js](../../../app/src/shared/api/firebaseService.js). Det er det eneste sted, appen forbinder til Firebase.
> - **Hvorfor i `api/`:** `api/…Service.js` er det eneste lag, der taler med omverdenen. Skærmen ved ikke, at der findes Firestore.

> **Nyt begreb: `FlatList`**
> - **Hvad:** fra `react-native`. En liste, man kan scrolle i. Du giver den et array (`data`) og en opskrift på én række (`renderItem`), og så gentager den opskriften for hver quiz.
> - `keyExtractor={(quiz) => quiz.id}`: hver række får et unikt id, så React ved, hvilket kort der er hvilket, når listen skifter.
> - `ListHeaderComponent`: titel, dage og tags **over** listen. De scroller med.
> - `ListEmptyComponent`: det, der vises, når der ingen quizzer er den dag.
> - **Hvorfor ikke `ScrollView`:** `FlatList` tegner kun de rækker, der er på skærmen. Det er bygget til lister, der kan blive lange.

---

## Trin 2: Du trykker på en dag

**Du ser:** onsdag bliver orange, og listen og underteksten skifter.

**Koden i skærmen:**

```js
<DayPicker week={week} selectedDayName={selectedDayName} onSelectDay={setSelectedDayName} quizzes={quizzes} />
```

**Koden i komponenten:** [pubquiz-factory/app/src/features/quizzes/ui/quizList/DayPicker.js](../../../app/src/features/quizzes/ui/quizList/DayPicker.js)

```js
export default function DayPicker({week, selectedDayName, onSelectDay, quizzes}) {
    return (
        <ChipRow>
            {week.map(({dayName, date}) => {
                const isSelected = dayName === selectedDayName;
                return (
                    <Pressable
                        key={dayName}
                        style={[styles.day, isSelected && styles.selectedDay]}
                        onPress={() => onSelectDay(dayName)}
                    >
```

**Hvad sker der, når du trykker:**

```
tryk på "Wed 9"
  → onPress kalder onSelectDay('Wednesday')
  → onSelectDay ER setSelectedDayName (sendt ned fra skærmen)
  → state i QuizListScreen = 'Wednesday'
  → QuizListScreen tegnes igen
  → quizzesShown regnes ud for onsdag, og DayPicker får det nye selectedDayName
  → "Wed 9" er orange, og listen viser onsdagens quizzer
```

> **Nyt begreb: props, og hvorfor `on…`**
> - **Hvad:** props er det, man giver en komponent, ligesom argumenter til en funktion: `<DayPicker week={week} … />` → `function DayPicker({week, …})`.
> - **Data går ned, besked går op:** skærmen ejer state'en og sender **værdien** (`selectedDayName`) og **funktionen** (`onSelectDay`) ned. `DayPicker` ændrer aldrig selv noget. Den siger bare "brugeren trykkede på onsdag".
> - **Navnereglen:** en prop, der modtager en funktion, hedder `on…` (`onSelectDay`, `onPress`). En funktion, der kører ved tryk, hedder `handle…`.
> - **Hvorfor:** `DayPicker` kan genbruges, fordi den ikke ved, *hvad* der skal ske ved et tryk.

> **Nyt begreb: `.map()` i JSX og `key`**
> - **Hvad:** `week.map(...)` laver én knap pr. dag. `map` laver et nyt array, her et array af knapper, som React tegner.
> - **`key={dayName}`:** hvert element i en liste skal have et unikt `key`, så React kan holde styr på dem. Mangler det, får du en gul advarsel.
> - **`({dayName, date})`:** henter de to felter direkte ud af hvert dag-objekt (destructuring).

> **Nyt begreb: `Pressable`**
> - **Hvad:** fra `react-native`. En boks, man kan trykke på. `onPress` er funktionen, der kører.
> - **Hvorfor `onPress={() => onSelectDay(dayName)}` og ikke `onPress={onSelectDay(dayName)}`:** uden `() =>` kaldes funktionen **med det samme**, når knappen tegnes, ikke når man trykker. Pilen gør det til en opskrift, der først køres ved tryk.

> **Nyt begreb: style-arrays `[styles.day, isSelected && styles.selectedDay]`**
> - **Hvad:** `style` kan få en liste. React Native lægger dem oven på hinanden fra venstre mod højre, og det sidste vinder.
> - **`isSelected && styles.selectedDay`:** er `isSelected` `true`, bliver det til `styles.selectedDay` (orange baggrund). Er den `false`, bliver det til `false`, som React Native springer over.
> - **Hvorfor:** grundudseendet står ét sted, og "valgt" lægges bare ovenpå.

> **Nyt begreb: `ChipRow` og en vandret `ScrollView`**
> - **Fil:** [pubquiz-factory/app/src/shared/ui/ChipRow.js](../../../app/src/shared/ui/ChipRow.js)
>
> ```js
> <ScrollView
>     horizontal
>     showsHorizontalScrollIndicator={false}
>     style={styles.scroller}
>     contentContainerStyle={styles.chips}
> >
> ```
>
> - **Hvad:** `ScrollView` (fra `react-native`) med `horizontal` kan scrolles fra side til side, så alle 7 dage kan være der på en smal skærm.
> - `showsHorizontalScrollIndicator={false}`: ingen grå scrollbar.
> - `marginHorizontal: -SCREEN_PADDING`: rækken går helt ud til skærmkanten, så knapperne ikke bliver klippet midt i skærmen, når man scroller.
> - **Hvorfor en egen komponent:** dagene og tag-filtrene bruger samme række. Derfor ligger den i `shared/ui/`.

---

## Trin 3: Du trykker på et tag-filter

**Du ser:** tagget bliver mørkt, og kun quizzer med det tag er tilbage.

**Koden:** [pubquiz-factory/app/src/features/quizzes/ui/quizList/TagFilterChips.js](../../../app/src/features/quizzes/ui/quizList/TagFilterChips.js)

```js
<ChipRow>
    <Chip label="All" isSelected={selectedTag === null} onPress={() => onSelectTag(null)} />
    {tagNames.map((tagName) => (
        <Chip
            key={tagName}
            label={tagName}
            isSelected={selectedTag === tagName}
            onPress={() => onSelectTag(tagName)}
        />
    ))}
</ChipRow>
```

**Filtreringen:** [quizCatalog.js](../../../app/src/features/quizzes/logic/quizCatalog.js)

```js
export function filterQuizzesByTag(quizzes, tagName) {
    return tagName === null ? quizzes : quizzes.filter((quiz) => quiz.tags.includes(tagName));
}
```

Det er samme mønster som i trin 2: `onSelectTag` er `setSelectedTag` fra skærmen.

> **Nyt begreb: `Chip`**
> - **Fil:** [pubquiz-factory/app/src/shared/ui/Chip.js](../../../app/src/shared/ui/Chip.js). En rund knap, der bruger de samme to teknikker som `DayPicker`: `Pressable` og style-arrayet `[styles.chip, isSelected && styles.selectedChip]`.

> **Nyt begreb: `? :` (ternary)**
> - **Hvad:** `betingelse ? hvisJa : hvisNej` er en `if/else` på én linje, der giver en værdi.
> - Her: intet tag valgt (`null`) → alle quizzer. Ellers → kun dem, hvis `tags` indeholder tagget.

---

## Trin 4: Du trykker på et tag inde i et kort

**Du ser:** et ark glider op nedefra med tagget og dets forklaring (fra `tags.json`). Baggrunden bliver mørk. Tryk på "Got it", krydset eller baggrunden for at lukke.

**Vejen gennem koden:**

```
QuizListScreen  onPressTag={setExplainedTag}
  → QuizCard     <TagList tags={quiz.tags} onPressTag={onPressTag} />
    → TagList    <Tag onPress={onPressTag && (() => onPressTag(tag))} />
      → Tag      <Pressable onPress={onPress} disabled={!onPress}>
```

Tryk → `setExplainedTag('Free')` → skærmen tegnes igen → `TagExplanationSheet` får `tagName='Free'` → arket vises.

**Koden:** [pubquiz-factory/app/src/shared/ui/TagList.js](../../../app/src/shared/ui/TagList.js)

```js
{tags.map((tag) => (
    <Tag key={tag} name={tag} onPress={onPressTag && (() => onPressTag(tag))} />
))}
```

> **Nyt begreb: `onPressTag && (() => …)`, et tag, der kun nogle gange kan trykkes på**
> - `TagList` bruges både på kortet (kan trykkes på) og på quizdetaljen (kan ikke). Er `onPressTag` ikke givet, er den `undefined`, og så bliver hele udtrykket `undefined`.
> - I `Tag.js` står `disabled={!onPress}`. Uden en funktion kan tagget ikke trykkes på.
> - **Hvorfor:** én komponent til begge steder, så der ikke findes to næsten ens tag-komponenter.

> **Nyt begreb: tag-farver med `??` og en standardværdi**
> - **Fil:** [pubquiz-factory/app/src/shared/logic/tagColors.js](../../../app/src/shared/logic/tagColors.js)
>
> ```js
> export function getTagColors(tagName) {
>     return TAG_COLORS_BY_NAME[tagName] ?? TAG_COLORS.neutral;
> }
> ```
>
> - `??` betyder "hvis venstre side er `null` eller `undefined`, så brug højre side". Et tag uden egen farve (fx `Drop-in`) bliver neutralt.
> - I `Tag.js` står `function Tag({name, colors = getTagColors(name), onPress})`. `= …` er en **standardværdi**: giver man ingen `colors`, beregnes de ud fra navnet.

**Arket:** [pubquiz-factory/app/src/features/quizzes/ui/quizList/TagExplanationSheet.js](../../../app/src/features/quizzes/ui/quizList/TagExplanationSheet.js)

```js
<BottomSheet isVisible={tagName !== null} onClose={onClose}>
    <View style={styles.header}>
        {tagName && <Tag name={tagName} />}
        <Pressable style={styles.closeButton} onPress={onClose} accessibilityLabel="Close">
            <Ionicons name="close" size={CLOSE_ICON_SIZE} color={COLORS.text} />
        </Pressable>
    </View>
    <Text style={styles.description}>{description}</Text>
    <Button title="Got it" onPress={onClose} />
</BottomSheet>
```

> **Nyt begreb: `{tagName && <Tag … />}`, at vise noget kun nogle gange**
> - **Hvad:** er `tagName` `null`, tegnes ingenting. Har den en værdi, tegnes `<Tag>`. Det er JSX's måde at skrive "if" på.
> - `isVisible={tagName !== null}`: arket er åbent, så længe der er et tag at forklare. `onClose` sætter det til `null` igen (`() => setExplainedTag(null)` i skærmen).
> - **Hvorfor én værdi og ikke to:** `explainedTag` siger både *om* arket er åbent, og *hvilket* tag det handler om. Med to state-værdier kunne de modsige hinanden.

> **Nyt begreb: `accessibilityLabel="Close"`**
> - Krydset har ingen tekst. Skærmlæseren (VoiceOver) læser "Close" højt for blinde brugere.

**Det fælles ark:** [pubquiz-factory/app/src/shared/ui/BottomSheet.js](../../../app/src/shared/ui/BottomSheet.js)

```js
export default function BottomSheet({isVisible, onClose, children}) {
    const insets = useSafeAreaInsets();
    return (
        <Modal visible={isVisible} transparent animationType="slide" onRequestClose={onClose}>
            <Pressable style={styles.backdrop} onPress={onClose} />
            <View style={[styles.sheet, {paddingBottom: insets.bottom + SHEET_BOTTOM_SPACING}]}>
                <View style={styles.handle} />
                {children}
            </View>
        </Modal>
    );
}
```

> **Nyt begreb: `Modal`**
> - **Hvad:** fra `react-native`. Et lag, der lægges **oven på hele appen**, også over fanebjælken.
> - `transparent`: laget er gennemsigtigt, så man kan se skærmen bagved. `animationType="slide"`: glider op nedefra. `onRequestClose`: Androids tilbage-knap lukker det.
> - **Backdrop:** den første `Pressable` fylder resten af skærmen (`flex: 1`) med en halvmørk farve. Trykker man dér, lukkes arket.
> - **Handle:** den lille grå streg øverst (`styles.handle`) er kun pynt. Den viser, at det er et ark.

> **Nyt begreb: `useSafeAreaInsets()`**
> - **Hvad:** fra `react-native-safe-area-context`. Det er samme pakke som `SafeAreaView` i lektion 1, men giver **tallene** i stedet for en boks, fx `insets.bottom = 34` på en iPhone med hjemmelinje.
> - **Hvorfor tal her:** arket skal have sin egen afstand (`SHEET_BOTTOM_SPACING = 16`) **plus** hjemmelinjen. Det kan kun regnes ud med tal.

> **Nyt begreb: `Card`, der kun nogle gange kan trykkes på**
> - **Fil:** [pubquiz-factory/app/src/shared/ui/Card.js](../../../app/src/shared/ui/Card.js)
>
> ```js
> if (onPress) {
>     return (
>         <Pressable style={[styles.card, style]} onPress={onPress}>
>             {children}
>         </Pressable>
>     );
> }
> return <View style={[styles.card, style]}>{children}</View>;
> ```
>
> - Med `onPress` bliver kortet en `Pressable`, ellers en almindelig `View`. Samme udseende, to slags opførsel.
> - **`style` som prop:** `[styles.card, style]` gør, at den, der bruger `Card`, kan lægge ekstra styling ovenpå (`QuizCard` giver `gap: 10`).
> - **Hvorfor tryk på et tag ikke også åbner kortet:** det inderste `Pressable` (tagget) fanger trykket først.

---

## Trin 5: Du trykker på kortet, og quizdetaljen åbner

**Du ser:** quizdetaljen glider ind fra højre, med ‹ øverst til venstre.

```
┌───────────────────────────────┐
│ ‹                             │
│ Farfars Bodega                │
│ Wednesday · 19:00             │
│ ★ 4.2  average of 5 ratings…  │
│ [Free][Prize]                 │
│ ┌─────────┐ ┌───────────────┐ │
│ │ Price   │ │ Deal for …    │ │
│ └─────────┘ └───────────────┘ │
│ ┌───────────────────────────┐ │
│ │ Sign-up                   │ │
│ └───────────────────────────┘ │
│ [        Quiz page          ] │
│ [ Directions ] [  Reviews   ] │
└───────────────────────────────┘
```

**Koden i quizlisten:**

```js
onPress={() => router.push(getQuizRoute(item.id))}
```

**Adressen:** [pubquiz-factory/app/src/shared/logic/routes.js](../../../app/src/shared/logic/routes.js)

```js
export function getQuizRoute(quizId) {
    return `/quiz/${quizId}`;
}
```

> **Nyt begreb: `router`**
> - **Hvad:** et objekt fra `expo-router`, som du bruger til at skifte skærm fra koden. `router.push('/quiz/farfars-bodega')` lægger et nyt kort **oven på** bunken (Stacken fra lektion 1). `router.back()` tager det øverste kort af igen.
> - **Hvorfor ikke en `<Link>`:** kortet er en `Pressable`, der skal gøre noget ved tryk. `router.push` kan kaldes fra en hvilken som helst funktion.
> - **Billede:** adressen er som en URL på en hjemmeside. `router.push` er at klikke på et link.

> **Nyt begreb: `routes.js`, alle adresser ét sted**
> - **Hvorfor:** adressen `/quiz/…` bruges fra quizlisten, kalenderen og kortet. Står den ét sted og ændres (fx til `/quizzes/…`), skal kun én linje rettes, og man kan ikke stave den forkert et andet sted.
> - **`` `/quiz/${quizId}` ``:** backticks laver en *template string*. `${…}` indsætter værdien, fx `/quiz/farfars-bodega`.

**Rutefilen:** [pubquiz-factory/app/src/app/quiz/[id]/index.js](../../../app/src/app/quiz/%5Bid%5D/index.js)

```js
export {default} from '@/features/quizzes/ui/quizDetail/QuizDetailScreen';
```

> **Nyt begreb: mappen `[id]` med firkantede parenteser**
> - **Hvad:** et **dynamisk** stykke af adressen. `[id]` passer til alt: `/quiz/farfars-bodega`, `/quiz/basement-monday` og så videre. Én fil dækker alle 17 quizzer.
> - Det, der står på pladsen, gemmes under navnet `id`, fordi mappen hedder `[id]`.

**Skærmen:** [pubquiz-factory/app/src/features/quizzes/ui/quizDetail/QuizDetailScreen.js](../../../app/src/features/quizzes/ui/quizDetail/QuizDetailScreen.js)

```js
export default function QuizDetailScreen() {
    const {id} = useLocalSearchParams();
    const quiz = getQuizById(getAllQuizzes(), id);
    const ratings = useRatings();

    if (!quiz) {
        return <Text style={styles.notFound}>Quiz not found</Text>;
    }
```

> **Nyt begreb: `useLocalSearchParams()`**
> - **Hvad:** en hook fra `expo-router`, der læser værdierne fra adressen. På `/quiz/farfars-bodega` giver den `{id: 'farfars-bodega'}`.
> - **Hvorfor kun id'et og ikke hele quizzen:** en adresse kan kun indeholde tekst. Skærmen slår selv quizzen op med `getQuizById`. Så virker adressen også, hvis man kommer fra kalenderen eller kortet.

> **Nyt begreb: `if (!quiz) return …` (tidlig retur)**
> - Findes id'et ikke (fx en slettet quiz), vises "Quiz not found", og resten af funktionen springes over. Uden den ville `quiz.tags` crashe appen.

```js
<View style={styles.screen}>
    <ScrollView contentContainerStyle={styles.content}>
        <ScreenTitle title={getQuizTitle(quiz)} subtitle={formatQuizSubtitle(quiz)} />
        <RatingSummaryLine … />
        <TagList tags={quiz.tags} />
        <QuizInfoBoxes quiz={quiz} />
    </ScrollView>
    <View style={styles.actions}>
        <QuizActionButtons quiz={quiz} onPressReviews={() => router.push(getQuizReviewsRoute(quiz.id))} />
    </View>
</View>
```

> **Nyt begreb: `ScrollView` til fast indhold, knapperne udenfor**
> - **Hvorfor `ScrollView` her og `FlatList` i listen:** detaljesiden har et fast antal dele (titel, tags, bokse), ikke en liste, der kan vokse.
> - **Hvorfor knapperne står uden for `ScrollView`:** de bliver i bunden, også når man scroller i en lang beskrivelse. `ScrollView` får resten af pladsen, og knappernes `View` ligger fast nedenunder.
> - `contentContainerStyle`: styling til *indholdet* inde i scrollen (padding, gap). `style` ville style selve rammen.

> **Nyt begreb: `TagList` uden `onPressTag`**
> - Her gives ingen `onPressTag`, så tags'ene kan ikke trykkes på (se trin 4).

> **Nyt begreb: bokse med farve efter tag**
> - [pubquiz-factory/app/src/features/quizzes/ui/quizDetail/QuizInfoBoxes.js](../../../app/src/features/quizzes/ui/quizDetail/QuizInfoBoxes.js) viser Price, Deal, Prizes og Sign-up. Farverne kommer fra `getQuizInfoBoxColors` i `quizTags.js`, så Price er grøn, når quizzen er gratis.
> - `{quiz.deal && <InfoBox … />}`: boksen vises kun, hvis quizzen har et tilbud. Samme `&&`-mønster som i trin 4.

---

## Trin 6: Du trykker på Quiz page eller Directions

**Du ser:** Quiz page åbner stedets hjemmeside i Safari. Directions åbner Apple Maps med ruten.

**Koden:** [pubquiz-factory/app/src/features/quizzes/ui/quizDetail/QuizActionButtons.js](../../../app/src/features/quizzes/ui/quizDetail/QuizActionButtons.js)

```js
<View style={styles.actions}>
    {quiz.quizUrl && <Button title="Quiz page" onPress={() => openWebsite(quiz.quizUrl)} />}
    <View style={styles.row}>
        <Button title="Directions" variant="secondary" onPress={() => openDirectionsInMapsApp(quiz)} style={styles.rowButton} />
        <Button title="Reviews" variant="secondary" onPress={onPressReviews} style={styles.rowButton} />
    </View>
</View>
```

**Knappen:** [pubquiz-factory/app/src/shared/ui/Button.js](../../../app/src/shared/ui/Button.js)

```js
export default function Button({title, onPress, variant = 'primary', iconName, isDisabled = false, style}) {
    const variantStyles = VARIANT_STYLES[variant];
    return (
        <Pressable
            style={[styles.button, variantStyles.button, isDisabled && styles.disabled, style]}
            onPress={onPress}
            disabled={isDisabled}
        >
            {iconName && <Ionicons name={iconName} size={ICON_SIZE} color={variantStyles.text.color} />}
            <Text style={[styles.title, variantStyles.text]}>{title}</Text>
        </Pressable>
    );
}
```

```js
const VARIANT_STYLES = {
    primary: StyleSheet.create({
        button: {backgroundColor: COLORS.primary, borderColor: COLORS.primary},
        text: {color: COLORS.onPrimary},
    }),
    secondary: StyleSheet.create({
        button: {backgroundColor: COLORS.surface, borderColor: COLORS.border},
        text: {color: COLORS.text},
    }),
```

> **Nyt begreb: `variant` og `VARIANT_STYLES`**
> - **Hvad:** én knap-komponent med flere udseender. `variant="primary"` er orange med hvid tekst (Quiz page). `variant="secondary"` er hvid med mørk tekst (Directions, Reviews).
> - **`VARIANT_STYLES[variant]`:** samme opslag som `TAB_ICONS[route.name]` i lektion 1. Ud fra ordet findes det rigtige sæt styles.
> - **`variant = 'primary'`:** standardværdi. Skriver man ingen variant, bliver knappen orange.
> - **Stilene lægges i lag:** `[styles.button, variantStyles.button, isDisabled && styles.disabled, style]` = form → farve → gennemsigtig hvis slået fra → det ekstra, der kommer udefra.
> - **Ikonets farve:** `color={variantStyles.text.color}` gør, at ikonet altid har samme farve som teksten.
> - **Hvorfor:** alle knapper i appen har samme form. Kun farven skifter. En ny variant er bare ét nyt objekt.

> **Nyt begreb: `style={styles.rowButton}` med `flex: 1`**
> - `Button` tager imod `style` og lægger den sidst. `rowButton: {flex: 1}` gør, at Directions og Reviews deler rækken ligeligt (50/50).

**Linkene:** [pubquiz-factory/app/src/features/quizzes/api/externalLinkService.js](../../../app/src/features/quizzes/api/externalLinkService.js)

```js
export function openWebsite(url) {
    return Linking.openURL(url);
}

export function openDirectionsInMapsApp(quiz) {
    const destination = encodeURIComponent(getDirectionsDestination(quiz));
    const directionsUrl = Platform.OS === 'ios'
        ? `http://maps.apple.com/?daddr=${destination}`
        : `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
    return Linking.openURL(directionsUrl);
}
```

> **Nyt begreb: `Linking.openURL`**
> - **Hvad:** fra `react-native`. Den beder telefonen åbne en adresse i den rigtige app: `https://…` i browseren, `maps.apple.com` i Apple Maps.
> - **Hvorfor i `api/`:** den taler med omverdenen (andre apps). Derfor bor den i en `…Service.js`, ligesom Firestore.

> **Nyt begreb: `Platform.OS`**
> - **Hvad:** fra `react-native`. Er `'ios'` på iPhone og `'android'` på Android. iPhone får Apple Maps, Android får Google Maps.

> **Nyt begreb: `encodeURIComponent`**
> - **Hvad:** indbygget i JavaScript. Den gør tekst sikker at sætte ind i en URL: mellemrum bliver `%20`, `æ` bliver `%C3%A6`. Uden den ville en adresse som "Store Regnegade 26B" ødelægge linket.

---

## Trin 7: Du trykker på Reviews

**Du ser:** en ny skærm lægges ovenpå med gennemsnit, antal ratings og en liste med reviews. Nederst står **Write a review**.

**Koden:** `onPressReviews={() => router.push(getQuizReviewsRoute(quiz.id))}` → `/quiz/farfars-bodega/reviews` → [pubquiz-factory/app/src/app/quiz/[id]/reviews.js](../../../app/src/app/quiz/%5Bid%5D/reviews.js) → [QuizReviewsScreen.js](../../../app/src/features/quizzes/ui/quizReviews/QuizReviewsScreen.js)

```js
export default function QuizReviewsScreen() {
    const {id} = useLocalSearchParams();
    const ratings = useRatings();
    const user = useSignedInUser();
    const quizRatings = getRatingsForQuizNewestFirst(ratings, id);
    const ratingsWithReview = getRatingsWithReview(quizRatings);
    const ratingSummary = summarizeRatings(quizRatings);
```

Alt her kender du allerede:

1. `useLocalSearchParams` henter `id` fra adressen. `reviews.js` ligger også i mappen `[id]`.
2. `useRatings` er samme hook som i listen. Ratings hentes ét sted og genbruges.
3. `FlatList` med `renderItem={renderReview}` viser én `ReviewCard` pr. review.

To ting kommer i senere lektioner:

- `useSignedInUser()` og `SwipeToDeleteRow`: dit eget review kan swipes væk. Det kommer i **lektion 3 og 5**.
- **Write a review** → `router.push(getLogQuizRouteForQuiz(id))` → `/log-quiz?quizId=…`. Det kommer i **lektion 4**.

---

## Hele vejen, samlet

```
QuizListScreen
├─ data:   getAllQuizzes (JSON) · useRatings → onSnapshot (Firestore, live)
├─ state:  selectedDayName · selectedTag · explainedTag
├─ DayPicker / TagFilterChips → on… → set… → tegn igen → ny liste
├─ QuizCard → TagList → Tag → setExplainedTag → TagExplanationSheet (BottomSheet/Modal)
└─ QuizCard onPress → router.push('/quiz/<id>')
     └─ quiz/[id]/index.js → QuizDetailScreen (useLocalSearchParams)
          ├─ QuizActionButtons → Button (variant) → Linking (Safari / Maps)
          └─ Reviews → router.push('/quiz/<id>/reviews') → QuizReviewsScreen
```

---

## Prøv selv (10 min, fortryd bagefter)

1. I `QuizListScreen.js`: skift `useState(getTodayName())` til `useState('Sunday')`. Gem. Appen åbner nu på søndag.
2. I `Button.js`: byt farverne i `primary` og `secondary`. Gem, og se Quiz page blive hvid og Directions orange.
3. I `TagList.js`: fjern `onPress={…}` fra `<Tag>`. Gem, og tryk på et tag i et kort. Der sker ingenting længere.
4. Tilføj `console.log('tegner listen', selectedDayName);` lige før `return` i `QuizListScreen`. Tryk på dagene, og se i terminalen, at skærmen tegnes igen ved hvert tryk.
5. Fortryd med **Ctrl+Z**, og tjek med `git status`.

## Eksamensspørgsmål

Svar i chatten, så tjekker jeg dem.

1. Hvad sker der, fra du trykker på "Wed", til listen viser onsdagens quizzer? Nævn `onSelectDay`, `setSelectedDayName` og "tegnes igen".
2. Hvorfor gemmer `QuizListScreen` ikke `quizzesShown` i `useState`?
3. Hvordan ved `QuizDetailScreen`, hvilken quiz den skal vise?
4. Hvorfor ligger `Linking.openURL` og `onSnapshot` i `api/`-filer og ikke i skærmene?

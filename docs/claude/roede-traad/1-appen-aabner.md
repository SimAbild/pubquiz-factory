# Lektion 1: Appen åbner

Status: **1 Appen åbner ← nu** · 2 Find en quiz · 3 Log ind · 4 Log en quiz · 5 Slet et review · 6 Få et forslag · 7 Hele tråden

Tid: ca. 20 min. Hav appen åben på telefonen og denne fil i Preview.

Det, du lærer: hvad der sker fra du åbner appen, til du ser quizlisten med fanebjælken i bunden. Fire filer bestemmer det, og de læses i denne rækkefølge:

```
package.json  →  src/app/_layout.js  →  src/app/(tabs)/_layout.js  →  src/app/(tabs)/index.js
 "start her"      rammen (stakken)       fanebjælken                 første fane
```

---

## Trin 1: Du åbner appen

**Du ser:** Expo Go starter, og efter et øjeblik vises quizlisten.

**Koden:** [pubquiz-factory/app/package.json](../../../app/package.json)

```json
"main": "expo-router/entry",
```

> **Nyt begreb: Expo Router**
> - **Hvad:** en pakke (`expo-router`), der laver navigationen ud fra mappen `src/app/`. **Filnavnet er adressen.** Filen `src/app/log-quiz.js` bliver til skærmen `/log-quiz`, og `src/app/quiz/[id]/index.js` bliver til `/quiz/farfars-bodega`.
> - **Hvorfor `"main"`:** `"main"` fortæller, hvilken fil der køres først. `expo-router/entry` er Expo Routers egen startfil. Den leder efter `src/app/` og bygger skærmene derfra. Vi skriver altså aldrig selv en `App.js`.
> - **Hvorfor det er godt:** du kan se alle appens skærme ved at kigge i én mappe. Det svarer til en hjemmeside, hvor hver side er en fil.

---

## Trin 2: Rammen om hele appen

**Du ser:** ingenting endnu. Rammen er usynlig, men den bestemmer, at skærme kan lægges oven på hinanden med ‹ tilbage øverst.

**Koden:** [pubquiz-factory/app/src/app/_layout.js](../../../app/src/app/_layout.js)

```js
import {StyleSheet} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {Stack} from 'expo-router';
import {STACK_SCREEN_OPTIONS} from '@/shared/logic/navigationConstants';

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={styles.root}>
            <Stack screenOptions={STACK_SCREEN_OPTIONS}>
                <Stack.Screen name="(tabs)" options={{headerShown: false}} />
                <Stack.Screen name="quiz/[id]/index" />
                <Stack.Screen name="quiz/[id]/reviews" />
                <Stack.Screen name="log-quiz" />
            </Stack>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    root: {flex: 1},
});
```

> **Nyt begreb: `_layout.js`**
> - **Hvad:** en fil, der pakker alle skærmene i samme mappe ind. Den er ikke selv en skærm. Den er rammen rundt om dem.
> - **Hvorfor:** `src/app/_layout.js` ligger øverst, så den pakker **hele** appen ind. Alt, der står her, gælder overalt.
> - **Typisk fejl:** en tom `_layout.js` giver fejlen "Element type is invalid".

> **Nyt begreb: `Stack` og `Stack.Screen`**
> - **Hvad:** `Stack` (fra `expo-router`) er en bunke kort. Når du åbner en quiz, lægges quizdetaljen **oven på** listen. ‹ tilbage tager det øverste kort af, og listen ligger der stadig, præcis som du forlod den.
> - **`Stack.Screen name="…"`:** navnet er filens sti inde i `src/app/` uden `.js`. Linjerne fortæller Stack, hvilke skærme der kan lægges i bunken.
> - **`(tabs)` med `headerShown: false`:** hele fanedelen er ét kort i bunken. Den skal ikke have en header, fordi fanerne selv tegner deres titler.
> - **Hvorfor `quiz/[id]` og `log-quiz` står her og ikke i fanerne:** de skal dække fanebjælken, når de åbnes. Derfor ligger de i rod-stakken.

> **Nyt begreb: `screenOptions={STACK_SCREEN_OPTIONS}`**
> - **Hvad:** indstillinger, der gælder for alle skærme i bunken. De står i deres egen fil, så `_layout.js` forbliver kort.
> - **Fil:** [pubquiz-factory/app/src/shared/logic/navigationConstants.js](../../../app/src/shared/logic/navigationConstants.js)
>
> ```js
> export const STACK_SCREEN_OPTIONS = {
>     title: '',
>     headerTransparent: false,
>     headerShadowVisible: false,
>     headerBackButtonDisplayMode: 'minimal',
>     headerTintColor: COLORS.primary,
>     headerStyle: {backgroundColor: COLORS.background},
>     contentStyle: {backgroundColor: COLORS.background},
> };
> ```
>
> - `title: ''`: ingen tekst i headeren, fordi skærmen selv viser navnet stort.
> - `headerTransparent: false`: på iOS 26 (Liquid Glass) er headeren ellers gennemsigtig, og indholdet glider ind bag den.
> - `headerBackButtonDisplayMode: 'minimal'`: kun pilen ‹, ikke navnet på den forrige skærm.
> - `headerTintColor`: pilens farve (den brændte orange `primary`).

> **Nyt begreb: `GestureHandlerRootView`**
> - **Hvad:** fra pakken `react-native-gesture-handler`. Den lytter efter fingerbevægelser som swipe og træk.
> - **Hvorfor yderst:** swipe til venstre for at slette en log (lektion 5) virker kun, hvis alt ligger inde i den. Derfor pakker den hele appen ind.

> **Nyt begreb: `StyleSheet.create` og `flex: 1`**
> - **Hvad:** `StyleSheet` (fra `react-native`) er React Natives CSS. Du skriver styles som et JavaScript-objekt (`fontSize: 17` i stedet for `font-size: 17px`).
> - **`flex: 1`:** "fyld hele den plads, du kan få". Uden den ville rammen være 0 pixel høj, og skærmen ville være tom.
> - **Hvorfor nederst i filen:** så man læser komponenten først og ser stylingen bagefter.

> **Nyt begreb: `import {X}` og `import X`**
> - `import {Stack} from 'expo-router'`: henter én **navngiven** ting fra en pakke. Krøllede parenteser = den hedder præcis sådan derinde.
> - `import useRatings from '…'`: henter filens **default export** (`export default function …`). Den kan du selv navngive.
> - En sti uden `@/` eller `./` (fx `'react-native'`) er en **pakke** fra `node_modules`. En sti med `@/` er **vores egen fil**.

---

## Trin 3: Fanebjælken i bunden

**Du ser:**

```
┌──────────────────────────────────┐
│                                  │
│        (skærmen for fanen)       │
│                                  │
├──────────────────────────────────┤
│  [list]  [calendar] [location] [book] │
│ Quizzes  Calendar    Map    Logbook   │
└──────────────────────────────────┘
```

Den valgte fane er orange, de andre er grå.

**Koden:** [pubquiz-factory/app/src/app/(tabs)/_layout.js](../../../app/src/app/%28tabs%29/_layout.js)

```js
import {Tabs} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {COLORS} from '@/shared/logic/themeConstants';

const TAB_ICONS = {
    index: 'list',
    calendar: 'calendar-outline',
    map: 'location-outline',
    logbook: 'book-outline',
};

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={({route}) => ({
                headerShown: false,
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.mutedText,
                tabBarStyle: {backgroundColor: COLORS.surface},
                tabBarIcon: ({color, size}) => <Ionicons name={TAB_ICONS[route.name]} size={size} color={color} />,
            })}
        >
            <Tabs.Screen name="index" options={{title: 'Quizzes'}} />
            <Tabs.Screen name="calendar" options={{title: 'Calendar'}} />
            <Tabs.Screen name="map" options={{title: 'Map'}} />
            <Tabs.Screen name="logbook" options={{title: 'Logbook'}} />
        </Tabs>
    );
}
```

> **Nyt begreb: mappen `(tabs)` med parenteser**
> - **Hvad:** parenteser om et mappenavn gør mappen til en **gruppe**. Den samler filer, men kommer ikke med i adressen. `src/app/(tabs)/map.js` har adressen `/map`, ikke `/(tabs)/map`.
> - **Hvorfor:** de fire faneskærme skal dele én `_layout.js` (fanebjælken), uden at ordet "tabs" står i adressen.

> **Nyt begreb: `Tabs` og `Tabs.Screen`**
> - **Hvad:** `Tabs` (fra `expo-router`) tegner fanebjælken. Hver `Tabs.Screen` er én knap i bunden.
> - **`name="index"`:** skal være filnavnet i samme mappe. `index` → `index.js`, `calendar` → `calendar.js`, `logbook` → mappen `logbook/`.
> - **`options={{title: 'Quizzes'}}`:** teksten under ikonet. Filen hedder `index`, men brugeren ser "Quizzes".
> - **Rækkefølgen** i koden er rækkefølgen i bjælken.
> - **Dobbelte krøllede parenteser `{{ }}`:** den yderste betyder "her kommer JavaScript i JSX", den inderste er selve objektet.

> **Nyt begreb: `TAB_ICONS`, og hvor den kommer fra**
> - **Hvad:** en almindelig konstant, som **vi selv har skrevet** øverst i samme fil. Den kommer ikke fra en pakke. Den slår op fra fanens filnavn til ikonets navn: `index` → `'list'`.
> - **Hvorfor øverst i filen:** reglen er, at en konstant står øverst i den eneste fil, der bruger den. Store bogstaver (`TAB_ICONS`) betyder "ændrer sig aldrig".
> - **Hvorfor et opslag og ikke fire `if`'er:** `TAB_ICONS[route.name]` finder ikonet på én linje. Kommer der en femte fane, tilføjer man bare én linje.

> **Nyt begreb: `Ionicons`**
> - **Hvad:** en samling på over 1.000 gratis ikoner fra pakken `@expo/vector-icons` (følger med Expo). Du vælger et ikon med `name`: `<Ionicons name="list" size={24} color="black" />`.
> - **Hvor finder man navnene:** på [icons.expo.fyi](https://icons.expo.fyi), filtreret på Ionicons. `-outline` er versionen med streg i stedet for udfyldt.
> - **Hvorfor ikoner og ikke billeder:** et ikon er en skrifttype. Den er skarp i alle størrelser og kan få en hvilken som helst farve, så den kan skifte mellem orange og grå.

> **Nyt begreb: `screenOptions={({route}) => ({…})}`, en funktion i stedet for et objekt**
> - **Hvad:** i `_layout.js` (trin 2) var `screenOptions` et fast objekt. Her er det en **funktion**, som `Tabs` kalder én gang pr. fane og giver `route`, altså fanen, den er ved at tegne.
> - **Hvorfor:** ikonet er forskelligt for hver fane. Med `route.name` (fx `'calendar'`) kan funktionen slå det rigtige ikon op i `TAB_ICONS`.
> - **`({…})` med parenteser rundt om:** sådan returnerer en pilefunktion et objekt direkte. Uden parenteserne tror JavaScript, at `{` starter en funktionskrop.

> **Nyt begreb: `tabBarIcon: ({color, size}) => …`**
> - **Hvad:** endnu en funktion. Den kaldes af `Tabs`, som selv giver `color` og `size` med.
> - **Hvorfor `color` kommer udefra:** `Tabs` ved, om fanen er valgt. Er den valgt, er `color` = `tabBarActiveTintColor` (orange), ellers `tabBarInactiveTintColor` (grå). Vi videregiver bare farven til `Ionicons`.

> **Nyt begreb: `COLORS`**
> - **Fil:** [pubquiz-factory/app/src/shared/logic/themeConstants.js](../../../app/src/shared/logic/themeConstants.js)
> - **Hvad:** alle appens farver ét sted, fx `primary: '#9A3412'` (brændt orange), `mutedText: '#6B6358'` (grå) og `surface: 'white'`.
> - **Hvorfor:** skal orange være en anden nuance, ændrer man én linje, og hele appen følger med. Ingen "magiske" farvekoder rundt omkring i koden.

---

## Trin 4: Den første fane vælges

**Du ser:** fanen **Quizzes** er orange, fordi den er først.

**Koden:** [pubquiz-factory/app/src/app/(tabs)/index.js](../../../app/src/app/%28tabs%29/index.js)

```js
export {default} from '@/features/quizzes/ui/quizList/QuizListScreen';
```

> **Nyt begreb: rutefiler på én linje**
> - **Hvad:** `export {default} from '…'` betyder "det, denne fil eksporterer, er det samme som QuizListScreen-filens default export". Filen videresender bare.
> - **Hvorfor:** `src/app/` må **kun** indeholde adresser. Selve skærmen bor i `features/quizzes/ui/`, sammen med sin logik. Mappen `app/` er en indholdsfortegnelse, og `features/` er kapitlerne.
> - **Hvorfor `index`:** `index.js` er standardsiden i en mappe, ligesom `index.html` på en hjemmeside. Derfor er det den første fane.

> **Nyt begreb: `@/` i stien**
> - **Fil:** [pubquiz-factory/app/jsconfig.json](../../../app/jsconfig.json)
>
> ```json
> "paths": {
>   "@/*": ["./src/*"]
> }
> ```
>
> - **Hvad:** `@/` er en genvej til `app/src/`. `'@/features/quizzes/ui/quizList/QuizListScreen'` = `app/src/features/quizzes/ui/quizList/QuizListScreen.js`.
> - **Hvorfor:** uden den skulle man skrive `'../../../features/…'` og tælle mapper. Med `@/` er stien den samme, uanset hvor filen ligger.

---

## Trin 5: Skærmen starter under kameraet

**Du ser:** titlen "Quizzes" starter lige under uret og Dynamic Island, ikke bag dem.

**Koden:** [pubquiz-factory/app/src/shared/ui/TabScreenSafeArea.js](../../../app/src/shared/ui/TabScreenSafeArea.js)

```js
import {StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS} from '@/shared/logic/themeConstants';

export default function TabScreenSafeArea({children}) {
    return (
        <SafeAreaView style={styles.screen} edges={['top']}>
            {children}
        </SafeAreaView>
    );
}
```

Den bruges yderst i alle fire faneskærme, fx i `QuizListScreen.js`: `<TabScreenSafeArea> … </TabScreenSafeArea>`.

> **Nyt begreb: `SafeAreaView` og `edges={['top']}`**
> - **Hvad:** fra pakken `react-native-safe-area-context`. Den lægger luft ind præcis dér, hvor telefonen har kamera, ur eller afrundede hjørner. Luften er forskellig på hver telefon, og den måler den selv.
> - **Hvorfor kun `'top'`:** i bunden ligger fanebjælken, og den holder allerede afstand til hjemmelinjen. Med `'bottom'` ville der komme dobbelt luft.
> - **Hvorfor kun på faneskærmene:** skærmene i Stack (quizdetaljen, Log a quiz) har en header, der allerede holder afstand i toppen.

> **Nyt begreb: `{children}`**
> - **Hvad:** alt, hvad der står **mellem** `<TabScreenSafeArea>` og `</TabScreenSafeArea>`, kommer ind som prop'en `children`.
> - **Hvorfor:** komponenten er en indpakning. Den ved ikke, hvad den pakker ind, den lægger bare luft og baggrundsfarve udenom. Derfor kan alle fire faner bruge den.

> **Nyt begreb: hvorfor en egen komponent til én linje**
> - Uden den skulle alle fire faneskærme gentage `<SafeAreaView style={…} edges={['top']}>` og huske baggrundsfarven. Ændres det, skulle det rettes fire steder. Nu er det ét sted, og navnet siger, hvad den gør.

---

## Hele vejen, samlet

```
Expo Go åbner
  └─ package.json "main" → expo-router/entry
       └─ src/app/_layout.js            GestureHandlerRootView + Stack (bunken)
            └─ (tabs)                    ét kort i bunken
                 └─ (tabs)/_layout.js    Tabs + Ionicons (fanebjælken)
                      └─ (tabs)/index.js → QuizListScreen
                           └─ TabScreenSafeArea  (luft under kameraet)
                                └─ quizlisten   ← lektion 2
```

---

## Dine spørgsmål

### Hvorfor står fanerne ikke i `src/app/_layout.js`?

Hver `_layout.js` styrer kun de filer og mapper, der ligger **direkte i sin egen mappe**. Det, der ligger dybere, styres af det næste `_layout.js` længere nede. Det virker som æsker inden i æsker:

```
src/app/_layout.js            Stack (bunken)
├─ (tabs)                     ét kort i bunken, med hele fanebjælken
│   └─ (tabs)/_layout.js      Tabs
│       ├─ index              Quizzes
│       ├─ calendar           Calendar
│       ├─ map                Map
│       └─ logbook/_layout.js en lille Stack inde i fanen
│           ├─ index          Logbook-listen
│           └─ [logId]        en log
├─ quiz/[id]/index            quizdetaljen
├─ quiz/[id]/reviews          reviews
└─ log-quiz                   Log a quiz
```

1. Rod-stakken ser kun 4 ting: mappen `(tabs)` og de tre skærme uden for den. De fire faner ligger *inde i* `(tabs)`, så de står i [(tabs)/_layout.js](../../../app/src/app/%28tabs%29/_layout.js).
2. `Stack.Screen`-linjerne er strengt taget ikke nødvendige. Expo Router finder selv filerne i mappen. Linjerne står der for at give indstillinger, fx `headerShown: false` på `(tabs)`.
3. Logbook har sin egen lille stak i [(tabs)/logbook/_layout.js](../../../app/src/app/%28tabs%29/logbook/_layout.js). Derfor åbner en log **inde i fanen**, og fanebjælken bliver ved med at være synlig.

### Hvordan ved `TabScreenSafeArea`, hvilket child der skal ind?

Den ved det ikke og bestemmer det ikke selv. Det er **skærmen, der bruger den**, der lægger indholdet ind. Tænk på den som en konvolut: den bestemmer kun størrelse og farve, og skærmen lægger brevet i.

```js
<TabScreenSafeArea>
    <FlatList … />
</TabScreenSafeArea>
```

1. I `QuizListScreen` står `<FlatList …/>` mellem tags'ene, så den bliver `children`.
2. I `CalendarScreen` står der noget andet, og så er *det* `children` dér.
3. **Hvornår:** hver gang skærmen tegnes, dvs. når du åbner fanen eller dens state ændrer sig.

---

## Prøv selv (5 min, fortryd bagefter)

1. Åbn [(tabs)/_layout.js](../../../app/src/app/%28tabs%29/_layout.js), og skift `index: 'list'` til `index: 'beer-outline'`. Gem. Se ikonet skifte på telefonen.
2. Byt om på linjerne `<Tabs.Screen name="calendar" …/>` og `<Tabs.Screen name="map" …/>`. Gem. Map ligger nu før Calendar.
3. Skift `edges={['top']}` til `edges={[]}` i `TabScreenSafeArea.js`. Gem. "Quizzes" glider op bag uret.
4. Fortryd det hele med **Ctrl+Z**, og tjek med `git status`, at intet er ændret.

## Eksamensspørgsmål

Svar med dine egne ord. Skriv svarene i chatten, så tjekker jeg dem.

1. Hvad er forskellen på `Stack` og `Tabs`, og hvorfor ligger quizdetaljen i `Stack` og ikke i `Tabs`?
   - *Det manglede i dit svar:* `Tabs` er Expo Routers komponent, som du har **indstillet**. Du har ikke selv bygget den. Quizdetaljen skal **dække fanebjælken og have ‹ tilbage**.
2. Hvordan ved fanebjælken, hvilket ikon "Map" skal have, og hvorfor skifter farven, når du trykker?
   - *Det manglede i dit svar:* hvordan når navnet frem til Ionicons (`route.name` og `TAB_ICONS`), og hvor kommer farven fra (`tabBarIcon: ({color, size})`)?
3. Hvorfor er `src/app/(tabs)/index.js` kun én linje?
   - *Det manglede i dit svar:* filen **videresender** (`export {default} from`). Hvilken regel gælder for `src/app/`, og hvor bor skærmen i stedet?

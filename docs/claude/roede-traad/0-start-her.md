# Den røde tråd: start her

Appen gennemgået fra brugerens side: hvad du ser, hvad du trykker på, og hvilken kode der kører. Nye begreber forklares første gang, de dukker op.

Sådan bruger du den: åbn en lektion i IntelliJ og klik på **Preview** (øverst til højre). Hav appen åben på telefonen. Stierne er links, så et klik åbner filen.

## Lektioner

| # | Lektion | Brugerens vej | Status |
|---|---|---|---|
| 1 | [Appen åbner](1-appen-aabner.md) | Åbn appen → fanebjælken → første fane | ✅ læst |
| 2 | [Find en quiz](2-find-en-quiz.md) | Quizzes → dag → tag → kort → Quizdetalje → Quiz page → Reviews | ✅ skrevet |
| 3 | Log ind | Logbook-fanen → login → logget ind | næste |
| 4 | Log en quiz | Log a quiz → quiz, dato, stjerner, fotos → gem | |
| 5 | Slet et review | Logbook → swipe til venstre → Yes, delete | |
| 6 | Få et forslag | Suggest → forslaget | |
| 7 | Hele tråden | Alt samlet: ui → hooks → logic → api | |

## Ordliste

Begreb → hvor det forklares. Listen vokser med hver lektion.

| Begreb | Forklaret i |
|---|---|
| Expo Router, `"main"` | [Lektion 1, trin 1](1-appen-aabner.md#trin-1-du-åbner-appen) |
| `_layout.js` | [Lektion 1, trin 2](1-appen-aabner.md#trin-2-rammen-om-hele-appen) |
| `Stack`, `Stack.Screen` | [Lektion 1, trin 2](1-appen-aabner.md#trin-2-rammen-om-hele-appen) |
| `STACK_SCREEN_OPTIONS`, `screenOptions` | [Lektion 1, trin 2](1-appen-aabner.md#trin-2-rammen-om-hele-appen) |
| `GestureHandlerRootView` | [Lektion 1, trin 2](1-appen-aabner.md#trin-2-rammen-om-hele-appen) |
| `StyleSheet.create`, `flex: 1` | [Lektion 1, trin 2](1-appen-aabner.md#trin-2-rammen-om-hele-appen) |
| `import {X}` og `import X` | [Lektion 1, trin 2](1-appen-aabner.md#trin-2-rammen-om-hele-appen) |
| Mappen `(tabs)` | [Lektion 1, trin 3](1-appen-aabner.md#trin-3-fanebjælken-i-bunden) |
| `Tabs`, `Tabs.Screen`, `{{ }}` | [Lektion 1, trin 3](1-appen-aabner.md#trin-3-fanebjælken-i-bunden) |
| `TAB_ICONS` | [Lektion 1, trin 3](1-appen-aabner.md#trin-3-fanebjælken-i-bunden) |
| `Ionicons` | [Lektion 1, trin 3](1-appen-aabner.md#trin-3-fanebjælken-i-bunden) |
| `({route}) => ({…})`, `tabBarIcon` | [Lektion 1, trin 3](1-appen-aabner.md#trin-3-fanebjælken-i-bunden) |
| `COLORS` | [Lektion 1, trin 3](1-appen-aabner.md#trin-3-fanebjælken-i-bunden) |
| `export {default} from`, `index.js` | [Lektion 1, trin 4](1-appen-aabner.md#trin-4-den-første-fane-vælges) |
| `@/` | [Lektion 1, trin 4](1-appen-aabner.md#trin-4-den-første-fane-vælges) |
| `SafeAreaView`, `edges`, `TabScreenSafeArea` | [Lektion 1, trin 5](1-appen-aabner.md#trin-5-skærmen-starter-under-kameraet) |
| `{children}` | [Lektion 1, trin 5](1-appen-aabner.md#trin-5-skærmen-starter-under-kameraet) |
| Indlejrede layouts (æsker i æsker) | [Lektion 1, Dine spørgsmål](1-appen-aabner.md#hvorfor-står-fanerne-ikke-i-srcapp_layoutjs) |
| Hvem bestemmer `children` | [Lektion 1, Dine spørgsmål](1-appen-aabner.md#hvordan-ved-tabscreensafearea-hvilket-child-der-skal-ind) |
| JSON-import, `getAllQuizzes` | [Lektion 2, trin 1](2-find-en-quiz.md#trin-1-quizlisten-tegnes) |
| `useState` | [Lektion 2, trin 1](2-find-en-quiz.md#trin-1-quizlisten-tegnes) |
| Udregnede værdier i stedet for state | [Lektion 2, trin 1](2-find-en-quiz.md#trin-1-quizlisten-tegnes) |
| Hook (`use…`), `useEffect`, oprydning | [Lektion 2, trin 1](2-find-en-quiz.md#ratings-kommer-live-fra-firestore) |
| `onSnapshot`, `db` | [Lektion 2, trin 1](2-find-en-quiz.md#ratings-kommer-live-fra-firestore) |
| `FlatList` | [Lektion 2, trin 1](2-find-en-quiz.md#ratings-kommer-live-fra-firestore) |
| Props, `on…` og `handle…` | [Lektion 2, trin 2](2-find-en-quiz.md#trin-2-du-trykker-på-en-dag) |
| `.map()` i JSX, `key` | [Lektion 2, trin 2](2-find-en-quiz.md#trin-2-du-trykker-på-en-dag) |
| `Pressable`, `() =>` i `onPress` | [Lektion 2, trin 2](2-find-en-quiz.md#trin-2-du-trykker-på-en-dag) |
| Style-arrays `[a, isX && b]` | [Lektion 2, trin 2](2-find-en-quiz.md#trin-2-du-trykker-på-en-dag) |
| `ChipRow`, vandret `ScrollView` | [Lektion 2, trin 2](2-find-en-quiz.md#trin-2-du-trykker-på-en-dag) |
| `Chip`, `? :` | [Lektion 2, trin 3](2-find-en-quiz.md#trin-3-du-trykker-på-et-tag-filter) |
| `&&` i JSX, `??`, standardværdier | [Lektion 2, trin 4](2-find-en-quiz.md#trin-4-du-trykker-på-et-tag-inde-i-et-kort) |
| `Modal`, `BottomSheet`, `useSafeAreaInsets` | [Lektion 2, trin 4](2-find-en-quiz.md#trin-4-du-trykker-på-et-tag-inde-i-et-kort) |
| `Card`, `style` som prop | [Lektion 2, trin 4](2-find-en-quiz.md#trin-4-du-trykker-på-et-tag-inde-i-et-kort) |
| `router`, `router.push`, `routes.js` | [Lektion 2, trin 5](2-find-en-quiz.md#trin-5-du-trykker-på-kortet-og-quizdetaljen-åbner) |
| Mappen `[id]`, `useLocalSearchParams` | [Lektion 2, trin 5](2-find-en-quiz.md#trin-5-du-trykker-på-kortet-og-quizdetaljen-åbner) |
| `ScrollView` til fast indhold | [Lektion 2, trin 5](2-find-en-quiz.md#trin-5-du-trykker-på-kortet-og-quizdetaljen-åbner) |
| `Button`, `variant`, `VARIANT_STYLES` | [Lektion 2, trin 6](2-find-en-quiz.md#trin-6-du-trykker-på-quiz-page-eller-directions) |
| `Linking`, `Platform.OS`, `encodeURIComponent` | [Lektion 2, trin 6](2-find-en-quiz.md#trin-6-du-trykker-på-quiz-page-eller-directions) |

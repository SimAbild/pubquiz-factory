# Reglerne i Refine-prompten — dine beslutninger

> Hjælp til at omskrive `factory/prompts/refine-prompt.md` med dine egne ord. Projektet kræver *"a prompt you have written yourself"*. Reglerne er dine beslutninger, men ordlyden i prompten i dag er Claudes (F1).
>
> **Sådan bruger du den:** læs én regel, luk filen, og skriv reglen i prompten, som du selv ville forklare den. Behold felternes navne og JSON-formatet præcis, ellers passer svaret ikke til skemaet i n8n. Når du er færdig, kører Claude testopgaverne igen.

## Sådan er prompten bygget op

| Del | Hvad den gør | Må ikke ændres |
|---|---|---|
| Rolle | Fortæller Gemini, at den planlægger og ikke skriver kode | – |
| Input | Fire felter, n8n udfylder | `{{ADMIN_MESSAGE}}`, `{{PAGE_TEXT}}`, `{{TAGS}}`, `{{SIMILAR_QUIZZES}}` |
| Regler | Dine beslutninger (tabellen nedenfor) | – |
| Output-format | Kun ét JSON-objekt | – |
| Eksempel | Steel House: besked → svar | Feltnavnene og rækkefølgen |

n8n bruger alt fra `## Rolle` og ned. Teksten over det sendes ikke til Gemini.

## Reglerne

| # | Regel | Besluttet | Hvorfor |
|---|---|---|---|
| 1 | Opfind aldrig noget. Det, der hverken står i beskeden eller på linket, er `null` | F1 (2026-11-30) | Appen viser "Price unknown" / "Start time unknown" ved `null` (`formatPrice`, `formatTime` fra B6) |
| 2 | Skriv aldrig "Unknown" i et felt. Brug `null`, eller `"unknown"` i `signUpType` | F1 | Teksten "Unknown" ville stå direkte i appen |
| 3 | Hvert udfyldt felt står i `sources`: `prompt`, `link` eller `prompt + link` | F1 | Du kan se, hvor AI'en har oplysningen fra, før du godkender |
| 4 | Siger beskeden og linket noget forskelligt, vinder beskeden, og der stilles et spørgsmål | F1 | Admin ved bedst, men skal vide, at linket siger noget andet |
| 5 | Præcis de felter, der er i eksemplet, i samme rækkefølge | F1 | Skemaet i n8n afviser andet. Agenten kopierer felterne |
| 6 | `id`: små bogstaver og bindestreger. `days`: engelske ugedage. Tider: `"HH:MM"` | F1 | Valideringen (`validate-quizzes.js`) kræver det |
| 7 | `signUpType` er én af listen. `instagram`/`facebook` = tilmelding med DM dér | F1, `facebook` 2026-12-02 (PR #22) | Listen står 3 steder: skemaerne, prompten og valideringen |
| 8 | Tekst i `quiz` på engelsk. `understanding`, `questions`, `acceptanceCriteria` på dansk | F1 | Appen er på engelsk. Du læser planen på dansk |
| 9 | `priceDkk` = pris for at **deltage**. `0` = gratis | 2026-11-30 | Din databeslutning |
| 10 | `priceNote` kun `"per person"` eller `"per team"`, ellers `null`. Holdstørrelse og antal hold skrives ingen steder | 2026-12-02 (PR #23) | Du spurgte, hvad `priceNote` kan, som `priceDkk` ikke kan (#21). Appen har intet felt til holdstørrelse |
| 11 | Pris for et tilbud står i `deal`-teksten, ikke i `priceDkk` | 2026-11-30 | Fx "Free beer 1 hour: 70 kr" |
| 12 | `deal` = tilbud til **alle** deltagere. `prize` = det, de bedste hold vinder til sidst. Små konkurrencer undervejs skrives ingen steder | 2026-12-01 | Léanowski-testen (F3): en "shot question" undervejs er hverken et tilbud til alle eller en præmie til sidst |
| 13 | Brug tilladte tags. Højst 2 nye tags i `newTags` med engelsk beskrivelse. Du godkender dem med planen | 2026-12-02 (PR #22) | "Refine foreslår, du godkender" |
| 14 | `priceDkk` 0 → `Free`. `deal` → `Deal`. `prize` → `Prize` | F1 | Tags skal passe med data |
| 15 | ~~`No sign-up` → også `Drop-in`~~ → kan man dukke op uden tilmelding, er tagget `Drop-in` | 2026-11-30, ændret 2026-12-02 (PR #35) | Du: "drop-in er det samme som no-sign-up" |
| 16 | Brug samme tag som lignende quizzer, men aldrig uden belæg i beskeden eller linket | F4 (2026-12-01) | Ens tags på tværs af quizzer |
| 17 | "Det viser appen i dag" (kortet og detaljesiden). Alt andet er en UI-ændring i `uiChange` | F1 | Skal opdateres, når appen ændres, ellers bliver acceptkriterierne forkerte |
| 18 | `similarQuizzes` = kun dem med `possibleDuplicate: true` | F4 | Du skal kun se mulige dubletter |
| 19 | Spørg kun om dag og starttid, eller hvis beskeden og linket modsiger hinanden. Højst 3 spørgsmål | F1 | Andet, der mangler, er bare `null`. Fund: Gemini (preview) overholdt det ikke på #21 og #34 |
| 20 | Spørg aldrig igen om noget, admin har svaret. "Ukendt" → `null`. En rettelse fra admin vejer tungest | 2026-12-02 | Samtalen med Refine kører over flere runder (#21), og hver runde får hele samtalen med |
| 21 | 2–4 acceptkriterier, du kan afprøve i appen. Kun det, appen viser i dag, når `uiChange` er "no" | 2026-12-01 | Ellers beder planen om knapper, der ikke findes |
| 22 | Rettelser: samme `id` (ændres aldrig), start fra `currentData`, ret kun det, admin siger | 2026-12-02 (PR #37, ikke merget endnu) | Rettelses-opgaven "Golles Quiz" |

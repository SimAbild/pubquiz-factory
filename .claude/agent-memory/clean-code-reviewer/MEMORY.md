# Hukommelse: clean-code-reviewer

## Simons beslutninger
- 2026-12-05: Appen skal have én mappe pr. del af appen (`features/quizzes`, `features/logbook`, `features/account`) plus `shared/`. Hver del har `components/`, `hooks/` og `services/` og regelfiler (`…Rules.js`) og konstanter (`…Constants.js`) i delens rod.
- 2026-12-05: Ordet for ét besøg i logbogen er **log** i koden (ikke `entry`). Firestore- og Storage-stierne hedder fortsat `entries`.
- 2026-12-05: Filnavne er PascalCase for komponenter (kebab-case kræves ikke).
- 2026-12-05: Imports bruger aliaset `@/` (fra `app/src`).
- 2026-12-05: Agenten tjekker kun `app/` og laver kun en rapport.
- 2026-12-05: Intet `@data/`-alias: `quizzes.js` beholder én relativ sti til `app/data/`. Foreslå det ikke igen.
- 2026-12-05: Simons navneregel, hans ord: "naming convention at det skal forklare hvad funktionen gør udfra navnet alene, hellere lange navne end uforståelige navne". Test: kan navnet læses alene og sige, hvad den gør og giver tilbage, inkl. bivirkninger?
- 2026-12-05: Simon sagde nej til #30. Den delte komponent `Tag`/`TagList` beholder navnet, også til placering og felter.
- 2026-12-05: Simon vil have strukturen vurderet ud fra domænemodellen (Larman, DDD). Han lærer bedst af eksempler som "hører review under quiz?" og et diagram.
- 2026-12-05: Login-fejl ud fra `error.code` i `useLoginForm` laver Simon selv efter PR'en (rapportér ikke som glemt i omstruktureringen).

- 2026-12-07: Simon valgte fire mapper i hver del: `ui/` (tegner), `hooks/` (husker), `logic/` (regner) og `api/` (taler med omverdenen), som Bulletproof React. Afløser `ui/` + `logic/`. Services hedder stadig `…Service.js`.
- 2026-12-05: Simon valgte `ui/` (tegner) og `logic/` (tænker) i hver del og i `shared/` ("dummyproof"). Skærmene ligger i `ui/` som `…Screen.js`, og rutefilerne i `app/` har én linje.
- 2026-12-05: Ingen `…Repository`-navne og ingen Spring-ordbog i dokumenterne (Simon: "ikke nødvendigt"). Services hedder `…Service.js`.
- 2026-12-05: Komponentendelser er eksempler, ikke en lukket liste (#107). Stort forbogstav + sidste ord = det, man ser.

## Fund, der går igen
- 2026-12-05 (trin 0, første kørsel): temaer at holde øje med næste gang: rating/review blandes (`review.review`), gentagne `formatCount`-tekster, `'—'`/Firestore-stier som magiske strenge, sammensatte `Entry`-navne glemt ved omdøbning.
- 2026-12-05: Cirkulære imports opstod 2 gange i planen (Suggest-heading, `LOGS_COLLECTION` logs.js↔photos.js). Tjek import-grafen ved hver sammenlægning eller delt konstant.
- 2026-12-05: Omdøbning entry→log rammer let `Object.entries` og Storage-stien i template-strengen i `photos.js`. Tjek dem efter hvert omdøbningstrin.
- 2026-12-05: Jeg rettede mit eget #6. Placér efter livscyklus (hvem opretter/sletter), ikke efter dokumentets navn. Rating skrives af Log-aggregatet.
- 2026-12-05: Kald ikke opdelingen i skriv og læs for CQRS (appen har én model og én database). Sig "skrivning følger ejeren, visning følger skærmen".
- 2026-12-05: Tjek retningen mellem delene, før jeg foreslår en flytning (ADP). Jeg trak #28 tilbage, fordi den ville lade quizzes importere fra logbook. Retningen er logbook → quizzes/account.

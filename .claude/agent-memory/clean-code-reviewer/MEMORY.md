# Hukommelse: clean-code-reviewer

## Simons beslutninger
- 2026-12-05: Appen skal have én mappe pr. del af appen (`features/quizzes`, `features/logbook`, `features/account`) plus `shared/`. Hver del har `components/`, `hooks/` og `services/` og regelfiler (`…Rules.js`) og konstanter (`…Constants.js`) i delens rod.
- 2026-12-05: Ordet for ét besøg i logbogen er **log** i koden (ikke `entry`). Firestore- og Storage-stierne hedder fortsat `entries`.
- 2026-12-05: Filnavne er PascalCase for komponenter (kebab-case kræves ikke).
- 2026-12-05: Imports bruger aliaset `@/` (fra `app/src`).
- 2026-12-05: Agenten tjekker kun `app/` og laver kun en rapport.
- 2026-12-05: Intet `@data/`-alias: `quizzes.js` beholder én relativ sti til `app/data/`. Foreslå det ikke igen.
- 2026-12-05: Login-fejl ud fra `error.code` i `useLoginForm` laver Simon selv efter PR'en (rapportér ikke som glemt i omstruktureringen).

## Fund, der går igen
- 2026-12-05 (trin 0, første kørsel): temaer at holde øje med næste gang: rating/review blandes (`review.review`), gentagne `formatCount`-tekster, `'—'`/Firestore-stier som magiske strenge, sammensatte `Entry`-navne glemt ved omdøbning.
- 2026-12-05: Cirkulære imports opstod 2 gange i planen (Suggest-heading, `LOGS_COLLECTION` logs.js↔photos.js). Tjek import-grafen ved hver sammenlægning eller delt konstant.
- 2026-12-05: Omdøbning entry→log rammer let `Object.entries` og Storage-stien i template-strengen i `photos.js`. Tjek dem efter hvert omdøbningstrin.

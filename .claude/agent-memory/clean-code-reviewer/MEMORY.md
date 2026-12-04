# Hukommelse: clean-code-reviewer

## Simons beslutninger
- 2026-12-05: Appen skal have én mappe pr. del af appen (`features/quizzes`, `features/logbook`, `features/account`) plus `shared/`. Hver del har `components/`, `hooks/` og `services/` og regelfiler (`…Rules.js`) og konstanter (`…Constants.js`) i delens rod.
- 2026-12-05: Ordet for ét besøg i logbogen er **log** i koden (ikke `entry`). Firestore- og Storage-stierne hedder fortsat `entries`.
- 2026-12-05: Filnavne er PascalCase for komponenter (kebab-case kræves ikke).
- 2026-12-05: Imports bruger aliaset `@/` (fra `app/src`).
- 2026-12-05: Agenten tjekker kun `app/` og laver kun en rapport.

## Fund, der går igen
(ingen endnu)
